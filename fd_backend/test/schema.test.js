const { test } = require('node:test');
const assert = require('node:assert/strict');
const { DatabaseSync } = require('node:sqlite');
const fs = require('node:fs');
const path = require('node:path');
const schema = fs.readFileSync(path.join(__dirname, '../db/schema.sql'), 'utf8');

function fresh(t) {
  const db = new DatabaseSync(':memory:');
  t.after(() => db.close());
  db.exec(schema);
  return db;
}

test('Lo schema crea nove tabelle e i ruoli previsti dal frontend', t => {
  const db = fresh(t);
  const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%'").all();
  assert.equal(tables.length, 9);
  db.exec(schema);
  assert.deepEqual(db.prepare('SELECT * FROM Ruolo ORDER BY ID_ruolo').all()
    .map(row => [row.ID_ruolo, row.nome_ruolo]), [[1,'utente'],[2,'fattorino'],[3,'admin']]);
});

test('Il catalogo conserva il prezzo e rifiuta categorie duplicate', t => {
  const db = fresh(t);
  db.exec("INSERT INTO Categoria VALUES (1,'Pizza')");
  assert.throws(() => db.exec("INSERT INTO Categoria VALUES (2,'Pizza')"), /UNIQUE/);
  db.exec("INSERT INTO Prodotto(nome_prodotto, prezzo, REF_categoria, is_offerta) VALUES ('Margherita',6.5,1,0)");
  assert.equal(db.prepare('SELECT prezzo FROM Prodotto').get().prezzo, 6.5);
});

test('Lo schema dichiara i vincoli di integrità degli ordini', t => {
  const db = fresh(t);
  db.exec('PRAGMA foreign_keys=ON');
  assert.throws(() => db.exec("INSERT INTO Prodotti_Ordine VALUES(999,999,'',1,5)"), /FOREIGN KEY/);
});
