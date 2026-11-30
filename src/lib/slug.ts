/** "IV & Peptide Therapy" → "iv-peptide-therapy", for in-page anchors. */
export function slug(text: string) {
  return text
    .toLowerCase()
    .replace(/&/g, " ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
