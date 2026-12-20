// ===== 第四章配乐：十首，按区域和战斗状态切换（交叉淡入，每首从头开始） =====
const WIND_MUSIC24={};
for(const k of ['dawn','street','post','race','arena','bridge','belly','ride','boss1','boss2']){const a=new Audio();a.loop=true;a.preload='none';a.setAttribute('playsinline','');WIND_MUSIC24[k]=a;bgms.push(a);forgeMusicGain14.set(a,k.startsWith('boss')||k==='arena'||k==='race'?.38:.34)}
WIND_MUSIC24.dawn.src='assets/audio/wind-dawn.mp3';WIND_MUSIC24.street.src='assets/audio/wind-street.mp3';WIND_MUSIC24.post.src='assets/audio/wind-post.mp3';
WIND_MUSIC24.race.src='assets/audio/wind-race.mp3';WIND_MUSIC24.arena.src='assets/audio/wind-arena.mp3';WIND_MUSIC24.bridge.src='assets/audio/wind-bridge.mp3';
WIND_MUSIC24.belly.src='assets/audio/wind-belly.mp3';WIND_MUSIC24.ride.src='assets/audio/wind-ride.mp3';WIND_MUSIC24.boss1.src='assets/audio/wind-boss1.mp3';WIND_MUSIC24.boss2.src='assets/audio/wind-boss2.mp3';
const WIND_ZONES24=[['dawn',-1e9,900],['street',900,2380],['post',2380,3700],['street',3700,6250],['bridge',6250,8050],['street',8050,1e9]];
let windMusicKey24v='dawn';
function windMusicKey24(){
 if(!wind23)return 'dawn';const K=wind23.kite;
 if(K&&K.st!=='down')return K.phase===2?'boss2':'boss1';
 if(wind23.ride)return 'ride';if(wind23.race)return 'race';if(wind23.arena)return 'arena';
 const p=player,x=p.x+p.w/2,feet=p.y+p.h;
 if(feet>1000&&x>1800&&x<3850)return windMusicKey24v='belly';
 // 区域：越过边界 120 像素才换曲，免得在门口来回切
 const cur=WIND_ZONES24.find(z=>z[0]===windMusicKey24v&&x>z[1]-120&&x<z[2]+120);if(cur&&windMusicKey24v!=='belly')return windMusicKey24v;
 const z=WIND_ZONES24.find(z=>x>=z[1]&&x<z[2]);return windMusicKey24v=z?z[0]:'street';
}
{const ab=activeBgm451;activeBgm451=function(){if(level===3&&typeof wind23!=='undefined'&&wind23)return WIND_MUSIC24[windMusicKey24()];return ab()}}

