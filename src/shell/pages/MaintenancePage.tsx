import { useState } from "react";
import { Activity, CheckCircle2, Copy, Database, Server, ShieldCheck } from "lucide-react";
import { PageHeader, SectionCard } from "../components/PagePrimitives";

interface MaintenancePageProps {
  onNotify: (message: string) => void;
}

export function MaintenancePage({ onNotify }: MaintenancePageProps) {
  const [copying, setCopying] = useState(false);

  const copyReport = async () => {
    setCopying(true);
    const report = [
      "Life is Strange — rapport de diagnostic Phase 1",
      "Frontend : shell chargé",
      "Core Rust : non implémenté",
      "Stockage métier : non initialisé",
      "Sauvegardes : non implémentées",
      "Mode : " + import.meta.env.MODE,
      "User agent : " + navigator.userAgent,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(report);
      onNotify("Rapport de diagnostic copié.");
    } catch {
      onNotify("Le presse-papiers n'est pas accessible dans cet environnement.");
    } finally {
      setCopying(false);
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="SANTÉ DE L'APPLICATION"
        title="Maintenance"
        description="État réel des composants techniques. Les contrôles métier seront ajoutés avec le Core."
        actions={<button className="button button-secondary" type="button" onClick={copyReport} disabled={copying}><Copy size={15} /> {copying ? "Copie…" : "Copier le rapport"}</button>}
      />
      <div className="maintenance-grid">
        <SectionCard title="État du système" description="Informations observables dans cette version.">
          <div className="health-row">
            <span className="health-icon success"><CheckCircle2 size={17} /></span>
            <span><strong>Shell frontend</strong><small>Chargé et affiché</small></span>
            <span className="health-state success-text">Actif</span>
          </div>
          <div className="health-row">
            <span className="health-icon pending"><Server size={17} /></span>
            <span><strong>Core Rust</strong><small>Serveur local non implémenté</small></span>
            <span className="health-state">À venir</span>
          </div>
          <div className="health-row">
            <span className="health-icon pending"><Database size={17} /></span>
            <span><strong>Stockage</strong><small>Bases SQLite non initialisées</small></span>
            <span className="health-state">À venir</span>
          </div>
          <div className="health-row">
            <span className="health-icon pending"><ShieldCheck size={17} /></span>
            <span><strong>Sauvegardes</strong><small>Service non implémenté</small></span>
            <span className="health-state">À venir</span>
          </div>
        </SectionCard>
        <SectionCard title="Diagnostic" description="Aucun faux contrôle de réparation n'est exposé à cette phase.">
          <div className="diagnostic-intro"><Activity size={20} /><p>Le rapport copie les informations de version et l'état de réalisation connu. Il ne contient pas de données de compte, de fichiers personnels ou de données bancaires.</p></div>
          <button className="button button-secondary" type="button" onClick={copyReport}><Copy size={15} /> Copier le rapport complet</button>
        </SectionCard>
      </div>
    </>
  );
}
