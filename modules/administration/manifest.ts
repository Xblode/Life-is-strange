import type { ModuleManifest } from "../../packages/module-sdk/src/index";

const manifest = {
  id: "administration",
  name: "Gestion administrative",
  description: "Dossiers, échéances et démarches administratives.",
  group: "Outils",
  icon: "shield-check",
  order: 20,
  lifecycle: "placeholder",
  requiredCoreServices: [],
} satisfies ModuleManifest;

export default manifest;
