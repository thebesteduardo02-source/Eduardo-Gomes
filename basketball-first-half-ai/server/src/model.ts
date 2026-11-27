export type TeamInput = { name: string; recentFirstHalfFor: number[]; recentFirstHalfAgainst: number[]; homeAway: 'home'|'away'; pace?: number; offensiveRating?: number; defensiveRating?: number };
export type PredictionInput = { home: TeamInput; away: TeamInput; line?: number };
const avg=(xs:number[])=>xs.reduce((a,b)=>a+b,0)/xs.length;
const weighted=(xs:number[])=>{const recent=xs.slice(0,10); const weights=recent.map((_,i)=>Math.pow(.88,i)); return recent.reduce((s,x,i)=>s+x*weights[i],0)/weights.reduce((a,b)=>a+b,0)};
function teamAttack(t:TeamInput){if(!t.recentFirstHalfFor.length||!t.recentFirstHalfAgainst.length) throw new Error(`Histórico insuficiente para ${t.name}`); return .65*weighted(t.recentFirstHalfFor)+.35*avg(t.recentFirstHalfFor);}
export function predict(input:PredictionInput){
 const h=input.home,a=input.away;
 const hAtk=teamAttack(h), aAtk=teamAttack(a);
 const hDef=avg(h.recentFirstHalfAgainst), aDef=avg(a.recentFirstHalfAgainst);
 const homeExpected=(hAtk+aDef)/2, awayExpected=(aAtk+hDef)/2;
 const paceValues=[h.pace,a.pace].filter((x):x is number=>typeof x==='number'&&x>0);
 const paceFactor=paceValues.length?Math.max(.94,Math.min(1.06,avg(paceValues)/99.5)):1;
 const q1=(homeExpected+awayExpected)*.49*paceFactor;
 const q2=(homeExpected+awayExpected)*.51*paceFactor;
 const total=q1+q2;
 const all=[...h.recentFirstHalfFor,...h.recentFirstHalfAgainst,...a.recentFirstHalfFor,...a.recentFirstHalfAgainst];
 const volatility=Math.sqrt(avg(all.map(x=>(x-total/2)**2)))*.55;
 const halfWidth=Math.max(6,Math.min(15,volatility));
 const sd=Math.max(5.5,halfWidth/1.96);
 const normalCdf=(z:number)=>{const t=1/(1+.2316419*Math.abs(z));const d=.3989423*Math.exp(-z*z/2);const p=1-d*t*(.3193815+t*(-.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return z>=0?p:1-p;};
 const over=input.line===undefined?null:1-normalCdf((input.line-total)/sd);
 const confidence=all.length>=40?'Moderada':all.length>=20?'Limitada':'Baixa';
 return {q1:round(q1),q2:round(q2),total:round(total),low:round(total-halfWidth),high:round(total+halfWidth),over:over===null?null:round(over*100),under:over===null?null:round((1-over)*100),edge:input.line===undefined?null:round(total-input.line),confidence,method:'Média ponderada recente + confronto ataque/defesa + ajuste de ritmo',sampleSize:all.length,warning:'Estimativa experimental. Não é um modelo treinado nem validado; probabilidades são aproximações normais e não representam vantagem comprovada.'};
}
function round(n:number){return Math.round(n*10)/10;}
