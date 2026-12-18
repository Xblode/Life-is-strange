import type { ModuleManifest } from "../../packages/module-sdk/src/index";

const manifest = {
  id: "projets",
  name: "Gestion de projets",
  description: "Organisation des projets, jalons et activités.",
  group: "Professionnel",
  icon: "briefcase-business",
  order: 10,
  lifecycle: "placeholder",
  requiredCoreServices: [],
} satisfies ModuleManifest;

export default manifest;
