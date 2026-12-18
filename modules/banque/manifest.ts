import type { ModuleManifest } from "../../packages/module-sdk/src/index";

const manifest = {
  id: "banque",
  name: "Banque",
  description: "Comptes, mouvements et suivi des finances personnelles et professionnelles.",
  group: "Personnel & commun",
  icon: "landmark",
  order: 10,
  lifecycle: "placeholder",
  requiredCoreServices: [],
} satisfies ModuleManifest;

export default manifest;
