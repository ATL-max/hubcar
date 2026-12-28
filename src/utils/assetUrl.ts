/**
 * Путь к файлу из папки public с учётом базового пути сборки.
 * На GitHub Pages сайт обычно открывается в подпапке (/имя-репозитория/),
 * а в корневом репозитории username.github.io или на своём домене — из корня (/).
 */
export function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL || "/";
  return `${base.replace(/\/?$/, "/")}${path.replace(/^\/+/, "")}`;
}
