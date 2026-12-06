import {randomUUID} from 'node:crypto';
import {createInterface} from 'node:readline';
import {connect} from './database.js';
import {passwordHash} from './accounts.js';

const [username,email]=process.argv.slice(2);
let db;
try {
 if(!/^[a-zA-Z0-9_-]{3,32}$/.test(username||'') || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email||'') || email.length>254)
  throw new Error('Usage: node server/create-account.js <username> <email>, with the password supplied on stdin.');
 const input=createInterface({input:process.stdin,terminal:false});
 const {value:password}=await input[Symbol.asyncIterator]().next();
 input.close();
 if(!password||password.length<12||password.length>128)throw new Error('The password must be between 12 and 128 characters.');
 db=await connect();
 await db.execute("INSERT INTO accounts(id,username,email,password_hash,status) VALUES(?,?,?,?,'active')",
  [randomUUID(),username,email.toLowerCase(),await passwordHash(password)]);
 console.log('Account created.');
} catch(error) {
 console.error(error.code==='ER_DUP_ENTRY'?'The username or email already exists.':error.code||error.message);
 process.exitCode=1;
} finally {
 if(db)await db.end();
}
