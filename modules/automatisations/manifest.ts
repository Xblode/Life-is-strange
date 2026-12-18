import type { ModuleManifest } from "../../packages/module-sdk/src/index";

const manifest = {
  id: "automatisations",
  name: "Automatisations",
  description: "Déclencheurs, actions et scénarios automatisés.",
  group: "Outils",
  icon: "workflow",
  order: 10,
  lifecycle: "placeholder",
  requiredCoreServices: [],
} satisfies ModuleManifest;

export default manifest;
