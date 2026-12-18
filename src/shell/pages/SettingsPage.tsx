import type { ModuleManifest } from "../../../packages/module-sdk/src/index";
import type { ShellDensity, ShellTheme } from "../hooks/useShellPreferences";
import { SectionCard, PageHeader } from "../components/PagePrimitives";

interface SettingsPageProps {
  modules: readonly ModuleManifest[];
  theme: ShellTheme;
  density: ShellDensity;
  sidebarVisible: boolean;
  inspectorVisible: boolean;
  onThemeChange: (theme: ShellTheme) => void;
  onDensityChange: (density: ShellDensity) => void;
  onSidebarChange: (visible: boolean) => void;
  onInspectorChange: (visible: boolean) => void;
}

export function SettingsPage({
  modules,
  theme,
  density,
  sidebarVisible,
  inspectorVisible,
  onThemeChange,
  onDensityChange,
  onSidebarChange,
  onInspectorChange,
}: SettingsPageProps) {
  return (
    <>
      <PageHeader eyebrow="APPLICATION" title="Settings" description="Préférences d'affichage et configuration du Shell." />
      <div className="settings-grid">
        <SectionCard title="Apparence" description="Ces préférences sont enregistrées localement sur cet appareil.">
          <label className="setting-row">
            <span><strong>Thème</strong><small>Palette de couleurs de l'application</small></span>
            <select value={theme} onChange={(event) => onThemeChange(event.target.value as ShellTheme)}>
              <option value="dark">Sombre</option>
              <option value="light">Clair</option>
            </select>
          </label>
          <label className="setting-row">
            <span><strong>Densité</strong><small>Espacement des éléments de navigation</small></span>
            <select value={density} onChange={(event) => onDensityChange(event.target.value as ShellDensity)}>
              <option value="comfortable">Confortable</option>
              <option value="compact">Compacte</option>
            </select>
          </label>
        </SectionCard>

        <SectionCard title="Disposition" description="Afficher ou masquer les panneaux persistants.">
          <label className="setting-row">
            <span><strong>Sidebar</strong><small>Navigation secondaire des modules</small></span>
            <input className="setting-checkbox" type="checkbox" checked={sidebarVisible} onChange={(event) => onSidebarChange(event.target.checked)} />
          </label>
          <label className="setting-row">
            <span><strong>Inspector</strong><small>Panneau contextuel latéral</small></span>
            <input className="setting-checkbox" type="checkbox" checked={inspectorVisible} onChange={(event) => onInspectorChange(event.target.checked)} />
          </label>
        </SectionCard>

        <SectionCard title={`Modules présents · ${modules.length}`} description="Registre découvert au build depuis les manifestes des dossiers modules/.">
          <div className="module-status-list">
            {modules.map((module) => (
              <div className="module-status-row" key={module.id}>
                <span><strong>{module.name}</strong><small>{module.description}</small></span>
                <span className="status-pill">À concevoir</span>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Données et stockage" description="Les emplacements seront configurables lorsque le Core local sera disponible.">
          <div className="notice-row">
            <span className="notice-dot" />
            <p>Aucun dossier de données n'est créé ou déplacé pendant la Phase 1. Aucune donnée personnelle n'est enregistrée par ces réglages.</p>
          </div>
        </SectionCard>
      </div>
    </>
  );
}
