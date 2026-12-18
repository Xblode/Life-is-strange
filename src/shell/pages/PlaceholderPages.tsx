import { UserRound, Workflow } from "lucide-react";
import type { ModuleManifest } from "../../../packages/module-sdk/src/index";
import { EmptyState, PageHeader } from "../components/PagePrimitives";

export function ProfilePage() {
  return (
    <>
      <PageHeader eyebrow="ESPACE PERSONNEL" title="Profil" description="Informations personnelles et professionnelles centralisées." />
      <EmptyState icon={UserRound} title="Profil non configuré" description="Aucune information personnelle n'est collectée ou stockée pendant la Phase 1." />
    </>
  );
}

export function ModulePlaceholderPage({ module }: { module: ModuleManifest }) {
  return (
    <>
      <PageHeader eyebrow={module.group.toLocaleUpperCase("fr")} title={module.name} description={module.description} />
      <EmptyState icon={Workflow} title="Module non implémenté" description="Le module est découvert dans le registre et sa navigation est prête. Son interface et ses fonctionnalités seront définies dans les phases suivantes." />
    </>
  );
}
