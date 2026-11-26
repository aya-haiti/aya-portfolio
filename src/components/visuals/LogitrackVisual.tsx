import type { Lang } from "@/i18n/config";

// Real screenshots of the two deployed LogiTrack MA applications (captured from production).
const shots = {
  platform: "/projects/logitrack-marketplace-home.webp",
  tracking: "/projects/logitrack-marketplace-tracking.webp",
  optimizer: "/projects/logitrack-optimizer-results.webp",
};

export function LogitrackVisual({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  return (
    <div className="grid gap-3">
      <img
        src={shots.platform}
        width={1200}
        height={750}
        loading="lazy"
        decoding="async"
        alt={fr ? "Capture de la plateforme logistique LogiTrack MA : page d’accueil et formulaire d’expédition" : "LogiTrack MA logistics platform: home page and shipment form"}
        className="block h-auto w-full rounded-xl border border-line"
      />
      <div className="grid grid-cols-2 gap-3">
        <img
          src={shots.tracking}
          width={1200}
          height={750}
          loading="lazy"
          decoding="async"
          alt={fr ? "Suivi GPS simulé d’une expédition Casablanca – Marrakech" : "Simulated GPS tracking of a Casablanca – Marrakech shipment"}
          className="block h-auto w-full rounded-lg border border-line"
        />
        <img
          src={shots.optimizer}
          width={1200}
          height={750}
          loading="lazy"
          decoding="async"
          alt={fr ? "Optimiseur budgétaire : 27 386 MAD de commissions prédites pour 50 000 MAD (+6,37 %)" : "Budget optimizer: 27,386 MAD predicted commissions for 50,000 MAD (+6.37%)"}
          className="block h-auto w-full rounded-lg border border-line"
        />
      </div>
    </div>
  );
}
