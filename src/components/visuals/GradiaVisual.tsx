import type { Lang } from "@/i18n/config";

// Real frames of the dashboard connected to the AKS cluster (taken from the recorded demo, not from the simulation).
const shots = {
  failure: "/projects/gradia-canary-failure.webp",
  rollback: "/projects/gradia-canary-rollback.webp",
  after: "/projects/gradia-after-rollback.webp",
};

export function GradiaVisual({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  const img = (src: string, alt: string, radius: string) => (
    <img src={src} width={1200} height={675} loading="lazy" decoding="async" alt={alt} className={`block h-auto w-full ${radius} border border-line`} />
  );
  return (
    <div className="grid gap-3">
      {img(shots.failure, fr ? "Dashboard Gradia pendant la panne : 9 erreurs sur 200 requêtes, seuil de 1 % dépassé" : "Gradia dashboard during the failure: 9 errors in 200 requests, above the 1% threshold", "rounded-xl")}
      <div className="grid grid-cols-2 gap-3">
        {img(shots.rollback, fr ? "Déploiement Canary interrompu : 100 % du trafic revient sur V1" : "Canary deployment aborted: 100% of the traffic is back on V1", "rounded-lg")}
        {img(shots.after, fr ? "Après le retour arrière : 0 erreur sur 200 requêtes" : "After the rollback: 0 errors in 200 requests", "rounded-lg")}
      </div>
    </div>
  );
}
