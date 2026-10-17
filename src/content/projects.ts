// ─────────────────────────────────────────────────────────────
//  SELECTED WORK: the 6 featured projects and their detail pages.
//  Facts (stack, links, team, metrics) are shared between languages;
//  only the wording is translated.
//  Rule: write only facts you can defend in an interview.
//  Optional blocks (contribution, team, metrics) are hidden when empty.
// ─────────────────────────────────────────────────────────────
import type { Localized } from "@/i18n/config";

export type VisualKey = "extraction" | "dataPipeline" | "rag" | "can" | "attendify" | "odoo";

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
  github?: string; // undefined = code not public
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
        title: "Intelligent Attribute Extraction & CFIHOS Mapping",
        summary:
          "AI-powered pipeline that extracts technical attributes from industrial PDF and Excel documents, cleans and standardizes them, maps them to CFIHOS and exports structured data for BIM and Digital Twin use cases.",
        categories: ["AI", "Data Engineering", "LLM", "Digital Transformation"],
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
        pipeline: ["Documents", "Extraction", "Cleaning", "Standardization", "CFIHOS mapping", "Export"],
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
        title: "Extraction intelligente d’attributs & mapping CFIHOS",
        summary:
          "Pipeline d’IA qui extrait les attributs techniques de documents industriels PDF et Excel, les nettoie et les standardise, les rattache au référentiel CFIHOS et produit des données structurées pour des usages BIM et jumeau numérique.",
        categories: ["IA", "Data Engineering", "LLM", "Transformation Digitale"],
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
        pipeline: ["Documents", "Extraction", "Nettoyage", "Standardisation", "Mapping CFIHOS", "Export"],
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
    slug: "job-intelligent-data-pipeline",
    number: "02",
    year: "2025",
    stack: ["Python", "Apache Airflow", "MinIO", "PostgreSQL", "Docker", "Power BI"],
    visual: "dataPipeline",
    github: "https://github.com/aya-haiti/job-intelligent-data-pipeline",
    kind: "collaborative",
    team: ["Aya Haiti", "Hasnae El Ballaoui"],
    text: {
      en: {
        title: "Job Intelligent Data Pipeline",
        summary:
          "Multi-source data ingestion pipeline for an intelligent job recommendation platform, orchestrated with Airflow and built on MinIO, PostgreSQL, Docker and Power BI.",
        categories: ["Data Engineering", "ETL", "Analytics"],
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
          "Pipeline d’ingestion multi-sources pour une plateforme intelligente de recommandation d’offres d’emploi, orchestré avec Airflow et construit sur MinIO, PostgreSQL, Docker et Power BI.",
        categories: ["Data Engineering", "ETL", "Analytique"],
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
  // ───────────────────────────── 03
  {
    slug: "software-engineering-rag-chatbot",
    number: "03",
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
          "Question-answering chatbot for software engineering that compares a Seq2Seq model, a fine-tuned FLAN-T5 and a hybrid RAG system using FAISS and BM25.",
        categories: ["AI", "LLMs", "NLP"],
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
          "Chatbot de questions-réponses en génie logiciel qui compare un modèle Seq2Seq, un FLAN-T5 affiné et un système RAG hybride reposant sur FAISS et BM25.",
        categories: ["IA", "LLM", "NLP"],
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
  // ───────────────────────────── 04
  {
    slug: "can-2025-prediction",
    number: "04",
    year: "2025",
    stack: ["Python", "Pandas", "NumPy", "scikit-learn", "Random Forest", "Matplotlib"],
    visual: "can",
    github: "https://github.com/aya-haiti/can-2025-prediction",
    kind: "collaborative",
    team: ["Aya Haiti", "Hasnae Elballaoui", "Mohammed Oulhadej", "Salma Nechda"],
    metrics: [{ label: { en: "Historical matches", fr: "Matchs historiques" }, value: "8,000+" }],
    text: {
      en: {
        title: "CAN 2025 Prediction",
        summary:
          "Machine learning pipeline that predicts the Africa Cup of Nations 2025 winner from historical football data and Monte Carlo simulation of the tournament.",
        categories: ["Machine Learning", "Analytics"],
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
        categories: ["Machine Learning", "Analytique"],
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
  // ───────────────────────────── 05
  {
    slug: "attendify-face-recognition",
    number: "05",
    year: "2024",
    stack: ["Python", "OpenCV", "Dlib", "Haar Cascade", "MySQL", "Tkinter"],
    visual: "attendify",
    github: "https://github.com/aya-haiti/attendify-face-recognition",
    kind: "collaborative",
    team: ["Aya Haiti", "Zaynab Ait Addi", "Rim Mazgout", "Hasnae Elballaoui"],
    text: {
      en: {
        title: "Attendify, Face Recognition Attendance",
        summary: "Attendance system that recognizes faces from a camera feed and records presence automatically.",
        categories: ["Computer Vision", "AI"],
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
        summary: "Système de gestion des présences qui reconnaît les visages à partir d’une caméra et enregistre la présence automatiquement.",
        categories: ["Vision par ordinateur", "IA"],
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
  // ───────────────────────────── 06
  {
    slug: "odoo-medical-management",
    number: "06",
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
          "Odoo 16 module for running a medical clinic: patients, appointments, consultations and prescriptions, with doctors and role-based access control.",
        categories: ["Digital Transformation", "ERP", "Software Engineering"],
        context: "Academic project",
        visualCaption: "Clinic workflow: patients → appointments → consultations → prescriptions",
        overview: "A custom Odoo 16 module that digitizes the daily workflow of a medical clinic, deployed with Docker.",
        problem: "Clinic records spread across paper and spreadsheets make scheduling and patient follow-up hard.",
        approach: [
          "Business models in Python for patients, doctors, appointments, consultations and prescriptions.",
          "Views and menus defined in XML.",
          "Role-based access control.",
          "PostgreSQL database, deployed with Docker.",
        ],
        pipeline: ["Patients", "Appointments", "Consultations", "Prescriptions"],
        results: ["A working clinic management module inside Odoo 16."],
        lessons: ["ERP customization is mostly about modeling the business process correctly."],
      },
      fr: {
        title: "Gestion médicale sous Odoo",
        summary:
          "Module Odoo 16 de gestion d’un cabinet médical : patients, rendez-vous, consultations et ordonnances, avec médecins et contrôle d’accès par rôle.",
        categories: ["Transformation Digitale", "ERP", "Génie logiciel"],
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
        results: ["Un module de gestion de cabinet fonctionnel dans Odoo 16."],
        lessons: ["Personnaliser un ERP, c’est avant tout bien modéliser le processus métier."],
      },
    },
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
