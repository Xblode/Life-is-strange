import type { ModuleManifest } from "../../packages/module-sdk/src/index";

const manifest = {
  id: "notes",
  name: "Notes",
  description: "Notes personnelles, classement et recherche.",
  group: "Personnel",
  icon: "book-open",
  order: 10,
  lifecycle: "placeholder",
  requiredCoreServices: [],
} satisfies ModuleManifest;

export default manifest;
