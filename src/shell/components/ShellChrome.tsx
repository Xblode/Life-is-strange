import { useMemo, useState } from "react";
import {
  Activity,
  Bell,
  BookOpen,
  BriefcaseBusiness,
  ChevronDown,
  FileText,
  Folder,
  Grid2X2,
  HelpCircle,
  Landmark,
  LayoutDashboard,
  ListTodo,
  Menu,
  PanelRight,
  Search,
  Settings,
  ShieldCheck,
  UserRound,
  Workflow,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ModuleManifest } from "../../../packages/module-sdk/src/index";
import { MODULE_GROUPS } from "../registry/moduleRegistry";
import { WindowControls } from "./WindowControls";

const MODULE_ICONS: Record<string, LucideIcon> = {
  landmark: Landmark,
  "file-text": FileText,
  folder: Folder,
  "book-open": BookOpen,
  "list-todo": ListTodo,
  workflow: Workflow,
  "shield-check": ShieldCheck,
  "briefcase-business": BriefcaseBusiness,
  "user-round": UserRound,
};

interface TopbarProps {
  title: string;
  onOpenPalette: () => void;
  onToggleInspector: () => void;
  onToggleSidebar: () => void;
  onNotifications: () => void;
  onWindowError: (message: string) => void;
}

export function Topbar({
  title,
  onOpenPalette,
  onToggleInspector,
  onToggleSidebar,
  onNotifications,
  onWindowError,
}: TopbarProps) {
  return (
    <header className="topbar">
      <div className="brand-mark" aria-hidden="true">LS</div>
      <strong className="brand-name">Life is Strange</strong>
      <span className="environment-tag">LOCAL</span>
      <span className="topbar-context">{title}</span>
      <div className="topbar-spacer" data-tauri-drag-region />
      <button className="icon-button search-trigger" type="button" onClick={onOpenPalette} aria-label="Ouvrir la recherche globale" title="Recherche globale (Ctrl K)">
        <Search size={17} />
        <span>Rechercher</span>
        <kbd>Ctrl K</kbd>
      </button>
      <button className="icon-button" type="button" onClick={onNotifications} aria-label="Notifications" title="Notifications">
        <Bell size={17} />
      </button>
      <button className="icon-button" type="button" onClick={onToggleInspector} aria-label="Afficher ou masquer l'inspecteur" title="Inspecteur">
        <PanelRight size={17} />
      </button>
      <button className="icon-button mobile-menu-trigger" type="button" onClick={onToggleSidebar} aria-label="Afficher ou masquer la navigation" title="Navigation">
        <Menu size={17} />
      </button>
      <WindowControls onError={onWindowError} />
    </header>
  );
}

interface RailProps {
  page: string;
  onNavigate: (page: string) => void;
  onHelp: () => void;
}

export function Rail({ page, onNavigate, onHelp }: RailProps) {
  return (
    <aside className="rail" aria-label="Navigation primaire">
      <button className={page === "dashboard" ? "rail-button active" : "rail-button"} type="button" onClick={() => onNavigate("dashboard")} aria-label="Vue d'ensemble" title="Vue d'ensemble">
        <Grid2X2 size={18} />
      </button>
      <div className="rail-spacer" />
      <button className={page === "settings" ? "rail-button active" : "rail-button"} type="button" onClick={() => onNavigate("settings")} aria-label="Settings" title="Settings">
        <Settings size={18} />
      </button>
      <button className={page === "maintenance" ? "rail-button active" : "rail-button"} type="button" onClick={() => onNavigate("maintenance")} aria-label="Maintenance" title="Maintenance">
        <Activity size={18} />
      </button>
      <button className="rail-button" type="button" onClick={onHelp} aria-label="À propos" title="À propos">
        <HelpCircle size={18} />
      </button>
      <div className="rail-avatar" aria-hidden="true">L</div>
    </aside>
  );
}

interface SidebarProps {
  page: string;
  modules: readonly ModuleManifest[];
  onNavigate: (page: string) => void;
  onClose: () => void;
}

export function Sidebar({ page, modules, onNavigate, onClose }: SidebarProps) {
  const [query, setQuery] = useState("");
  const filteredModules = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("fr");
    if (!normalized) return modules;
    return modules.filter((module) =>
      (module.name + " " + module.description).toLocaleLowerCase("fr").includes(normalized),
    );
  }, [modules, query]);

  const navigate = (id: string) => {
    onNavigate(id);
    onClose();
  };

  return (
    <nav className="sidebar" aria-label="Navigation des modules">
      <div className="workspace-switcher">
        <span className="sidebar-eyebrow">ESPACE DE TRAVAIL</span>
        <div className="workspace-button">
          <span className="workspace-avatar">L</span>
          <span><strong>Mon espace</strong><small>Personnel & professionnel</small></span>
          <ChevronDown size={15} />
        </div>
      </div>

      <div className="sidebar-primary">
        <button className={page === "dashboard" ? "nav-item active" : "nav-item"} type="button" onClick={() => navigate("dashboard")}>
          <LayoutDashboard size={16} /> Vue d'ensemble
        </button>
      </div>

      <div className="sidebar-section-heading">
        <span>MODULES</span>
        <span className="module-count">{modules.length}</span>
      </div>
      <label className="module-search">
        <Search size={14} />
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Filtrer les modules" aria-label="Filtrer les modules" />
        {query ? <button type="button" onClick={() => setQuery("")} aria-label="Effacer le filtre"><X size={13} /></button> : null}
      </label>

      <div className="module-groups">
        {MODULE_GROUPS.map((group) => {
          const groupModules = filteredModules.filter((module) => module.group === group);
          if (groupModules.length === 0) return null;
          return (
            <section className="module-group" key={group}>
              <h2>{group}</h2>
              {groupModules.map((module) => {
                const Icon = MODULE_ICONS[module.icon] ?? Folder;
                return (
                  <button
                    className={page === module.id ? "nav-item active" : "nav-item"}
                    type="button"
                    key={module.id}
                    onClick={() => navigate(module.id)}
                    title={module.description}
                  >
                    <Icon size={16} />
                    <span>{module.name}</span>
                    <span className="nav-item-status" aria-label="Module à concevoir" />
                  </button>
                );
              })}
            </section>
          );
        })}
        {filteredModules.length === 0 ? <p className="sidebar-empty">Aucun module trouvé.</p> : null}
      </div>

      <div className="sidebar-footer">
        <button className={page === "profil" ? "nav-item active" : "nav-item"} type="button" onClick={() => navigate("profil")}><UserRound size={16} /> Profil</button>
        <button className={page === "settings" ? "nav-item active" : "nav-item"} type="button" onClick={() => navigate("settings")}><Settings size={16} /> Settings</button>
        <button className={page === "maintenance" ? "nav-item active" : "nav-item"} type="button" onClick={() => navigate("maintenance")}><Activity size={16} /> Maintenance</button>
      </div>
    </nav>
  );
}

interface InspectorProps {
  pageTitle: string;
  description: string;
  onClose: () => void;
}

export function Inspector({ pageTitle, description, onClose }: InspectorProps) {
  return (
    <aside className="inspector" aria-label="Inspecteur contextuel">
      <div className="inspector-header">
        <span>INSPECTEUR</span>
        <button className="icon-button" type="button" onClick={onClose} aria-label="Fermer l'inspecteur"><X size={15} /></button>
      </div>
      <div className="inspector-content">
        <div className="inspector-symbol"><PanelRight size={20} /></div>
        <span className="inspector-eyebrow">CONTEXTE ACTUEL</span>
        <strong>{pageTitle}</strong>
        <p>{description}</p>
        <div className="inspector-divider" />
        <small>Aucun élément n'est sélectionné.</small>
      </div>
    </aside>
  );
}

export function StatusBar() {
  return (
    <footer className="status-bar">
      <div className="status-indicator"><span className="status-dot offline" /> Core non connecté <span className="status-separator">·</span> Phase 1</div>
      <div className="status-shortcuts"><span><kbd>Ctrl K</kbd> Commandes</span><span className="status-separator">·</span><span>Local-first</span></div>
    </footer>
  );
}
