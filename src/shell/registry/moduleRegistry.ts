import type { ModuleManifest } from "../../../packages/module-sdk/src/index";

const discovered = import.meta.glob<ModuleManifest>(
  "../../../modules/*/manifest.ts",
  { eager: true, import: "default" },
);

const manifests = Object.values(discovered);

const duplicateIds = manifests
  .map((manifest) => manifest.id)
  .filter((id, index, ids) => ids.indexOf(id) !== index);

if (duplicateIds.length > 0) {
  throw new Error("Duplicate module manifest id(s): " + [...new Set(duplicateIds)].join(", "));
}

export const MODULES: readonly ModuleManifest[] = manifests
  .filter((manifest) => manifest.id && manifest.name)
  .sort((left, right) => left.group.localeCompare(right.group) || left.order - right.order);

export const MODULE_GROUPS = [
  "Personnel & commun",
  "Personnel",
  "Professionnel",
  "Outils",
] as const;
