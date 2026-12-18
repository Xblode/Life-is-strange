export type ModuleGroup =
  | "Personnel & commun"
  | "Personnel"
  | "Professionnel"
  | "Outils";

export type ModuleLifecycle = "placeholder" | "ready" | "disabled";

export interface ModuleManifest {
  /** Stable machine identifier. Must match the module folder name. */
  readonly id: string;
  /** Human-readable name shown in navigation. */
  readonly name: string;
  readonly description: string;
  readonly group: ModuleGroup;
  /** lucide-react icon name mapped by the Shell icon registry. */
  readonly icon: string;
  readonly order: number;
  /** Explicitly documents that Phase 1 modules are placeholders. */
  readonly lifecycle: ModuleLifecycle;
  /** Core capabilities the module will require once the Core exists. */
  readonly requiredCoreServices: readonly string[];
}

export interface ModuleRegistryIssue {
  readonly moduleId: string;
  readonly message: string;
}