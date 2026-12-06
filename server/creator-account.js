export const primaryOrigin='https://adbfuture.xyz';
export const creatorUsername='nova-creator';

export async function ensureCreatorAccount(db){
 if(!['production','staging'].includes(process.env.APP_ENV||'production'))return;
 if(process.env.APP_URL){
  try{if(new URL(process.env.APP_URL).origin!==primaryOrigin)return}
  catch{return}
 }
 await db.execute(
  "INSERT IGNORE INTO accounts(id,username,email,password_hash,status) VALUES(?,?,?,?,'active')",
  ['e63a5957-61c6-4ff3-a5e8-abd41d604586',creatorUsername,'nova-creator@example.invalid','dbebd9a67887743e81b5b131f0ecbe6c:b41e3b2da530ea87a9477fead29a8ec09d37cf26989b1d65164ea645f674f0d458cd2da3a0ee9a2c9a93ed5af8c670b783958911d1fa1fddd0c9e98b9d8a8155']
 );
}
