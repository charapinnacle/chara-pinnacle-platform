"use client";

import { FileArchive } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { EmptyState } from "@/components/feedback/empty-state";
import { ModalDialog } from "@/components/feedback/modal-dialog";
import { StatusBadge } from "@/components/feedback/status-badge";
import { useActionCall } from "@/components/feedback/use-action-call";
import { FormButton } from "@/components/forms/form-button";
import { Notice } from "@/components/forms/notice";
import { Card } from "@/components/layout/card";
import { downloadDataExport, requestDataExport } from "@/lib/actions/data-export";
import type { DataExport, DataExports } from "@/lib/dal/data-export";
import { exportStateLabel, exportStateTones, formatSize, notIncludedText } from "@/lib/data-export/presentation";
import { formatDate, formatDateTime } from "@/lib/i18n/format";
import { dataExportMessages } from "@/lib/i18n/messages/worker/data-export";
import { useLang } from "@/lib/i18n/use-lang";

// While an export is being prepared the page reads the state again, so the download appears without a reload; after a
// quarter of an hour it stops and leaves it to the email.
const REFRESH_MS = 5_000;
const REFRESH_LIMIT_MS = 15 * 60_000;

export function DataExportPanel({ exports, nextRequestAt }: DataExports) {
  const lang = useLang();
  const t = dataExportMessages(lang);
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [seen, setSeen] = useState(exports);
  const [announcement, setAnnouncement] = useState("");
  const request = useActionCall(t.couldNotRequest);
  const preparing = exports.some((item) => item.state === "preparing");

  // An export that was being prepared and is now ready is announced to screen readers.
  if (seen !== exports) {
    const waiting = new Set(seen.filter((item) => item.state === "preparing").map((item) => item.id));
    if (exports.some((item) => item.state === "ready" && waiting.has(item.id))) setAnnouncement(t.readyAnnouncement);
    setSeen(exports);
  }

  useEffect(() => {
    if (!preparing) return;
    const started = Date.now();
    const timer = window.setInterval(() => {
      if (Date.now() - started > REFRESH_LIMIT_MS) {
        window.clearInterval(timer);
        setStopped(true);
        return;
      }
      router.refresh();
    }, REFRESH_MS);
    return () => window.clearInterval(timer);
  }, [preparing, router]);

  function close() {
    setOpen(false);
  }

  return (
    <div className="grid gap-6">
      <p role="status" aria-live="polite" className="sr-only">
        {announcement}
      </p>
      <div className="grid gap-3">
        {preparing && stopped ? (
          <Notice tone="info" role="status">
            {t.takingAWhile}
          </Notice>
        ) : null}
        {nextRequestAt && !preparing ? (
          <Notice tone="info" role="status">
            {t.nextRequest(formatDateTime(nextRequestAt, lang))}
          </Notice>
        ) : null}
        <FormButton type="button" className="w-full sm:w-auto" onClick={() => setOpen(true)}>
          {t.title}
        </FormButton>
      </div>
      <ModalDialog open={open} onClose={close} title={t.confirmTitle}>
        <p className="text-body leading-relaxed">{t.confirmBody}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <FormButton type="button" variant="secondary" className="w-full" onClick={close}>
            {t.cancel}
          </FormButton>
          <FormButton
            type="button"
            busy={request.pending}
            onClick={() =>
              request.run(requestDataExport, t.preparingToast, () => {
                close();
                router.refresh();
              })
            }
          >
            {t.prepare}
          </FormButton>
        </div>
      </ModalDialog>
      <div className="grid gap-3">
        <h2 className="text-h3">{t.yourExports}</h2>
        {exports.length === 0 ? (
          <EmptyState icon={FileArchive} flat title={t.noExports} description={t.noExportsDescription} />
        ) : (
          <ul className="grid gap-3">
            {exports.map((item) => (
              <ExportRow key={item.id} item={item} />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function ExportRow({ item }: { item: DataExport }) {
  const lang = useLang();
  const t = dataExportMessages(lang);
  const download = useActionCall(t.couldNotDownload);
  return (
    <Card as="li" className="gap-2 sm:grid-cols-[1fr_auto] sm:items-center">
      <div className="grid gap-1">
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <StatusBadge status={exportStateTones[item.state]}>{exportStateLabel(item.state, lang)}</StatusBadge>
          <span className="text-small text-muted-foreground">{t.requestedOn(formatDate(item.requestedAt, lang))}</span>
        </p>
        {item.state === "ready" && item.expiresAt ? (
          <p className="text-small text-muted-foreground">
            {t.availableUntil(formatDateTime(item.expiresAt, lang))}
            {item.sizeBytes ? ` · ${formatSize(item.sizeBytes, lang)}` : ""}
            {item.filesLeftOut > 0 ? ` · ${notIncludedText(item.filesLeftOut, lang)}` : ""}
          </p>
        ) : item.state === "failed" ? (
          <p className="text-small text-muted-foreground">{t.failed}</p>
        ) : item.state === "preparing" ? (
          <p className="text-small text-muted-foreground">{t.willEmail}</p>
        ) : null}
      </div>
      {item.state === "ready" ? (
        <FormButton
          type="button"
          variant="secondary"
          className="w-full sm:w-auto"
          busy={download.pending}
          onClick={() =>
            download.run(async () => {
              const result = await downloadDataExport(item.id);
              if (result.url) window.location.assign(result.url);
              return result;
            }, t.downloadStarting)
          }
        >
          {t.download}
          <span className="sr-only"> {t.exportOf(formatDate(item.requestedAt, lang))}</span>
        </FormButton>
      ) : null}
    </Card>
  );
}
