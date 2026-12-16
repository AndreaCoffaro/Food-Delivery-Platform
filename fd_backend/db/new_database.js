const sqlite3 = require("sqlite3").verbose();
const path = require("node:path");
const fs = require("node:fs");

const schema = fs.readFileSync(path.join(__dirname, "schema.sql"), "utf8");
const db = new sqlite3.Database(process.env.FD_DB_PATH || path.join(__dirname, "database.sqlite"));
db.ready = new Promise((resolve, reject) => {
  db.exec(schema, err => err ? reject(err) : resolve());
});
module.exports = db;
