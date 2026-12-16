import assert from "node:assert/strict";
import { cloudmersiveScan, type VirusScan } from "../scan-document/cloudmersive.ts";
import { detectType, handleScanDocument } from "../scan-document/handler.ts";
import { harness, reply, type Route } from "./harness.ts";

const SECRET = "scheduler-secret";
const USER = "00000000-0000-0000-0000-00000000a001";
const DOCUMENT = "00000000-0000-0000-0000-00000000d001";
const NAME = `${USER}/${DOCUMENT}/My_CV__final_.pdf`;

const SIZE = 1258291;
const PDF = [0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x37, 0x0a];
const JPEG = [0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46];
const PNG = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00];
const TEXT = [...new TextEncoder().encode("This is not a PDF at all")];

function webhook(record: Record<string, unknown>, overrides: Record<string, unknown> = {}): unknown {
  return { type: "INSERT", schema: "storage", table: "objects", record, ...overrides };
}

const pdfRecord = (name = NAME, mimetype: string | null = "application/pdf") => ({
  id: "00000000-0000-0000-0000-00000000e001",
  bucket_id: "passport-documents",
  name,
  metadata: mimetype === null ? { size: SIZE } : { mimetype, size: SIZE },
});

function request(body: unknown, headers: Record<string, string> = {}, method = "POST"): Request {
  return new Request("http://stack.test/functions/v1/scan-document", {
    method,
    headers: { "x-edge-secret": SECRET, ...headers },
    body: method === "POST" ? (typeof body === "string" ? body : JSON.stringify(body)) : undefined,
  });
}

const SIGN = "POST /storage/v1/object/sign/passport-documents/{id}/{id}/My_CV__final_.pdf";
const READ = "GET /storage/v1/object/sign/passport-documents/{id}/{id}/My_CV__final_.pdf";
const SET_STATUS = "POST /rest/v1/rpc/document_set_scan_status";
const signed = reply(200, { signedURL: `/object/sign/passport-documents/${NAME}?token=t` });
const verdictBody = (
  status: string,
  mime: string | null = "application/pdf",
  size: number | null = SIZE,
  path = NAME,
) => ({
  p_document_id: DOCUMENT,
  p_path: path,
  p_status: status,
  p_mime: mime,
  p_size: size,
});
const statusCalls = (calls: { path: string; body: unknown }[]) =>
  calls.filter((c) => c.path.endsWith("document_set_scan_status")).map((c) => c.body);

function scan(routes: Record<string, Route | Response>, body: unknown) {
  const { calls, client, fetch } = harness({ [SIGN]: signed, ...routes });
  return {
    calls,
    run: () => handleScanDocument(request(body), { client, sharedSecret: SECRET, fetch }),
  };
}

Deno.test("detectType knows the first bytes of a PDF, a JPEG and a PNG and nothing else", () => {
  assert.equal(detectType(Uint8Array.from(PDF)), "application/pdf");
  assert.equal(detectType(Uint8Array.from(JPEG)), "image/jpeg");
  assert.equal(detectType(Uint8Array.from(PNG)), "image/png");
  assert.equal(detectType(Uint8Array.from(TEXT)), null);
  assert.equal(detectType(Uint8Array.from([0x25, 0x50, 0x44, 0x46])), null, "a PDF signature needs its hyphen");
  assert.equal(detectType(Uint8Array.from([0xff, 0xd8])), null, "a truncated JPEG signature");
  assert.equal(detectType(new Uint8Array()), null);
  assert.equal(detectType(Uint8Array.from([0x89, 0x50, 0x4e, 0x47])), null, "a truncated PNG signature");
});

Deno.test("only POST with the shared secret is served, before anything else is reached", async () => {
  for (
    const [req, status] of [
      [request({}, {}, "GET"), 405],
      [request(webhook(pdfRecord()), { "x-edge-secret": "" }), 401],
      [request(webhook(pdfRecord()), { "x-edge-secret": `${SECRET}x` }), 401],
      [request(webhook(pdfRecord()), { "x-edge-secret": SECRET.slice(0, -1) }), 401],
    ] as const
  ) {
    const { calls, client, fetch } = harness({});
    const response = await handleScanDocument(req, { client, sharedSecret: SECRET, fetch });
    assert.equal(response.status, status);
    assert.equal(calls.length, 0);
  }
  const { calls, client, fetch } = harness({});
  const response = await handleScanDocument(request(webhook(pdfRecord())), { client, sharedSecret: "", fetch });
  assert.equal(response.status, 401);
  assert.equal(calls.length, 0);
});

Deno.test("a file whose first bytes match its declared type is recorded as skipped (no vendor yet)", async () => {
  for (const [bytes, mimetype] of [[PDF, "application/pdf"], [JPEG, "image/jpeg"], [PNG, "image/png"]] as const) {
    const { calls, run } = scan(
      { [READ]: new Response(Uint8Array.from(bytes), { status: 206 }), [SET_STATUS]: reply(200, "skipped") },
      webhook(pdfRecord(NAME, mimetype)),
    );
    const response = await run();
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { status: "skipped" });
    assert.deepEqual(statusCalls(calls), [verdictBody("skipped", mimetype)]);
  }
});

Deno.test("only the first bytes are asked for, with a range request on a 60-second link", async () => {
  const { calls, run } = scan(
    { [READ]: new Response(Uint8Array.from(PDF), { status: 206 }), [SET_STATUS]: reply(200, "skipped") },
    webhook(pdfRecord()),
  );
  await run();
  assert.deepEqual(calls.find((c) => c.path.endsWith("My_CV__final_.pdf") && c.method === "POST")?.body, {
    expiresIn: 60,
  });
  assert.equal(calls.find((c) => c.method === "GET")?.headers.range, "bytes=0-7");
});

Deno.test("a server that ignores the range is read only until the first bytes have arrived", async () => {
  let pulls = 0;
  let cancelled = false;
  const body = new ReadableStream<Uint8Array>({
    pull(controller) {
      pulls++;
      controller.enqueue(Uint8Array.from(PDF));
    },
    cancel() {
      cancelled = true;
    },
  });
  const { run } = scan(
    { [READ]: () => new Response(body, { status: 200 }), [SET_STATUS]: reply(200, "skipped") },
    webhook(pdfRecord()),
  );
  assert.equal((await run()).status, 200);
  assert.ok(pulls <= 2, `${pulls} chunks were read`);
  assert.ok(cancelled, "the stream was cancelled");
});

Deno.test("text declared as a PDF, an empty object, a type that differs from the bytes and a missing type are rejected", async () => {
  const cases: [string, number[], string | null][] = [
    ["plain text as pdf", TEXT, "application/pdf"],
    ["an empty object", [], "application/pdf"],
    ["a PNG declared as pdf", PNG, "application/pdf"],
    ["a PDF declared as png", PDF, "image/png"],
    ["no declared type", PDF, null],
  ];
  for (const [label, bytes, mimetype] of cases) {
    const { calls, run } = scan(
      { [READ]: new Response(Uint8Array.from(bytes), { status: 206 }), [SET_STATUS]: reply(200, "rejected") },
      webhook(pdfRecord(NAME, mimetype)),
    );
    const response = await run();
    assert.equal(response.status, 200, label);
    assert.deepEqual(statusCalls(calls), [verdictBody("rejected", mimetype)], label);
  }
});

Deno.test("the declared type may carry parameters and any letter case", async () => {
  const name = `${USER.toUpperCase()}/${DOCUMENT.toUpperCase()}/My_CV__final_.pdf`;
  const { calls, run } = scan(
    { [READ]: new Response(Uint8Array.from(PDF), { status: 206 }), [SET_STATUS]: reply(200, "skipped") },
    webhook(pdfRecord(name, "Application/PDF; charset=binary")),
  );
  await run();
  assert.deepEqual(statusCalls(calls), [verdictBody("skipped", "application/pdf", SIZE, name)]);
});

Deno.test("the object name, stored type and stored size go to the database, which compares them with the row", async () => {
  const record = { ...pdfRecord(), metadata: { mimetype: "application/pdf" } };
  const { calls, run } = scan(
    { [READ]: new Response(Uint8Array.from(PDF), { status: 206 }), [SET_STATUS]: reply(200, "rejected") },
    webhook(record),
  );
  assert.deepEqual(await (await run()).json(), { status: "rejected" });
  assert.deepEqual(statusCalls(calls), [verdictBody("skipped", "application/pdf", null)]);
});

Deno.test("a repeated webhook gets the status the row already has", async () => {
  const { run } = scan(
    { [READ]: new Response(Uint8Array.from(PDF), { status: 206 }), [SET_STATUS]: reply(200, "skipped") },
    webhook(pdfRecord()),
  );
  assert.deepEqual(await (await run()).json(), { status: "skipped" });
});

Deno.test("an object that is not a document of the bucket, or not an insert, is ignored or refused without any call", async () => {
  const ignored = [
    webhook({ ...pdfRecord(), bucket_id: "dsar-exports" }),
    webhook(pdfRecord(`${USER}/not-a-uuid/cv.pdf`)),
    webhook(pdfRecord(`${USER}/${DOCUMENT}/folder/cv.pdf`)),
    webhook(pdfRecord(`${USER}/${DOCUMENT}/c v.pdf`)),
  ];
  for (const body of ignored) {
    const { calls, run } = scan({}, body);
    const response = await run();
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { status: "ignored" });
    assert.equal(calls.length, 0);
  }
  for (
    const body of [
      webhook(pdfRecord(), { type: "DELETE" }),
      webhook(pdfRecord(), { table: "buckets" }),
      { type: "INSERT" },
      [],
      "not json{",
    ]
  ) {
    const { calls, client, fetch } = harness({});
    const response = await handleScanDocument(request(body), { client, sharedSecret: SECRET, fetch });
    assert.equal(response.status, 400);
    assert.deepEqual(await response.json(), { error: "bad_request" });
    assert.equal(calls.length, 0);
  }
});

Deno.test("an object that cannot be read leaves the row pending and answers 502", async () => {
  for (const read of [reply(404, { error: "not_found" }), reply(500, { error: "boom" })]) {
    const { calls, run } = scan({ [READ]: read }, webhook(pdfRecord()));
    const response = await run();
    assert.equal(response.status, 502);
    assert.deepEqual(await response.json(), { error: "unavailable" });
    assert.deepEqual(statusCalls(calls), []);
  }
  const { calls, run } = scan({ [SIGN]: reply(500, { message: "down" }) }, webhook(pdfRecord()));
  assert.equal((await run()).status, 502);
  assert.deepEqual(statusCalls(calls), []);
});

Deno.test("a document the database does not know is answered with 200 and not retried", async () => {
  const { run } = scan(
    {
      [READ]: new Response(Uint8Array.from(PDF), { status: 206 }),
      [SET_STATUS]: reply(404, { code: "P0002", message: "CHARA_NOT_FOUND", details: null, hint: null }),
    },
    webhook(pdfRecord()),
  );
  const response = await run();
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: "unknown_document" });
});

Deno.test("a database failure is a generic 502 that leaks nothing, and is logged with a status and a code only", async () => {
  const logged: unknown[][] = [];
  const original = console.error;
  console.error = (...args: unknown[]) => void logged.push(args);
  let text = "";
  try {
    const { run } = scan(
      {
        [READ]: new Response(Uint8Array.from(PDF), { status: 206 }),
        [SET_STATUS]: reply(500, { code: "XX000", message: `secret internals ${USER}`, details: null, hint: null }),
      },
      webhook(pdfRecord()),
    );
    const response = await run();
    assert.equal(response.status, 502);
    text = await response.text();
  } finally {
    console.error = original;
  }
  assert.deepEqual(JSON.parse(text), { error: "unavailable" });
  assert.ok(!text.includes("secret") && !text.includes(USER));
  assert.deepEqual(logged, [["scan-document failed", { status: undefined, code: "XX000" }]]);
});

// Licence evidence (FR-J2): {organization_id}/{licence_id}/{uuid} in partner-documents, recorded on the licence.
const ORG = "00000000-0000-0000-0000-00000000b001";
const LICENCE = "00000000-0000-0000-0000-00000000c001";
const EVIDENCE = `${ORG}/${LICENCE}/00000000-0000-0000-0000-00000000f001`;
const EVIDENCE_SIGN = "POST /storage/v1/object/sign/partner-documents/{id}/{id}/{id}";
const EVIDENCE_READ = "GET /storage/v1/object/sign/partner-documents/{id}/{id}/{id}";
const EVIDENCE_STATUS = "POST /rest/v1/rpc/partner_document_set_scan_status";
const evidenceRecord = (name = EVIDENCE, mimetype = "application/pdf") => ({
  id: "00000000-0000-0000-0000-00000000e002",
  bucket_id: "partner-documents",
  name,
  metadata: { mimetype, size: SIZE },
});

Deno.test("licence evidence is read from its own bucket and its verdict recorded on the licence", async () => {
  for (
    const [bytes, mimetype, verdict] of [[PNG, "image/png", "skipped"], [TEXT, "application/pdf", "rejected"]] as const
  ) {
    const { calls, client, fetch } = harness({
      [EVIDENCE_SIGN]: reply(200, { signedURL: `/object/sign/partner-documents/${EVIDENCE}?token=t` }),
      [EVIDENCE_READ]: new Response(Uint8Array.from(bytes), { status: 206 }),
      [EVIDENCE_STATUS]: reply(200, verdict),
    });
    const response = await handleScanDocument(request(webhook(evidenceRecord(EVIDENCE, mimetype))), {
      client,
      sharedSecret: SECRET,
      fetch,
    });
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { status: verdict });
    assert.deepEqual(calls.filter((c) => c.method === "POST" && c.path.includes("/sign/")).map((c) => c.path), [
      `/storage/v1/object/sign/partner-documents/${EVIDENCE}`,
    ]);
    assert.deepEqual(calls.filter((c) => c.path.endsWith("/rpc/partner_document_set_scan_status")).map((c) => c.body), [
      { p_licence: LICENCE, p_path: EVIDENCE, p_status: verdict, p_mime: mimetype, p_size: SIZE },
    ]);
    assert.equal(
      calls.filter((c) => c.path.endsWith("/rpc/document_set_scan_status")).length,
      0,
      "never the candidate RPC",
    );
  }
});

Deno.test("an evidence object whose name is not shaped {organization}/{licence}/{uuid} is ignored without any call", async () => {
  for (
    const name of [`${ORG}/${LICENCE}/licence.pdf`, `${ORG}/not-a-uuid/${LICENCE}`, `${ORG}/${LICENCE}/${LICENCE}/x`]
  ) {
    const { calls, run } = scan({}, webhook(evidenceRecord(name)));
    const response = await run();
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { status: "ignored" });
    assert.equal(calls.length, 0);
  }
});

// Response documents (FR-O2 AC5): {organization_id}/{document_id}/{uuid} in partner-response-documents, recorded on the
// document; a PNG renamed to .pdf and uploaded as a PDF is rejected by its first bytes.
const RESPONSE_DOCUMENT = "00000000-0000-0000-0000-00000000c002";
const RESPONSE_PATH = `${ORG}/${RESPONSE_DOCUMENT}/00000000-0000-0000-0000-00000000f002`;
const RESPONSE_SIGN = "POST /storage/v1/object/sign/partner-response-documents/{id}/{id}/{id}";
const RESPONSE_READ = "GET /storage/v1/object/sign/partner-response-documents/{id}/{id}/{id}";
const RESPONSE_STATUS = "POST /rest/v1/rpc/response_document_set_scan_status";
const responseRecord = (name = RESPONSE_PATH, mimetype = "application/pdf") => ({
  id: "00000000-0000-0000-0000-00000000e003",
  bucket_id: "partner-response-documents",
  name,
  metadata: { mimetype, size: SIZE },
});

Deno.test("AC5: a response document is read from its own bucket and its verdict recorded on the document", async () => {
  for (const [bytes, verdict] of [[PDF, "skipped"], [PNG, "rejected"], [TEXT, "rejected"]] as const) {
    const { calls, client, fetch } = harness({
      [RESPONSE_SIGN]: reply(200, { signedURL: `/object/sign/partner-response-documents/${RESPONSE_PATH}?token=t` }),
      [RESPONSE_READ]: new Response(Uint8Array.from(bytes), { status: 206 }),
      [RESPONSE_STATUS]: reply(200, verdict),
    });
    const response = await handleScanDocument(request(webhook(responseRecord())), {
      client,
      sharedSecret: SECRET,
      fetch,
    });
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { status: verdict });
    assert.deepEqual(
      calls.filter((c) => c.path.endsWith("/rpc/response_document_set_scan_status")).map((c) => c.body),
      [
        {
          p_document: RESPONSE_DOCUMENT,
          p_path: RESPONSE_PATH,
          p_status: verdict,
          p_mime: "application/pdf",
          p_size: SIZE,
        },
      ],
    );
    assert.equal(
      calls.filter((c) => /\/rpc\/(partner_)?document_set_scan_status$/.test(c.path)).length,
      0,
      "never the candidate or licence RPC",
    );
  }
});

Deno.test("a response document whose name is not shaped {organization}/{document}/{uuid} is ignored without any call", async () => {
  for (
    const name of [
      `${ORG}/${RESPONSE_DOCUMENT}/profile.pdf`,
      `${ORG}/not-a-uuid/${RESPONSE_DOCUMENT}`,
      `${ORG}/${RESPONSE_DOCUMENT}/${RESPONSE_DOCUMENT}/x`,
    ]
  ) {
    const { calls, run } = scan({}, webhook(responseRecord(name)));
    const response = await run();
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { status: "ignored" });
    assert.equal(calls.length, 0);
  }
});

// Complaint files: {user_id}/{file_id}/{file_name} in complaint-files, recorded on the file.
const COMPLAINT_FILE = "00000000-0000-0000-0000-00000000c003";
const COMPLAINT_PATH = `${USER}/${COMPLAINT_FILE}/Receipt.png`;

Deno.test("a complaint file is read from its own bucket and its verdict recorded on the file", async () => {
  const { calls, client, fetch } = harness({
    "POST /storage/v1/object/sign/complaint-files/{id}/{id}/Receipt.png": reply(200, {
      signedURL: `/object/sign/complaint-files/${COMPLAINT_PATH}?token=t`,
    }),
    "GET /storage/v1/object/sign/complaint-files/{id}/{id}/Receipt.png": new Response(Uint8Array.from(PNG), {
      status: 206,
    }),
    "POST /rest/v1/rpc/complaint_file_set_scan_status": reply(200, "skipped"),
  });
  const record = {
    id: "00000000-0000-0000-0000-00000000e004",
    bucket_id: "complaint-files",
    name: COMPLAINT_PATH,
    metadata: { mimetype: "image/png", size: SIZE },
  };
  const response = await handleScanDocument(request(webhook(record)), { client, sharedSecret: SECRET, fetch });
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: "skipped" });
  assert.deepEqual(
    calls.filter((c) => c.path.endsWith("/rpc/complaint_file_set_scan_status")).map((c) => c.body),
    [{ p_file: COMPLAINT_FILE, p_path: COMPLAINT_PATH, p_status: "skipped", p_mime: "image/png", p_size: SIZE }],
  );
});

function scanWith(routes: Record<string, Route | Response>, virusScan: VirusScan) {
  const { calls, client, fetch } = harness({ [SIGN]: signed, ...routes });
  return {
    calls,
    run: () => handleScanDocument(request(webhook(pdfRecord())), { client, sharedSecret: SECRET, fetch, virusScan }),
  };
}

Deno.test("with a virus scanner, the whole file is scanned and a clean result is recorded as clean", async () => {
  const scanned: { size: number; name: string }[] = [];
  const { calls, run } = scanWith(
    { [READ]: new Response(Uint8Array.from(PDF)), [SET_STATUS]: reply(200, "clean") },
    (file, name) => {
      scanned.push({ size: file.size, name });
      return Promise.resolve("clean");
    },
  );
  const response = await run();
  assert.deepEqual(await response.json(), { status: "clean" });
  assert.deepEqual(scanned, [{ size: PDF.length, name: "My_CV__final_.pdf" }]);
  assert.equal(calls.find((c) => c.method === "GET")?.headers.range, undefined, "the whole file is read");
  assert.deepEqual(statusCalls(calls), [verdictBody("clean")]);
});

Deno.test("with a virus scanner, an infected file is recorded as rejected", async () => {
  const { calls, run } = scanWith(
    { [READ]: new Response(Uint8Array.from(PDF)), [SET_STATUS]: reply(200, "rejected") },
    () => Promise.resolve("infected"),
  );
  assert.deepEqual(await (await run()).json(), { status: "rejected" });
  assert.deepEqual(statusCalls(calls), [verdictBody("rejected")]);
});

Deno.test("with a virus scanner, a file that is not what it claims is rejected without being sent to the scanner", async () => {
  let sent = false;
  const { calls, run } = scanWith(
    { [READ]: new Response(Uint8Array.from(TEXT)), [SET_STATUS]: reply(200, "rejected") },
    () => {
      sent = true;
      return Promise.resolve("clean");
    },
  );
  await run();
  assert.equal(sent, false);
  assert.deepEqual(statusCalls(calls), [verdictBody("rejected")]);
});

Deno.test("a scanner that fails leaves the row pending and answers 502", async () => {
  const { calls, run } = scanWith(
    { [READ]: new Response(Uint8Array.from(PDF)) },
    () => Promise.reject(new Error("virus scan answered 503")),
  );
  assert.equal((await run()).status, 502);
  assert.deepEqual(statusCalls(calls), []);
});

Deno.test("cloudmersiveScan sends the file with the key and reads CleanResult", async () => {
  const seen: { url: string; key: string | null; file: FormDataEntryValue | null }[] = [];
  const fakeFetch = (verdict: unknown, status = 200): typeof fetch => (input, init) => {
    seen.push({
      url: String(input),
      key: new Headers(init?.headers).get("apikey"),
      file: (init?.body as FormData).get("inputFile"),
    });
    return Promise.resolve(new Response(JSON.stringify(verdict), { status }));
  };
  const file = new Blob([Uint8Array.from(PDF)], { type: "application/pdf" });
  assert.equal(await cloudmersiveScan("k1", fakeFetch({ CleanResult: true }))(file, "cv.pdf"), "clean");
  assert.equal(
    await cloudmersiveScan("k1", fakeFetch({ CleanResult: false, FoundViruses: [{}] }))(file, "cv.pdf"),
    "infected",
  );
  assert.equal(seen[0].url, "https://api.cloudmersive.com/virus/scan/file");
  assert.equal(seen[0].key, "k1");
  assert.equal((seen[0].file as File).name, "cv.pdf");
  await assert.rejects(cloudmersiveScan("k1", fakeFetch({}, 401))(file, "cv.pdf"));
  await assert.rejects(cloudmersiveScan("k1", fakeFetch({ nothing: 1 }))(file, "cv.pdf"));
  await cloudmersiveScan("k1", fakeFetch({ CleanResult: true }), "https://eu.example/")(file, "cv.pdf");
  assert.equal(seen.at(-1)?.url, "https://eu.example/virus/scan/file");
});
