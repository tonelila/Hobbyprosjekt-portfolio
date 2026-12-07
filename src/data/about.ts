// Innhold til «Om meg» og «Verv».

export const aboutText: string[] = [
  'Jeg går fjerde året på informatikk ved NTNU. Der tar jeg emner i interaksjonsdesign på masternivå mens jeg fullfører bachelorgraden.',
  'Interessen for programmering oppdaget jeg ganske sent. Det var faktisk på nattevakt i førstegangstjenesten at en venn fortalte meg om studiet. Jeg er kreativ og skapende, nysgjerrig på hvordan verden henger sammen, og opptatt av folkene rundt meg. Derfor var det ikke lett å velge retning etter videregående. Jeg ville finne noe som passet hele meg, og som ikke ble kjedelig i lengden, for jeg trives best når jeg lærer noe nytt. Da vennen min forklarte hvorfor han selv vurderte informatikk, skjønte jeg hvor godt det passet meg.',
  'For meg handler programmering om å være kreativ og realfaglig på samme tid, og om å lage noe som faktisk fungerer for folk. Feltet er i stadig endring, og det er nesten bare en selv som setter grenser for hva man kan skape. Etter hvert har jeg beveget meg mer og mer mot brukersentrert interaksjonsdesign (overraskende for ingen). Der får jeg både bygge, designe og ha brukerne i fokus.',
  'Det er også derfor jeg ser etter en sommerjobb i 2027. Jeg vil få mer erfaring, se hvordan arbeidslivet faktisk er og hvor mye gode løsninger kan hjelpe andre, samtidig som jeg utvikler meg faglig. Dette er bare begynnelsen, og jeg gleder meg til å se hvor mye mer jeg kan lære, forstå og skape.',
]

export interface Fact {
  label: string
  value: string
}

export const facts: Fact[] = [
  { label: 'fra', value: 'Askim' },
  { label: 'studerer', value: 'Informatikk, NTNU (4. år)' },
  { label: 'utveksling', value: 'Salerno, Italia – høst 2025' },
  { label: 'verv', value: 'Styremedlem i Online' },
  { label: 'fritid', value: 'Matlaging, trening, strikking, reising og tid med venner' },
]

export const vervText: string[] = [
  'Jeg er ikke bare nysgjerrig når det gjelder det faglige, jeg engasjerer meg også mye i Online, linjeforeningen for informatikk. Der har jeg trivdes helt siden start, og jeg har villet være med på å gjøre studiet like trygt og inkluderende for alle.',
  'Samme høst som jeg begynte, ble jeg med i Trivselskomiteen og FeminIT. Begge jobber for et godt og inkluderende miljø i linjeforeningen. FeminIT er for kvinner og ikke-binære, som er få på studiet, og det har vært ekstra viktig for meg å bidra der.',
  'Våren etter stilte jeg også til Velkomstkomiteen, som arrangerer fadderukene og tar imot de nye informatikkstudentene. Der fikk jeg bruke mye av det jeg hadde lært, og vi fikk skape noe selv og prøve ut nye ting. Både komiteen og flere av studentene følte seg trygge på meg, og jeg ble valgt som tillitsvalgt. Det var en veldig lærerik og fin opplevelse, og fadderuka vår fikk mange gode tilbakemeldinger.',
  'Velkom er en ettårig komité, men jeg var ikke ferdig med å bidra. Jeg ble økonomiansvarlig i FeminIT og dermed med i Bank- og økonomikomiteen, der jeg ble kjent med folk fra alle komiteene og lærte hvordan Online drives økonomisk. Våren 2025 ble jeg i tillegg valgt til leder av FeminIT, men kort tid etter fikk jeg plass på utveksling i Sør-Italia, noe jeg alltid har hatt lyst til. Da ga jeg vervet videre.',
  'Samme vår, før jeg dro, ble jeg også reisebyråansvarlig i Ekskursjonskomiteen. Jeg liker både å engasjere meg og å reise, så muligheten til å være med og planlegge ekskursjonen kunne jeg ikke la gå fra meg. Ekskursjonen er en tradisjon i Online som var i ferd med å forsvinne, og vi fikk den på beina igjen.',
  'Da jeg kom tilbake, fullførte vi arbeidet i Ekskursjonskomiteen og fikk høste fruktene da vi endelig dro på ekskursjon. Likevel var jeg fortsatt sulten på mer, så jeg gikk all in og stilte til hovedstyret. Nå sitter jeg som styremedlem, er med på viktige beslutninger om drift og fellesskap, og møter lederne for alle komiteene jevnlig. Jeg trives veldig godt i vervet, og jeg er stolt over å få være med og forme linjeforeningen jeg selv har fått så mye av.',
]

export interface Role {
  when: string
  title: string
  text?: string
  highlight?: 'current' | 'exchange'
}

// Nyeste øverst
export const roles: Role[] = [
  { when: '2026 – nå', title: 'Styremedlem, hovedstyret', text: 'Permittert fra Trivselskomiteen og FeminIT i mellomtiden.', highlight: 'current' },
  { when: '2025 – 2026', title: 'Reisebyråansvarlig, Ekskursjonskomiteen' },
  { when: 'høst 2025', title: 'Utveksling i Salerno', text: 'Ett semester informatikk i Sør-Italia.', highlight: 'exchange' },
  { when: 'vår 2025', title: 'Leder, FeminIT' },
  { when: '2024 – 2025', title: 'Økonomiansvarlig, FeminIT', text: 'Medlem av Bank- og økonomikomiteen.' },
  { when: '2024 – 2025', title: 'Tillitsvalgt, Velkomstkomiteen', text: 'Fadderukene for nye informatikkstudenter.' },
  { when: '2023 – nå', title: 'Trivselskomiteen og FeminIT', text: 'Mine første verv. Tidligere SoMe-ansvarlig i Trivselskomiteen.' },
]
