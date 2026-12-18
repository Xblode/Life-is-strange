import { useEffect, useState } from "react";
import {
  Activity, BookOpen, BriefcaseBusiness, FileText, Folder, Grid2X2,
  Landmark, ListTodo, Search, Settings, ShieldCheck, UserRound, Workflow,
} from "lucide-react";
import { CommandPalette, type CommandItem } from "./components/CommandPalette";
import { Inspector, Rail, Sidebar, StatusBar, Topbar } from "./components/ShellChrome";
import { PageHeader } from "./components/PagePrimitives";
import { useShellPreferences } from "./hooks/useShellPreferences";
import { MODULES } from "./registry/moduleRegistry";
import { DashboardPage } from "./pages/DashboardPage";
import { MaintenancePage } from "./pages/MaintenancePage";
import { ModulePlaceholderPage, ProfilePage } from "./pages/PlaceholderPages";
import { SettingsPage } from "./pages/SettingsPage";

const CORE_PAGES: Record<string, { title: string; description: string }> = {
  dashboard: { title: "Vue d'ensemble", description: "Un point d'entrée personnalisable pour vos activités." },
  settings: { title: "Settings", description: "Préférences d'affichage et configuration du Shell." },
  maintenance: { title: "Maintenance", description: "État technique et diagnostic de l'application." },
  profil: { title: "Profil", description: "Informations personnelles et professionnelles centralisées." },
};

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toast, setToast] = useState("");
  const preferences = useShellPreferences();

  const activeModule = MODULES.find((module) => module.id === page);
  const pageTitle = activeModule?.name ?? CORE_PAGES[page]?.title ?? "Page introuvable";
  const pageDescription = activeModule?.description ?? CORE_PAGES[page]?.description ?? "Cette destination n'est pas enregistrée dans le Shell.";
  const notify = (message: string) => setToast(message);
  const isSmallScreen = () => window.matchMedia("(max-width: 760px)").matches;

  useEffect(() => {
    if (isSmallScreen() && preferences.sidebarVisible && preferences.inspectorVisible) {
      preferences.updatePreferences({ inspectorVisible: false });
    }
  }, []);

  const navigate = (destination: string) => {
    setPage(destination);
    if (window.matchMedia("(max-width: 760px)").matches) {
      preferences.updatePreferences({ sidebarVisible: false });
    }
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen(true);
      }
      if (event.key === "Escape") setPaletteOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(""), 2800);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const commandItems: CommandItem[] = [
    { id: "dashboard", label: "Ouvrir la vue d'ensemble", description: "Accéder au Dashboard", group: "Navigation", icon: Grid2X2, run: () => navigate("dashboard") },
    { id: "profile", label: "Ouvrir le profil", description: "Informations personnelles", group: "Navigation", icon: UserRound, run: () => navigate("profil") },
    { id: "settings", label: "Ouvrir Settings", description: "Préférences de l'application", group: "Navigation", icon: Settings, run: () => navigate("settings") },
    { id: "maintenance", label: "Ouvrir Maintenance", description: "État technique et diagnostic", group: "Navigation", icon: Activity, run: () => navigate("maintenance") },
    { id: "toggle-sidebar", label: "Afficher ou masquer la Sidebar", description: "Modifier la disposition", group: "Actions", icon: Folder, run: () => {
      const sidebarVisible = !preferences.sidebarVisible;
      preferences.updatePreferences(isSmallScreen() && sidebarVisible
        ? { sidebarVisible: true, inspectorVisible: false }
        : { sidebarVisible });
    } },
    { id: "toggle-inspector", label: "Afficher ou masquer l'Inspector", description: "Modifier la disposition", group: "Actions", icon: Search, run: () => {
      const inspectorVisible = !preferences.inspectorVisible;
      preferences.updatePreferences(isSmallScreen() && inspectorVisible
        ? { inspectorVisible: true, sidebarVisible: false }
        : { inspectorVisible });
    } },
    ...MODULES.map((module) => ({
      id: module.id,
      label: "Ouvrir " + module.name,
      description: module.description,
      group: "Modules",
      icon: module.id === "banque" ? Landmark
        : module.id === "documents" ? FileText
        : module.id === "notes" ? BookOpen
        : module.id === "taches" ? ListTodo
        : module.id === "projets" ? BriefcaseBusiness
        : module.id === "crm" ? UserRound
        : module.id === "administration" ? ShieldCheck
        : module.id === "automatisations" ? Workflow
        : Folder,
      run: () => navigate(module.id),
    })),
  ];

  const closeMobileSidebar = () => {
    if (isSmallScreen()) preferences.updatePreferences({ sidebarVisible: false });
  };

  const toggleSidebar = () => {
    const sidebarVisible = !preferences.sidebarVisible;
    preferences.updatePreferences(
      isSmallScreen() && sidebarVisible
        ? { sidebarVisible: true, inspectorVisible: false }
        : { sidebarVisible },
    );
  };

  const toggleInspector = () => {
    const inspectorVisible = !preferences.inspectorVisible;
    preferences.updatePreferences(
      isSmallScreen() && inspectorVisible
        ? { inspectorVisible: true, sidebarVisible: false }
        : { inspectorVisible },
    );
  };

  const renderPage = () => {
    if (page === "dashboard") return <DashboardPage />;
    if (page === "settings") {
      return (
        <SettingsPage
          modules={MODULES}
          theme={preferences.theme}
          density={preferences.density}
          sidebarVisible={preferences.sidebarVisible}
          inspectorVisible={preferences.inspectorVisible}
          onThemeChange={(theme) => preferences.updatePreferences({ theme })}
          onDensityChange={(density) => preferences.updatePreferences({ density })}
          onSidebarChange={(sidebarVisible) => preferences.updatePreferences(
            isSmallScreen() && sidebarVisible
              ? { sidebarVisible: true, inspectorVisible: false }
              : { sidebarVisible },
          )}
          onInspectorChange={(inspectorVisible) => preferences.updatePreferences(
            isSmallScreen() && inspectorVisible
              ? { inspectorVisible: true, sidebarVisible: false }
              : { inspectorVisible },
          )}
        />
      );
    }
    if (page === "maintenance") return <MaintenancePage onNotify={notify} />;
    if (page === "profil") return <ProfilePage />;
    if (activeModule) return <ModulePlaceholderPage module={activeModule} />;
    return (
      <>
        <PageHeader eyebrow="NAVIGATION" title="Page introuvable" description="La destination demandée ne figure pas dans le registre du Shell." />
        <p className="not-found-note">Utilisez la navigation latérale ou la palette de commandes pour ouvrir une page existante.</p>
      </>
    );
  };

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">Passer au contenu</a>
      <Topbar
        title={pageTitle}
        onOpenPalette={() => setPaletteOpen(true)}
        onToggleInspector={toggleInspector}
        onToggleSidebar={toggleSidebar}
        onNotifications={() => notify("Le centre de notifications sera connecté à un service dédié dans une phase ultérieure.")}
        onWindowError={notify}
      />
      <div className="shell-layout">
        <Rail
          page={page}
          onNavigate={navigate}
          onHelp={() => notify("Life is Strange — environnement local-first. Documentation : README.md.")}
        />
        {preferences.sidebarVisible ? (
          <>
            <button className="sidebar-backdrop" type="button" aria-label="Fermer la navigation" onClick={closeMobileSidebar} />
            <Sidebar page={page} modules={MODULES} onNavigate={navigate} onClose={closeMobileSidebar} />
          </>
        ) : null}
        <main className="main-panel" id="main-content" tabIndex={-1}>
          <div className="main-scroll">
            <div className="breadcrumb">
              <span>Mon espace</span>
              <span className="breadcrumb-separator">/</span>
              <strong>{pageTitle}</strong>
              <span className="breadcrumb-spacer" />
              <span className="breadcrumb-state">Phase 1 · Shell</span>
            </div>
            {renderPage()}
          </div>
        </main>
        {preferences.inspectorVisible ? (
          <Inspector pageTitle={pageTitle} description={pageDescription} onClose={() => preferences.updatePreferences({ inspectorVisible: false })} />
        ) : null}
      </div>
      <StatusBar />
      {paletteOpen ? <CommandPalette items={commandItems} onClose={() => setPaletteOpen(false)} /> : null}
      {toast ? <div className="toast-message" role="status" aria-live="polite">{toast}</div> : null}
    </div>
  );
}
