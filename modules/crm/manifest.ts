import type { ModuleManifest } from "../../packages/module-sdk/src/index";

const manifest = {
  id: "crm",
  name: "CRM & Auto-entreprise",
  description: "Clients, suivi commercial, devis et facturation.",
  group: "Professionnel",
  icon: "user-round",
  order: 20,
  lifecycle: "placeholder",
  requiredCoreServices: [],
} satisfies ModuleManifest;

export default manifest;
