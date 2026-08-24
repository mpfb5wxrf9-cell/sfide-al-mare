import type { ChallengeCategory } from "../types";

export const DEFAULT_CHALLENGES: { text: string; category: ChallengeCategory }[] = [
  { text: "Fai il bagno vestito di tutto punto", category: "acqua" },
  { text: "Nuota fino alla boa più vicina e ritorno", category: "acqua" },
  { text: "Fai una gara di apnea con qualcuno del gruppo", category: "acqua" },
  { text: "Costruisci un castello di sabbia alto almeno 30 cm", category: "spiaggia" },
  { text: "Trova 5 conchiglie diverse in 3 minuti", category: "spiaggia" },
  { text: "Scrivi un messaggio gigante sulla sabbia e fotografalo", category: "spiaggia" },
  { text: "Chiedi a uno sconosciuto un consiglio sul gelato migliore della zona", category: "sociale" },
  { text: "Fai i complimenti a 3 persone che non conosci", category: "sociale" },
  { text: "Insegna una parola in dialetto a qualcuno del gruppo", category: "sociale" },
  { text: "Fai 20 flessioni sulla sabbia", category: "fisica" },
  { text: "Fai una gara di corsa sul bagnasciuga con un avversario a sorpresa", category: "fisica" },
  { text: "Resta in equilibrio su un piede per un minuto intero", category: "fisica" },
  { text: "Balla per un minuto intero senza musica, davanti a tutti", category: "assurda" },
  { text: "Parla con accento straniero per i prossimi 10 minuti", category: "assurda" },
  { text: "Fai finta di intervistare un vicino d'ombrellone come un giornalista", category: "assurda" },
  { text: "Indossa gli occhiali da sole al contrario per mezz'ora", category: "assurda" },
  { text: "Organizza una mini gara di tuffi giudicata dal gruppo", category: "acqua" },
  { text: "Fai un video stile 'influencer da spiaggia' di 15 secondi", category: "sociale" },
];
