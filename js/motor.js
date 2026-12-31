// Regras do jogo (sem tela). S é o estado inteiro da partida e vira JSON puro ao salvar.
let S=null;
const rnd=(a,b)=>a+Math.random()*(b-a),um=a=>a[R(a.length)],lim=(x,a,b)=>Math.max(a,Math.min(b,x)),red=(n,p=50)=>Math.round(n/p)*p,nid=()=>Math.random().toString(36).slice(2,9);
const COMP={motor:['Motor',.2],cambio:['Câmbio',.13],suspensao:['Suspensão',.1],freios:['Freios',.08],eletrica:['Elétrica',.08],pneus:['Pneus',.08],lataria:['Lataria e pintura',.2],interior:['Interior',.13]};
const VISTA=['lataria','pneus','interior'],MECA=['motor','cambio','suspensao','freios','eletrica'];
const LOJAS=[
 {n:'Garagem de casa',v:2,c:0,d:20},{n:'Terreno alugado',v:4,c:14000,d:90},{n:'Loja de bairro',v:7,c:48000,d:240},{n:'Loja na avenida',v:12,c:160000,d:620},{n:'Concessionária',v:20,c:520000,d:1500}];
const EQUIPE={lavador:['Lavador','Todo carro que entra sai limpo',70,3000],mecanico:['Mecânico próprio','Consertos 20% mais baratos e um dia mais rápidos',160,8000],vendedor:['Vendedor','Atrai 40% mais interessados',150,7000],despachante:['Despachante','Débitos e transferência pela metade',90,4500]};
const ORIGENS={
 oficina:['Cresceu na oficina','Conserta 15% mais barato',16000],
 lábia:['Bom de lábia','Comprador e vendedor têm mais paciência',15000],
 app:['Ex-motorista de app','Começa com mais dinheiro no bolso',21000],
 herdeiro:['Herdou o carro do avô','Começa com um clássico para reformar',7000],
 papelada:['Conhece a papelada','Consulta de placa e laudo saem de graça',15000]};
const CIDADES={'Porto Alegre':['RS',{classico:1.05,perua:1.04}],'Curitiba':['PR',{sedan:1.05,luxo:1.03}],'São Paulo':['SP',{suv:1.04,eletrico:1.06}],'Rio de Janeiro':['RJ',{popular:1.04,esportivo:1.04}],'Belo Horizonte':['MG',{popular:1.05,picape:1.02}],'Goiânia':['GO',{picape:1.07}],'Cuiabá':['MT',{picape:1.08}],'Salvador':['BA',{van:1.06,popular:1.03}],'Recife':['PE',{popular:1.04,suv:1.03}],'Fortaleza':['CE',{suv:1.04,van:1.04}],'Manaus':['AM',{picape:1.04,sedan:1.04}],'Belém':['PA',{picape:1.05,van:1.03}]};
const NOTICIAS=[
 ['Gasolina sobe de novo no posto',{popular:1.08,eletrico:1.1,esportivo:.92,classico:.96}],['Safra recorde aquece o interior',{picape:1.12}],['Bancos soltam o crédito para carro',{suv:1.07,sedan:1.06,popular:1.04}],
 ['Encontro de carros antigos lota a cidade',{classico:1.14,perua:1.06}],['Apps de corrida abrem milhares de vagas',{popular:1.08,sedan:1.09}],['Juros sobem e o comprador some',{suv:.93,luxo:.9,sedan:.95}],
 ['Férias escolares: família procura espaço',{suv:1.07,van:1.12,perua:1.09}],['Mais pontos de recarga na cidade',{eletrico:1.12}],['Montadoras fazem feirão de zero km',{popular:.93,suv:.95}],['Diesel dispara na bomba',{picape:.92}],
 ['Vídeo de carro rebaixado viraliza',{popular:1.05,esportivo:1.08}],['Festival de food truck chega à cidade',{van:1.14}]];
const VENDS={apressado:['Precisa do dinheiro logo',.79,4],apegado:['Tem apego pelo carro',.93,3],tranquilo:['Sem pressa nenhuma',.89,5],esperto:['Já revendeu uns carros',.87,4],desligado:['Não sabe quanto vale',.82,4]};
const CLIENTES={
 familia:['Família',{suv:1.06,van:1.05,sedan:1.04,perua:1.05},c=>c.comp.freios+c.comp.interior,'Tem espaço para cadeirinha? Freio está bom?'],
 jovem:['Primeiro carro',{popular:1.06,esportivo:1.03},c=>(c.som?60:0)+(c.reb?40:0)+c.comp.lataria,'Achei muito bonito nas fotos! Dá para fazer melhor?'],
 app:['Motorista de app',{popular:1.05,sedan:1.06,eletrico:1.08},c=>c.comp.motor+c.comp.suspensao,'Rodo o dia inteiro. O motor está em dia?'],
 roca:['Produtor rural',{picape:1.1},c=>c.comp.motor+c.comp.suspensao,'Preciso de carro que aguente estrada de chão.'],
 colecionador:['Colecionador',{classico:1.15,perua:1.05,esportivo:1.06},c=>c.comp.lataria+c.comp.interior-(c.reb?60:0),'É todo original? Gosto de carro íntegro.'],
 lojista:['Lojista',{},()=>70,'Sou do ramo. Pago à vista, mas tem que sobrar para mim.'],
 executivo:['Executivo',{luxo:1.09,suv:1.04,eletrico:1.05,esportivo:1.05},c=>c.comp.interior+c.limp,'Quero algo impecável, sem dor de cabeça.']};
const NOMES=['Adriano','Bruna','Cláudio','Denise','Edson','Fabiana','Gilmar','Helena','Ivan','Joana','Kleber','Luana','Mauro','Neusa','Osvaldo','Patrícia','Renato','Simone','Tiago','Vera','Wesley','Yara','Nivaldo','Rosângela','Everton','Jussara'];
const NIVEIS=['Atravessador','Garagista','Revendedor','Lojista','Negociante forte','Empresário','Barão do seminovo','Lenda do pátio'];
const nivel=()=>{let n=1;while(S.xp>=xpNivel(n+1))n++;return n},xpNivel=n=>60*(n-1)*n;
const titulo=()=>NIVEIS[Math.min(NIVEIS.length-1,Math.floor((nivel()-1)/2))];
const vagas=()=>LOJAS[S.loja].v,livre=()=>vagas()-S.patio.length;

const MISSOES=[
 ['compra1','Feche sua primeira compra',s=>s.compras,1,500],['vistoria','Peça 3 vistorias de mecânico',s=>s.mecs,3,600],['conserto','Faça 3 consertos',s=>s.consertos,3,700],['venda1','Venda o primeiro carro',s=>s.vendas,1,800],
 ['lucro5','Lucre R$ 5 mil numa só venda',s=>s.maiorLucro,5000,1500],['arg','Baixe o preço apontando defeitos 5 vezes',s=>s.args,5,900],['vendas10','Venda 10 carros',s=>s.vendas,10,3000],['leilao','Arremate um lote no leilão',s=>s.arremates,1,1500],
 ['troca','Aceite um carro na troca',s=>s.trocas,1,1200],['fin','Venda um carro financiado',s=>s.fins,1,1200],['sincero','Faça 8 vendas com anúncio sincero',s=>s.sinceras,8,2500],['album8','Negocie 8 modelos diferentes',()=>Object.keys(S.album).length,8,2500],
 ['patr100','Chegue a R$ 100 mil de patrimônio',()=>patrimonio(),1e5,4000],['vendas40','Venda 40 carros',s=>s.vendas,40,10000],['album18','Negocie 18 modelos diferentes',()=>Object.keys(S.album).length,18,12000],['patr1m','Chegue a R$ 1 milhão de patrimônio',()=>patrimonio(),1e6,50000]];

function tabela(c){const m=MOD[c.m];return m.p0+(m.p1-m.p0)*(c.ano-m.ini)/Math.max(1,m.fim-m.ini)}
function mercado(seg){let k=CIDADES[S.user.cidade][1][seg]||1;for(const n of S.noticias)k*=NOTICIAS[n.i][1][seg]||1;return k}
// o = {comp, sin, hod}: o que quem avalia acredita. Sem o, vale a verdade.
function valor(c,o){
  const comp=o?.comp||c.comp,m=MOD[c.m],idade=Math.max(1,2026-c.ano),km=(o?.hod===false||!c.hod)?c.km:c.kmReal;
  let med=0;for(const k in COMP)med+=COMP[k][1]*comp[k]/100;
  const esp=Math.min(idade,16)*12500,kf=lim(1.06-.1*(km/esp),.8,1.05);
  let v=tabela(c)*kf*(.42+.62*med)*(.97+.05*c.limp/100)*mercado(m.seg);
  if(o?.sin===undefined?c.sin:o.sin)v*=.78;
  return red(v+(c.roda?600:0)+(c.pel?250:0)+(c.som?700:0)+(c.reb?(m.seg==='popular'||m.seg==='picape'?500:-400):0));
}
const custoRep=(c,k,q)=>{const alvo={gambiarra:70,paralela:86,original:100}[q],d=Math.max(0,alvo-c.comp[k])/100,f={gambiarra:.42,paralela:.85,original:1.15}[q];
  let v=COMP[k][1]*d*(900+tabela(c)*.27)*MOD[c.m].pecas*f+40;if(S.user.origem==='oficina')v*=.85;if(S.equipe.mecanico)v*=.8;return red(v,10)};

function novoCarro(o={}){
  const nv=S?nivel():1,teto=o.teto||[0,26000,42000,70000,110000,170000,260000][Math.min(6,nv)]||4e5;
  let ms=MODELOS.filter(m=>m.p0<teto&&(!o.seg||m.seg===o.seg));if(!ms.length)ms=[MODELOS[0]];
  const m=o.m?MOD[o.m]:um(ms);let ano=o.ano||m.ini+R(m.fim-m.ini+1);
  const c={id:nid(),m:m.id,ano,cor:um(Object.keys(CORES)),comp:{},limp:R(80)+15,placa:'',deb:0,sin:false,hod:false,gamb:{},donos:1+R(5),gasto:0};
  while(tabela(c)>teto&&c.ano>m.ini)c.ano--;
  const L='ABCDEFGHJKLMNPQRSTUVWXYZ';c.placa=um(L)+um(L)+um(L)+R(10)+um('ABCDEFGHIJ')+R(10)+R(10);
  const base=o.base||rnd(45,82);for(const k in COMP)c.comp[k]=Math.round(lim(base+rnd(-32,26),12,98));
  c.kmReal=red(lim((2026-c.ano)*rnd(7000,16000),4000,330000),100);c.km=c.kmReal;
  if(Math.random()<.11&&c.km>90000){c.hod=true;c.km=red(c.km*rnd(.45,.65),100)}
  if(Math.random()<.13)c.sin=true;
  if(Math.random()<.4)c.deb=red(tabela(c)*rnd(.01,.06)+rnd(100,700),10);
  return c;
}
const compCrido=(a)=>{const o={};for(const k in COMP)o[k]=(a.vis.olhar&&VISTA.includes(k))||(a.vis.mec&&MECA.includes(k))?a.car.comp[k]:68;return o};
// Faixa que o jogador consegue estimar com o que já vistoriou
function estima(a){const v=valor(a.car,{comp:compCrido(a),sin:a.vis.laudo?undefined:false,hod:a.vis.laudo?undefined:false}),e=(a.vis.olhar?0:.05)+(a.vis.mec?0:.11)+(a.vis.laudo?0:.05);return[red(v*(1-e-.02),100),red(v*(1+e*.6+.02),100)]}
function novoAnuncio(o={}){
  const car=o.car||novoCarro(o),tp=o.tipo||um(Object.keys(VENDS)),V=VENDS[tp];
  const cr={};for(const k in COMP)cr[k]=VISTA.includes(k)?car.comp[k]:car.comp[k]*.5+36;
  const base=valor(car,{comp:cr,sin:false,hod:false})*(tp==='desligado'?rnd(.76,1.04):rnd(.89,1.05));
  const ask=red(base,100);
  return{id:nid(),car,nome:um(NOMES),av:avRand(),tipo:tp,ask,ini:ask,min:red(ask*V[1]*rnd(.97,1.03)),pac:V[2]+(S.user.origem==='lábia'?1:0),vis:{},args:[],log:[],exp:S.dia+1+R(4)};
}
function criar(user){
  S={v:1,id:nid(),user,dia:1,caixa:ORIGENS[user.origem][2],divida:0,rep:50,xp:0,loja:0,equipe:{},patio:[],feed:[],leads:[],noticias:[],leilao:null,pend:[],hist:[],album:{},feitas:{},serie:[],passo:0,
   stats:{compras:0,vendas:0,mecs:0,consertos:0,maiorLucro:0,args:0,arremates:0,trocas:0,fins:0,sinceras:0,lucro:0}};
  if(user.origem==='herdeiro'){const c=novoCarro({m:'opala',ano:1979,base:36});c.sin=c.hod=false;c.km=c.kmReal;c.pago=0;c.dia=1;S.patio.push(c);S.album.opala=1}
  const c=novoCarro({m:'uno',ano:1999,base:62});c.sin=c.hod=false;c.km=c.kmReal;c.deb=0;c.comp.lataria=54;c.comp.motor=74;c.limp=22;c.cor='vermelho';
  const a=novoAnuncio({car:c,tipo:'apressado'});a.ask=a.ini=red(valor(c)*.93,100);a.min=red(a.ask*.8);a.exp=5;S.feed=[a];
  for(let i=0;i<6;i++)S.feed.push(novoAnuncio(i<4?{teto:15000}:{}));
  novoLeilao();S.serie=[patrimonio()];return S;
}
const patrimonio=()=>S.caixa-S.divida+red(LOJAS[S.loja].c*.7)+S.patio.reduce((t,c)=>t+valor(c)-c.deb,0);
const limite=()=>red(8000+nivel()*7000+Math.max(0,patrimonio())*.35,500);
function xp(n){const a=nivel();S.xp+=n;if(nivel()>a)avisos.push(['sobe',`Nível ${nivel()}: ${titulo()}. Carros melhores começam a aparecer.`])}
function rep(n){S.rep=lim(S.rep+n,0,100)}
let avisos=[];

// ---- compra ----
const PRECO_VIS={mec:180,laudo:290,placa:35};
function vistoria(a,t){
  if(a.vis[t])return;const p=t==='olhar'||(S.user.origem==='papelada'&&t!=='mec')?0:PRECO_VIS[t];
  if(S.caixa<p)return'Falta dinheiro para isso.';S.caixa-=p;a.vis[t]=1;if(t==='mec')S.stats.mecs++;xp(t==='olhar'?1:3);
}
function defeitos(a){const l=[],c=a.car,cc=k=>red(custoRep(c,k,'paralela'));
  if(a.vis.olhar)VISTA.forEach(k=>c.comp[k]<60&&l.push([k,COMP[k][0]+' ruim',cc(k)*.7]));
  if(a.vis.mec)MECA.forEach(k=>c.comp[k]<60&&l.push([k,COMP[k][0]+' ruim',cc(k)*.8]));
  if(a.vis.laudo){if(c.sin)l.push(['sin','Passagem por sinistro',a.ini*.13]);if(c.hod)l.push(['hod','Quilometragem adulterada',a.ini*.1])}
  if(a.vis.placa&&c.deb)l.push(['deb','Débitos de '+BR(c.deb),c.deb*.9]);
  return l.filter(d=>!a.args.includes(d[0]))}
function argumenta(a,k){const d=defeitos(a).find(x=>x[0]===k);if(!d)return;a.args.push(k);S.stats.args++;
  a.log.push([1,`Vi aqui: ${d[1].toLowerCase()}. Isso pesa no preço.`]);a.min=red(a.min-d[2]);const nova=red(Math.max(a.min*1.03,a.ask-d[2]));
  a.ask=Math.min(a.ask,nova);a.log.push([0,um(['Poxa, nem eu sabia disso.','É, você entende do assunto.','Tá, isso eu reconheço.'])+` Faço por ${BR(a.ask)}.`])}
function oferta(a,v){
  if(S.caixa<v)return'Você não tem esse dinheiro em caixa.';if(livre()<1)return'Seu pátio está lotado. Venda um carro ou aumente a loja.';
  a.log.push([1,`Dou ${BR(v)}.`]);
  if(v>=a.ask||v>=a.min){a.fechado=v;a.log.push([0,um(['Fechado! Pode vir buscar.','Tá bom, negócio feito.','Você me convenceu. É seu.'])]);return}
  a.pac-=v<a.min*.82?2:1;
  if(a.pac<=0){a.morto=1;a.log.push([0,'Assim não dá. Vou vender para outro.']);return}
  a.ask=red(Math.max(a.min,a.ask-(a.ask-Math.max(v,a.min))*rnd(.3,.55)));
  a.log.push([0,(v<a.min*.82?um(['Tá de brincadeira?','Isso é até ofensa.']):um(['Melhora um pouco.','Está quase.','Aí fica apertado para mim.']))+` Meu preço agora é ${BR(a.ask)}.`]);
}
function comprar(a){const c=a.car,v=a.fechado;S.caixa-=v;entra(c,v);S.feed=S.feed.filter(x=>x!==a);
  const s=[];if(!a.vis.mec)MECA.forEach(k=>c.comp[k]<50&&s.push(COMP[k][0]+' em mau estado'));if(!a.vis.olhar)VISTA.forEach(k=>c.comp[k]<50&&s.push(COMP[k][0]+' em mau estado'));
  if(!a.vis.placa&&c.deb)s.push('Débitos de '+BR(c.deb));if(!a.vis.laudo){if(c.sin)s.push('Já teve sinistro');if(c.hod)s.push('Quilometragem adulterada: o real é '+c.kmReal.toLocaleString('pt-BR')+' km')}return s}
function entra(c,pago){c.pago=pago;c.dia=S.dia;c.gasto=0;if(S.equipe.lavador)c.limp=100;S.patio.push(c);S.album[c.m]=(S.album[c.m]||0)+1;S.stats.compras++;xp(15);if(S.passo<2)S.passo=2}

// ---- oficina ----
const gasta=(c,v)=>{if(S.caixa<v)return false;S.caixa-=v;c.gasto+=v;return true};
function conserta(c,k,q){const v=custoRep(c,k,q);if(!gasta(c,v))return'Falta dinheiro em caixa.';
  c.comp[k]=Math.max(c.comp[k],{gambiarra:70,paralela:86,original:100}[q]);if(q==='gambiarra')c.gamb[k]=1;else delete c.gamb[k];
  const d=Math.max(0,{motor:2,cambio:2,lataria:2}[k]||1)-(S.equipe.mecanico?1:0);c.obra=Math.max(c.obra||0,d);S.stats.consertos++;xp(6);if(S.passo<3)S.passo=3}
const EXTRAS={lavagem:['Lavagem completa',90],polir:['Polimento técnico',420],roda:['Rodas esportivas',1300],pel:['Película escura',280],som:['Som e multimídia',950],reb:['Suspensão rebaixada',900]};
function extra(c,k){const v=EXTRAS[k][1];if(!gasta(c,v))return'Falta dinheiro em caixa.';
  if(k==='lavagem')c.limp=100;else if(k==='polir'){c.limp=100;c.comp.lataria=Math.min(100,c.comp.lataria+8);c.polido=1}else if(k==='roda')c.roda='esportiva';else c[k]=1;xp(3)}
function pinta(c,cor){const v=red(900+tabela(c)*.045,10);if(!gasta(c,v))return'Falta dinheiro em caixa.';c.cor=cor;c.comp.lataria=Math.max(c.comp.lataria,90);c.obra=Math.max(c.obra||0,2);xp(5)}
const custoDeb=c=>red(c.deb*(S.equipe.despachante?.5:1),10);
function regulariza(c){if(!gasta(c,custoDeb(c)))return'Falta dinheiro em caixa.';c.deb=0;xp(4)}

// ---- venda ----
const problemas=c=>{const l=[];for(const k in COMP){if(c.comp[k]<60)l.push(COMP[k][0]+' ruim');else if(c.gamb[k])l.push(COMP[k][0]+' com gambiarra')}if(c.sin)l.push('Passagem por sinistro');if(c.hod)l.push('Quilometragem adulterada');return l};
function percebido(c){if(c.sincero)return valor(c);const o={};for(const k in COMP)o[k]=Math.max(c.comp[k],64);return valor(c,{comp:o,sin:false,hod:false})}
function anuncia(c,preco,sincero,dest){const t=dest?120:0;if(c.deb)return'Quite os débitos antes de anunciar.';if(S.caixa<t)return'Falta dinheiro para o destaque.';S.caixa-=t;c.gasto+=t;c.preco=preco;c.sincero=sincero;c.dest=dest;if(S.passo<4)S.passo=4}
function geraLeads(){
  for(const c of S.patio){if(!c.preco||c.obra)continue;const v=percebido(c),r=c.preco/v,m=MOD[c.m];
    let n=m.liq*lim(3.1-2.1*r,.05,2)*(c.dest?1.5:1)*(S.equipe.vendedor?1.4:1)*(.65+S.rep/140)*(.8+.25*c.limp/100)*(1+S.loja*.06);
    if(S.stats.vendas===0)n=Math.max(n,1);
    let q=Math.floor(n)+(Math.random()<n%1?1:0);q=Math.min(q,3-S.leads.filter(l=>l.car===c.id).length);for(;q>0;q--)S.leads.push(novoLead(c,v))}
}
function novoLead(c,v){
  const m=MOD[c.m];let ts=Object.keys(CLIENTES).filter(t=>t==='lojista'||CLIENTES[t][1][m.seg]);if(Math.random()<.75&&ts.length>1)ts=ts.filter(t=>t!=='lojista');
  const t=um(ts),K=CLIENTES[t],gosto=lim(K[2](c)/170,.4,1.1);
  const max=red(v*(t==='lojista'?rnd(.86,.95):rnd(.95,1.07)*(K[1][m.seg]||1)*(.95+.07*gosto)));
  const l={id:nid(),car:c.id,nome:um(NOMES),av:avRand(),tipo:t,max,pac:3+R(2)+(S.user.origem==='lábia'?1:0),exp:S.dia+2,log:[],mimo:{}};
  l.of=red(Math.min(c.preco,max*rnd(.86,.96)),100);
  const x=Math.random();if(x<.2&&max>14000&&t!=='lojista'){const tc=novoCarro({teto:max*.55,base:rnd(48,78)});tc.deb=0;if(valor(tc)<max*.75){l.troca=tc;l.tv=red(valor(tc,{sin:false,hod:false})*rnd(.86,1),100)}}
  else if(x<.42&&max>18000)l.fin=1;
  l.log.push([0,K[3]],[0,l.troca?`Dou meu ${MOD[l.troca.m].nome} ${l.troca.ano} por ${BR(l.tv)} e completo em dinheiro. No total, ${BR(l.of)}.`:l.fin?`Queria financiar. Chego em ${BR(l.of)}.`:`Pago ${BR(l.of)} à vista.`]);return l}
const MIMOS={tanque:['Tanque cheio',260,.012],transf:['Transferência paga',420,.022],garantia:['Garantia de 3 meses',0,.035]};
function mimo(l,k){const c=S.patio.find(x=>x.id===l.car),v=k==='garantia'?red(tabela(c)*.012,10):MIMOS[k][1];if(l.mimo[k])return;l.mimo[k]=v;l.max=red(l.max*(1+MIMOS[k][2]));l.of=red(Math.min(c.preco,l.of*(1+MIMOS[k][2]*.8)));l.log.push([1,`Coloco ${MIMOS[k][0].toLowerCase()} por minha conta.`],[0,`Opa, isso ajuda. Chego em ${BR(l.of)}.`])}
function contra(l,v){l.log.push([1,`Faço por ${BR(v)}.`]);if(v<=l.max){l.of=v;l.ok=1;l.log.push([0,um(['Fechou! Onde assino?','Combinado, é meu.','Tá bom, me ganhou.'])]);return}
  l.pac-=v>l.max*1.12?2:1;if(l.pac<=0){l.morto=1;l.log.push([0,'Vou continuar procurando. Obrigado.']);return}
  l.of=red(Math.min(l.max,l.of+(l.max-l.of)*rnd(.35,.6)));l.log.push([0,um(['Puxado para mim.','Vi outro mais barato.','Não chego nisso.'])+` Meu máximo é ${BR(l.of)}.`])}
function vende(l){
  const c=S.patio.find(x=>x.id===l.car);if(!c)return{};
  if(l.fin&&Math.random()<.24){S.leads=S.leads.filter(x=>x!==l);return{neg:1,nome:l.nome}}
  const mim=Object.values(l.mimo).reduce((a,b)=>a+b,0),com=l.fin?red(l.of*.025,10):0,rec=l.of-(l.troca?l.tv:0)+com-mim,lucro=l.of+com-mim-c.pago-c.gasto;
  S.caixa+=rec;S.patio=S.patio.filter(x=>x!==c);S.leads=S.leads.filter(x=>x.car!==c.id);if(l.troca){entra(l.troca,l.tv);S.stats.trocas++}
  if(l.fin)S.stats.fins++;S.stats.vendas++;S.stats.lucro+=lucro;S.stats.maiorLucro=Math.max(S.stats.maiorLucro,lucro);
  const pr=problemas(c);if(c.sincero||!pr.length){S.stats.sinceras++;rep(1.5)}
  let ris=c.sincero?0:pr.length*.17;if(l.mimo.garantia)ris+=.12;for(const k in c.gamb)ris+=.08;
  if(Math.random()<ris)S.pend.push({dia:S.dia+2+R(4),nome:l.nome,carro:MOD[c.m].nome+' '+c.ano,prob:pr.length?um(pr):'Barulho na suspensão',custo:red(l.of*rnd(.03,.08)+200)});
  xp(25+Math.max(0,Math.round(lucro/250)));S.hist.unshift({m:c.m,ano:c.ano,cor:c.cor,pago:c.pago,gasto:c.gasto,venda:l.of,lucro,dias:S.dia-c.dia,dia:S.dia});S.hist.length=Math.min(S.hist.length,40);
  if(S.passo<5)S.passo=5;return{lucro,rec,c,com,troca:l.troca}}
function resolve(p,o){S.pend=S.pend.filter(x=>x!==p);
  if(o==='paga'){S.caixa-=p.custo;rep(3);return`${p.nome} saiu satisfeito e elogiou a loja.`}
  if(o==='meio'){S.caixa-=red(p.custo/2);if(Math.random()<.6)return`${p.nome} aceitou dividir a conta.`;rep(-5);return`${p.nome} aceitou, mas deixou uma avaliação ruim.`}
  rep(-10);if(Math.random()<.45){const m=red(p.custo*1.6);S.caixa-=m;return`${p.nome} foi ao Procon e você pagou ${BR(m)}.`}return`${p.nome} desistiu, mas falou mal da loja para todo mundo.`}

// ---- leilão ----
function novoLeilao(){const l=[];for(let i=0;i<4;i++){const c=novoCarro({base:rnd(34,74)}),seg=Math.random()<.45;c.sin=seg;c.hod=false;c.km=c.kmReal;c.deb=0;const v=valor(c);l.push({id:nid(),car:c,orig:seg?'Seguradora, com sinistro':'Banco, retomado',ini:red(v*rnd(.38,.5),100)})}S.leilao={dia:S.dia,lotes:l}}
function abreLote(l){const v=valor(l.car);return{l,lance:l.ini,quem:null,cont:0,npc:[...Array(3+R(3))].map(()=>({n:um(NOMES),max:v*rnd(.6,.97)}))}}
function tickLote(g){const p=g.lance<10000?200:g.lance<40000?500:1000,q=g.npc.filter(n=>n.n!==g.quem&&n.max>g.lance+p);
  if(q.length&&Math.random()<(g.cont?.62:.8)){g.lance+=p*(Math.random()<.25?2:1);g.quem=um(q).n;g.cont=0}else g.cont++;return g.cont>=3}

// ---- dia ----
function viraDia(){
  const r={itens:[],antes:S.caixa};S.dia++;let fixo=LOJAS[S.loja].d;for(const k in S.equipe)fixo+=EQUIPE[k][2];
  const juros=red(S.divida*.004,1);S.caixa-=fixo+juros;r.itens.push(['Custos da loja e equipe',-fixo]);if(juros)r.itens.push(['Juros do banco',-juros]);
  if(S.caixa<0){S.divida-=S.caixa;r.itens.push(['Cheque especial virou dívida',S.caixa]);S.caixa=0}
  r.prontos=[];for(const c of S.patio){if(c.obra){c.obra--;if(!c.obra)r.prontos.push(MOD[c.m].nome)}c.limp=Math.max(10,c.limp-(S.equipe.lavador?0:3))}
  S.noticias=S.noticias.filter(n=>n.fim>S.dia);if(S.noticias.length<2&&Math.random()<.32){const i=R(NOTICIAS.length);if(!S.noticias.some(n=>n.i===i)){S.noticias.push({i,fim:S.dia+4+R(4)});r.nova=i}}
  S.feed=S.feed.filter(a=>a.exp>=S.dia&&!a.morto);const alvo=7+Math.min(4,S.loja);while(S.feed.length<alvo)S.feed.unshift(novoAnuncio(Math.random()<.4?{teto:Math.max(14000,S.caixa*1.15)}:{}));
  S.leads=S.leads.filter(l=>l.exp>=S.dia&&!l.morto);const n=S.leads.length;geraLeads();r.leads=S.leads.length-n;novoLeilao();
  S.serie.push(patrimonio());if(S.serie.length>60)S.serie.shift();r.pend=S.pend.filter(p=>p.dia<=S.dia);return r}
const progresso=m=>Math.min(m[3],Math.max(0,m[2](S.stats)));
function resgata(k){const m=MISSOES.find(x=>x[0]===k);if(!m||S.feitas[k]||progresso(m)<m[3])return;S.feitas[k]=1;S.caixa+=m[4];xp(20)}
const falido=()=>!S.patio.length&&S.caixa<4000&&limite()-S.divida<4000;
function recomeca(){S.divida=0;S.caixa=10000;S.loja=0;S.equipe={};rep(-15)}
