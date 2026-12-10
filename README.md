# Febra · Prevendite

Sito per le prevendite di **Febra**, la festa di Capodanno all'Associazione Urla di Rovereto.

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
