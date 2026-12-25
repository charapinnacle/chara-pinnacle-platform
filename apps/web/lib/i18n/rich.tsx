import { createElement, Fragment, type ReactNode } from "react";

// A translation with markup, such as "Read the <link>process</link>.": the text inside each tag goes through the function
// of that name, so the words around a link can move where the language wants them. Only the tags given are read.
// ponytail: no nesting and no attributes; a text that needs either is split into two messages.
export function rich(text: string, tags: Readonly<Record<string, (chunk: string) => ReactNode>>): ReactNode {
  const names = Object.keys(tags).join("|");
  const parts = text.split(new RegExp(`<(${names})>(.*?)</\\1>`, "gs"));
  const nodes: ReactNode[] = [];
  for (let index = 0; index < parts.length; index += 3) {
    if (parts[index]) nodes.push(parts[index]);
    const name = parts[index + 1];
    if (name) nodes.push(tags[name](parts[index + 2] ?? ""));
  }
  return createElement(Fragment, null, ...nodes);
}
