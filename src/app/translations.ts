import type { Language } from "./components/Navigation";
import type { Variant } from "./App";

export const variantLabels = {
  en: {
    festival: "Booker",
    institution: "Cultural Institution"
  },
  de: {
    festival: "Bucher",
    institution: "Kulturinstitution"
  }
};

export const translations = {
  en: {
    festival: {
      // Hero
      hero: {
        headline: "KNOW BEFORE YOU BOOK",
        subheadline: "Evidence-based insights to decide if an artist is worth booking — before you commit.",
        cta: "Sign up for Trace"
      },
      // Problem/Solution
      problem: {
        label: "THE CHALLENGE",
        title: "Booking decisions need evidence",
        description: "Without clear documentation of an artist's regional activity or public signals, programmers face internal pressure, reputational risk, and uncertainty in market fit.",
        items: [
          "Unclear market presence",
          "Undocumented controversy",
          "Internal review pressure",
          "Risk of reputation damage"
        ]
      },
      solution: {
        label: "THE SOLUTION",
        title: "Intelligence, not guesswork",
        description: "TRACE surfaces documented performances, public signals, and verified sources—so you can make confident, defensible booking decisions.",
        items: [
          { title: "Documented activity", desc: "Regional performances and market presence" },
          { title: "Public signals", desc: "Media coverage, statements, controversies" },
          { title: "Clear evidence", desc: "Source-backed findings, not opinions" }
        ]
      },
      // Features
      features: {
        title: "Built for confidence",
        items: [
          {
            title: "Market presence",
            description: "Documented performances and regional activity to assess fit and demand."
          },
          {
            title: "Public signal analysis",
            description: "Media coverage, statements, and controversies that could impact your decision."
          },
          {
            title: "Booking sensitivity",
            description: "Assessment based on regional activity and public signals to understand booking risk."
          }
        ]
      },
      // How It Works
      howItWorks: {
        title: "How it works",
        subtitle: "From input to defensible decision in minutes.",
        steps: [
          {
            number: "01",
            title: "Enter artist",
            description: "Search by name or paste a link (Spotify, Instagram, RA, Wikipedia)."
          },
          {
            number: "02",
            title: "Select what to review",
            description: "Choose a market to check regional activity or review public signals to understand sensitivity."
          },
          {
            number: "03",
            title: "Review evidence",
            description: "See documented performances, public signals, and verified sources."
          },
          {
            number: "04",
            title: "Make a decision",
            description: "Export a summary with clear evidence for booking decisions."
          }
        ]
      },
      // Trust
      trust: {
        title: "Trusted by programmers who can't afford mistakes"
      },
      // FAQ
      faq: {
        title: "Questions",
        items: [
          {
            question: "Is this secure?",
            answer: "TRACE processes publicly available information only. We don't collect personal data or require artist consent. All searches are private and not shared."
          },
          {
            question: "What if it doesn't work?",
            answer: "TRACE works best with artists who have documented public activity. If an artist has minimal online presence or no documented performances, the report will reflect that limitation."
          },
          {
            question: "How do I get started?",
            answer: "Enter an artist name in the search field above. You can also provide a link to their Spotify, Instagram, RA, or Wikipedia profile for more accurate results."
          }
        ]
      },
      // Final CTA
      finalCTA: {
        headline: "Make your next booking decision with confidence",
        subheadline: "Evidence-based intelligence for cultural programming.",
        copyright: "© 2026 TRACE. Intelligence for cultural programming."
      }
    },
    institution: {
      // Hero
      hero: {
        headline: "KNOW BEFORE YOU PROGRAM",
        subheadline: "Evidence-based insights for cultural programming with institutional clarity and accountability.",
        cta: "Sign up for Trace"
      },
      // Problem/Solution
      problem: {
        label: "THE CHALLENGE",
        title: "Programming requires institutional clarity",
        description: "Cultural institutions need documented evidence of an artist's public statements and community impact to ensure alignment with institutional values and mission.",
        items: [
          "Values alignment uncertainty",
          "Public accountability concerns",
          "Board and stakeholder pressure",
          "Institutional reputation risk"
        ]
      },
      solution: {
        label: "THE SOLUTION",
        title: "Evidence for cultural leadership",
        description: "TRACE surfaces documented public positioning, community impact, and verified sources—so you can program with institutional integrity and confidence.",
        items: [
          { title: "Public positioning", desc: "Statements, values, and documented impact" },
          { title: "Community presence", desc: "Cultural participation and artistic movements" },
          { title: "Source transparency", desc: "Verifiable evidence, not interpretation" }
        ]
      },
      // Features
      features: {
        title: "Built for institutional integrity",
        items: [
          {
            title: "Values alignment",
            description: "Documented public statements and positioning to assess institutional fit."
          },
          {
            title: "Community impact",
            description: "Cultural participation, artistic movements, and community engagement."
          },
          {
            title: "Source transparency",
            description: "Every finding links to its original source—verifiable and defensible."
          }
        ]
      },
      // How It Works
      howItWorks: {
        title: "How it works",
        subtitle: "From input to defensible decision in minutes.",
        steps: [
          {
            number: "01",
            title: "Enter artist",
            description: "Search by name or paste a link (Spotify, Instagram, RA, Wikipedia)."
          },
          {
            number: "02",
            title: "Select what to review",
            description: "Choose a market to check regional activity or review public signals to understand sensitivity."
          },
          {
            number: "03",
            title: "Review evidence",
            description: "See documented performances, public signals, and verified sources."
          },
          {
            number: "04",
            title: "Make a decision",
            description: "Export a summary with clear evidence for programming decisions."
          }
        ]
      },
      // Trust
      trust: {
        title: "Trusted by cultural institutions that can't compromise on values"
      },
      // FAQ
      faq: {
        title: "Questions",
        items: [
          {
            question: "Is this secure?",
            answer: "TRACE processes publicly available information only. We don't collect personal data or require artist consent. All searches are private and not shared."
          },
          {
            question: "What if it doesn't work?",
            answer: "TRACE works best with artists who have documented public activity. If an artist has minimal online presence or no documented performances, the report will reflect that limitation."
          },
          {
            question: "How do I get started?",
            answer: "Enter an artist name in the search field above. You can also provide a link to their Spotify, Instagram, RA, or Wikipedia profile for more accurate results."
          }
        ]
      },
      // Final CTA
      finalCTA: {
        headline: "Program with institutional clarity and confidence",
        subheadline: "Evidence-based intelligence for cultural institutions.",
        copyright: "© 2026 TRACE. Intelligence for cultural programming."
      }
    }
  },
  de: {
    festival: {
      // Hero
      hero: {
        headline: "WISSEN BEVOR SIE BUCHEN",
        subheadline: "Evidenzbasierte Erkenntnisse, um zu entscheiden, ob ein Künstler eine Buchung wert ist — bevor Sie sich verpflichten.",
        cta: "Für Trace anmelden"
      },
      // Problem/Solution
      problem: {
        label: "DIE HERAUSFORDERUNG",
        title: "Buchungsentscheidungen brauchen Beweise",
        description: "Ohne klare Dokumentation der regionalen Aktivität eines Künstlers oder öffentlicher Signale sind Programmierer internem Druck, Reputationsrisiko und Unsicherheit über die Marktpassung ausgesetzt.",
        items: [
          "Unklare Marktpräsenz",
          "Undokumentierte Kontroverse",
          "Interner Prüfungsdruck",
          "Risiko von Reputationsschäden"
        ]
      },
      solution: {
        label: "DIE LÖSUNG",
        title: "Intelligenz, keine Vermutungen",
        description: "TRACE zeigt dokumentierte Auftritte, öffentliche Signale und verifizierte Quellen – damit Sie selbstbewusste, vertretbare Buchungsentscheidungen treffen können.",
        items: [
          { title: "Dokumentierte Aktivität", desc: "Regionale Auftritte und Marktpräsenz" },
          { title: "Öffentliche Signale", desc: "Medienberichterstattung, Aussagen, Kontroversen" },
          { title: "Klare Beweise", desc: "Quellgestützte Erkenntnisse, keine Meinungen" }
        ]
      },
      // Features
      features: {
        title: "Für Vertrauen gebaut",
        items: [
          {
            title: "Marktpräsenz",
            description: "Dokumentierte Auftritte und regionale Aktivität zur Bewertung von Passung und Nachfrage."
          },
          {
            title: "Öffentliche Signalanalyse",
            description: "Medienberichterstattung, Aussagen und Kontroversen, die Ihre Entscheidung beeinflussen könnten."
          },
          {
            title: "Buchungsempfindlichkeit",
            description: "Bewertung basierend auf regionaler Aktivität und öffentlichen Signalen, um das Buchungsrisiko zu verstehen."
          }
        ]
      },
      // How It Works
      howItWorks: {
        title: "Wie es funktioniert",
        subtitle: "Von der Eingabe zur vertretbaren Entscheidung in Minuten.",
        steps: [
          {
            number: "01",
            title: "Künstler eingeben",
            description: "Suchen Sie nach Name oder fügen Sie einen Link ein (Spotify, Instagram, RA, Wikipedia)."
          },
          {
            number: "02",
            title: "Auswählen was zu überprüfen",
            description: "Wählen Sie einen Markt, um regionale Aktivität zu prüfen oder öffentliche Signale zu überprüfen."
          },
          {
            number: "03",
            title: "Beweise überprüfen",
            description: "Sehen Sie dokumentierte Auftritte, öffentliche Signale und verifizierte Quellen."
          },
          {
            number: "04",
            title: "Entscheidung treffen",
            description: "Exportieren Sie eine Zusammenfassung mit klaren Beweisen für Buchungsentscheidungen."
          }
        ]
      },
      // Trust
      trust: {
        title: "Vertraut von Programmierern, die keine Fehler machen können"
      },
      // FAQ
      faq: {
        title: "Fragen",
        items: [
          {
            question: "Ist das sicher?",
            answer: "TRACE verarbeitet nur öffentlich verfügbare Informationen. Wir sammeln keine persönlichen Daten und benötigen keine Künstlereinwilligung. Alle Suchen sind privat und werden nicht geteilt."
          },
          {
            question: "Was ist, wenn es nicht funktioniert?",
            answer: "TRACE funktioniert am besten bei Künstlern mit dokumentierter öffentlicher Aktivität. Wenn ein Künstler minimale Online-Präsenz oder keine dokumentierten Auftritte hat, wird der Bericht diese Einschränkung widerspiegeln."
          },
          {
            question: "Wie fange ich an?",
            answer: "Geben Sie einen Künstlernamen in das Suchfeld oben ein. Sie können auch einen Link zu ihrem Spotify-, Instagram-, RA- oder Wikipedia-Profil angeben."
          }
        ]
      },
      // Final CTA
      finalCTA: {
        headline: "Treffen Sie Ihre nächste Buchungsentscheidung mit Vertrauen",
        subheadline: "Evidenzbasierte Intelligenz für kulturelle Programmierung.",
        copyright: "© 2026 TRACE. Intelligenz für kulturelle Programmierung."
      }
    },
    institution: {
      // Hero
      hero: {
        headline: "WISSEN BEVOR SIE PROGRAMMIEREN",
        subheadline: "Evidenzbasierte Erkenntnisse für kulturelle Programmierung mit institutioneller Klarheit und Verantwortung.",
        cta: "Für Trace anmelden"
      },
      // Problem/Solution
      problem: {
        label: "DIE HERAUSFORDERUNG",
        title: "Programmierung erfordert institutionelle Klarheit",
        description: "Kulturinstitutionen benötigen dokumentierte Beweise für öffentliche Aussagen und Gemeinschaftswirkung eines Künstlers, um die Übereinstimmung mit institutionellen Werten und Mission sicherzustellen.",
        items: [
          "Unsicherheit der Werteübereinstimmung",
          "Öffentliche Rechenschaftsbedenken",
          "Vorstands- und Stakeholderdruck",
          "Institutionelles Reputationsrisiko"
        ]
      },
      solution: {
        label: "DIE LÖSUNG",
        title: "Beweise für kulturelle Führung",
        description: "TRACE zeigt dokumentierte öffentliche Positionierung, Gemeinschaftswirkung und verifizierte Quellen – damit Sie mit institutioneller Integrität und Vertrauen programmieren können.",
        items: [
          { title: "Öffentliche Positionierung", desc: "Aussagen, Werte und dokumentierte Wirkung" },
          { title: "Gemeinschaftspräsenz", desc: "Kulturelle Teilnahme und künstlerische Bewegungen" },
          { title: "Quellentransparenz", desc: "Verifizierbare Beweise, keine Interpretation" }
        ]
      },
      // Features
      features: {
        title: "Für institutionelle Integrität gebaut",
        items: [
          {
            title: "Werteübereinstimmung",
            description: "Dokumentierte öffentliche Aussagen und Positionierung zur Bewertung der institutionellen Passung."
          },
          {
            title: "Gemeinschaftswirkung",
            description: "Kulturelle Teilnahme, künstlerische Bewegungen und Gemeinschaftsengagement."
          },
          {
            title: "Quellentransparenz",
            description: "Jeder Befund verlinkt auf seine Originalquelle – verifizierbar und vertretbar."
          }
        ]
      },
      // How It Works
      howItWorks: {
        title: "Wie es funktioniert",
        subtitle: "Von der Eingabe zur vertretbaren Entscheidung in Minuten.",
        steps: [
          {
            number: "01",
            title: "Künstler eingeben",
            description: "Suchen Sie nach Name oder fügen Sie einen Link ein (Spotify, Instagram, RA, Wikipedia)."
          },
          {
            number: "02",
            title: "Auswählen was zu überprüfen",
            description: "Wählen Sie einen Markt, um regionale Aktivität zu prüfen oder öffentliche Signale zu überprüfen."
          },
          {
            number: "03",
            title: "Beweise überprüfen",
            description: "Sehen Sie dokumentierte Auftritte, öffentliche Signale und verifizierte Quellen."
          },
          {
            number: "04",
            title: "Entscheidung treffen",
            description: "Exportieren Sie eine Zusammenfassung mit klaren Beweisen für Programmierungsentscheidungen."
          }
        ]
      },
      // Trust
      trust: {
        title: "Vertraut von Kulturinstitutionen, die keine Kompromisse bei Werten machen können"
      },
      // FAQ
      faq: {
        title: "Fragen",
        items: [
          {
            question: "Ist das sicher?",
            answer: "TRACE verarbeitet nur öffentlich verfügbare Informationen. Wir sammeln keine persönlichen Daten und benötigen keine Künstlereinwilligung. Alle Suchen sind privat und werden nicht geteilt."
          },
          {
            question: "Was ist, wenn es nicht funktioniert?",
            answer: "TRACE funktioniert am besten bei Künstlern mit dokumentierter öffentlicher Aktivität. Wenn ein Künstler minimale Online-Präsenz oder keine dokumentierten Auftritte hat, wird der Bericht diese Einschränkung widerspiegeln."
          },
          {
            question: "Wie fange ich an?",
            answer: "Geben Sie einen Künstlernamen in das Suchfeld oben ein. Sie können auch einen Link zu ihrem Spotify-, Instagram-, RA- oder Wikipedia-Profil angeben."
          }
        ]
      },
      // Final CTA
      finalCTA: {
        headline: "Programmieren Sie mit institutioneller Klarheit und Vertrauen",
        subheadline: "Evidenzbasierte Intelligenz für Kulturinstitutionen.",
        copyright: "© 2026 TRACE. Intelligenz für kulturelle Programmierung."
      }
    }
  }
};

export function getTranslation(language: Language, variant: Variant) {
  return translations[language][variant];
}