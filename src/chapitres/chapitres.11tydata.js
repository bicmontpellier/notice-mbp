// L'adresse d'un chapitre est le nom de son fichier : products.md -> /products/
export default {
  layout: "layouts/chapitre.njk",
  tags: [],
  templateEngineOverride: "md",
  permalink: (data) => `/${data.page.fileSlug}/`,
};
