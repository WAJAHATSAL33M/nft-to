import {DatabaseSync} from 'node:sqlite';
import {mkdirSync} from 'node:fs';
import {dirname,resolve} from 'node:path';
const file=process.env.DATABASE_PATH||resolve(process.cwd(),'data','nova-staging.sqlite');
if(file!==':memory:')mkdirSync(dirname(file),{recursive:true,mode:0o700});
const db=new DatabaseSync(file);
db.exec('PRAGMA journal_mode=WAL; PRAGMA busy_timeout=5000; CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, expires INTEGER NOT NULL, state TEXT NOT NULL); CREATE TABLE IF NOT EXISTS settings (name TEXT PRIMARY KEY, value TEXT NOT NULL)');
export const sessions={
 get(token){const row=db.prepare('SELECT state FROM sessions WHERE token=?').get(token);return row?JSON.parse(row.state):undefined},
 set(token,state){db.prepare('INSERT INTO sessions VALUES(?,?,?) ON CONFLICT(token) DO UPDATE SET expires=excluded.expires,state=excluded.state').run(token,state.expiresAt,JSON.stringify(state))},
 delete(token){db.prepare('DELETE FROM sessions WHERE token=?').run(token)},
 prune(){db.prepare('DELETE FROM sessions WHERE expires<=?').run(Date.now())},
 get size(){return db.prepare('SELECT count(*) AS n FROM sessions').get().n}
};
export function getSetting(name,fallback){const row=db.prepare('SELECT value FROM settings WHERE name=?').get(name);return row?JSON.parse(row.value):fallback}
export function saveSetting(name,value){db.prepare('INSERT INTO settings VALUES(?,?) ON CONFLICT(name) DO UPDATE SET value=excluded.value').run(name,JSON.stringify(value))}
