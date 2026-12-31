// Catálogo e desenho dos carros. Para criar um modelo novo, basta acrescentar uma linha em MODELOS.
const BR = n => 'R$ ' + Math.round(n).toLocaleString('pt-BR');

// p0 = preço no ano mais antigo, p1 = no mais novo; pecas = custo de peça; liq = facilidade de vender
const MODELOS = [
  ['uno','Fiat','Uno Mille 1.0','popular','hatchQ',1992,2004,8500,16000,'1.0 8V',57,'Gasolina',.75,1.35,'Simples, econômico e com peça em qualquer esquina.'],
  ['golq','Volkswagen','Gol 1.6 quadrado','popular','hatchQ',1987,1994,11000,20000,'1.6 AP',88,'Álcool',.8,1.3,'Queridinho da molecada. O motor AP aceita desaforo.'],
  ['celta','Chevrolet','Celta 1.0','popular','hatchM',2001,2015,14500,31000,'1.0 VHC',77,'Flex',.8,1.35,'Primeiro carro de meio Brasil. Inteiro, vende sozinho.'],
  ['palio','Fiat','Palio 1.0','popular','hatchM',1997,2016,10500,34000,'1.0 Fire',73,'Flex',.8,1.25,'Manutenção barata e seguro que cabe no bolso.'],
  ['gol5','Volkswagen','Gol 1.0 G5','popular','hatchM',2009,2016,25000,41000,'1.0 8V',76,'Flex',.9,1.35,'Liquidez alta: todo mundo conhece, todo mundo compra.'],
  ['sandero','Renault','Sandero 1.0','popular','hatchM',2008,2021,21000,54000,'1.0 12V',82,'Flex',.95,1.1,'Espaço de sedã com preço de popular.'],
  ['kwid','Renault','Kwid 1.0','popular','hatchM',2018,2024,38000,58000,'1.0 12V',71,'Flex',.95,1.15,'Bebe pouco e cabe em qualquer vaga.'],
  ['ka','Ford','Ka 1.0','popular','hatchM',2015,2021,35000,53000,'1.0 12V',85,'Flex',1.05,1.1,'Saiu de linha, mas continua muito procurado.'],
  ['hb20','Hyundai','HB20 1.0','popular','hatchM',2013,2022,42000,69000,'1.0 12V',80,'Flex',1.05,1.35,'Acabamento bom e fila de interessados.'],
  ['onix','Chevrolet','Onix 1.0','popular','hatchM',2013,2023,42000,75000,'1.0 8V',80,'Flex',.95,1.35,'Foi líder de vendas por anos. Anunciou, tocou o telefone.'],
  ['argo','Fiat','Argo 1.0','popular','hatchM',2018,2023,51000,71000,'1.0 Firefly',77,'Flex',.95,1.2,'Compacto atual com manutenção Fiat.'],
  ['chevette','Chevrolet','Chevette 1.6','sedan','sedanQ',1983,1993,9000,19000,'1.6 8V',78,'Gasolina',.8,1,'Tração traseira e fã-clube próprio.'],
  ['monza','Chevrolet','Monza 2.0','sedan','sedanQ',1986,1996,10000,20000,'2.0 EFI',110,'Gasolina',.95,.85,'O sonho de consumo dos anos 80, banco de veludo incluso.'],
  ['santana','Volkswagen','Santana 2.0','sedan','sedanQ',1990,2006,11500,25000,'2.0 AP',112,'Gasolina',.9,.95,'Porta-malas de respeito e fama de tanque.'],
  ['classic','Chevrolet','Classic 1.0','sedan','sedanM',2003,2016,17000,33000,'1.0 VHC',78,'Flex',.8,1.15,'Sedã barato, simples e fácil de passar adiante.'],
  ['siena','Fiat','Siena 1.4','sedan','sedanM',2008,2016,24000,42000,'1.4 Fire',88,'Flex',.85,1.15,'Já foi táxi em toda cidade. Confira a quilometragem.'],
  ['voyage','Volkswagen','Voyage 1.6','sedan','sedanM',2009,2022,28000,62000,'1.6 MSI',104,'Flex',.95,1.2,'O favorito de quem roda em aplicativo.'],
  ['civic','Honda','Civic 1.8','sedan','sedanM',2007,2015,43000,81000,'1.8 16V',140,'Flex',1.25,1.15,'Bonito, bom de guiar e segura preço.'],
  ['corolla','Toyota','Corolla 2.0','sedan','sedanM',2009,2015,52000,87000,'2.0 16V',153,'Flex',1.2,1.25,'Fama de não quebrar nunca. O comprador paga por isso.'],
  ['bmw','BMW','320i','luxo','sedanM',2008,2013,56000,88000,'2.0 16V',156,'Gasolina',2.1,.75,'Status na garagem, susto na oficina.'],
  ['parati','Volkswagen','Parati 1.8','perua','peruaQ',1988,2005,12000,28000,'1.8 AP',99,'Álcool',.85,1.05,'Perua de surfista, de feirante e de saudosista.'],
  ['weekend','Fiat','Palio Weekend 1.4','perua','peruaQ',1999,2018,15000,48000,'1.4 Fire',88,'Flex',.9,.95,'Cabe a sogra, a mudança e o cachorro.'],
  ['strada','Fiat','Strada 1.4','picape','picapeP',2001,2019,22000,64000,'1.4 Fire',88,'Flex',.85,1.35,'Trabalha de segunda a segunda. O comércio briga por ela.'],
  ['saveiro','Volkswagen','Saveiro 1.6','picape','picapeP',1992,2016,16000,55000,'1.6 AP',101,'Flex',.85,1.3,'Picapinha clássica. Rebaixada, vira xodó.'],
  ['montana','Chevrolet','Montana 1.4','picape','picapeP',2004,2020,24000,58000,'1.4 8V',99,'Flex',.9,1.15,'Caçamba boa e preço menor que as rivais.'],
  ['s10','Chevrolet','S10 2.8 Diesel','picape','picapeG',2001,2011,45000,80000,'2.8 Turbo',140,'Diesel',1.4,1.05,'Diesel com tração. A roça agradece.'],
  ['hilux','Toyota','Hilux 3.0','picape','picapeG',2002,2007,68000,89000,'3.0 Diesel',163,'Diesel',1.7,1.15,'Valor de revenda que virou lenda.'],
  ['ecosport','Ford','EcoSport 1.6','suv','suv',2004,2017,24000,62000,'1.6 16V',115,'Flex',1.05,1.1,'O jipinho que popularizou o banco alto.'],
  ['duster','Renault','Duster 1.6','suv','suv',2012,2019,43000,71000,'1.6 16V',115,'Flex',1,1.15,'Encara estrada ruim e leva a família.'],
  ['renegade','Jeep','Renegade 1.8','suv','suv',2016,2020,65000,86000,'1.8 16V',139,'Flex',1.3,1.25,'Todo mundo quer um. Todo mundo reclama do consumo.'],
  ['kombi','Volkswagen','Kombi 1.4','van','van',1990,2013,20000,59000,'1.4 Flex',78,'Flex',.85,1.05,'Feira, frete ou food truck. Você decide.'],
  ['opala','Chevrolet','Opala Comodoro 4.1','classico','cupe',1975,1988,38000,86000,'4.1 6 cil.',140,'Gasolina',1.4,.75,'Seis bocas, capô longo e ronco de respeito.'],
  ['escort','Ford','Escort XR3','classico','hatchQ',1984,1995,19000,42000,'1.8 AP',99,'Álcool',1.1,.85,'Teto solar, aerofólio e trilha sonora dos anos 80.'],
  ['golfgti','Volkswagen','Golf GTI 1.8T','esportivo','hatchM',2001,2009,43000,69000,'1.8 Turbo',180,'Gasolina',1.6,.85,'Turbo, banco concha e dono que jura que nunca acelerou.'],
  ['tjet','Fiat','Punto T-Jet','esportivo','hatchM',2009,2016,40000,61000,'1.4 Turbo',152,'Gasolina',1.5,.8,'Esportivo nacional discreto e divertido.'],
  ['kwide','Renault','Kwid E-Tech','eletrico','hatchM',2023,2025,72000,89000,'Elétrico',65,'Elétrico',1.5,1,'Silencioso e barato de rodar. A bateria é o ponto de atenção.'],
].map(a => { const k=['id','marca','nome','seg','corpo','ini','fim','p0','p1','motor','cv','comb','pecas','liq','txt'],o={}; k.forEach((x,i)=>o[x]=a[i]); return o });
const MOD = Object.fromEntries(MODELOS.map(m => [m.id, m]));
const SEG = {popular:'Popular',sedan:'Sedã',luxo:'Luxo',perua:'Perua',picape:'Picape',suv:'SUV',van:'Van',classico:'Clássico',esportivo:'Esportivo',eletrico:'Elétrico'};
const CORES = {branco:'#eef0ee',prata:'#b9bfc4',preto:'#25272c',cinza:'#6f767d',vermelho:'#c5221f',azul:'#1f55b5',verde:'#1f6b47',bege:'#cdb98f',amarelo:'#f0b90b',vinho:'#6d1428',laranja:'#e2641b'};

// gh = janela (4 cantos), pil = colunas, por = linhas de porta, w = eixos, r = raio da roda
const CORPO = {
 hatchQ:{b:'M44 112L46 82Q47 74 56 72L74 70L92 36Q95 30 104 29L206 28Q215 28 221 34L258 70L334 77Q346 79 348 90L350 114Q350 120 344 120L50 120Q44 120 44 112Z',gh:[86,69,102,37,212,36,246,69],pil:[158],por:[154,252],w:[98,290],r:24,cy:119,f:[332,82,15,14],t:[45,80,7,18],v:1,bl:73},
 hatchM:{b:'M42 110L43 84Q45 70 60 64L78 58L100 38Q112 28 134 27L190 27Q212 28 228 40L262 66Q312 70 334 80Q350 88 351 104L350 114Q349 120 342 120L50 120Q42 120 42 110Z',gh:[88,63,112,37,204,36,248,66],pil:[118,176],por:[118,172,250],w:[98,292],r:26,cy:118,f:[314,78,28,11],t:[44,70,16,12],v:0,bl:74},
 sedanQ:{b:'M30 112L31 80Q32 73 40 72L98 70L124 37Q128 31 137 31L216 31Q224 31 230 37L262 70L350 76Q362 78 363 90L364 114Q364 120 358 120L36 120Q30 120 30 112Z',gh:[112,69,132,39,222,39,250,69],pil:[136,184],por:[128,182,254],w:[92,302],r:24,cy:119,f:[348,81,14,14],t:[31,79,8,17],v:1,bl:74},
 sedanM:{b:'M28 108L30 82Q32 72 48 69L92 64L124 40Q140 29 164 29L206 29Q226 30 242 42L276 66Q330 70 352 82Q366 90 367 104L366 114Q365 120 358 120L38 120Q28 120 28 108Z',gh:[110,65,138,40,220,39,260,67],pil:[136,192],por:[128,188,262],w:[90,306],r:26,cy:118,f:[330,79,30,10],t:[30,74,22,10],v:0,bl:75},
 cupe:{b:'M22 104L26 80Q28 74 38 73L104 68L142 40Q150 34 164 34L206 34Q216 34 222 40L250 68L360 74Q374 76 375 86L374 108Q374 116 366 116L32 116Q22 116 22 104Z',gh:[126,67,154,42,213,42,238,67],pil:[166],por:[162,246],w:[92,308],r:25,cy:116,f:[360,79,13,13],t:[24,79,8,15],v:1,cr:1,bl:74},
 picapeP:{b:'M26 110L27 76Q27 72 32 72L160 72L172 38Q175 31 184 31L226 31Q234 31 240 37L272 70L344 77Q357 79 358 90L359 114Q359 120 353 120L32 120Q26 120 26 110Z',gh:[172,70,182,40,232,40,260,70],pil:[],por:[166,262],w:[86,298],r:25,cy:118,f:[340,81,16,14],t:[27,78,7,20],v:1,bed:160,bl:76},
 picapeG:{b:'M18 104L19 64Q19 60 24 60L140 60L150 26Q153 18 164 18L246 18Q256 18 263 25L292 58L360 64Q376 67 377 80L378 106Q378 114 370 114L26 114Q18 114 18 104Z',gh:[151,57,162,27,250,27,279,57],pil:[208],por:[146,206,282],w:[82,316],r:30,cy:113,f:[356,69,20,14],t:[19,66,8,22],v:1,bed:140,bl:64},
 suv:{b:'M34 106L35 66Q36 56 44 52L62 26Q68 18 82 17L218 17Q232 18 242 27L276 58L336 65Q354 69 356 84L357 108Q357 116 349 116L42 116Q34 116 34 106Z',gh:[60,55,78,27,226,27,262,58],pil:[106,168],por:[104,166,264],w:[90,298],r:30,cy:112,f:[322,68,32,11],t:[36,60,14,14],v:0,rack:1,bl:66},
 van:{b:'M26 110L26 34Q27 20 42 19L300 19Q318 20 326 34L346 72Q352 80 352 92L352 112Q352 120 344 120L34 120Q26 120 26 110Z',gh:[38,60,40,31,306,31,326,60],pil:[104,168,234],por:[166,234,318],w:[92,290],r:23,cy:119,f:[338,82,13,14],t:[27,74,7,24],v:1,bl:70},
 peruaQ:{b:'M30 112L31 78L48 40Q52 31 62 30L216 30Q224 30 230 36L262 70L350 76Q362 78 363 90L364 114Q364 120 358 120L36 120Q30 120 30 112Z',gh:[48,68,62,39,222,39,250,69],pil:[122,182],por:[120,180,254],w:[92,302],r:24,cy:119,f:[348,81,14,14],t:[31,76,7,24],v:1,rack:1,bl:74},
 esportivo:{b:'M26 106L30 80Q34 72 52 68L88 62Q120 38 156 35L190 35Q212 36 232 48L262 66Q330 70 356 86Q370 94 371 106L369 113Q368 118 360 118L36 118Q26 118 26 106Z',gh:[112,62,148,42,206,42,246,65],pil:[160],por:[150,250],w:[92,306],r:28,cy:115,f:[332,79,30,9],t:[31,74,20,9],v:0,aero:1,bl:74},
};
const mistura=(h,k)=>{const n=parseInt(h.slice(1),16),t=k<0?0:255,a=Math.abs(k);return '#'+[16,8,0].map(s=>Math.round(((n>>s)&255)*(1-a)+t*a).toString(16).padStart(2,'0')).join('')};
let _uid=0;
function roda(x,y,r,est){
  const R=r*.66,c=est==='ferro'?'#3b3e43':'#c9ced2';let s='';
  if(est==='calota') s=[...Array(10)].map((_,i)=>{const a=i*Math.PI/5;return `<circle cx="${x+Math.cos(a)*R*.72}" cy="${y+Math.sin(a)*R*.72}" r="1.5" fill="#6f767d"/>`}).join('');
  if(est==='ferro') s=[...Array(8)].map((_,i)=>{const a=i*Math.PI/4;return `<circle cx="${x+Math.cos(a)*R*.66}" cy="${y+Math.sin(a)*R*.66}" r="2" fill="#15161a"/>`}).join('');
  const n={liga:5,esportiva:10}[est];
  if(n) s=`<circle cx="${x}" cy="${y}" r="${R*.88}" fill="#26282d"/>`+[...Array(n)].map((_,i)=>{const a=i*2*Math.PI/n-1.57;return `<line x1="${x}" y1="${y}" x2="${x+Math.cos(a)*R*.94}" y2="${y+Math.sin(a)*R*.94}" stroke="${c}" stroke-width="${n===5?5.4:2.4}"/>`}).join('');
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="#17181b"/><circle cx="${x}" cy="${y}" r="${r-2.5}" fill="none" stroke="#33353a" stroke-width="1.2"/><circle cx="${x}" cy="${y}" r="${R}" fill="${c}"/>${s}<circle cx="${x}" cy="${y}" r="${R*.24}" fill="#8b9298" stroke="#4a4e54"/>`;
}
// Desenha o carro no estado em que ele está: amassado, enferrujado, sujo, rebaixado...
function desenha(car,op={}){
  const m=MOD[car.m],B=CORPO[m.corpo],u='c'+(++_uid),cor=CORES[car.cor]||'#999',lat=car.comp.lataria,g=B.gh,dy=car.reb?6:0;
  const est=car.roda||(m.ini<2000&&car.ano<2005?(B.cr?'liga':'calota'):m.corpo==='picapeP'?'ferro':'liga');
  const gh=`M${g[0]} ${g[1]}L${g[2]} ${g[3]}L${g[4]} ${g[5]}L${g[6]} ${g[7]}Z`,esc=car.pel?'#14171c':'#7fa3b5',cromo=B.cr?'#d9dee1':B.v?'#2a2c30':mistura(cor,-.12);
  const [xr,xf]=B.w,xm=(xr+xf)/2,sem=(car.placa||'ABC1D23').charCodeAt(1)%30;
  let d='';
  if(lat<75) d+=`<path d="M${xm-60+sem} ${B.bl+18}l26 -3" stroke="#fff" stroke-opacity=".6" stroke-width="1.2"/><path d="M${xm+10} ${B.bl+30}l18 4" stroke="#fff" stroke-opacity=".5"/>`;
  if(lat<62) d+=`<ellipse cx="${xf-62}" cy="${B.bl+22}" rx="15" ry="9" fill="#000" opacity=".22"/><path d="M${xf-75} ${B.bl+20}q13 -10 27 0" stroke="#fff" stroke-opacity=".45" fill="none"/>`;
  if(lat<48) d+=`<rect x="${B.por[B.por.length-2]}" y="${g[1]}" width="${B.por[B.por.length-1]-B.por[B.por.length-2]}" height="60" fill="#8a8f93" opacity=".75"/>`;
  if(lat<38) d+=[[xr-34,104,9],[xr+34,108,8],[xf-36,109,10],[xm,113,12]].map(([x,y,r])=>`<path d="M${x-r} ${y+5}q${r*.3} ${-r*1.5} ${r} ${-r*.8}q${r} 0 ${r} ${r*.8}z" fill="#7a3d17" opacity=".9"/>`).join('');
  const suj=Math.max(0,(70-car.limp)/70);
  return `<svg class="carro" viewBox="0 0 400 156" role="img" aria-label="${m.nome} ${car.ano} ${car.cor}">
<defs><linearGradient id="${u}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mistura(cor,.42)}"/><stop offset=".42" stop-color="${mistura(cor,.1)}"/><stop offset=".56" stop-color="${cor}"/><stop offset="1" stop-color="${mistura(cor,-.42)}"/></linearGradient>
<linearGradient id="${u}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${mistura(esc,.4)}"/><stop offset=".55" stop-color="${esc}"/><stop offset="1" stop-color="${mistura(esc,-.4)}"/></linearGradient>
<linearGradient id="${u}s" x1="0" y1="0" x2="0" y2="1"><stop offset=".35" stop-color="#8a6a44" stop-opacity="0"/><stop offset="1" stop-color="#7a5a36" stop-opacity="${suj*.9}"/></linearGradient>
<clipPath id="${u}c"><path d="${B.b}"/></clipPath><clipPath id="${u}w"><path d="${gh}"/></clipPath></defs>
<ellipse cx="${xm}" cy="${B.cy+B.r}" rx="182" ry="7" fill="#000" opacity=".28"/>
<g transform="translate(0 ${dy})">
${B.rack?`<path d="M${g[2]+8} ${g[3]-11}v-4H${g[4]-10}v4" fill="none" stroke="#33363b" stroke-width="2.6"/>`:''}
${B.aero?`<path d="M34 66l-6 -14h34l-4 12z" fill="${mistura(cor,-.3)}"/>`:''}
<path d="${B.b}" fill="url(#${u}a)" stroke="${mistura(cor,-.55)}" stroke-width="1.6"/>
<g clip-path="url(#${u}c)">
${B.bed?`<path d="M20 ${B.bl}H${B.bed}" stroke="${mistura(cor,-.6)}" stroke-width="5"/><path d="M${B.bed+3} ${B.bl}V118" stroke="#000" stroke-opacity=".45" stroke-width="1.6"/>`:''}
${B.por.map(x=>`<path d="M${x} ${g[1]-2}V${B.cy-8}" stroke="#000" stroke-opacity=".38" stroke-width="1.3"/>`).join('')}
${B.por.slice(1).map((x,i)=>`<rect x="${B.por[i]+7}" y="${B.bl+7}" width="13" height="4" rx="1.6" fill="${B.v?'#1d1f23':mistura(cor,-.25)}"/>`).join('')}
<path d="M10 ${B.bl+3}H390" stroke="#fff" stroke-opacity=".34" stroke-width="1.5"/>
<path d="M10 ${B.bl+24}H390" stroke="${B.v?(B.cr?'#dfe3e5':'#1c1e22'):'#000'}" stroke-opacity="${B.v?.9:.15}" stroke-width="${B.v?3.4:1.4}"/>
<rect x="0" y="${B.cy-9}" width="400" height="20" fill="#17181b" opacity=".85"/>
<rect x="0" y="${B.cy-23}" width="${B.gh[0]>60||B.v?46:40}" height="13" fill="${cromo}"/><rect x="${xf+B.r+8}" y="${B.cy-23}" width="60" height="13" fill="${cromo}"/>
${m.seg==='eletrico'?`<rect x="60" y="104" width="280" height="3" fill="#38d0e0"/>`:''}
${d}
<rect x="${B.t[0]}" y="${B.t[1]}" width="${B.t[2]}" height="${B.t[3]}" rx="2" fill="#c01818" stroke="#5d0b0b"/><rect x="${B.t[0]+1}" y="${B.t[1]+B.t[3]*.6}" width="${B.t[2]-2}" height="${B.t[3]*.24}" fill="#ff9b3d"/>
<rect x="${B.f[0]}" y="${B.f[1]}" width="${B.f[2]}" height="${B.f[3]}" rx="${B.v?2:5}" fill="#f4f7ea" stroke="#5a6066"/><rect x="${B.f[0]+B.f[2]*.2}" y="${B.f[1]+2}" width="${B.f[2]*.35}" height="${B.f[3]-4}" fill="#fff"/>
<circle cx="${xr}" cy="${B.cy-dy}" r="${B.r+5}" fill="#0e0f11"/><circle cx="${xf}" cy="${B.cy-dy}" r="${B.r+5}" fill="#0e0f11"/>
<rect width="400" height="130" fill="url(#${u}s)"/></g>
<path d="${gh}" fill="url(#${u}g)" stroke="#14161a" stroke-width="3" stroke-linejoin="round"/>
<g clip-path="url(#${u}w)">${car.pel?'':`<path d="M${g[4]-44} ${g[7]}q2 -20 11 -20q9 0 11 20z" fill="#1e2227" opacity=".55"/>`}<path d="M${g[2]+30} 0l-34 90h16l34 -90zM${g[4]-14} 0l-34 90h7l34 -90z" fill="#fff" opacity=".22"/>
${B.pil.map(x=>`<rect x="${x-3}" y="0" width="6" height="90" fill="#15171b"/>`).join('')}</g>
<path d="M${g[6]-9} ${g[7]-4}h11q4 0 4 5v4h-15z" fill="${B.v?'#1c1e22':mistura(cor,-.1)}" stroke="#111"/>
${op.preco?`<text x="${(g[0]+g[6])/2}" y="${g[1]-7}" text-anchor="middle" class="giz" font-size="23">${op.preco}</text>`:''}
</g>${roda(xr,B.cy,B.r,est)}${roda(xf,B.cy,B.r,est)}</svg>`;
}

// ---- Avatar do usuário ----
const PELE=['#f6d3b8','#e8b48f','#c98a5e','#9c623d','#6e4128','#472818'],CABCOR=['#1b1512','#4a2c1a','#8a5a2b','#d6a84f','#a63b1e','#9a9a9a','#e9e6df'];
const CAB=['Careca','Curto','Topete','Cacheado','Black','Chanel','Longo','Coque'],BARBA=['Sem barba','Bigode','Cavanhaque','Barba cheia'],ACESS=['Nada','Óculos','Óculos de sol','Boné','Boné e óculos'],CAMISA=['#1746d1','#d8261c','#f5b800','#14161a','#ffffff','#1f7a4d','#e2641b'];
function avatar(a,fundo='#ffd23d'){
  const p=PELE[a.pele],c=CABCOR[a.cabcor],s=mistura(p,-.2);
  const tras={4:`<circle cx="50" cy="36" r="29" fill="${c}"/>`,5:`<path d="M24 38q0 -24 26 -24t26 24v24h-52z" fill="${c}"/>`,6:`<path d="M23 38q0 -25 27 -25t27 25v46h-54z" fill="${c}"/>`,7:`<circle cx="50" cy="11" r="10" fill="${c}"/>`,3:`<path d="M25 42q-4 -30 25 -30t25 30z" fill="${c}"/>`}[a.cab]||'';
  const frente={1:`<path d="M29 38q-2 -22 21 -22t21 22q-5 -11 -21 -11t-21 11z" fill="${c}"/>`,2:`<path d="M29 36q-2 -18 14 -20q20 -12 30 0q2 10 -2 20q-4 -11 -20 -10q-16 0 -22 10z" fill="${c}"/>`,3:[30,38,46,54,62,70].map((x,i)=>`<circle cx="${x}" cy="${i%5?21:29}" r="8" fill="${c}"/>`).join(''),4:`<path d="M28 36q4 -14 22 -14t22 14q-6 -6 -22 -6t-22 6z" fill="${c}"/>`,5:`<path d="M28 40q0 -22 22 -22t22 22q-8 -12 -22 -10t-22 10z" fill="${c}"/>`,6:`<path d="M28 44q-1 -26 22 -26t22 26q-4 -14 -20 -18q-10 14 -24 18z" fill="${c}"/>`,7:`<path d="M29 37q-1 -20 21 -20t21 20q-8 -10 -21 -10t-21 10z" fill="${c}"/>`}[a.cab]||'';
  const barba=['',`<path d="M40 54q10 -7 20 0q-10 3 -20 0z" fill="${c}"/>`,`<path d="M41 54q9 -6 18 0l-2 11q-7 5 -14 0z" fill="${c}"/>`,`<path d="M29 44q2 28 21 28t21 -28q-3 10 -10 9q-11 -4 -22 0q-7 1 -10 -9z" fill="${c}"/>`][a.barba];
  const oc=a.ac===1||a.ac===4?`<g fill="#fff" fill-opacity=".25" stroke="#1a1a1a" stroke-width="2"><circle cx="41" cy="43" r="7"/><circle cx="59" cy="43" r="7"/><path d="M48 43h4"/></g>`:a.ac===2?`<path d="M32 38h36v5q-3 8 -10 8t-8 -8q-1 8 -8 8t-10 -8z" fill="#14161a"/>`:'';
  const bone=a.ac>=3?`<path d="M27 33q0 -21 23 -21t23 21z" fill="${CAMISA[a.camisa]==='#ffffff'?'#d8261c':CAMISA[a.camisa]}"/><path d="M50 27h33q3 6 -4 7h-29z" fill="#14161a"/>`:'';
  return `<svg class="av" viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="${fundo}"/>${tras}<path d="M12 100q2 -24 38 -24t38 24z" fill="${CAMISA[a.camisa]}"/><path d="M42 62h16v15q-8 8 -16 0z" fill="${s}"/><path d="M29 40q0 -20 21 -20t21 20q0 28 -21 28t-21 -28z" fill="${p}"/><circle cx="29" cy="44" r="5" fill="${p}"/><circle cx="71" cy="44" r="5" fill="${p}"/><circle cx="41" cy="43" r="2.6" fill="#1a1412"/><circle cx="59" cy="43" r="2.6" fill="#1a1412"/><path d="M36 36q5 -3 10 0M54 36q5 -3 10 0" stroke="${a.cab?c:'#3a2a20'}" stroke-width="2" fill="none"/><path d="M50 45l-3 7h5" stroke="${s}" stroke-width="1.8" fill="none"/>${barba}<path d="M43 58q7 5 14 0" stroke="#7c2b22" stroke-width="2.2" fill="none" stroke-linecap="round"/>${frente}${oc}${bone}</svg>`;
}
const avRand=()=>({pele:R(6),cab:R(8),cabcor:R(7),barba:0,ac:[0,0,1,2,3][R(5)],camisa:R(7)});
function R(n){return Math.floor(Math.random()*n)}
