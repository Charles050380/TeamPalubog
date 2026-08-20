import { DatabaseSync } from 'node:sqlite'

const db = new DatabaseSync(':memory:')
db.exec(`
  CREATE TABLE test (id INTEGER PRIMARY KEY, name TEXT);
  INSERT INTO test (name) VALUES ('Liceo USTMS');
`)
const query = db.prepare('SELECT * FROM test')
console.log('DatabaseSync test result:', query.all())
