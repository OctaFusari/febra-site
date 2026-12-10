/**
 * Febra · Prevendite → Google Sheets
 * Riceve gli ordini dal sito e li scrive nel foglio "Prevendite", una riga per persona.
 * Pubblicazione: Esegui il deployment → Nuovo deployment → App web
 *   Esegui come: Me · Chi ha accesso: Chiunque
 */
const FOGLIO = 'Prevendite';
const COLONNE = ['Data e ora', 'Codice', 'Evento', 'Nome', 'Cognome', 'Prevendite ordine', 'Totale ordine €', 'Metodo', 'Causale', 'Stato'];
const STATI = ['in attesa', 'pagato', 'annullato'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    if (!/^FB-[A-Z0-9]{4}$/.test(d.codice || '')) return risposta({ ok: false, errore: 'codice' });
    if (!Array.isArray(d.persone) || d.persone.length < 1 || d.persone.length > 10) return risposta({ ok: false, errore: 'persone' });

    const sh = foglio();
    const ultima = sh.getLastRow();
    if (ultima > 1) {
      const codici = sh.getRange(2, 2, ultima - 1, 1).getValues().flat();
      if (codici.indexOf(d.codice) !== -1) return risposta({ ok: true, doppio: true });
    }
    const ora = new Date();
    const righe = d.persone.map(p => [
      ora, d.codice, pulisci(d.evento), pulisci(p.nome), pulisci(p.cognome),
      Number(d.quantita) || d.persone.length, Number(d.totale) || 0,
      pulisci(d.metodo), pulisci(d.causale), 'in attesa'
    ]);
    sh.getRange(sh.getLastRow() + 1, 1, righe.length, COLONNE.length).setValues(righe);
    return risposta({ ok: true });
  } catch (err) {
    return risposta({ ok: false, errore: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function foglio() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(FOGLIO);
  if (!sh) {
    sh = ss.insertSheet(FOGLIO);
    sh.getRange(1, 1, 1, COLONNE.length).setValues([COLONNE]).setFontWeight('bold');
    sh.setFrozenRows(1);
    sh.getRange('J2:J').setDataValidation(
      SpreadsheetApp.newDataValidation().requireValueInList(STATI, true).build()
    );
  }
  return sh;
}

/* testo semplice, mai formule: evita che un nome tipo "=..." venga eseguito */
function pulisci(v) {
  const s = String(v == null ? '' : v).slice(0, 200);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function risposta(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

/* Per provare dall'editor: seleziona "prova" e premi Esegui */
function prova() {
  const e = { postData: { contents: JSON.stringify({
    codice: 'FB-TEST', evento: 'Capodanno 31/12', metodo: 'Bonifico', causale: 'Tesseramento - Prova Prova',
    quantita: 1, totale: 20, persone: [{ nome: 'Prova', cognome: 'Prova' }]
  }) } };
  Logger.log(doPost(e).getContent());
}
