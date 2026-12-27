// ─────────────────────────────────────────────────────────────
//  SELECTED WORK: the featured projects and their detail pages.
//  Facts (stack, links, team, metrics) are shared between languages;
//  only the wording is translated.
//  Rule: write only facts you can defend in an interview.
//  Optional blocks (contribution, team, metrics) are hidden when empty.
// ─────────────────────────────────────────────────────────────
import type { Localized } from "@/i18n/config";

export type VisualKey = "extraction" | "dataPipeline" | "rag" | "can" | "attendify" | "odoo" | "logitrack" | "gradia";

// Public links shown as buttons on the card and the detail page (all open in a new tab).
//   demo     → a deployed, working web application
//   download → a GitHub Release page with the packaged application
export type ProjectLink = { kind: "demo" | "download"; href: string; label: Localized };

export type ProjectText = {
  title: string;
  summary: string;
  categories: string[];
  context: string;
  visualCaption: string;
  overview: string;
  problem: string;
  contribution?: string[]; // omitted when the individual part is not confirmed
  approach: string[];
  pipeline: string[];
  results: string[];
  lessons: string[];
};

export type Project = {
  slug: string;
  number: string;
  year: string;
  stack: string[];
  visual: VisualKey;
  visualsNote?: Localized; // replaces the default "schematic" note when the visual shows real screenshots
  github?: string; // undefined = code not public
  links?: ProjectLink[];
  keyResult?: { value: Localized; note: Localized }; // highlighted figure + its caveat
  kind: "internship" | "collaborative";
  team?: string[]; // only confirmed names
  supervisor?: string;
  metrics?: { label: Localized; value: string }[];
  text: Localized<ProjectText>;
};

export const projects: Project[] = [
  // ───────────────────────────── 01
  {
    slug: "cfihos-attribute-extraction",
    number: "01",
    year: "2026",
    stack: ["Python", "LangChain", "LangGraph", "LangSmith", "Gemini Vision", "RapidFuzz", "Sentence Transformers", "Excel", "JSON"],
    visual: "extraction",
    kind: "internship",
    text: {
      en: {
        title: "Industrial Document Digitalization & CFIHOS Mapping",
        summary:
          "Engineering data was locked in heterogeneous PDF and Excel documents. I digitalized this workflow with an AI-powered pipeline that extracts, cleans, standardizes and structures technical attributes, then maps them to CFIHOS, producing interoperable data for BIM and Digital Twin use cases.",
        categories: ["Digital Transformation", "Industrial AI", "Process Automation", "LLM"],
        context: "Internship at JESA · PIM Department",
        visualCaption: "Extraction pipeline, from documents to CFIHOS-mapped exports",
        overview:
          "During my internship in the Project Information Management department at JESA, I worked on automating the extraction of technical attributes from industrial documents and preparing them as structured, standardized data. Company documents and data are confidential and are not shown here.",
        problem:
          "Equipment attributes are spread across heterogeneous PDF and Excel documents. Collecting them by hand is slow, and the values rarely follow a common vocabulary. BIM and Digital Twin use cases need this data to be structured, standardized and interoperable, which is what the CFIHOS standard provides.",
        contribution: [
          "Built the document processing pipeline for PDF and Excel files.",
          "Implemented text-layer detection, with OCR / Vision (Gemini Vision) when a page has no usable text.",
          "Developed the cleaning, standardization and deduplication steps.",
          "Implemented CFIHOS mapping combining exact matching, fuzzy matching, semantic similarity and LLM validation.",
          "Added exports to Excel, JSON and a database, and an interface to monitor extraction and mapping results.",
        ],
        approach: [
          "Each document is checked for a usable text layer; scanned or image-based pages go through Gemini Vision.",
          "An LLM extracts candidate attributes and values into a structured format.",
          "Values are normalized (names, units, formats) and duplicates are removed.",
          "Mapping to CFIHOS goes from simple to costly: exact match, then RapidFuzz fuzzy match, then Sentence Transformers embeddings, with LLM validation for ambiguous cases.",
          "LangGraph orchestrates the steps and LangSmith traces each run for debugging and quality control.",
          "Every value keeps a reference to its source document for traceability.",
        ],
        pipeline: ["Unstructured documents", "Intelligent extraction", "Cleaning", "Standardization", "Structured engineering data", "CFIHOS mapping", "BIM / Digital Twin"],
        results: [
          "An end-to-end pipeline from raw industrial documents to CFIHOS-mapped, structured data.",
          "Exports to Excel, JSON and a database, ready for BIM and Digital Twin workflows.",
          "A monitoring interface to review extraction and mapping results.",
          // TODO (internal): add public-safe figures only if JESA allows it.
        ],
        lessons: [
          "Combining deterministic matching with LLMs is more reliable and cheaper than relying on an LLM alone.",
          "Traceability is a requirement when data feeds engineering decisions.",
          "Tracing tools like LangSmith make LLM pipelines much easier to debug and improve.",
        ],
      },
      fr: {
        title: "Digitalisation documentaire industrielle & mapping CFIHOS",
        summary:
          "Les données d’ingénierie étaient enfermées dans des documents PDF et Excel hétérogènes. J’ai digitalisé ce workflow avec un pipeline fondé sur l’IA qui extrait, nettoie, standardise et structure les attributs techniques, puis les aligne sur CFIHOS, pour produire des données interopérables au service du BIM et du jumeau numérique.",
        categories: ["Transformation Digitale", "IA industrielle", "Automatisation des processus", "LLM"],
        context: "Stage chez JESA · Département PIM",
        visualCaption: "Pipeline d’extraction, des documents aux exports alignés sur CFIHOS",
        overview:
          "Pendant mon stage au sein du département Project Information Management de JESA, j’ai travaillé sur l’automatisation de l’extraction d’attributs techniques à partir de documents industriels et sur leur structuration en données standardisées. Les documents et données de l’entreprise sont confidentiels et ne sont pas présentés ici.",
        problem:
          "Les attributs des équipements sont dispersés dans des documents PDF et Excel hétérogènes. Les relever à la main prend du temps et les valeurs suivent rarement un vocabulaire commun. Les usages BIM et jumeau numérique exigent des données structurées, standardisées et interopérables : c’est précisément le rôle du référentiel CFIHOS.",
        contribution: [
          "Développement du pipeline de traitement des fichiers PDF et Excel.",
          "Détection de la couche texte, avec recours à l’OCR / Vision (Gemini Vision) lorsqu’une page n’a pas de texte exploitable.",
          "Mise en place des étapes de nettoyage, de standardisation et de dédoublonnage.",
          "Mapping CFIHOS combinant correspondance exacte, correspondance approximative, similarité sémantique et validation par LLM.",
          "Exports vers Excel, JSON et une base de données, et interface de suivi des résultats d’extraction et de mapping.",
        ],
        approach: [
          "Chaque document est analysé pour vérifier sa couche texte ; les pages scannées ou en image passent par Gemini Vision.",
          "Un LLM extrait les attributs et leurs valeurs dans un format structuré.",
          "Les valeurs sont normalisées (libellés, unités, formats) et les doublons supprimés.",
          "Le mapping CFIHOS va du plus simple au plus coûteux : correspondance exacte, puis approximative avec RapidFuzz, puis par embeddings Sentence Transformers, avec validation par LLM des cas ambigus.",
          "LangGraph orchestre les étapes et LangSmith trace chaque exécution pour le débogage et le contrôle qualité.",
          "Chaque valeur conserve un lien vers son document source, pour la traçabilité.",
        ],
        pipeline: ["Documents non structurés", "Extraction intelligente", "Nettoyage", "Standardisation", "Données d’ingénierie structurées", "Mapping CFIHOS", "BIM / jumeau numérique"],
        results: [
          "Un pipeline de bout en bout, du document industriel brut aux données structurées alignées sur CFIHOS.",
          "Des exports Excel, JSON et base de données, prêts pour les workflows BIM et jumeau numérique.",
          "Une interface de suivi pour contrôler les résultats d’extraction et de mapping.",
        ],
        lessons: [
          "Associer des méthodes déterministes aux LLM est plus fiable et moins coûteux que de s’appuyer sur un LLM seul.",
          "La traçabilité est une exigence dès que les données alimentent des décisions d’ingénierie.",
          "Des outils de traçage comme LangSmith facilitent beaucoup le débogage et l’amélioration d’un pipeline LLM.",
        ],
      },
    },
  },
  // ───────────────────────────── 02
  {
    slug: "logitrack-ma",
    number: "02",
    year: "2026",
    stack: ["Python", "NumPy", "SciPy (SLSQP)", "OLS regression", "Next.js", "TypeScript", "Tailwind CSS", "Leaflet", "Vercel"],
    visual: "logitrack",
    links: [
      { kind: "demo", href: "https://logitrack-ma.vercel.app", label: { en: "Explore the logistics platform", fr: "Découvrir la plateforme logistique" } },
      { kind: "demo", href: "https://logitrack-optimizer.vercel.app", label: { en: "Try the marketing optimizer", fr: "Tester l’optimiseur marketing" } },
    ],
    keyResult: {
      value: { en: "+6.4% predicted commission revenue at constant budget", fr: "+6,4 % de revenu de commission prédit à budget constant" },
      note: {
        en: "Model prediction on simulated data (25,747 → 27,386 MAD per month for a 50,000 MAD budget), not an observed commercial result.",
        fr: "Prédiction d’un modèle sur données simulées (25 747 → 27 386 MAD par mois pour un budget de 50 000 MAD), pas un résultat commercial observé.",
      },
    },
    kind: "collaborative",
    text: {
      en: {
        title: "LogiTrack MA — Marketing Analytics & Logistics Platform",
        summary:
          "Academic project combining Data Science, Marketing Analytics and web development for a fictional Moroccan logistics marketplace (6% commission model). Revenue modeled with multiple regression and advertising saturation, then optimized under budget constraints. I built two interactive web apps: a logistics platform and a marketing decision-support tool.",
        categories: ["Marketing Analytics", "Data Science", "Mathematical Optimization", "Web Development"],
        context: "Academic team project · Marketing Analytics",
        visualCaption: "Screenshots of the two deployed apps: logistics platform (home, simulated GPS tracking) and budget optimizer (50,000 MAD result)",
        overview:
          "LogiTrack MA is a fictional Moroccan marketplace that connects shippers with transport providers and earns a 6% commission per transaction. The team project studied how to allocate the monthly marketing budget across five channels (SEO, Google Ads, Facebook Ads, Email, Influencer marketing), using simulated data: 5,000 customer journeys and 52 weeks of marketing data.",
        problem:
          "With a fixed budget of 50,000 MAD per month, which channel mix maximizes commission revenue, knowing that each channel’s returns diminish as spending grows?",
        contribution: [
          "Multiple linear regression (OLS) of weekly revenue on channel spending.",
          "Advertising saturation modeling with diminishing marginal returns (exponential response).",
          "Marketing budget optimization under constraints with Python and SciPy.",
          "Interpretation of the optimization results and recommendations.",
          "Development of the LogiTrack MA logistics marketplace prototype.",
          "Development of the marketing budget optimizer web application.",
        ],
        approach: [
          "Revenue modeled as b0 + Σ b_c · (1 − exp(−spend_c / k_c)), estimated by OLS on 52 weeks of simulated data.",
          "Budget maximized with scipy.optimize (SLSQP): total budget fixed, each channel kept between 50% and 150% of its initial level and below its saturation threshold.",
          "Optimizer app: Next.js interface calling a Python serverless function that runs the same model; any budget from 20,000 to 85,000 MAD can be simulated and compared with the initial allocation.",
          "Logistics platform: shipment request (departure, destination, goods, weight, date), simulated carrier offers with sorting, vehicle filter and side-by-side comparison, fastest vs cheapest route on a Leaflet map, simulated booking and payment, and simulated GPS tracking with an animated truck and delivery steps.",
          "Shipper and carrier spaces in the prototype: a carrier status update is reflected in the customer’s tracking page.",
        ],
        pipeline: ["Simulated data", "OLS + saturation model", "SLSQP optimization", "Decision-support web app"],
        results: [
          "The model recommends shifting budget toward Google Ads and Influencer marketing and reducing the other channels.",
          "Predicted monthly commission revenue rises from 25,747 MAD to 27,386 MAD (about +6.4%) with the same 50,000 MAD budget.",
          "These are model predictions on simulated data, not measured commercial results or proven causal effects.",
          "Two deployed web apps: an interactive marketplace prototype (simulated offers, payments and tracking) and the budget optimizer.",
        ],
        lessons: [
          "Diminishing returns change the answer: the best channel is not the one with the highest average return.",
          "Turning a notebook model into an app forces clear assumptions, bounds and input validation.",
        ],
      },
      fr: {
        title: "LogiTrack MA — Marketing Analytics & Logistics Platform",
        summary:
          "Projet académique combinant Data Science, Marketing Analytics et développement web. Modélisation des revenus par régression multiple, prise en compte de la saturation publicitaire et optimisation budgétaire sous contraintes. Développement de deux applications web interactives : une plateforme logistique et un outil d’aide à la décision marketing.",
        categories: ["Marketing Analytics", "Data Science", "Optimisation mathématique", "Développement web"],
        context: "Projet académique en équipe · Marketing Analytics",
        visualCaption: "Captures des deux applications déployées : plateforme logistique (accueil, suivi GPS simulé) et optimiseur budgétaire (résultat pour 50 000 MAD)",
        overview:
          "LogiTrack MA est une place de marché logistique marocaine fictive qui relie expéditeurs et transporteurs, rémunérée par une commission de 6 % sur chaque transaction. Le projet d’équipe étudie la répartition du budget marketing mensuel entre cinq canaux (SEO, Google Ads, Facebook Ads, e-mail, influence) à partir de données simulées : 5 000 parcours clients et 52 semaines de données marketing.",
        problem:
          "Avec un budget fixe de 50 000 MAD par mois, quelle répartition entre les canaux maximise le revenu de commission, sachant que le rendement de chaque canal diminue quand la dépense augmente ?",
        contribution: [
          "Régression linéaire multiple (MCO / OLS) du revenu hebdomadaire sur les dépenses par canal.",
          "Modélisation de la saturation publicitaire et des rendements marginaux décroissants (réponse exponentielle).",
          "Optimisation du budget marketing sous contraintes avec Python et SciPy.",
          "Interprétation des résultats d’optimisation et recommandations.",
          "Développement du prototype de plateforme logistique LogiTrack MA.",
          "Développement de l’application web d’optimisation du budget marketing.",
        ],
        approach: [
          "Revenu modélisé par b0 + Σ b_c · (1 − exp(−dépense_c / k_c)), estimé par MCO sur 52 semaines de données simulées.",
          "Maximisation avec scipy.optimize (SLSQP) : budget total fixé, chaque canal entre 50 % et 150 % de son niveau initial et sous son seuil de saturation.",
          "Application d’optimisation : interface Next.js appelant une fonction Python serverless qui exécute le même modèle ; tout budget de 20 000 à 85 000 MAD peut être simulé et comparé à la répartition initiale.",
          "Plateforme logistique : demande d’expédition (départ, destination, marchandise, poids, date), offres de transporteurs simulées avec tri, filtre par véhicule et comparaison côte à côte, trajet le plus rapide ou le plus économique sur carte Leaflet, réservation et paiement simulés, suivi GPS simulé avec camion animé et étapes de livraison.",
          "Espaces expéditeur et transporteur dans le prototype : une mise à jour du statut par le transporteur se répercute sur le suivi client.",
        ],
        pipeline: ["Données simulées", "Modèle MCO + saturation", "Optimisation SLSQP", "Application d’aide à la décision"],
        results: [
          "Le modèle recommande de réallouer le budget vers Google Ads et l’influence, et de réduire les autres canaux.",
          "Le revenu de commission mensuel prédit passe de 25 747 MAD à 27 386 MAD (environ +6,4 %) avec le même budget de 50 000 MAD.",
          "Il s’agit de prédictions d’un modèle sur données simulées, pas de résultats commerciaux mesurés ni d’effets causaux démontrés.",
          "Deux applications web déployées : un prototype interactif de place de marché (offres, paiements et suivi simulés) et l’optimiseur budgétaire.",
        ],
        lessons: [
          "Les rendements décroissants changent la réponse : le meilleur canal n’est pas celui qui a le meilleur rendement moyen.",
          "Transformer un modèle de notebook en application oblige à expliciter les hypothèses, les bornes et la validation des entrées.",
        ],
      },
    },
  },
  // ───────────────────────────── 03
  {
    slug: "gradia-progressive-delivery",
    number: "03",
    year: "2026",
    stack: ["Kubernetes", "Azure AKS", "Argo Rollouts", "Istio", "Prometheus", "Grafana", "Docker", "GitHub Actions", "FastAPI", "TypeScript", "React"],
    visual: "gradia",
    visualsNote: {
      en: "The images above are real screenshots of the dashboard connected to the AKS cluster.",
      fr: "Les images ci-dessus sont de vraies captures du dashboard relié au cluster AKS.",
    },
    github: "https://github.com/aya-haiti/gradia-progressive-delivery",
    links: [
      { kind: "demo", href: "https://gradia-progressive-delivery.vercel.app", label: { en: "Visit the project site", fr: "Voir le site du projet" } },
      { kind: "demo", href: "https://gradia-progressive-delivery.vercel.app/demo", label: { en: "Try the simulated demo", fr: "Tester la démo simulée" } },
    ],
    keyResult: {
      value: { en: "9 errors in 200 requests during the failure, 0 in 200 after the rollback", fr: "9 erreurs sur 200 requêtes pendant la panne, 0 sur 200 après le retour arrière" },
      note: {
        en: "Measured on the AKS cluster, with a deliberately faulty version receiving 20% of the traffic. The rollback was triggered manually.",
        fr: "Mesuré sur le cluster AKS, avec une version volontairement défectueuse recevant 20 % du trafic. Le retour arrière a été lancé manuellement.",
      },
    },
    kind: "collaborative",
    team: ["Aya Haiti", "Salma Nechda", "Hasnae Elballaoui"],
    text: {
      en: {
        title: "Gradia — Progressive Delivery on Kubernetes",
        summary:
          "Releasing a new version to everyone at once exposes every user to its bugs. Gradia sends it a small share of the traffic first, measures errors and latency, then moves forward or rolls back. Tested on a real Azure Kubernetes Service cluster with Canary and Blue/Green strategies.",
        categories: ["DevOps", "Cloud Computing", "Kubernetes"],
        context: "Academic team project · DevOps & Cloud Computing",
        visualCaption: "Dashboard connected to the AKS cluster: errors during the failure, rollback to V1, then no errors",
        overview:
          "Gradia is a three-person project that deploys two versions of an API on a two-node AKS cluster and controls how traffic moves from one to the other. A web dashboard shows the versions, traffic, errors and latency. The public demo is a simulation that runs in the browser, without a cluster.",
        problem:
          "How can a new version go to production while limiting the number of users affected if it is faulty, and keeping a stable version ready at all times?",
        contribution: [
          "Set up the AKS cluster with Argo Rollouts and Istio.",
          "Configured the Canary (5, 20, 50, 100%) and Blue/Green strategies.",
          "Ran the failure and rollback tests and measured the results.",
          "Set up the web dashboard used to follow and control deployments.",
        ],
        approach: [
          "Canary: Argo Rollouts changes the traffic weights and Istio distributes the requests between V1 and V2.",
          "Blue/Green: V2 starts next to V1 and is tested separately, then the switch is immediate.",
          "Prometheus analysis at 20% and 50% of the traffic: fewer than 1% errors and a p95 latency under 300 ms are required to continue.",
          "Dashboard actions on the real cluster require confirmation, and its Kubernetes permissions only allow changes to the two rollouts.",
        ],
        pipeline: ["GitHub Actions", "Docker Hub", "AKS cluster", "Argo Rollouts + Istio", "Prometheus analysis", "Promotion or rollback"],
        results: [
          "Healthy Canary: 0 errors in 400 requests across the four traffic steps.",
          "Faulty V2 at 20% of the traffic: 9 errors in 200 requests (4.5%), then 0 in 200 after the rollback.",
          "Blue/Green: 20 out of 20 responses came from the expected version, after the switch and after the rollback.",
        ],
        lessons: [
          "Traffic share and number of pods are two separate settings: Istio can send 5% of requests to a single pod.",
          "On a small sample, the measured share differs from the configured one: 11 requests out of 100 at the 5% step.",
        ],
      },
      fr: {
        title: "Gradia — Déploiement progressif sur Kubernetes",
        summary:
          "Publier une nouvelle version pour tout le monde d’un coup expose tous les utilisateurs à ses erreurs. Gradia lui envoie d’abord une petite partie du trafic, mesure les erreurs et la latence, puis avance ou revient en arrière. Projet testé sur un vrai cluster Azure Kubernetes Service, avec les stratégies Canary et Blue/Green.",
        categories: ["DevOps", "Cloud Computing", "Kubernetes"],
        context: "Projet académique en équipe · DevOps & Cloud Computing",
        visualCaption: "Dashboard relié au cluster AKS : erreurs pendant la panne, retour à V1, puis aucune erreur",
        overview:
          "Gradia est un projet réalisé à trois. Il déploie deux versions d’une API sur un cluster AKS de deux nœuds et contrôle le passage du trafic de l’une à l’autre. Un dashboard web affiche les versions, le trafic, les erreurs et la latence. La démo publique est une simulation qui tourne dans le navigateur, sans cluster.",
        problem:
          "Comment mettre une nouvelle version en production en limitant le nombre d’utilisateurs touchés si elle est défectueuse, tout en gardant une version stable toujours prête ?",
        contribution: [
          "Mise en place du cluster AKS avec Argo Rollouts et Istio.",
          "Configuration des stratégies Canary (5, 20, 50, 100 %) et Blue/Green.",
          "Essais de panne et de retour arrière, avec mesure des résultats.",
          "Mise en place du dashboard web de suivi et de pilotage des déploiements.",
        ],
        approach: [
          "Canary : Argo Rollouts change les poids du trafic et Istio répartit les requêtes entre V1 et V2.",
          "Blue/Green : V2 démarre à côté de V1 et se teste à part, puis la bascule est immédiate.",
          "Analyse Prometheus à 20 % et 50 % du trafic : il faut moins de 1 % d’erreurs et une latence p95 inférieure à 300 ms pour continuer.",
          "Sur le cluster réel, les actions du dashboard demandent une confirmation, et ses droits Kubernetes ne permettent de modifier que les deux Rollouts.",
        ],
        pipeline: ["GitHub Actions", "Docker Hub", "Cluster AKS", "Argo Rollouts + Istio", "Analyse Prometheus", "Promotion ou retour arrière"],
        results: [
          "Canary sain : 0 erreur sur 400 requêtes, sur les quatre paliers de trafic.",
          "V2 défectueuse à 20 % du trafic : 9 erreurs sur 200 requêtes (4,5 %), puis 0 sur 200 après le retour arrière.",
          "Blue/Green : 20 réponses sur 20 viennent de la version attendue, après la bascule comme après le retour.",
        ],
        lessons: [
          "La part de trafic et le nombre de pods sont deux réglages distincts : Istio peut envoyer 5 % des requêtes vers un seul pod.",
          "Sur un petit échantillon, la part mesurée s’écarte de la part configurée : 11 requêtes sur 100 au palier de 5 %.",
        ],
      },
    },
  },
  // ───────────────────────────── 04
  {
    slug: "odoo-medical-management",
    number: "04",
    year: "2024",
    stack: ["Odoo 16", "Python", "XML", "PostgreSQL", "Docker"],
    visual: "odoo",
    github: "https://github.com/aya-haiti/odoo-medical-management",
    kind: "collaborative",
    team: ["Aya Haiti", "Mohammed Oulhadej"],
    text: {
      en: {
        title: "Odoo Medical Management",
        summary:
          "A medical clinic’s daily workflow was spread across paper and spreadsheets. This Odoo 16 module digitalizes it end to end, from patients and appointments to consultations and prescriptions, with doctors and role-based access control.",
        categories: ["Digital Transformation", "ERP", "Business Process"],
        context: "Academic project",
        visualCaption: "Clinic workflow: patients → appointments → consultations → prescriptions",
        overview: "A custom Odoo 16 module that digitalizes the daily workflow of a medical clinic, turning a paper-based process into a structured ERP workflow, deployed with Docker.",
        problem: "Clinic records spread across paper and spreadsheets make scheduling and patient follow-up hard.",
        approach: [
          "Business models in Python for patients, doctors, appointments, consultations and prescriptions.",
          "Views and menus defined in XML.",
          "Role-based access control.",
          "PostgreSQL database, deployed with Docker.",
        ],
        pipeline: ["Patients", "Appointments", "Consultations", "Prescriptions"],
        results: ["A working clinic management module inside Odoo 16: one digital workflow from the first appointment to the prescription."],
        lessons: ["ERP customization is mostly about modeling the business process correctly."],
      },
      fr: {
        title: "Gestion médicale sous Odoo",
        summary:
          "Le fonctionnement quotidien d’un cabinet médical reposait sur le papier et des tableurs. Ce module Odoo 16 le digitalise de bout en bout, des patients et rendez-vous aux consultations et ordonnances, avec médecins et contrôle d’accès par rôle.",
        categories: ["Transformation Digitale", "ERP", "Processus métier"],
        context: "Projet académique",
        visualCaption: "Parcours du cabinet : patients → rendez-vous → consultations → ordonnances",
        overview: "Un module Odoo 16 sur mesure qui numérise le fonctionnement quotidien d’un cabinet médical, déployé avec Docker.",
        problem: "Des dossiers répartis entre papier et tableurs compliquent la planification et le suivi des patients.",
        approach: [
          "Modèles métier en Python pour les patients, médecins, rendez-vous, consultations et ordonnances.",
          "Vues et menus définis en XML.",
          "Contrôle d’accès par rôle.",
          "Base PostgreSQL, déploiement avec Docker.",
        ],
        pipeline: ["Patients", "Rendez-vous", "Consultations", "Ordonnances"],
        results: ["Un module de gestion de cabinet fonctionnel dans Odoo 16 : un seul workflow digital, du premier rendez-vous à l’ordonnance."],
        lessons: ["Personnaliser un ERP, c’est avant tout bien modéliser le processus métier."],
      },
    },
  },
  // ───────────────────────────── 05
  {
    slug: "software-engineering-rag-chatbot",
    number: "05",
    year: "2025",
    stack: ["Python", "PyTorch", "TensorFlow", "FLAN-T5", "LoRA", "FAISS", "BM25", "Hugging Face", "Gradio"],
    visual: "rag",
    github: "https://github.com/aya-haiti/software-engineering-rag-chatbot",
    kind: "collaborative",
    team: ["Aya Haiti", "Hasnae Elballaoui", "Salma Nechda", "Rim Mazgout"],
    supervisor: "Pr. Mohammed Cherradi",
    metrics: [
      { label: { en: "ROUGE-L", fr: "ROUGE-L" }, value: "0.6696" },
      { label: { en: "ROUGE-1", fr: "ROUGE-1" }, value: "0.6864" },
      { label: { en: "Semantic similarity", fr: "Similarité sémantique" }, value: "0.9449" },
    ],
    // TODO (internal): confirm which approach these scores belong to; add your individual contribution.
    text: {
      en: {
        title: "Software Engineering RAG Chatbot",
        summary:
          "Finding reliable answers in specialized software engineering knowledge is time-consuming. This chatbot gives intelligent access to that knowledge, comparing a Seq2Seq model, a fine-tuned FLAN-T5 and a hybrid RAG system (FAISS + BM25) that grounds answers in retrieved documents.",
        categories: ["Generative AI", "Intelligent Systems", "NLP"],
        context: "Academic project",
        visualCaption: "Three approaches compared, with the reported evaluation scores",
        overview:
          "A comparative study of three ways to build a chatbot that answers software engineering questions, with a bilingual French / English interface.",
        problem:
          "Generative models can produce fluent but wrong answers. The project measures how much grounding answers in retrieved documents improves quality compared with purely generative approaches.",
        approach: [
          "Baseline: Seq2Seq model with attention.",
          "FLAN-T5 fine-tuned with LoRA.",
          "Hybrid RAG: dense retrieval with FAISS combined with lexical retrieval with BM25, then generation with FLAN-T5.",
          "Evaluation with ROUGE and semantic similarity; Gradio interface in French and English.",
        ],
        pipeline: ["Question", "Hybrid retrieval (FAISS + BM25)", "Context", "FLAN-T5 generation", "Answer"],
        results: ["Retrieval grounding reduced hallucinations compared with purely generative answers."],
        lessons: [
          "Retrieval is an effective lever against hallucinations.",
          "Combining dense and lexical retrieval covers both meaning and exact technical terms.",
          "Comparing approaches on the same metrics makes trade-offs clear.",
        ],
      },
      fr: {
        title: "Chatbot RAG en génie logiciel",
        summary:
          "Trouver une réponse fiable dans un savoir spécialisé en génie logiciel prend du temps. Ce chatbot donne un accès intelligent à ce savoir, en comparant un modèle Seq2Seq, un FLAN-T5 affiné et un RAG hybride (FAISS + BM25) qui ancre les réponses dans des documents récupérés.",
        categories: ["IA générative", "Systèmes intelligents", "NLP"],
        context: "Projet académique",
        visualCaption: "Trois approches comparées et les scores d’évaluation obtenus",
        overview:
          "Une étude comparative de trois manières de construire un chatbot capable de répondre à des questions de génie logiciel, avec une interface bilingue français / anglais.",
        problem:
          "Les modèles génératifs peuvent produire des réponses fluides mais fausses. Le projet mesure ce qu’apporte l’ancrage des réponses dans des documents récupérés, par rapport à des approches purement génératives.",
        approach: [
          "Référence : modèle Seq2Seq avec attention.",
          "FLAN-T5 affiné avec LoRA.",
          "RAG hybride : recherche dense avec FAISS combinée à une recherche lexicale avec BM25, puis génération avec FLAN-T5.",
          "Évaluation par ROUGE et similarité sémantique ; interface Gradio en français et en anglais.",
        ],
        pipeline: ["Question", "Recherche hybride (FAISS + BM25)", "Contexte", "Génération FLAN-T5", "Réponse"],
        results: ["L’ancrage par la recherche documentaire a réduit les hallucinations par rapport aux réponses purement génératives."],
        lessons: [
          "La recherche documentaire est un levier efficace contre les hallucinations.",
          "Combiner recherche dense et lexicale couvre à la fois le sens et les termes techniques exacts.",
          "Comparer les approches sur les mêmes métriques rend les compromis lisibles.",
        ],
      },
    },
  },
  // ───────────────────────────── 06
  {
    slug: "job-intelligent-data-pipeline",
    number: "06",
    year: "2025",
    stack: ["Python", "Apache Airflow", "MinIO", "PostgreSQL", "Docker", "Power BI"],
    visual: "dataPipeline",
    github: "https://github.com/aya-haiti/job-intelligent-data-pipeline",
    links: [{ kind: "demo", href: "https://job-intelligent.vercel.app", label: { en: "Live demo", fr: "Démo en ligne" } }],
    kind: "collaborative",
    team: ["Aya Haiti", "Hasnae El Ballaoui"],
    text: {
      en: {
        title: "Job Intelligent Data Pipeline",
        summary:
          "Collecting job offers from several platforms by hand is slow and inconsistent. This pipeline automates collection, cleaning and standardization from four sources and serves a single structured dataset to analytics and a recommendation layer, orchestrated with Airflow on MinIO, PostgreSQL and Docker.",
        categories: ["Process Automation", "Data Engineering", "Intelligent Systems"],
        context: "Academic project",
        visualCaption: "From four job sources to a layered data lake, a warehouse and analytics",
        overview:
          "Job Intelligent collects job offers from several platforms, cleans and standardizes them, and stores them in a layered data lake and a data warehouse that feed analytics and a recommendation layer.",
        problem:
          "Job offers are scattered across platforms, each with its own format, fields and data quality. A recommendation platform needs one clean, consistent and queryable dataset.",
        contribution: [
          "Designed the multi-source ingestion pipeline (Kaggle, France Travail, Rekrute, Adzuna) with cleaning and standardization.",
          "Structured the data lake into Bronze, Silver, Archive and Gold layers, and the PostgreSQL warehouse as a star schema.",
        ],
        approach: [
          "Airflow DAGs schedule ingestion from each source.",
          "Raw data lands in the Bronze layer in MinIO; cleaned and standardized data moves to Silver; ready-to-use data to Gold. An Archive layer keeps history.",
          "Gold data is loaded into a PostgreSQL star schema.",
          "Power BI dashboards and the recommendation layer sit on top of the warehouse.",
          "The whole stack runs in Docker.",
        ],
        pipeline: ["Sources", "Airflow", "MinIO", "PostgreSQL", "Power BI / recommendation"],
        results: [
          "A reproducible pipeline from four sources to a star-schema warehouse.",
          "Separate data lake layers that make reprocessing and auditing simple.",
          "Dashboards for exploring the job market data.",
        ],
        lessons: [
          "Layered storage lets you fix a transformation and reprocess without collecting the data again.",
          "Orchestration makes failures visible and retries simple.",
          "Each source needs its own schema mapping before data can be merged.",
        ],
      },
      fr: {
        title: "Pipeline de données Job Intelligent",
        summary:
          "Collecter à la main des offres d’emploi sur plusieurs plateformes est lent et peu cohérent. Ce pipeline automatise la collecte, le nettoyage et la standardisation depuis quatre sources et fournit un jeu de données structuré unique à l’analyse et à une couche de recommandation, orchestré avec Airflow sur MinIO, PostgreSQL et Docker.",
        categories: ["Automatisation des processus", "Data Engineering", "Systèmes intelligents"],
        context: "Projet académique",
        visualCaption: "De quatre sources d’offres à un data lake en couches, un entrepôt et des analyses",
        overview:
          "Job Intelligent collecte des offres d’emploi sur plusieurs plateformes, les nettoie, les standardise et les stocke dans un data lake en couches et un entrepôt de données qui alimentent l’analyse et une couche de recommandation.",
        problem:
          "Les offres d’emploi sont dispersées sur plusieurs plateformes, chacune avec son format, ses champs et sa qualité de données. Une plateforme de recommandation a besoin d’un jeu de données unique, propre, cohérent et interrogeable.",
        contribution: [
          "Conception du pipeline d’ingestion multi-sources (Kaggle, France Travail, Rekrute, Adzuna), avec nettoyage et standardisation.",
          "Structuration du data lake en couches Bronze, Silver, Archive et Gold, et de l’entrepôt PostgreSQL en schéma en étoile.",
        ],
        approach: [
          "Des DAG Airflow planifient l’ingestion de chaque source.",
          "Les données brutes arrivent dans la couche Bronze de MinIO ; nettoyées et standardisées, elles passent en Silver, puis en Gold une fois prêtes à l’emploi. Une couche Archive conserve l’historique.",
          "Les données Gold sont chargées dans un schéma en étoile PostgreSQL.",
          "Les tableaux de bord Power BI et la couche de recommandation s’appuient sur l’entrepôt.",
          "L’ensemble tourne sous Docker.",
        ],
        pipeline: ["Sources", "Airflow", "MinIO", "PostgreSQL", "Power BI / recommandation"],
        results: [
          "Un pipeline reproductible, de quatre sources jusqu’à un entrepôt en étoile.",
          "Des couches de data lake séparées qui simplifient le retraitement et l’audit.",
          "Des tableaux de bord pour explorer les données du marché de l’emploi.",
        ],
        lessons: [
          "Un stockage en couches permet de corriger une transformation et de tout retraiter sans recollecter les données.",
          "L’orchestration rend les échecs visibles et les relances simples.",
          "Chaque source demande son propre alignement de schéma avant toute fusion.",
        ],
      },
    },
  },
  // ───────────────────────────── 07
  {
    slug: "attendify-face-recognition",
    number: "07",
    year: "2024",
    stack: ["Python", "OpenCV", "Dlib", "Haar Cascade", "MySQL", "Tkinter"],
    visual: "attendify",
    github: "https://github.com/aya-haiti/attendify-face-recognition",
    links: [
      { kind: "demo", href: "https://attendify-vert.vercel.app", label: { en: "Live web demo", fr: "Démo web en ligne" } },
      { kind: "download", href: "https://github.com/aya-haiti/attendify-face-recognition/releases/tag/v1.0.0", label: { en: "Desktop version", fr: "Version desktop" } },
    ],
    kind: "collaborative",
    team: ["Aya Haiti", "Zaynab Ait Addi", "Rim Mazgout", "Hasnae Elballaoui"],
    text: {
      en: {
        title: "Attendify, Face Recognition Attendance",
        summary: "Manual roll calls waste class time and are error-prone. Attendify automates this process with computer vision: faces are detected and recognized from a camera feed, and attendance is recorded automatically in a database.",
        categories: ["Process Automation", "Computer Vision", "AI"],
        context: "Academic project",
        visualCaption: "Recognition interface and attendance dashboard (no real faces shown)",
        overview:
          "Attendify automates attendance: faces are detected in the camera feed, recognized, and presence is recorded in a database through a desktop interface.",
        problem: "Manual roll calls take time and are easy to get wrong.",
        approach: [
          "Face detection with a Haar Cascade (OpenCV).",
          "Face recognition with Dlib.",
          "Attendance stored in MySQL and displayed in a Tkinter interface.",
        ],
        pipeline: ["Camera", "Detection", "Recognition", "Attendance log"],
        results: ["Automatic attendance records without manual entry."],
        lessons: ["Biometric data needs careful handling; no real faces or personal data are shown on this site."],
      },
      fr: {
        title: "Attendify, présence par reconnaissance faciale",
        summary: "L’appel manuel fait perdre du temps et génère des erreurs. Attendify automatise ce processus par la vision par ordinateur : les visages sont détectés et reconnus à partir d’une caméra et la présence est enregistrée automatiquement dans une base de données.",
        categories: ["Automatisation des processus", "Vision par ordinateur", "IA"],
        context: "Projet académique",
        visualCaption: "Interface de reconnaissance et tableau des présences (aucun vrai visage affiché)",
        overview:
          "Attendify automatise l’appel : les visages sont détectés dans le flux vidéo, reconnus, et la présence est enregistrée dans une base de données via une interface desktop.",
        problem: "L’appel manuel prend du temps et laisse place aux erreurs.",
        approach: [
          "Détection des visages avec une cascade de Haar (OpenCV).",
          "Reconnaissance faciale avec Dlib.",
          "Présences stockées dans MySQL et affichées dans une interface Tkinter.",
        ],
        pipeline: ["Caméra", "Détection", "Reconnaissance", "Registre de présence"],
        results: ["Des présences enregistrées automatiquement, sans saisie manuelle."],
        lessons: ["Les données biométriques demandent une grande prudence ; aucun vrai visage ni donnée personnelle n’est affiché sur ce site."],
      },
    },
  },
  // ───────────────────────────── 08
  {
    slug: "can-2025-prediction",
    number: "08",
    year: "2025",
    stack: ["Python", "Pandas", "NumPy", "scikit-learn", "Random Forest", "Matplotlib"],
    visual: "can",
    github: "https://github.com/aya-haiti/can-2025-prediction",
    links: [{ kind: "demo", href: "https://can-2025-prediction.vercel.app", label: { en: "Live demo", fr: "Démo en ligne" } }],
    kind: "collaborative",
    team: ["Aya Haiti", "Hasnae Elballaoui", "Mohammed Oulhadej", "Salma Nechda"],
    metrics: [{ label: { en: "Historical matches", fr: "Matchs historiques" }, value: "8,000+" }],
    text: {
      en: {
        title: "CAN 2025 Prediction",
        summary:
          "Machine learning pipeline that predicts the Africa Cup of Nations 2025 winner from historical football data and Monte Carlo simulation of the tournament.",
        categories: ["Machine Learning", "Decision Support"],
        context: "Academic project",
        visualCaption: "Match model feeding a simulated tournament",
        overview:
          "A model trained on historical international matches predicts match outcomes, then the full tournament is simulated many times to estimate each team’s chances.",
        problem:
          "A single match prediction says little about who wins a tournament: the bracket structure and chains of results matter.",
        approach: [
          "More than 8,000 historical matches as training data.",
          "Feature engineering on team form and history.",
          "Random Forest model for match outcome probabilities.",
          "Monte Carlo simulation of the whole tournament to estimate win probabilities.",
        ],
        pipeline: ["Historical data", "Features", "Random Forest", "Monte Carlo", "Probabilities"],
        results: ["Win probabilities for each team, derived from the simulated tournaments."],
        lessons: ["Simulation turns per-match probabilities into tournament-level insight."],
      },
      fr: {
        title: "Prédiction CAN 2025",
        summary:
          "Pipeline de machine learning qui prédit le vainqueur de la CAN 2025 à partir de données historiques de football et d’une simulation Monte-Carlo du tournoi.",
        categories: ["Machine Learning", "Aide à la décision"],
        context: "Projet académique",
        visualCaption: "Un modèle de match qui alimente un tournoi simulé",
        overview:
          "Un modèle entraîné sur l’historique des matchs internationaux prédit l’issue de chaque rencontre, puis le tournoi complet est simulé un grand nombre de fois pour estimer les chances de chaque équipe.",
        problem:
          "La prédiction d’un seul match dit peu de choses sur le vainqueur d’un tournoi : la structure du tableau et l’enchaînement des résultats comptent.",
        approach: [
          "Plus de 8 000 matchs historiques comme données d’entraînement.",
          "Feature engineering sur la forme et l’historique des équipes.",
          "Modèle Random Forest pour les probabilités de résultat de chaque match.",
          "Simulation Monte-Carlo du tournoi complet pour estimer les probabilités de victoire.",
        ],
        pipeline: ["Données historiques", "Features", "Random Forest", "Monte-Carlo", "Probabilités"],
        results: ["Des probabilités de victoire par équipe, issues des tournois simulés."],
        lessons: ["La simulation transforme des probabilités match par match en une lecture à l’échelle du tournoi."],
      },
    },
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
