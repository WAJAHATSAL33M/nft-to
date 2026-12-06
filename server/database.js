import mysql from 'mysql2/promise';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const environment=process.env.APP_ENV||'production';
if(!['production','staging','test'].includes(environment))throw Error('Invalid APP_ENV');
if(environment==='production'&&process.env.ENABLE_TEST_ACCOUNTS==='true')throw Error('Test accounts forbidden in production');
for(const key of ['DB_HOST','DB_NAME','DB_USER','DB_PASSWORD'])if(!process.env[key])throw Error('Missing '+key);
const port=Number(process.env.DB_PORT||3306);
if(!Number.isInteger(port)||port<1||port>65535)throw Error('Invalid DB_PORT');
const pool=mysql.createPool({host:process.env.DB_HOST,port,database:process.env.DB_NAME,user:process.env.DB_USER,password:process.env.DB_PASSWORD,connectionLimit:10,waitForConnections:true,queueLimit:50,connectTimeout:10000,...(process.env.DB_TLS==='true'?{ssl:{rejectUnauthorized:true,...(process.env.DB_TLS_CA?{ca:process.env.DB_TLS_CA}:{})}}:{})});
const schema=await readFile(new URL('./migrations/001_initial.sql',import.meta.url),'utf8');
for(const statement of schema.split(';').map(x=>x.trim()).filter(Boolean))await pool.query(statement);
const digest=token=>createHash('sha256').update(token).digest('hex');
const parse=v=>typeof v==='string'?JSON.parse(v):v;
export async function ping(){await pool.query('SELECT 1')}
export const sessions={
 async set(token,state){await pool.execute('INSERT INTO sessions(token,expires,state) VALUES(?,?,?) ON DUPLICATE KEY UPDATE expires=VALUES(expires),state=VALUES(state)',[digest(token),state.expiresAt,JSON.stringify(state)])},
 async prune(){await pool.execute('DELETE FROM sessions WHERE expires<=?',[Date.now()])},
 async count(){const [rows]=await pool.query('SELECT COUNT(*) AS n FROM sessions');return Number(rows[0].n)},
 async lock(token,fn){const c=await pool.getConnection();try{await c.beginTransaction();const key=digest(token);const [rows]=await c.execute('SELECT state,expires FROM sessions WHERE token=? FOR UPDATE',[key]);if(!rows.length||Number(rows[0].expires)<=Date.now()){await c.rollback();return null}const state=parse(rows[0].state);const result=await fn(state);if(result.remove)await c.execute('DELETE FROM sessions WHERE token=?',[key]);else if(result.status<400)await c.execute('UPDATE sessions SET state=? WHERE token=?',[JSON.stringify(state),key]);await c.commit();return result}catch(e){await c.rollback();throw e}finally{c.release()}}
};
export async function getSetting(name,fallback){const [rows]=await pool.execute('SELECT value FROM settings WHERE name=?',[name]);return rows.length?parse(rows[0].value):fallback}
export async function saveSetting(name,value){await pool.execute('INSERT INTO settings(name,value) VALUES(?,?) ON DUPLICATE KEY UPDATE value=VALUES(value)',[name,JSON.stringify(value)])}
