import type { ModuleManifest } from "../../packages/module-sdk/src/index";

const manifest = {
  id: "taches",
  name: "Tâches",
  description: "Listes, tâches et suivi des actions à réaliser.",
  group: "Personnel",
  icon: "list-todo",
  order: 20,
  lifecycle: "placeholder",
  requiredCoreServices: [],
} satisfies ModuleManifest;

export default manifest;
