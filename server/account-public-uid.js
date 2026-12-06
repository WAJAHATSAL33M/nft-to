import {randomInt} from 'node:crypto';

const alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ';

export async function getPublicUid(db,accountId){
 const select='SELECT public_uid FROM account_public_uids WHERE account_id=?';
 for(let attempt=0;attempt<8;attempt++){
  const [rows]=await db.execute(select,[accountId]);
  if(rows.length)return rows[0].public_uid;
  const prefix=Array.from({length:4},()=>alphabet[randomInt(alphabet.length)]).join('');
  const uid=prefix+String(randomInt(1_000_000)).padStart(6,'0');
  const [result]=await db.execute(
   'INSERT IGNORE INTO account_public_uids(account_id,public_uid) VALUES(?,?)',[accountId,uid]
  );
  if(result.affectedRows)return uid;
 }
 throw new Error('Unable to allocate public UID');
}
