import { LayoutDashboard } from "lucide-react";
import { EmptyState, PageHeader } from "../components/PagePrimitives";

export function DashboardPage() {
  return (
    <>
      <PageHeader
        eyebrow="ESPACE DE TRAVAIL"
        title="Vue d'ensemble"
        description="Un point d'entrée personnalisable pour vos activités."
      />
      <EmptyState
        icon={LayoutDashboard}
        title="Votre Dashboard commence ici"
        description="Les widgets seront ajoutés depuis un catalogue, puis organisés sur une grille redimensionnable. Cette fonctionnalité sera construite après la fondation du Shell."
      />
    </>
  );
}
