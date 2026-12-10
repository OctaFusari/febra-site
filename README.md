# Febra · Prevendite

Sito per le prevendite di **Febra**, la festa di Capodanno al Neuruni Social Club.

Flusso: data → numero di prevendite → nome e cognome di ogni persona → Google Form (una volta sola) → pagamento con PayPal o bonifico → riepilogo su WhatsApp con codice ordine.

## Struttura

- `index.html`: la pagina (stile, contenuti e logica del checkout)
- `logo-fx.js`: animazione WebGL del logo che emerge dalle fiamme
- `media/`: video, foto e texture del logo

## Configurazione

Tutti i dati dell'evento stanno nel blocco `CONFIGURAZIONE`, all'inizio dello script in `index.html`: data, orario, luogo, prezzo, link del Google Form, nome PayPal.me, IBAN, intestatario e numero WhatsApp.

## Pubblicazione

È un sito statico, senza build: basta pubblicare la cartella così com'è, per esempio con GitHub Pages (Settings → Pages → Deploy from branch → `main` / root).

Per provarlo in locale serve un piccolo server (l'effetto WebGL non funziona aprendo il file direttamente):

```
python3 -m http.server 8000
```

## Ordini su Google Sheets

Ogni ordine confermato con "Ho pagato" viene scritto in un foglio Google, una riga per persona, con stato "in attesa".

1. Nel foglio: Estensioni → Apps Script, incolla `apps-script/Codice.gs`, salva.
2. Esegui il deployment → Nuovo deployment → App web. Esegui come: Me, Chi ha accesso: Chiunque.
3. Copia l'URL che finisce con `/exec` in `sheet:` nel blocco `CONFIGURAZIONE` di `index.html`.

Quando il pagamento arriva, cambiate lo stato della riga in "pagato". Funziona dal sito pubblicato (per esempio GitHub Pages), non dall'anteprima di Claude.
