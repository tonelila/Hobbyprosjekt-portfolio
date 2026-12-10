// Innholdet i prosjektmappene. Komponentene leser herfra,
// så nye prosjekter legges til her – ikke i JSX-en.

export interface ProjectSection {
  heading: string
  text?: string
  list?: string[]
}

export interface Project {
  path: string        // liten «filsti» øverst til venstre, f.eks. "bachelor / helseapp"
  meta: string        // øverst til høyre, f.eks. årstall
  title: string
  intro: string
  sections: ProjectSection[]
  reflection?: string
  tags?: string[]
  link?: { href: string; label: string }
}

export interface FolderData {
  id: string
  label: string
  meta: string
  files: string[]
  projects: Project[]
}

export const folders: FolderData[] = [
  {
    id: 'bachelor',
    label: 'Bachelor',
    meta: '1 prosjekt',
    files: ['helseapp/'],
    projects: [
      {
        path: 'bachelor / helseapp',
        meta: '2026 · Joanneum Research HEALTH',
        title: 'Bacheloroppgave: Helsedata-app for østerrikske innbyggere',
        intro:
          'Helsedata er ofte spredt på mange ulike steder, og det kan gjøre det vanskelig å få oversikt over sin egen helse. Derfor utviklet vi, i samarbeid med Joanneum Research HEALTH, en proof-of-concept for en mobilapp der folk kan utforske sine egne helsedata, sammenligne dem med resten av befolkningen og bestemme hva de deler med helsepersonell. Appen henter dataene fra forskningsplattformen PreNUDGE, og skal gjøre det lettere å forstå egen helse. Arbeidet ble publisert og presentert som poster på dHealth-konferansen i Wien i mai 2026.',
        sections: [
          {
            heading: 'Teknisk',
            list: [
              'Mobilapp i React Native/Expo med Expo Router og NativeWind',
              'Backend-API i Fastify med REST-endepunkter og OpenAPI-dokumentasjon',
              'Autentisering med Keycloak (OAuth 2.0 / OpenID Connect, JWT/JWKS)',
              'Flerspråklig støtte med i18next',
              'Kryptert deling av helsedata via QR-kode (SHL-integrasjon)',
              'Kobling mot PreNUDGE-plattformen via REST-API-er',
            ],
          },
          {
            heading: 'Min rolle',
            text: 'Én av to lead designere og utvikler i frontend. Siden vi bygde hele løsningen sammen som team, jobbet jeg tett på tvers av lagene og fikk god innsikt i hvordan frontend, backend og autentisering henger sammen.',
          },
          {
            heading: 'Team og metode',
            text: 'Sju personer i et Scrum-team over 15 uker, i samarbeid med en internasjonal kunde og med brukertesting på iOS og Android.',
          },
        ],
        reflection:
          'Prosjektet ga meg enda mer lyst til å lære, fordi jeg så hvor stor forskjell det jeg lager kan gjøre i andres hverdag. Det var givende å være med fra start til slutt og få ros for arbeidet vi la så mye tid og innsats i. Jeg lærte mye faglig, men også hvordan det er å jobbe tett med en kunde og et team mot et felles mål, med både utfordringene og mestringsfølelsen det gir.',
        link: {
          href: 'https://pubmed.ncbi.nlm.nih.gov/42119108/',
          label: 'Les om arbeidet fra dHealth 2026',
        },
      },
    ],
  },
  {
    id: 'hobby',
    label: 'Hobby',
    meta: '1 prosjekt',
    files: ['portfolio/'],
    projects: [
      {
        path: 'hobby / portfolio',
        meta: '2026 · pågår',
        title: 'Denne nettsiden',
        intro:
          'Designet i Figma og bygget med React, TypeScript og CSS Modules. Siden fungerer på både mobil og PC, og publiseres automatisk via GitHub og Vercel.',
        sections: [],
        reflection:
          'Jeg har lenge hatt lyst til å lage et hobbyprosjekt, men har rett og slett ikke funnet tiden i en travel hverdag med fulltidsstudier, verv i linjeforeningen og deltidsjobb. Dette ble derfor mitt første prosjekt. Det er en fin måte å fortelle om meg selv og det jeg liker, samtidig som jeg utforsker de mange mulighetene som finnes når man bygger noe selv. Men frykt ikke, jeg har store planer for denne nettsiden også, så det er bare å følge med!',
        tags: ['React', 'TypeScript', 'CSS Modules', 'Vercel'],
        link: {
          href: 'https://github.com/tonelila/Hobbyprosjekt-portfolio',
          label: 'Se koden på GitHub',
        },
      },
    ],
  },
  {
    id: 'jobb',
    label: 'Jobb',
    meta: '1 prosjekt',
    files: ['brukbarhet.pdf'],
    projects: [
      {
        path: 'jobb / plantasjen',
        meta: 'vår 2026 · eget initiativ',
        title: 'Brukbarhetsanalyse av selvbetjeningskasser',
        intro:
          'Ved siden av studiene jobber jeg på Plantasjen, der jeg har ekstra ansvar som ansvarshavende og teamleder på vakter. Da jeg kom tilbake fra Italia, hadde vi fått selvbetjeningskasser. De gjorde arbeidshverdagen litt mindre belastende, men førte også med seg nye utfordringer og en ny måte å yte kundeservice på. Over tid merket jeg at både kunder og kollegaer ble frustrert over de samme tingene igjen og igjen. Derfor tok jeg saken i egne hender og skrev en 7-siders analyse av brukbarheten, som jeg sendte til IT-avdelingen.',
        sections: [
          {
            heading: 'Hva jeg gjorde',
            text: 'Analysen tok for seg blant annet språk og begreper, flyten gjennom betalingen og hvordan kassen varsler når kunden trenger hjelp fra en ansatt.',
          },
        ],
        reflection:
          'Selv om det bare er en deltidsjobb, bryr jeg meg om den. På hver vakt fikk jeg følge kundene i samspillet med kassene og se hvor i prosessen det oppsto problemer, og hvilke løsninger som kunne fungert bedre. Det føltes rett og slett som brukertesting hver gang jeg var på jobb. Jeg lærte mye om hvordan ulike kundegrupper har ulike behov, og fant problemer vi ansatte ikke merket på egen hånd. IT-avdelingen satte stor pris på den detaljerte tilbakemeldingen, særlig at jeg forklarte hvorfor ting ble problematisk i praksis og foreslo løsninger som kunne passe bedre, fordi det hjelper dem i videre utvikling. For meg viste det at god brukeropplevelse ikke bare skapes i et designverktøy, men også ved å stå ved siden av dem som faktisk bruker løsningen.',
      },
    ],
  },
]
