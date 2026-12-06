const rewards={login:40,'check-in':0};

export async function readMissions(db,accountId){
 const [rows]=await db.execute(
  `SELECT COALESCE(SUM(points),0) AS points,
   MAX(CASE WHEN mission='login' THEN mission_day END) AS lastLoginClaim,
   MAX(CASE WHEN mission='check-in' THEN mission_day END) AS lastCheckIn
   FROM account_mission_days WHERE account_id=?`,[accountId]
 );
 return {
  points:Number(rows[0].points),
  lastLoginClaim:rows[0].lastLoginClaim,
  lastCheckIn:rows[0].lastCheckIn
 };
}

export async function claimMission(db,accountId,mission,today=new Date().toISOString().slice(0,10)){
 if(typeof mission!=='string'||!Object.hasOwn(rewards,mission))return null;
 await db.execute(
  `INSERT INTO account_mission_days(account_id,mission,mission_day,points) VALUES(?,?,?,?)
   ON DUPLICATE KEY UPDATE points=points`,
  [accountId,mission,today,rewards[mission]]
 );
 return readMissions(db,accountId);
}
