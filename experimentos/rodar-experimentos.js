// Roda os experimentos da aba 4 fora do navegador, com o MESMO código do HTML.
// Uso: node rodar-experimentos.js
const fs=require('fs'),path=require('path');
const html=fs.readFileSync(path.join(__dirname,'..','[Experimentos] fase2-sandbox-cenarios.html'),'utf8');
const js=html.match(/<script>([\s\S]*)<\/script>/)[1];
const cut=(a,b)=>js.slice(js.indexOf(a),js.indexOf(b));
const code=cut('const rangeArr','/* ==========================================================\n   2. MOTOR')
 +cut('function makeArray','const parseList')
 +cut('function seededRandom','function runOne')
 +cut('function countInversions','function log2fact');
const L={};new Function('L',code+';Object.assign(L,{ALGOS,ORDER,makeArray,seededRandom,withSeed,stats,countInversions});')(L);
const {ALGOS,ORDER,makeArray,seededRandom,withSeed,stats,countInversions}=L;

const SEED='tp1-2026', N=500;
const DISTS=['random','almost','dups','reverse','sorted','saw','organ','lastmin','equal'];
const FAIXAS=[[7,12],[20,40]];
const OUT=__dirname;
const fmt=x=>Math.round(x*100)/100;

function runOne(vals){const r={};ORDER.forEach(k=>{const st=ALGOS[k].trace(vals),l=st[st.length-1];r[k]={comps:l.comps,moves:l.moves,total:l.comps+l.moves};});return r;}
function summarize(rows){return ORDER.map(k=>{const g=f=>rows.map(r=>r.res[k][f]);const rank=rows.map(r=>1+ORDER.filter(o=>r.res[o].total<r.res[k].total).length);
  return{key:k,nome:ALGOS[k].name,comps:stats(g('comps')),moves:stats(g('moves')),total:stats(g('total')),vitorias:rows.filter(r=>r.winners.includes(k)).length,posicao_media:stats(rank).mean};}).sort((a,b)=>a.total.mean-b.total.mean);}
function stepToOp(prev,st){const o={dComp:st.comps-(prev?prev.comps:0),dMov:st.moves-(prev?prev.moves:0),msg:st.msg||''};if(st.cmp)o.cmp=st.cmp;if(st.swap)o.swap=st.swap;if(st.ok)o.ok=st.ok;return o;}
function scenarioLog(r){const logs={};ORDER.forEach(k=>{const st=ALGOS[k].trace(r.vals);logs[k]={nome:ALGOS[k].name,comparacoes:r.res[k].comps,movimentacoes:r.res[k].moves,custo_total:r.res[k].total,vetor_final:st[st.length-1].a,passos:st.map((s,i)=>stepToOp(st[i-1],s))};});
  return{id:r.id,n:r.n,inversoes:r.inv,vetor_inicial:r.vals,vencedores:r.winners,algoritmos:logs};}

const geral=[];
for(const [lo,hi] of FAIXAS)for(const d of DISTS){
  const cfg={N,preset:d,nMin:lo,nMax:hi,seed:SEED,data:new Date().toISOString()};
  const rnd=seededRandom(SEED),rows=[];
  for(let id=1;id<=N;id++){const n=lo+Math.floor(rnd()*(hi-lo+1));const vals=withSeed(SEED+':'+id,()=>makeArray(d,n));const res=runOne(vals);
    const best=Math.min(...ORDER.map(k=>res[k].total));rows.push({id,n:vals.length,inv:countInversions(vals),vals,res,winners:ORDER.filter(k=>res[k].total===best)});}
  const resumo=summarize(rows),tag=`${d}-n${lo}-${hi}`;
  const head={v:1,tipo:'tp1-experimento',config:cfg,regras:{comparar:'1 comparação',trocar:'2 movimentações',mover:'distância + 2 movimentações'}};
  fs.writeFileSync(path.join(OUT,`resumo-${tag}.json`),JSON.stringify({...head,resumo,cenarios:rows.map(r=>({id:r.id,n:r.n,inversoes:r.inv,vetor_inicial:r.vals,vencedores:r.winners,resultados:r.res}))},null,1));
  const csvH=['id','n','inversoes','vencedores',...ORDER.flatMap(k=>[k+'_comp',k+'_mov',k+'_total'])];
  fs.writeFileSync(path.join(OUT,`cenarios-${tag}.csv`),[csvH.join(',')].concat(rows.map(r=>[r.id,r.n,r.inv,'"'+r.winners.join('|')+'"',...ORDER.flatMap(k=>[r.res[k].comps,r.res[k].moves,r.res[k].total])].join(','))).join('\n'));
  fs.writeFileSync(path.join(OUT,`logs-amostra-${tag}.json`),JSON.stringify({...head,nota:'Logs completos dos 20 primeiros cenários. Os demais são regeneráveis com a mesma semente.',cenarios:rows.slice(0,20).map(scenarioLog)}));
  geral.push({tag,dist:d,lo,hi,rows,resumo});
  console.log(`${tag}: `+resumo.map((r,i)=>`${i+1}.${r.key} ${fmt(r.total.mean)} (v${r.vitorias})`).join('  '));
}
fs.writeFileSync(path.join(OUT,'_geral.json'),JSON.stringify(geral.map(g=>({tag:g.tag,dist:g.dist,lo:g.lo,hi:g.hi,resumo:g.resumo,
  inv_media:stats(g.rows.map(r=>r.inv)).mean,
  preen_vs_bubble_comp:stats(g.rows.map(r=>r.res.bubble.comps-r.res.preen.comps)),
  preen_vs_insertion_total:stats(g.rows.map(r=>r.res.insertion.total-r.res.preen.total)),
  preen_vitorias_inv:g.rows.filter(r=>r.winners.includes('preen')).map(r=>r.inv),
  preen_derrotas_inv:g.rows.filter(r=>!r.winners.includes('preen')).map(r=>r.inv)})),null,1));
console.log('arquivos em',OUT);
