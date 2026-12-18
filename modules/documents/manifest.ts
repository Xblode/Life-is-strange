import type { ModuleManifest } from "../../packages/module-sdk/src/index";

const manifest = {
  id: "documents",
  name: "Documents & PDF",
  description: "Bibliothèque documentaire, aperçu PDF et outils de traitement.",
  group: "Personnel & commun",
  icon: "file-text",
  order: 20,
  lifecycle: "placeholder",
  requiredCoreServices: [],
} satisfies ModuleManifest;

export default manifest;
