const express=require('express'),fs=require('fs'),path=require('path'),crypto=require('crypto');
const app=express(),PORT=process.env.PORT||3000,DIR=process.env.DATA_DIR||path.join(__dirname,'data'),FILE=path.join(DIR,'state.json');
const OPTIONS=['The Press Challenge',"Atividade de equipa (KPI's)",'Visita Nova Pintura','Visita Body','ID1','Centro de impressão 3D'];
fs.mkdirSync(DIR,{recursive:true});
const fresh=()=>({round:crypto.randomUUID(),votes:[],visitors:[],words:[]});
if(!fs.existsSync(FILE))fs.writeFileSync(FILE,JSON.stringify(fresh()));
function read(){try{const s=JSON.parse(fs.readFileSync(FILE,'utf8'));if(s.round&&Array.isArray(s.votes)&&Array.isArray(s.visitors)&&Array.isArray(s.words))return s}catch(e){}throw Error('Dados indisponíveis')}
function save(s){const temp=FILE+'.tmp';fs.writeFileSync(temp,JSON.stringify(s));fs.renameSync(temp,FILE)}
const hash=s=>crypto.createHash('sha256').update(s).digest('hex');
function cookie(req,name){const m=(req.headers.cookie||'').match(new RegExp('(?:^|;\\s*)'+name+'=([^;]*)'));return m?m[1]:null}
function identity(req,res){let id=cookie(req,'voteVisitor');if(!id||!/^[a-f0-9-]{36}$/.test(id)){id=crypto.randomUUID();res.set('Set-Cookie',`voteVisitor=${id}; Path=/; Max-Age=2592000; HttpOnly; SameSite=Lax; Secure`)}return hash(id)}
function stats(s){const freq=new Map();for(const w of s.words){const key=w.word.toLocaleLowerCase('pt-PT').normalize('NFC');const item=freq.get(key);if(item)item.count++;else freq.set(key,{word:w.word,count:1})}return {round:s.round,entered:s.visitors.length,voted:s.votes.length,words:[...freq.values()].sort((a,b)=>b.count-a.count||a.word.localeCompare(b.word,'pt-PT'))}}
app.use(express.json({limit:'4kb'}));app.use(express.static(path.join(__dirname,'public')));
app.get('/votar',(req,res)=>{const s=read(),id=identity(req,res);if(!s.visitors.includes(id)){s.visitors.push(id);save(s)}res.sendFile(path.join(__dirname,'public','votar.html'))});
app.get('/api/status',(req,res)=>{res.set('Cache-Control','no-store');const s=read(),id=cookie(req,'voteVisitor');const h=id?hash(id):'';res.json({...stats(s),hasVoted:s.votes.some(v=>v.id===h),hasWords:s.words.some(w=>w.id===h)})});
app.get('/api/cloud',(req,res)=>{res.set('Cache-Control','no-store');res.json(stats(read()))});
app.post('/api/vote',(req,res)=>{const s=read(),id=identity(req,res),{choices,round}=req.body||{};if(round!==s.round)return res.status(409).json({error:'Foi iniciada uma nova votação. Atualiza a página.'});if(!Array.isArray(choices)||choices.length!==3||new Set(choices).size!==3||!choices.every(x=>OPTIONS.includes(x)))return res.status(400).json({error:'Seleciona exatamente 3 opções diferentes.'});if(s.votes.some(v=>v.id===id))return res.status(409).json({error:'Já votaste nesta ronda.'});s.votes.push({id,choices});if(!s.visitors.includes(id))s.visitors.push(id);save(s);res.json({ok:true})});
function clean(w){return typeof w==='string'?w.trim().normalize('NFC').replace(/\s+/g,' '):''}
app.post('/api/words',(req,res)=>{const s=read(),id=identity(req,res),{words,round}=req.body||{};if(round!==s.round)return res.status(409).json({error:'Foi iniciada uma nova votação.'});if(!s.votes.some(v=>v.id===id))return res.status(403).json({error:'É necessário votar primeiro.'});if(s.words.some(w=>w.id===id))return res.status(409).json({error:'Já enviaste as palavras.'});if(!Array.isArray(words)||words.length!==2)return res.status(400).json({error:'Insere duas palavras.'});const cleaned=words.map(clean);if(cleaned.some(w=>!w||w.length>30||w.includes(' ')||!(/^[\p{L}\p{M}\p{N}-]+$/u.test(w))))return res.status(400).json({error:'Insere duas palavras individuais (máximo 30 caracteres cada).'});s.words.push({id,word:cleaned[0]},{id,word:cleaned[1]});save(s);res.json({ok:true})});
app.get('/api/results',(req,res)=>{const s=read(),counts=Object.fromEntries(OPTIONS.map(o=>[o,0]));s.votes.forEach(v=>v.choices.forEach(o=>{if(o in counts)counts[o]++}));res.set('Cache-Control','no-store');res.json({participants:s.votes.length,results:OPTIONS.map(name=>({name,votes:counts[name]})).sort((a,b)=>b.votes-a.votes||a.name.localeCompare(b.name))})});
app.post('/api/reset',(req,res)=>{if(!process.env.ADMIN_KEY)return res.status(503).json({error:'Define ADMIN_KEY nas variáveis de ambiente do Render.'});const supplied=req.get('x-admin-key')||'',expected=process.env.ADMIN_KEY;if(supplied.length!==expected.length||!crypto.timingSafeEqual(Buffer.from(supplied),Buffer.from(expected)))return res.status(401).json({error:'Chave incorreta.'});save(fresh());res.json({ok:true})});
app.get('/resultados',(req,res)=>res.sendFile(path.join(__dirname,'public','resultados.html')));
app.get('/health',(req,res)=>res.json({ok:true}));
app.listen(PORT,'0.0.0.0',()=>console.log('Voting cloud server listening on '+PORT));
