/* Префикс для статических ассетов под basePath (GitHub Pages /slk-labs-v2).
   Next не переписывает URL внутри inline-style url(...) и CSS — поэтому делаем сами.
   Локально (без GH_PAGES) BASE пустой → пути /assets/... работают как есть. */
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const asset = (path: string) => `${BASE}${path}`;
