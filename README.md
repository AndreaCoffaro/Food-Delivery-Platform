# Piattaforma Food Delivery

Progetto universitario di Programmazione Web e Mobile
presso l'Università degli Studi di Palermo.

Applicazione full-stack per la gestione delle consegne
a domicilio, con interfacce dedicate ai clienti,
agli amministratori e agli addetti alle consegne.

## Funzionalità

- Registrazione e autenticazione degli utenti
- Catalogo dei prodotti e carrello
- Gestione degli ordini
- Gestione di prodotti, categorie e ingredienti
- Gestione delle consegne
- Mappe e geolocalizzazione

## Tecnologie

- Frontend: Angular, Ionic, TypeScript, RxJS, Leaflet, Capacitor.
- Backend: Node.js, Express, JavaScript, SQLite.

## Struttura del progetto

- `fd_frontend/`: interfaccia web e mobile.
- `fd_backend/`: API REST e logica applicativa.
- `fd_backend/db/`: database SQLite.

## Avvio locale

Usare Node.js 22.13 o una versione successiva della serie 22 con npm. Aprire due terminali dalla radice del progetto.

### API e database

```sh
cd fd_backend
npm ci
npm test
npm start
```

All'avvio il backend prepara `db/database.sqlite` con nove tabelle e i ruoli utente, fattorino e amministratore. Il catalogo iniziale è vuoto. Per usare un database diverso impostare `FD_DB_PATH`. Per una verifica aprire [l'elenco delle categorie](http://localhost:3000/api/data/category/list). Su un database nuovo la risposta contiene un array vuoto.

### Interfaccia

```sh
cd fd_frontend
npm ci
npm run build
npm start
```

Aprire [il frontend](http://localhost:4200). I servizi Angular si aspettano le API sulla porta 3000. Il progetto è configurato per lo sviluppo locale.

### Controlli

Nel backend `npm test` controlla lo schema in memoria senza usare gli account locali. Nel frontend `npm test -- --watch=false --browsers=ChromeHeadless` richiede Chrome. Registrare un utente di prova con dati fittizi. Non versionare credenziali, esportazioni di utenti o database locali.

Il frontend usa uno stato di sessione dimostrativo. Per le prove usare solo dati fittizi in locale. Prima di un impiego pubblico occorrono autenticazione e autorizzazione lato server.
