// Rehabplan: «Opptrening rygg» fra Aktiv Fysioterapi Nittedal (ExorLive, oppdatert plan nov. 2026).
// Verdier merket «standard» står ikke på arket og kan endres under Plan i appen.
//
// Øvelsestyper:
//   reps  – skriv inn antall repetisjoner, så pause mellom settene
//   time  – nedtelling per sett (f.eks. planke, tøyning)
//   hold  – hver repetisjon er et hold etterfulgt av avslapning
//
// perSide: settet gjøres én gang per side (venstre, så høyre).
// sideWord: 'side' (standard), 'leg' (bein) eller 'direction' (retning).

export const PLAN_NOTE = 'Tren 3 ganger i uka.';
export const WEEKLY_GOAL = 3;

const SHEET = [
  {
    id: 'squat',
    name: 'Knebøy med kettlebell',
    area: 'Bein',
    type: 'reps',
    weight: '10 kg kettlebell',
    sets: 3, repsMin: 8, repsMax: 10, rest: 30,
    steps: [
      'Hold en kettlebell på 10 kg foran brystet.',
      'Stå med skulderbreddes avstand mellom føttene.',
      'Bøy deg ned til knærne er i ca. 90 grader, og press deg opp igjen.',
      'Hold ryggen rett og se rett fram.',
    ],
    tip: 'Alternativ: Hold den dype sittestillingen noen sekunder før du presser deg opp.',
  },
  {
    id: 'calf-raise',
    sideWord: 'leg',
    name: 'Tåhev på stepkasse, ett bein, med vekt',
    area: 'Bein',
    type: 'reps',
    weight: 'Hold en vekt',
    sets: 3, repsMin: 8, repsMax: 10, rest: 30,
    perSide: true,
    steps: [
      'Stå på kanten av en stepkasse (trapp eller benk går også) slik at hælene er fri.',
      'Hold en vekt (f.eks. en manual eller kettlebellen) i hånden.',
      'Ha omtrent hoftebreddes avstand mellom føttene.',
      'Løft hælene og press deg opp på tærne.',
      'Senk tilbake til utgangsstillingen og gjenta.',
    ],
    tip: 'Kan gjøres med eller uten å holde deg fast i noe.',
  },
  {
    id: 'band-row',
    name: 'Stående roing med strikk',
    area: 'Øvre rygg',
    type: 'reps',
    sets: 3, repsMin: 10, repsMax: 10, rest: 30,
    steps: [
      'Fest strikken lavt i ribbeveggen.',
      'Stå med beina litt fra hverandre, vendt mot veggen, med ett håndtak i hver hånd.',
      'Start med strake armer rett fram.',
      'Trekk håndtakene inn mot magen.',
      'Gå rolig tilbake.',
    ],
  },
  {
    id: 'pelvic-tilt-situp',
    name: 'Bekkenvipp med små sit-ups',
    area: 'Kjerne',
    type: 'reps',
    sets: 3, repsMin: 8, repsMax: 10, rest: 30,
    steps: [
      'Ligg på ryggen med bøyde knær og føttene i gulvet.',
      'Press korsryggen ned mot gulvet.',
      'Løft hode og skuldre litt fra gulvet i en liten sit-up.',
    ],
  },
  {
    id: 'cat-cow',
    name: 'Firfotstående krum og svai rygg',
    area: 'Mobilitet',
    type: 'reps',
    sets: 2, repsMin: 10, repsMax: 10, rest: 30, // standard – står ikke på arket
    steps: [
      'Stå på alle fire.',
      'Krum ryggen og se ned.',
      'Svai deretter forsiktig i ryggen.',
      'Ikke gå helt ut i ytterstillingen.',
    ],
    tip: 'Beveg deg rolig og jevnt.',
  },
  {
    id: 'dead-bug',
    name: 'Dead bug',
    area: 'Kjerne',
    type: 'reps',
    sets: 3, repsMin: 10, repsMax: 10, rest: 30, // standard – står ikke på arket
    steps: [
      'Ligg på ryggen med 90 grader i hofter og knær og armene løftet over brystet.',
      'Aktiver den nederste, dypeste delen av magemusklene: trekk navlen inn mot ryggraden og lag «flat mage».',
      'Senk samtidig den ene armen og motsatt bein.',
      'Før dem tilbake og gjenta med den andre armen og beinet.',
    ],
    tip: 'Hold korsryggen inntil gulvet. Tell hver side som én repetisjon.',
  },
  {
    id: 'bridge-leg-curl-ball',
    name: 'Seteløft og leg curl med ball',
    area: 'Rygg',
    type: 'reps',
    sets: 3, repsMin: 10, repsMax: 10, rest: 30, // standard – står ikke på arket
    steps: [
      'Ligg med begge beina på ballen og armene langs siden.',
      'Finn nøytralstilling i rygg og bekken, og lag «flat mage».',
      'Løft bekkenet til du hviler på skulderbladene.',
      'Trekk føttene inn mot setet ved å bøye knærne.',
      'Rull ballen ut igjen og gjenta.',
    ],
  },
  {
    id: 'seated-pelvic-tilt-ball',
    name: 'Sittende bekkenvipp på stor ball',
    area: 'Mobilitet',
    type: 'reps',
    sets: 2, repsMin: 10, repsMax: 10, rest: 30, // standard
    steps: [
      'Sitt på ballen med en god og stabil holdning. Ha bekkenet i nøytralstilling.',
      'Vipp bekkenet fram slik at du svaier i korsryggen.',
      'Vipp så bekkenet rolig bakover slik at svaien nederst i ryggen rettes ut.',
      'Gå tilbake til nøytral og gjenta.',
    ],
  },
  {
    id: 'band-side-steps',
    sideWord: 'direction',
    name: 'Sideveis gange med strikk',
    area: 'Hofter',
    type: 'reps',
    sets: 3, repsMin: 10, repsMax: 10, rest: 30, // standard
    perSide: true,
    steps: [
      'Ta små skritt sidelengs med tærne pekende rett fram.',
      'Hold mage- og setemusklene aktive.',
    ],
    tip: 'Tell skrittene i én retning, og gå så tilbake den andre veien.',
  },
  {
    id: 'biceps-curl',
    name: 'Stående bicepscurl med manualer',
    area: 'Armer',
    type: 'reps',
    weight: '12 kg',
    sets: 3, repsMin: 10, repsMax: 10, rest: 30, // standard
    steps: [
      'Stå med manualene hengende ned langs siden.',
      'Bøy albuene og løft manualene helt opp mens du vrir håndflatene utover.',
      'Senk rolig ned igjen.',
    ],
  },
  {
    id: 'pushup',
    name: 'Pushup',
    area: 'Overkropp',
    type: 'reps',
    sets: 3, repsMin: 8, repsMax: 10, rest: 30,
    steps: [
      'Plasser hendene omtrent i skulderbreddes avstand.',
      'Hold kroppen stabil og rett.',
      'Senk deg kontrollert mot gulvet, brystet først.',
      'Press deg opp igjen til armene er helt strake.',
      'Unngå å svaie i korsryggen eller knekke i hoftene.',
    ],
  },
  {
    id: 'plank',
    name: 'Planke på albuer og tær',
    // ark nr. 12: «Planke på albuer og tær + mountain climber»
    area: 'Kjerne',
    type: 'time',
    sets: 2, duration: 30, rest: 30,
    steps: [
      'Støtt deg på tær og albuer.',
      'Finn nøytralstillingen i rygg og bekken.',
      'Lag «flat mage» og hold denne stillingen.',
    ],
    tip: 'Arket sier 20–30 sekunder – start med det du klarer å holde med god teknikk.',
  },
  {
    id: 'plank-pelvis-tilt',
    sameSheetNo: true, // del av ark nr. 12
    name: 'Planke med bekkenvipp fra side til side',
    area: 'Kjerne',
    type: 'reps',
    sets: 2, repsMin: 5, repsMax: 5, rest: 30,
    perSide: true,
    steps: [
      'Gå opp i planke på albuer og tær.',
      'Vipp bekkenet rolig fra side til side.',
      'Gjør 5 til hver side.',
    ],
  },
  {
    id: 'mountain-climber',
    sameSheetNo: true, // tredje del av ark nr. 12
    name: 'Mountain climber',
    area: 'Kjerne',
    type: 'reps',
    sets: 2, repsMin: 10, repsMax: 10, rest: 30, // standard – står ikke på arket
    steps: [
      'Start i høy planke på hendene, med hendene under skuldrene.',
      'Lag «flat mage» og hold ryggen i nøytralstilling.',
      'Trekk det ene kneet mot brystet, og bytt bein.',
      'Hold et jevnt, kontrollert tempo uten at hoftene hopper.',
    ],
    tip: 'Ikke beskrevet på arket – dette er standardvarianten. Tell hvert bein som én repetisjon.',
  },
  {
    id: 'side-plank',
    name: 'Sideplanke på albue',
    area: 'Kjerne',
    type: 'reps',
    sets: 3, repsMin: 10, repsMax: 10, rest: 30,
    perSide: true,
    steps: [
      'Ligg på siden og støtt deg på den ene albuen.',
      'Løft hofta fra gulvet og finn nøytralstilling i rygg og bekken.',
      'Senk rolig og løft igjen.',
    ],
    tip: 'Arket sier 3 sett à 10 – her gjort som 10 hofteløft på hver side.',
  },
  {
    id: 'quadruped-rotation',
    name: 'Firfotstående rotasjon av overkropp og arm',
    area: 'Mobilitet',
    type: 'reps',
    sets: 2, repsMin: 10, repsMax: 10, rest: 30, // standard – står ikke på arket
    perSide: true,
    steps: [
      'Stå på alle fire.',
      'Før den aktive armen ut til siden og opp.',
      'Roter overkroppen og følg armens bevegelse.',
      'Gjenta til den andre siden.',
    ],
  },
  {
    id: 'dips',
    name: 'Dips',
    area: 'Overkropp',
    type: 'reps',
    sets: 3, repsMin: 8, repsMax: 8, rest: 30, // standard
    steps: [
      'La kroppsvekten henge på strake armer.',
      'Hold skuldrene nede, bort fra ørene.',
      'Bøy knærne og senk kroppen rolig til overarmene er omtrent vannrette.',
      'Press deg opp igjen.',
    ],
  },
  {
    id: 'pull-up',
    name: 'Pullup',
    area: 'Øvre rygg',
    type: 'reps',
    sets: 3, repsMin: 5, repsMax: 8, rest: 30, // standard – står ikke på arket
    steps: [
      'Heng i stanga med bredt grep.',
      'Trekk deg rett opp til halsen er på høyde med stanga.',
      'Senk deg rolig ned igjen.',
      'Hold blikket fram og litt ned gjennom hele bevegelsen.',
    ],
    tip: 'Klarer du ikke alle repetisjonene ennå, gjør så mange du klarer med god teknikk.',
  },
  {
    id: 'pallof-press',
    name: 'Stående Pallof press med strikk',
    area: 'Kjerne',
    type: 'reps',
    sets: 3, repsMin: 10, repsMax: 10, rest: 30, // standard – står ikke på arket
    perSide: true,
    steps: [
      'Stå oppreist med siden mot der strikken er festet.',
      'Hold håndtaket med begge hender i brysthøyde, inntil kroppen.',
      'Stram mage og rygg.',
      'Press hendene rett fram uten at kroppen vris.',
      'Før hendene rolig tilbake til brystet.',
    ],
    tip: 'Gjør én side, snu deg og gjør den andre siden.',
  },
  {
    id: 'cable-rotation',
    name: 'Stående rotasjon med strake armer i kabelmaskin',
    area: 'Kjerne',
    type: 'reps',
    sets: 3, repsMin: 10, repsMax: 10, rest: 30, // standard – står ikke på arket
    perSide: true,
    steps: [
      'Hold håndtaket i navlehøyde med strake armer.',
      'Stå med overkroppen rotert mot maskinen.',
      'Vri overkroppen og sving armene over til den andre siden.',
      'Gå rolig tilbake og gjenta.',
    ],
    tip: 'Gjør én side, snu deg og gjør den andre. En strikk festet i samme høyde fungerer også.',
  },
  {
    id: 'hamstring-stretch',
    sideWord: 'leg',
    name: 'Ryggliggende tøyning av baksida lår',
    area: 'Tøyning',
    type: 'time',
    sets: 3, duration: 20, rest: 30,
    perSide: true,
    steps: [
      'Ligg på ryggen.',
      'Løft det ene beinet og hold rundt det med hendene.',
      'Hold tøyningen i 10–20 sekunder.',
    ],
    tip: 'Arket sier 2–3 sett.',
  },
];

// Rekkefølge: kort oppvarming, så de tunge styrkeøvelsene mens du er uthvilt,
// så lettere strikk/kabel, så kjerne på gulvet, og avslutt med tøyning.
// `sheetNo` er nummeret på fysioterapeutens ark.
const ORDER = [
  // warm-up
  'cat-cow',                 // mobility on all fours
  'quadruped-rotation',      // rotation on all fours
  'seated-pelvic-tilt-ball', // mobility sitting on the ball
  // heavy strength – while you're fresh
  'pull-up',
  'dips',
  'pushup',
  'squat',                   // 10 kg kettlebell
  'biceps-curl',             // 12 kg
  'calf-raise',              // step + weight
  // lighter band / cable work
  'band-row',
  'band-side-steps',
  'pallof-press',
  'cable-rotation',
  // core on the floor
  'plank',
  'plank-pelvis-tilt',
  'mountain-climber',
  'side-plank',
  'bridge-leg-curl-ball',
  'dead-bug',
  'pelvic-tilt-situp',
  // cool-down
  'hamstring-stretch',
];

// Number each exercise as on the sheet (an entry marked sameSheetNo shares the previous number).
let n = 0;
const SHEET_NO = Object.fromEntries(SHEET.map((e) => [e.id, e.sameSheetNo ? n : ++n]));

export const EXERCISES = ORDER.map((id) => {
  const e = SHEET.find((x) => x.id === id);
  return e && { ...e, sheetNo: SHEET_NO[id] };
});

if (EXERCISES.length !== SHEET.length || EXERCISES.some((e) => !e)) {
  throw new Error('ORDER in exercises.js must list every exercise exactly once');
}
