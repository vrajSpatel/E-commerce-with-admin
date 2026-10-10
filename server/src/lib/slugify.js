// Turns a name into a URL-friendly id: "Retro '87 Suede" -> "retro-87-suede"
export function slugify(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-") // anything that isn't a letter or digit becomes "-"
    .replace(/^-+|-+$/g, ""); // no dashes at the start or end
}
