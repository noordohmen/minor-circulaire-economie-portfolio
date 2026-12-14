import { HTML } from '../web/page.js';
const ASSETS = /*ASSETS*/ {};
const HEIC_VENDOR = /*HEIC_VENDOR*/ {};
export const initialData = {
 about: {text:'Ik ben Noor Dohmen, vierdejaarsstudent Bedrijfskunde aan de HAN in Nijmegen. Tijdens de minor Circulaire Economie onderzoek ik hoe organisaties duurzamer en toekomstbestendiger kunnen werken.\n\nMijn interesses liggen bij procesverbetering, verandermanagement, kwaliteitsmanagement en innovatie. In dit portfolio laat ik zien aan welke projecten ik werk, hoe ik ze aanpak en wat ik daarvan leer.',photo:''},
 projects:[
 {id:'greenstories',title:'Greenstories',subtitle:'Duurzame vraagstukken, verrassende verhalen.',start:'2026-09',end:'2026-10',tags:['Duurzaamheid','Kortcyclisch project'],status:'Afgerond',art:'green',summary:'Een variant op Blackstories waarin duurzame vraagstukken centraal staan. Met verhalen en vragen wordt duurzaamheid bespreekbaar.',approach:'',result:'',reflection:'',team:'',duration:'September – oktober 2026',cover:'',files:[],updates:[],published:true},
 {id:'oceaanwebsite',title:'Duik in de diepte',subtitle:'Een oceanenwebsite voor kinderen.',start:'2026-10',end:'2026-10',tags:['Educatie','Website'],status:'Afgerond',art:'ocean',summary:'Een website voor kinderen over de oceanen. Een digitaal project waarin informatie op een toegankelijke manier wordt aangeboden.',approach:'',result:'',reflection:'',team:'',duration:'Oktober 2026',link:'',cover:'',files:[],updates:[],published:true},
 {id:'talis',title:'Talis',subtitle:'Deelmobiliteit begint bij mensen.',start:'2026-09',end:'2027-01',tags:['Deelmobiliteit','Verandermanagement','Grote opdracht'],status:'Bezig',art:'talis',summary:'Onderzoek naar verandermanagement rondom deelmobiliteit voor woningcorporatie Talis. Verschillende belangen en perspectieven vormen de basis voor een onderbouwd advies.',approach:'We verzamelen kennis via interviews en koppelen onze inzichten terug aan de opdrachtgevers. Daarbij stellen we kritische vervolgvragen om de verschillende perspectieven en belangen beter te begrijpen.',result:'Het onderzoek loopt nog. Het eindresultaat wordt hier later toegevoegd.',reflection:'Tijdens dit project oefen ik met actief vragen stellen, kritisch doorvragen en mijn eigen ideeën delen.',team:'',duration:'September 2026 – januari 2027',cover:'',files:[],updates:[],published:true},
 {id:'roelofs',title:'Roelofs',subtitle:'Duurzame impact concreet maken.',start:'2026-11',end:'2026-12',tags:['Circulariteit','IMPACT Dashboard','Kortcyclisch project'],status:'Bezig',art:'roelofs',summary:'Hoe help je projectteams en opdrachtgevers om duurzamere keuzes te maken? Bij Roelofs staat het IMPACT Dashboard centraal.',approach:'De opdracht richt zich op het onderzoeken van de customer journey, het ontwikkelen van een workshop en het uitwerken van een praktisch implementatieplan.',result:'Dit project loopt nog. De resultaten volgen na afronding.',reflection:'',team:'',duration:'November – december 2026',cover:'',files:[],updates:[],published:true},
 {id:'poes',title:'Poes',subtitle:'Experimenteren met AI en webdesign.',start:'2026-11',end:'2026-11',tags:['AI','Website','Kortcyclisch project'],status:'Bezig',art:'poes',summary:'Een AI-website voor Poes. Een project om de mogelijkheden van AI bij het maken van een website te verkennen.',approach:'',result:'',reflection:'',team:'',duration:'November 2026',cover:'',files:[],updates:[],published:true},
 {id:'innovatiehub',title:'Innovatiehub',subtitle:'Ruimte voor nieuwe ideeën.',start:'2026-12',end:'2026-12',tags:['Innovatie'],status:'Nog te starten',art:'hub',summary:'Een gepland project in december. De opdracht, aanpak en resultaten worden toegevoegd zodra het project begint.',approach:'',result:'',reflection:'',team:'',duration:'December 2026',cover:'',files:[],updates:[],published:true},
 {id:'lots-of-luck',title:'Lots of Luck',subtitle:'Een volgend digitaal experiment.',start:'2026-12',end:'2026-12',tags:['AI','Website','Kortcyclisch project'],status:'Nog te starten',art:'luck',summary:'Een geplande AI-website voor Lots of Luck. Het project start in december.',approach:'',result:'',reflection:'',team:'',duration:'December 2026',cover:'',files:[],updates:[],published:true}
 ],
 goals:[
 {id:'feedback',title:'Actief deelnemen en op tijd feedback vragen',description:'Ik wil eerder feedback vragen aan groepsgenoten en docenten, zodat ik mijn werk en aanpak tijdig kan verbeteren.',evidence:'Bij kortcyclische opdrachten vraag ik de opdrachtgever naar verwachtingen en feedback. Bij Talis koppelen we onze inzichten regelmatig terug aan de opdrachtgevers.',reflection:'',projects:['talis','roelofs']},
 {id:'mening',title:'Meer vertrouwen in mijn eigen mening en ideeën',description:'Ik wil mijn ideeën eerder delen en beter leren onderbouwen waarom ik een bepaalde keuze maak.',evidence:'Bij Talis deel ik actief mijn ideeën en stel ik kritische vervolgvragen tijdens gesprekken.',reflection:'',projects:['talis']},
 {id:'comfortzone',title:'Vaker uit mijn comfortzone stappen',description:'Ik wil mezelf uitdagen om dingen te doen die ik anders sneller vermijd en samenwerken met verschillende mensen.',evidence:'Ik neem deel aan kortcyclische opdrachten, werk met andere mensen en oefen met kritische vragen stellen tijdens interviews.',reflection:'',projects:['talis','roelofs']}
 ]
};

// Apply the requested content corrections once; future editor saves retain the revision.
export function applyFeedback(data){
 if((data.feedbackRevision||0)>=1)return data;
 const green=data.projects.find(p=>p.id==='greenstories');
 if(green){green.end='2026-11';green.duration=green.duration==='September – oktober 2026'?'September – november 2026':green.duration;green.cover=green.cover||'/assets/greenstories-doosje.jpg';if(!green.files.some(f=>f.id==='greenstories-box'))green.files.push({id:'greenstories-box',name:'Greenstories — ontwerp doosje.jpg',url:'/assets/greenstories-doosje.jpg',type:'image/jpeg',size:180294});}
 const ocean=data.projects.find(p=>p.id==='oceaanwebsite');
 if(ocean){ocean.link='https://noordohmen.github.io/duik-in-de-diepte/';ocean.tags=Array.from(new Set(['AI',...ocean.tags]));ocean.summary='Mijn allereerste AI-project en de eerste website die ik ooit heb gemaakt: een oceanenwebsite voor kinderen. Een leerzaam eerste experiment met AI en webdesign.';ocean.result='De website Duik in de diepte staat online. Kinderen kunnen hier de oceanen ontdekken.';ocean.reflection=[ocean.reflection,'Dit was mijn eerste AI-project en mijn eerste eigen website. Ik vond het erg leerzaam om voor het eerst zelf een website te maken met AI.'].filter(Boolean).join('\n\n');}
 const poes=data.projects.find(p=>p.id==='poes');
 if(poes){poes.link='https://dg-poes-modern.noordohmen.chatgpt.site/';poes.originalLink='https://dgpoes.nl/';poes.duration='Ongeveer 4 dagen';poes.summary='Een vernieuwde website voor damesgenootschap Poes, gemaakt met AI. Vanuit de bestaande website heb ik gewerkt aan een nieuwe, geoptimaliseerde versie.';poes.approach='Ik heb in totaal ongeveer vier dagen gewerkt aan het optimaliseren van de website: alle informatie goed neerzetten, foto’s uploaden, linkjes toevoegen en de verschillende onderdelen verder uitwerken.';poes.result='De huidige versie van de vernieuwde website staat online. Via de links hieronder kun je het resultaat en de oorspronkelijke website bekijken.';}
 data.feedbackRevision=1;return data;
}


export function applyMedia(data){
 if((data.mediaRevision||0)>=2)return data;
 const add=(p,key,name)=>{if(!p.files.some(f=>f.id===key)){const a=ASSETS[key];p.files.push({id:key,name:name||a.name,url:'/assets/'+key+(a.type==='application/pdf'?'.pdf':'.jpg'),type:a.type,size:a.size});}};
 const ocean=data.projects.find(p=>p.id==='oceaanwebsite');if(ocean){ocean.approach=ocean.approach||'Voor dit eerste AI-project maakte ik een website voor kinderen over de oceanen. De website bevat een interactieve kaart met onderwerpen en quizzen. Zo kon ik voor het eerst ervaren hoe ik met AI een eigen website kan maken.';ocean.cover=ocean.cover||'/assets/oceaan-preview.jpg';add(ocean,'oceaan-preview');}
 const poes=data.projects.find(p=>p.id==='poes');if(poes){poes.result=poes.result.replace('Via de links hieronder','Via de knoppen bovenaan');poes.cover=poes.cover||'/assets/poes-preview.jpg';add(poes,'poes-preview');}
 const green=data.projects.find(p=>p.id==='greenstories');if(green){green.result=green.result||'Een Greenstories-spel met duurzame raadsels, een ontworpen doosje, een proefprint van de kaartjes en een handleiding. De beschikbare bestanden zijn hieronder te bekijken en te downloaden.';add(green,'greenstories-kaartjes-preview');add(green,'greenstories-kaartjes');add(green,'greenstories-handleiding');}
 data.mediaRevision=2;return data;
}
const isAssetPath=x=>typeof x==='string'&&/^\/assets\/[a-z0-9-]+\.(jpg|pdf)$/.test(x)&&!!ASSETS[x.slice(8).replace(/\.(jpg|pdf)$/,'')];

const headers={'X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin','X-Robots-Tag':'noindex, nofollow','Content-Security-Policy':"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; object-src 'none'; frame-src https://workshop-impact-dashboard.web.app 'self' https://dg-poes-modern.noordohmen.chatgpt.site https://dgpoes.nl https://noordohmen.github.io https://lotsofluck.nl; base-uri 'none'; form-action 'self'; frame-ancestors 'self' https://chatgpt.com"};
const json=(data,status=200,extra={})=>new Response(JSON.stringify(data),{status,headers:{...headers,'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store',...extra}});
const admin=(req,env)=>!!env.ADMIN_EMAIL && !!req.headers.get('oai-authenticated-user-id') && req.headers.get('oai-authenticated-user-email')?.toLowerCase()===env.ADMIN_EMAIL.toLowerCase();
const safeURL=x=>typeof x==='string'&&(x===''||/^https:\/\/[^\s]+$/.test(x)||/^\/files\/[a-zA-Z0-9-]+$/.test(x)||isAssetPath(x));
const validCrop=c=>c===undefined||(c&&typeof c==='object'&&!Array.isArray(c)&&Number.isFinite(c.zoom)&&c.zoom>=1&&c.zoom<=3&&Number.isFinite(c.x)&&c.x>=0&&c.x<=100&&Number.isFinite(c.y)&&c.y>=0&&c.y<=100);
export function validData(d){
 if(!d||!Array.isArray(d.projects)||!Array.isArray(d.goals)||d.projects.length>100||d.goals.length>100||!d.about||typeof d.about.text!=='string'||!safeURL(d.about.photo)) return false;
 if(d.about.gallery!==undefined&&(!Array.isArray(d.about.gallery)||d.about.gallery.length>100||d.about.gallery.some(f=>!f||!safeURL(f.url)||!String(f.type||'').startsWith('image/')||typeof f.caption!=='string'||f.caption.length>1000)))return false;
 if(d.homeGallery!==undefined&&(!Array.isArray(d.homeGallery)||d.homeGallery.length>100||d.homeGallery.some(f=>!f||!safeURL(f.url)||!String(f.type||'').startsWith('image/')||typeof f.caption!=='string'||f.caption.length>1000)))return false;
 if(!validCrop(d.about.photoCrop)||(d.about.gallery||[]).some(f=>!validCrop(f.crop))||(d.homeGallery||[]).some(f=>!validCrop(f.crop)))return false;
 const ids=new Set();
 for(const p of d.projects){if(!validCrop(p.coverCrop)||!validCrop(p.showcaseCrop)||(p.files||[]).some(f=>!validCrop(f.crop)))return false;if(p.sectionVisibility!==undefined&&(!p.sectionVisibility||typeof p.sectionVisibility!=='object'||Array.isArray(p.sectionVisibility)||Object.entries(p.sectionVisibility).some(([k,v])=>!['summary','approach','result','reflection','photos','updates'].includes(k)||typeof v!=='boolean')))return false;if(p.difficulty!==undefined&&p.difficulty!==''&&(!Number.isInteger(Number(p.difficulty))||Number(p.difficulty)<1||Number(p.difficulty)>10))return false;if(!p||typeof p.id!=='string'||!/^[a-z0-9-]{1,80}$/.test(p.id)||ids.has(p.id)||typeof p.title!=='string'||!p.title.trim()||!Array.isArray(p.tags)||!p.tags.every(t=>typeof t==='string'&&t.length<100)||!Array.isArray(p.files)||!Array.isArray(p.updates)||!safeURL(p.cover)||!safeURL(p.showcaseCover||'')||!safeURL(p.link||'')||!safeURL(p.originalLink||'')||!['Afgerond','Bezig','Nog te starten'].includes(p.status))return false;if(p.firstVersionImages!==undefined&&(!Array.isArray(p.firstVersionImages)||p.firstVersionImages.some(f=>!f||!safeURL(f.url)||!String(f.type||'').startsWith('image/')||!p.files.some(a=>a.url===f.url))))return false;if(p.beforeImages!==undefined&&(!Array.isArray(p.beforeImages)||p.beforeImages.some(f=>!f||!safeURL(f.url)||!String(f.type||'').startsWith('image/')||!p.files.some(a=>a.url===f.url))))return false;if(p.originalVideo&&(!safeURL(p.originalVideo.url)||!String(p.originalVideo.type||'').startsWith('video/')||!p.files.some(a=>a.url===p.originalVideo.url)))return false;if(p.firstVersionVideo&&(!safeURL(p.firstVersionVideo.url)||!String(p.firstVersionVideo.type||'').startsWith('video/')||!p.files.some(a=>a.url===p.firstVersionVideo.url)))return false;if(['startDate','endDate'].some(k=>p[k]&&!/^\d{4}-\d{2}-\d{2}$/.test(p[k])))return false;ids.add(p.id);for(const k of ['summary','subtitle','approach','result','reflection','team','duration','start','end','art'])if(typeof p[k]!=='string'||p[k].length>30000)return false;for(const f of p.files)if(!f||typeof f.id!=='string'||(!/^\/files\/[a-zA-Z0-9-]+$/.test(f.url)&&!isAssetPath(f.url))||typeof f.name!=='string'||typeof f.type!=='string')return false;for(const u of p.updates)if(!u||typeof u.date!=='string'||typeof u.title!=='string'||typeof u.text!=='string')return false;}
 const goals=new Set();for(const g of d.goals){if(!g||typeof g.id!=='string'||goals.has(g.id)||!Array.isArray(g.projects)||!g.projects.every(id=>ids.has(id)))return false;goals.add(g.id);for(const k of ['title','description','evidence','reflection'])if(typeof g[k]!=='string'||g[k].length>30000)return false;}
 return true;
}
export function applyImported(data,manifest){
 if(!data.poesDomainRevision){const p=data.projects.find(p=>p.id==='poes');if(p)p.link='https://dgpoes.nl/';data.poesDomainRevision=1;}
 if(!manifest||data.sourceImportRevision===manifest.revision)return data;
 for(const entry of manifest.records||[]){const p=data.projects.find(p=>p.id===entry.project);if(!p)continue;const f=entry.file;if(!p.files.some(a=>a.id===f.id))p.files.push(f);if(entry.kind==='before'){p.beforeImages=p.beforeImages||[];if(!p.beforeImages.some(a=>a.id===f.id))p.beforeImages.push(f);}else if(entry.kind==='video'){p.originalVideo=f;}}
 for(const p of data.projects){if(p.id==='lots-of-luck'){p.beforeCollage=true;p.beforeCaptured='12 november 2026';}if(p.id==='poes')p.beforeCaptured='19 november 2026';}
 data.sourceImportRevision=manifest.revision;return data;
}
export function applyNovemberUpdates(data){
 if(data.novemberUpdatesRevision)return data;
 const i=data.projects.findIndex(p=>p.id==='talis');if(i>0)data.projects.unshift(data.projects.splice(i,1)[0]);
 const poes=data.projects.find(p=>p.id==='poes');if(poes){poes.beforeCaptured='5 november 2026';poes.originalRecorded='19 november 2026';poes.startDate='2026-11-05';poes.endDate='2026-11-19';poes.duration='2 weken (5 t/m 19 november 2026)';poes.approach=poes.approach.replace('in totaal ongeveer vier dagen','in totaal twee weken').replace('ongeveer vier dagen','twee weken');poes.result='De vernieuwde Poes-website staat online. Bekijk het resultaat in het scrollbare venster bij Nieuw ontwerp. De oorspronkelijke website staat bij Oorspronkelijk.';}
 const luck=data.projects.find(p=>p.id==='lots-of-luck');if(luck){luck.start='2026-11';luck.startDate='2026-11-19';luck.status='Bezig';luck.duration='Gestart op 19 november 2026';luck.summary='Op 19 november ben ik gestart met het vernieuwen van de Lots of Luck-website met AI. De oorspronkelijke website is vastgelegd met screenshots en een schermopname.';}
 data.novemberUpdatesRevision=1;return data;
}
export function applyAboutPhotos(data){
 if(data.aboutPhotosRevision)return data;
 data.about.photo='/assets/noor-portret.jpg';
 data.about.gallery=data.about.gallery||[];
 if(!data.about.gallery.some(f=>f.id==='noor-talis-5215'))data.about.gallery.unshift({id:'noor-talis-5215',url:'/assets/noor-talis-5215.jpg',type:'image/jpeg',name:'Project talis.jpg',caption:'Project talis'});
 data.aboutPhotosRevision=1;return data;
}
export function applyIpega(data){
 if(data.ipegaRevision)return data;
 let p=data.projects.find(p=>p.id==='ipega-projectweek'||/ipega/i.test(p.title));
 if(!p){p={id:'ipega-projectweek',title:'IPEGA – projectweek',subtitle:'Een projectweek samen met Luna, Tein en Jibbe.',start:'2026-11',end:'2026-11',startDate:'2026-11-23',endDate:'2026-11-27',tags:['Projectweek'],status:'Bezig',art:'hub',summary:'Van maandag 23 tot en met vrijdag 27 november werk ik aan de IPEGA-projectweek, samen met Luna, Tein en Jibbe.',approach:'',result:'',reflection:'',team:'Luna, Tein en Jibbe',duration:'1 projectweek · maandag t/m vrijdag',link:'',cover:'',files:[],updates:[],published:true};const i=data.projects.findIndex(p=>p.id==='innovatiehub');data.projects.splice(i<0?data.projects.length:i,0,p);}
 else{p.start='2026-11';p.end='2026-11';p.startDate='2026-11-23';p.endDate='2026-11-27';p.team='Luna, Tein en Jibbe';p.status='Bezig';p.published=true;}
 data.ipegaRevision=1;return data;
}
export function applyDecemberUpdates(data){
 if(data.decemberUpdatesRevision)return data;
 for(const p of data.projects)p.tags=p.tags.filter(t=>t.trim().toLowerCase()!=='educatie');
 const p=data.projects.find(p=>p.id==='ipega-projectweek');
 if(p){
  p.title='IGEPA – projectweek';
  p.subtitle='Van gebruikt bannermateriaal naar festivaltenten.';
  p.summary='Samen met Luna, Tein en Jibbe onderzocht ik hoe bannermateriaal van IGEPA opnieuw gebruikt kan worden. Onze oplossing: het materiaal een tweede leven geven als tenten voor festivals.';
  p.approach='Tijdens de projectweek verkenden we verschillende toepassingen voor gebruikt bannermateriaal. We brachten ideeën samen in een brainstorm en werkten het concept van festivaltenten uit in een maquette. Daarbij onderzochten we hoe het materiaal als tentdoek opnieuw gebruikt kan worden.';
  p.result='Een concept voor festivaltenten van hergebruikt bannermateriaal, uitgewerkt in een maquette met kleine tenten en grotere overkappingen. De maquette maakt zichtbaar hoe het materiaal een nieuwe toepassing kan krijgen op een festivalterrein.';
  p.tags=['Hergebruik','Circulariteit','Projectweek'];p.status='Afgerond';
 }
 data.decemberUpdatesRevision=1;return data;
}
export function applyDifficulty(data){
 if(data.difficultyRevision)return data;
 const levels={oceaanwebsite:2,poes:5,'lots-of-luck':7};
 for(const p of data.projects)if(levels[p.id])p.difficulty=String(levels[p.id]);
 data.difficultyRevision=1;return data;
}
export function applyProjectNames(data){
 if(data.projectNamesRevision)return data;
 const names={poes:'Website genootschap','lots-of-luck':'Webshop Lots of Luck'};
 for(const p of data.projects)if(names[p.id])p.title=names[p.id];
 data.projectNamesRevision=1;return data;
}
export function applyLabelCleanup(data){
 if(data.labelCleanupRevision)return data;
 for(const p of data.projects)p.tags=p.tags.filter(t=>!/^verandermanagement$/i.test(t.trim()));
 data.labelCleanupRevision=1;return data;
}
export function applyProjectPresentation(data){
 if(data.projectPresentationRevision)return data;
 const ocean=data.projects.find(p=>p.id==='oceaanwebsite');if(ocean)ocean.team='Fien en Luna';
 const roelofs=data.projects.find(p=>p.id==='roelofs');if(roelofs)roelofs.cover='/assets/roelofs-logo.jpg';
 data.projectPresentationRevision=1;return data;
}
export function applyHomeGallery(data){
 if(!data.homeGallery){const candidates=[...(data.about.gallery||[]),...data.projects.filter(p=>p.published).flatMap(p=>p.files.filter(f=>String(f.type).startsWith('image/')).map(f=>({...f,caption:''})))];data.homeGallery=candidates.filter((f,i,a)=>a.findIndex(x=>x.url===f.url)===i).slice(0,6);}
 if(!data.homePresentationRevision){for(const p of data.projects)p.tags=p.tags.filter(t=>!['circulariteit','innovatie','website'].includes(t.trim().toLowerCase()));const talis=data.projects.find(p=>p.id==='talis');if(talis)talis.cover='/assets/noor-talis-5215.jpg';data.homePresentationRevision=1;}
 return data;
}
export function applyLessonAssignments(data){
 if(data.lessonAssignmentsRevision)return data;
 const ocean=data.projects.find(p=>p.id==='oceaanwebsite');if(ocean&&!ocean.tags.includes('Website'))ocean.tags.push('Website');
 for(const [id,title] of [['warroom','Warroom'],['escaperoom','Escaperoom']])if(!data.projects.some(p=>p.id===id))data.projects.push({id,title,subtitle:'Opdracht in de les',start:'',end:'',tags:['Opdrachten in de les'],status:'Bezig',art:'green',summary:'',approach:'',result:'',reflection:'',team:'',duration:'',link:'',cover:'',files:[],updates:[],published:true});
 data.lessonAssignmentsRevision=1;return data;
}
export function applyRoelofsWorkshop(data){
 if(data.roelofsWorkshopRevision)return data;
 const p=data.projects.find(p=>p.id==='roelofs');if(p){
 p.team='Tein, Jibbe en Luna';p.status='Bezig';p.link='https://workshop-impact-dashboard.web.app/';
 p.subtitle='Een interactieve kennismaking met het IMPACT Dashboard.';
 p.summary='Voor Roelofs ontwikkelen we een interactieve introductie van het IMPACT Dashboard. De vraag is hoe Roelofs het dashboard kan presenteren en promoten bij potentiële klanten, zoals gemeenten. Met een workshop laten we deelnemers kennismaken met het dashboard en de voordelen ervan.';
 p.approach='We begonnen met een meeting op kantoor, waar we uitleg kregen over Roelofs en de opdracht. Tijdens een volgende meeting lichtten we onze ideeën kort toe. Daarna werkten we alle vier aan de simulatie en de presentatie. Samen probeerden we de eerste versie van de simulatie uit en noteerden we welke aanpassingen nodig waren. Een ingeplande vervolgmeeting kon niet doorgaan. We plannen nog een meeting met onze contactpersoon en verwerken daarna zijn feedback.';
 p.result='Tot nu toe hebben we een interactieve presentatie en een website voor de testsimulatie gemaakt. De presentatie introduceert eerst het IMPACT Dashboard. Vervolgens kunnen deelnemers, bijvoorbeeld medewerkers van een gemeente, vragen beantwoorden zoals in het echte dashboard. Tot slot benoemen we de voordelen van het systeem. Dit is een eerste versie: de volgende stap is feedback ophalen bij Roelofs en die verwerken.';
 }
 data.roelofsWorkshopRevision=1;return data;
}
export function applyCurrentLotsWebsite(data){if(!data.currentLotsWebsiteRevision){const p=data.projects.find(p=>p.id==='lots-of-luck');if(p)p.link='https://lotsofluck.nl/';data.currentLotsWebsiteRevision=1;}return data;}
export function hideInnovatiehub(data){if(!data.innovatiehubHiddenRevision){const p=data.projects.find(p=>p.id==='innovatiehub');if(p)p.published=false;data.innovatiehubHiddenRevision=1;}return data;}
async function readData(env){const obj=await env.BUCKET.get('portfolio/content.json');const imported=await env.BUCKET.get('portfolio/import.json');return {data:hideInnovatiehub(applyCurrentLotsWebsite(applyRoelofsWorkshop(applyLessonAssignments(applyHomeGallery(applyProjectPresentation(applyLabelCleanup(applyProjectNames(applyDifficulty(applyDecemberUpdates(applyIpega(applyAboutPhotos(applyNovemberUpdates(applyImported(applyMedia(applyFeedback(obj?await obj.json():structuredClone(initialData))),imported?await imported.json():null)))))))))))))),etag:obj?obj.etag:'initial'};}

const allowedTypes=new Set(['image/jpeg','image/png','image/webp','image/gif','video/mp4','video/webm','video/quicktime','application/pdf','text/plain','application/vnd.openxmlformats-officedocument.wordprocessingml.document','application/vnd.openxmlformats-officedocument.presentationml.presentation','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet']);
export default {async fetch(req,env){try{
 const url=new URL(req.url);const path=url.pathname;const isAdmin=admin(req,env);
 if(path.startsWith('/vendor/')&&['GET','HEAD'].includes(req.method)){const name=path.slice(8);if(!Object.hasOwn(HEIC_VENDOR,name))return new Response('Not found',{status:404});return new Response(req.method==='HEAD'?null:HEIC_VENDOR[name],{headers:{...headers,'Content-Type':'text/javascript; charset=utf-8','Cache-Control':'public, max-age=86400','Content-Security-Policy':name==='heic2any-worker.js'?"default-src 'none'; script-src 'self'; connect-src 'none'":headers['Content-Security-Policy']}});}

 if(isAssetPath(path)&&['GET','HEAD'].includes(req.method)){const key=path.slice(8).replace(/\.(jpg|pdf)$/,'');const asset=ASSETS[key];return new Response(req.method==='HEAD'?null:Uint8Array.from(atob(asset.data),c=>c.charCodeAt(0)),{headers:{...headers,'Content-Type':asset.type,'Cache-Control':'public, max-age=3600','Content-Disposition':(url.searchParams.has('download')?'attachment':'inline')+"; filename*=UTF-8''"+encodeURIComponent(asset.name||key+'.jpg')}});}


 if(path==='/api/session')return json({admin:isAdmin,signedIn:!!req.headers.get('oai-authenticated-user-id')});
 if(path.startsWith('/api/')&&!['GET','HEAD'].includes(req.method)){
  if(!isAdmin)return json({error:'Alleen Noor kan dit portfolio aanpassen.'},403);
  if(req.headers.get('origin')!==url.origin)return json({error:'Ongeldige aanvraag.'},403);
 }
 if(path==='/api/content'&&req.method==='GET'){
 const {data,etag}=await readData(env);if(!isAdmin){data.projects=data.projects.filter(p=>p.published);const ids=new Set(data.projects.map(p=>p.id));data.goals=data.goals.map(g=>({...g,projects:g.projects.filter(id=>ids.has(id))}));}return json(data,200,{ETag:'"'+etag+'"','X-Portfolio-Revision':etag});
 }
 if(path==='/api/content'&&req.method==='PUT'){
  if(Number(req.headers.get('content-length')||0)>2000000)return json({error:'Te veel tekst. Verklein de inhoud.'},413);
  const body=await req.text();if(body.length>2000000)return json({error:'Te veel tekst.'},413);let data;try{data=JSON.parse(body);}catch{return json({error:'Ongeldige inhoud.'},400);}
  if(!validData(data))return json({error:'Controleer de projectvelden en links. Alleen https-links zijn toegestaan.'},400);
  const expected=req.headers.get('if-match')?.trim().replace(/^W\//i,'').replaceAll('"','');if(!expected)return json({error:'Herlaad de pagina voordat je opslaat.'},409);
  const opts={httpMetadata:{contentType:'application/json'},onlyIf:expected==='initial'?{etagDoesNotMatch:'*'}:{etagMatches:expected}};
  const saved=await env.BUCKET.put('portfolio/content.json',body,opts);if(!saved)return json({error:'Er is in een ander venster iets gewijzigd. Herlaad deze pagina.'},409);
  return json({ok:true},200,{ETag:'"'+saved.etag+'"','X-Portfolio-Revision':saved.etag});
 }
 if(path==='/api/upload'&&req.method==='POST'){
  const size=Number(req.headers.get('content-length')||0);if(size>61*1024*1024)return json({error:'Maximaal 60 MB per video.'},413);
  const form=await req.formData();const file=form.get('file');if(!file||typeof file==='string')return json({error:'Kies een bestand.'},400);
  const videoType=/\.(mov|qt)$/i.test(file.name)?'video/quicktime':/\.(mp4|m4v)$/i.test(file.name)?'video/mp4':/\.webm$/i.test(file.name)?'video/webm':'';const uploadType=videoType&&(!file.type||file.type==='application/octet-stream'||file.type.startsWith('video/'))?videoType:file.type;
  const maxMB=uploadType.startsWith('video/')?60:20;if(file.size>maxMB*1024*1024)return json({error:'Maximaal '+maxMB+' MB per bestand.'},413);
  if(!allowedTypes.has(uploadType))return json({error:'Kies een foto, video (MP4, WebM, MOV), pdf, tekstbestand of Office-document.'},400);
  const id=crypto.randomUUID();const name=file.name.replace(/[\r\n"\\/]/g,'_').slice(0,200);
  await env.BUCKET.put('files/'+id,await file.arrayBuffer(),{httpMetadata:{contentType:uploadType},customMetadata:{name}});
  return json({id,name,url:'/files/'+id,type:uploadType,size:file.size});
 }
 if(path.startsWith('/files/')&&['GET','HEAD'].includes(req.method)){
 const id=path.slice(7);if(!/^[a-zA-Z0-9-]+$/.test(id))return new Response('Niet gevonden',{status:404});
 const {data}=await readData(env);const projects=isAdmin?data.projects:data.projects.filter(p=>p.published);const publicRef=projects.some(p=>p.files.some(f=>f.url===path)||p.cover===path||p.showcaseCover===path)||data.about.photo===path||(data.about.gallery||[]).some(f=>f.url===path)||(data.homeGallery||[]).some(f=>f.url===path);
 if(!publicRef&&!isAdmin)return new Response('Niet gevonden',{status:404});
 let obj=await env.BUCKET.get('files/'+id);if(!obj)return new Response('Niet gevonden',{status:404});
 const type=obj.httpMetadata?.contentType||'application/octet-stream';const preview=type.startsWith('image/')||type.startsWith('video/')||type==='application/pdf';
 let rangeHeaders={};let status=200;const requested=req.headers.get('Range');if(type.startsWith('video/')&&requested){const match=/^bytes=(\d*)-(\d*)$/.exec(requested);const size=obj.size;if(!match||!size)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+(size||0)}});let start=match[1]?Number(match[1]):Math.max(0,size-Number(match[2]));let end=match[1]?(match[2]?Math.min(Number(match[2]),size-1):size-1):size-1;if(start>end||start>=size)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});obj=await env.BUCKET.get('files/'+id,{range:{offset:start,length:end-start+1}});status=206;rangeHeaders={'Content-Range':'bytes '+start+'-'+end+'/'+size,'Content-Length':String(end-start+1)};}
 return new Response(req.method==='HEAD'?null:obj.body,{status,headers:{...headers,...rangeHeaders,'Accept-Ranges':'bytes','Content-Type':type,'Content-Disposition':(url.searchParams.has('download')||!preview?'attachment':'inline')+"; filename*=UTF-8''"+encodeURIComponent(obj.customMetadata?.name||'bestand'),'Cache-Control':'private, no-store','Content-Security-Policy':"sandbox; default-src 'none'"}});
 }
 if(path.startsWith('/api/'))return json({error:'Niet gevonden'},404);
 if(!['GET','HEAD'].includes(req.method))return new Response('Niet toegestaan',{status:405});
 if(!['/','/leerdoelen','/over-mij','/beheer'].includes(path)&&!/^\/project\/[a-z0-9-]+$/.test(path))return new Response('Pagina niet gevonden',{status:404});
 return new Response(req.method==='HEAD'?null:HTML,{headers:{...headers,'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}});
 }catch(e){console.error('Portfolio request failed',e.message);return json({error:'De website kan dit nu niet laden. Probeer het opnieuw.'},500);}}};
