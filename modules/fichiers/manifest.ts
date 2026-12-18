import type { ModuleManifest } from "../../packages/module-sdk/src/index";

const manifest = {
  id: "fichiers",
  name: "Gestion de fichiers",
  description: "Exploration des fichiers et organisation des emplacements locaux.",
  group: "Personnel & commun",
  icon: "folder",
  order: 30,
  lifecycle: "placeholder",
  requiredCoreServices: [],
} satisfies ModuleManifest;

export default manifest;
