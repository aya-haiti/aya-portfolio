// OTHER REPOSITORIES: compact list under "Selected Work".
import type { Localized } from "@/i18n/config";

export type Repository = {
  number: string;
  title: string;
  stack: string[];
  github: string;
  collaborative?: boolean;
  text: Localized<{ summary: string; category: string }>;
};

export const repositories: Repository[] = [
  {
    number: "07",
    title: "Smart Home IoT Security",
    stack: ["Python", "MQTT", "Node-RED", "Docker", "TLS"],
    github: "https://github.com/aya-haiti/smart-home-iot-security",
    text: {
      en: {
        category: "IoT & Cybersecurity",
        summary: "Demonstrates MQTT vulnerabilities in a smart home and how to protect against them with TLS, authentication and ACLs.",
      },
      fr: {
        category: "IoT & Cybersécurité",
        summary: "Démonstration des vulnérabilités MQTT d’une maison connectée et des protections associées : TLS, authentification et ACL.",
      },
    },
  },
  {
    number: "08",
    title: "IoT Chatbot on Azure",
    stack: ["Python", "Azure", "Bot Framework"],
    github: "https://github.com/aya-haiti/iot-chatbot-azure",
    text: {
      en: {
        category: "IoT / Cloud",
        summary: "Chatbot built with Microsoft Bot Framework to control simulated connected devices, deployed on Azure App Service.",
      },
      fr: {
        category: "IoT / Cloud",
        summary: "Chatbot développé avec Microsoft Bot Framework pour piloter des objets connectés simulés, déployé sur Azure App Service.",
      },
    },
  },
  {
    number: "09",
    title: "Pomodoro Project Manager",
    stack: ["Python", "PySide6", "MySQL"],
    github: "https://github.com/aya-haiti/pomodoro-project-manager",
    text: {
      en: {
        category: "Desktop App",
        summary: "Desktop productivity app with multi-project tracking, statistics, notifications and MySQL persistence, built on an MVC structure.",
      },
      fr: {
        category: "Application desktop",
        summary: "Application de productivité avec suivi multi-projets, statistiques, notifications et persistance MySQL, organisée en MVC.",
      },
    },
  },
  {
    number: "10",
    title: "PFE Management System",
    stack: ["Java", "Database", "Web app"],
    github: "https://github.com/aya-haiti/pfe-management-system",
    collaborative: true,
    text: {
      en: {
        category: "Academic Management",
        summary: "Application for managing final-year projects, students, supervisors and PFE data. I took part as a team member.",
      },
      fr: {
        category: "Gestion académique",
        summary: "Application de gestion des projets de fin d’études, des étudiants, des encadrants et des données PFE. J’y ai participé en tant que membre de l’équipe.",
      },
    },
  },
  {
    number: "11",
    title: "Bank Management System",
    stack: ["C", "File handling"],
    github: "https://github.com/aya-haiti/bank-management-system-c",
    text: {
      en: {
        category: "Systems Programming",
        summary: "Console banking system in C with client, employee and administrator roles, transaction tracking and binary file persistence.",
      },
      fr: {
        category: "Programmation système",
        summary: "Système bancaire en console, écrit en C, avec rôles client, employé et administrateur, suivi des transactions et persistance en fichiers binaires.",
      },
    },
  },
];
