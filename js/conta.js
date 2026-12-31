// Contas: vários usuários por aparelho (localStorage) e cópia na nuvem do artifact (db) quando disponível.
// Para usar servidor próprio (ex.: Supabase), troque só puxaNuvem, enviaNuvem e pegaRanking.
const CH='dono-do-patio';let perfis={},nuvem=null,uid=null,estadoNuvem='procurando';
try{perfis=JSON.parse(localStorage.getItem(CH))||{}}catch{}
const gravaLocal=()=>{try{localStorage.setItem(CH,JSON.stringify(perfis))}catch{}};
let tEnv=0,enviando=false,sujo=false;
function salva(){if(!S)return;S.em=Date.now();perfis[S.id]=S;gravaLocal();sujo=true;clearTimeout(tEnv);tEnv=setTimeout(enviaNuvem,2500)}
async function enviaNuvem(){
  if(!nuvem||!uid||!S||!sujo)return;if(enviando){tEnv=setTimeout(enviaNuvem,1500);return}enviando=true;sujo=false;
  try{await nuvem.doc('data/users/'+uid+'/'+S.id).set({estado:JSON.stringify(S),em:S.em});
    await nuvem.doc('ranking/'+uid).set({apelido:S.user.apelido,loja:S.user.loja,cidade:S.user.cidade,avatar:S.user.avatar,patr:patrimonio(),nivel:nivel(),vendas:S.stats.vendas,dia:S.dia});estadoNuvem='ok'}
  catch(e){estadoNuvem='local';sujo=true}
  enviando=false;
}
async function puxaNuvem(){
  try{const c=window.claude;if(!c?.use){estadoNuvem='local';return}
    const [d,u]=await Promise.all([c.use('db'),c.use('user')]);uid=u?await u.id():null;if(!d||!uid){estadoNuvem='local';return}nuvem=d;
    const s=await d.collection('data/users/'+uid).get();
    for(const x of s.docs){const v=x.data();try{const e=JSON.parse(v.estado);if(!perfis[e.id]||(perfis[e.id].em||0)<v.em)perfis[e.id]=e}catch{}}
    gravaLocal();estadoNuvem='ok'}catch(e){estadoNuvem='local'}
}
async function pegaRanking(){if(!nuvem)return null;try{const s=await nuvem.collection('ranking').orderBy('patr','desc').limit(50).get();return s.docs.map(d=>({id:d.id,...d.data()}))}catch{return null}}
async function apagaPerfil(id){delete perfis[id];gravaLocal();if(nuvem&&uid)try{await nuvem.doc('data/users/'+uid+'/'+id).delete()}catch{}}
