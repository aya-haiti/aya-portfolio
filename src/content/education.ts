// EDUCATION & VOLUNTEERING
import type { Localized } from "@/i18n/config";

export const education: {
  school: string;
  period: string;
  text: Localized<{ place: string; degree: string; status?: string; coursework?: string[] }>;
}[] = [
  {
    school: "ENSA Al Hoceima (ENSAH)",
    period: "2022 – 2027",
    text: {
      en: {
        place: "Al Hoceima, Morocco",
        degree: "Engineering Degree, Digital Transformation & Artificial Intelligence",
        status: "Final-year engineering student",
        coursework: ["Artificial Intelligence", "Deep Learning", "Big Data", "Cybersecurity", "J2EE"],
      },
      fr: {
        place: "Al Hoceima, Maroc",
        degree: "Cycle ingénieur, Transformation Digitale & Intelligence Artificielle",
        status: "Élève ingénieure en dernière année",
        coursework: ["Intelligence artificielle", "Deep Learning", "Big Data", "Cybersécurité", "J2EE"],
      },
    },
  },
  {
    school: "Lycée Al Joulane",
    period: "2022",
    text: {
      en: { place: "Mohammedia, Morocco", degree: "Baccalaureate in Mathematical Sciences" },
      fr: { place: "Mohammedia, Maroc", degree: "Baccalauréat Sciences Mathématiques" },
    },
  },
];

export const volunteering = {
  organization: "Arriaya pour Handicapé",
  // Public copy with personal details (ID number, date of birth, address) masked.
  // Remove the file from /public to hide the button.
  certificate: "/certificate-volunteering.pdf",
  text: {
    en: {
      role: "Volunteer",
      period: "Sep 2023 – Present",
      place: "Mohammedia, Morocco",
      contribution: "Social support volunteering within an association that works with people with disabilities.",
    },
    fr: {
      role: "Bénévole",
      period: "Sept. 2023 – Aujourd’hui",
      place: "Mohammedia, Maroc",
      contribution: "Bénévolat en accompagnement social au sein d’une association qui œuvre auprès des personnes en situation de handicap.",
    },
  } as Localized<{ role: string; period: string; place: string; contribution: string }>,
};
