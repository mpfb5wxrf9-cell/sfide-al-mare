# Sfide al Mare

App web premium per organizzare sfide dal vivo tra amici in vacanza. Un solo dispositivo (telefono, tablet o PC) gestisce tutto: gruppo, mazzo di sfide ed estrazione giornaliera. Nessun account, nessun server — tutti i dati restano salvati in locale nel browser.

## Come funziona

- **Sfide personalizzate**: crea e organizza il tuo mazzo di sfide per categoria (acqua, spiaggia, sociale, fisica, assurda), attivale o disattivale quando vuoi.
- **Estrazione giornaliera**: un bottone, una sola volta al giorno, assegna a ogni persona del gruppo il numero di sfide impostato — con un'animazione a ruote che scorrono in contemporanea, come una slot machine.
- **Completamento**: ogni persona segna la propria sfida come fatta con un tocco; il progresso del gruppo è visibile in tempo reale.
- **Storico**: rivedi le sfide dei giorni passati e quante sono state completate.

## Stack

React + TypeScript + Vite, Tailwind CSS v4, Framer Motion, Zustand (persistenza su `localStorage`).

## Sviluppo

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Il deploy su GitHub Pages avviene automaticamente a ogni push su `main` tramite GitHub Actions.
