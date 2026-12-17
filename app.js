const $=s=>document.querySelector(s),main=$('main'),modal=$('dialog'),select=$('select')
const icons={
pin:'M12 22S4 14 4 9a8 8 0 0 1 16 0q0 5-8 13M15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
home:'M3 10l9-8 9 8v11h-6v-7H9v7H3z',
book:'M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5q-6-2-10 1v15',
stats:'M4 20v-6m8 6V4m8 16V9',
list:'M8 5H4v17h16V5h-4M8 3h8v4H8zM8 14l3 3 5-6',
arrow:'M4 12h16m-7-7 7 7-7 7',
time:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
bolt:'M14 2 4 14h7l-1 8 10-12h-7z',
again:'M3 11a9 9 0 1 1 2 7M3 4v7h7',
car:'M3 17V9l3-6h12l3 6v8H3zm0-8h18M6 13h2m8 0h2M5 17v3m14-3v3',
cross:'M12 22V3m-5 5 5-5 5 5M2 13h20m-4-4 4 4-4 4',
speed:'M3 19a10 10 0 1 1 18 0zM12 15l5-7M6 12h1m5-6v1',
safe:'M12 2 3 6v5q0 7 9 11 9-4 9-11V6zM8 12l3 3 5-6',
sign:'M12 2 2 12l10 10 10-10zM12 8v5m0 3v.1',
id:'M2 4h20v16H2zM6 15h4m-3-5a1 1 0 1 1 2 0 1 1 0 1 1-2 0m7 0h4m-4 4h4'}
function ic(k){return `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[k]}"/></svg>`}
const P='https://www.gba.gob.ar/seguridadvial/licencias_de_conducir',docs='https://www.gba.gob.ar/static/seguridadvial/docs/'
const refs={M:['Manual del conductor',docs+'manual_del_conductor.pdf'],A:['Ley PBA 15.402','https://normas.gba.gob.ar/documentos/7NZ8XKFk.html'],D:['Decreto PBA 532/09','https://normas.gba.gob.ar/documentos/B3yPzhj0.html'],N:['Ley nacional 24.449','https://www.argentina.gob.ar/normativa/nacional/818/actualizacion'],P:['Licencias PBA',P],Q:['Cuestionario provincial',docs+'cuestionario.pdf'],T:['Manual de tramitación',docs+'manual_tramitacion.pdf']}
const cities=[
['PBA general',P,['Confirmá el turno y los requisitos de tu municipio de domicilio.','Prepará DNI, certificados y comprobantes de pago solicitados.','Completá el curso de educación vial correspondiente a tu edad y clase.','Prepará el examen psicofísico, el teórico y el práctico con un vehículo B1.']],
['Avellaneda','https://www.mda.gob.ar/tramites/licencia-de-conducir/como-obtener-la-licencia-particular/',['Pedí turno en línea.','Llevá el DNI original con domicilio en Avellaneda y fotocopias de ambas caras.','Verificá tasas, antecedentes e infracciones antes del turno.','Participá de la charla obligatoria de seguridad vial y cumplí el curso que te corresponda.','Prepará las evaluaciones de salud, teoría y manejo.','Coordiná un auto B1 y un acompañante con DNI y licencia vigente para esa clase.'],'https://www.mda.gob.ar/tramites/licencia-de-conducir/tipos-de-tramites/'],
['Lanús','https://tramitesweb.lanus.gob.ar/tramites/183/licencia-de-conducir-principiantes',['Gestioná el turno y prepará DNI con domicilio en Lanús.','Consultá infracciones y verificá los sellados requeridos.','Completá el curso de primera licencia para B1.','Llevá el acta de compromiso y la declaración jurada de salud completas.','Prepará los exámenes clínico, visual, psicotécnico y teórico.','Para el práctico, coordiná un auto B1 con patente legible, seguro vigente, oblea y certificado de VTV cuando corresponda.'],'https://www.lanus.gob.ar/fichas/3574-licencias']]
const emptyData=()=>({city:0,checks:{},last:{},history:[]})
let db=emptyData(),active,timer,installer,page=0
function confirmReset(){
 pop('<h2>¿Resetear todo?</h2><p>Se borrarán el progreso de todos los temas, los errores, el historial, el simulacro en curso y las listas de trámites. El municipio volverá a PBA general.</p><p>Esto afecta a quienes usan Vía en este navegador. <b>No se puede deshacer.</b></p><div class="row">'+btn('Cancelar','modal.close()','muted')+btn('Resetear todo','resetAll()','danger')+'</div>')
}
function resetAll(){
 try{localStorage.removeItem('via.b1.1')}
 catch{
  pop('<h2>No se pudo resetear</h2><p>Revisá los permisos de almacenamiento del navegador y volvé a intentarlo.</p>')
  return
 }
 clearSession()
}
function clearSession(){
 clearInterval(timer)
 active=null
 db=emptyData()
 modal.close()
 home()
 main.insertAdjacentHTML('afterbegin','<aside role="status">Se borraron los datos de Vía. Ya podés empezar de cero.</aside>')
}
addEventListener('storage',e=>{
 if(e.key==='via.b1.1' && e.newValue===null)clearSession()
})
try{Object.assign(db,JSON.parse(localStorage.getItem('via.b1.1')))}catch{}
function save(){try{localStorage.setItem('via.b1.1',JSON.stringify(db))}catch{$('#status').textContent='Sin almacenamiento local'}}
Object.assign(refs,{
 S:['Señalización vial · Anexo L','https://www.argentina.gob.ar/normativa/recurso/30389/texactdto779-1995-anexoL/htm'],
 R:['Decreto 779/95 · Anexo 1','https://www.argentina.gob.ar/normativa/recurso/30389/texactdto779-1995-anexo1/htm'],
 C:['Código Civil y Comercial · art. 1754','https://www.argentina.gob.ar/normativa/nacional/235975/texto'],
 L:['Licencias de Lanús',cities[2][1]],B:['Manual de Lanús · B',manualLanus],V:['Manuales de Avellaneda',webAv]
})
const city=()=>cities[db.city][0],err=()=>bank().filter(p=>db.last[p.id]===false),by=t=>bank().filter(p=>p.t===t),correct=ps=>ps.filter(p=>db.last[p.id]).length
const link=([label,url])=>`<a target="_blank" rel="noopener" href="${url}">${label} ↗</a>`
const cite=p=>link(refs[p.ref]||['Ley 24.449 · art. '+p.ref,refs.N[1]])
const btn=(s,fn,cl='primary')=>`<button class="${cl}" onclick="${fn}">${s}</button>`
function show(html,n=0,top=true){
 clearInterval(timer);page=n;select.selectedIndex=db.city;select.disabled=n===4
 $('nav').innerHTML=['Inicio','Aprender','Mi progreso','Trámite'].map((s,i)=>btn(ic(['home','book','stats','list'][i])+s,['home()','learn()','progress()','local()'][i],n===i?'current':'')).join('')
 main.innerHTML=html
 if(top){main.focus({preventScroll:true});scrollTo(0,0)}
}
function pop(html){modal.innerHTML=btn('Cerrar ×','modal.close()','close')+html;modal.showModal()}
function sources(){pop(`<h2>Fuentes y alcance</h2><p>Auto particular B1 · Revisión del 16/12/2026. Preguntas propias basadas en material provincial y municipal. Las eliminatorias son una selección didáctica. La sede puede incluir preguntas a desarrollar.</p><p>Ante diferencias con cuestionarios antiguos, consultá la norma vigente. Verificá ordenanzas, señalización y requisitos en tu municipio.</p>${Object.values(refs).map(r=>'<p>'+link(r)+'</p>').join('')}`)}
function changeCity(i){db.city=i;save();local()}
function local(){
 const [name,url,items,extra]=cities[db.city]
 show(`<section class="paper"><small>PRIMERA LICENCIA · B1</small><h1>Tu trámite en ${name}</h1><p>Usá el selector superior para cambiar de municipio. La lista se guarda por separado. Practicás con el criterio provincial en los tres perfiles.</p>
 ${db.city===2?'<aside>Si llueve, Lanús informa que no toma el práctico. Confirmá la reprogramación con la sede.</aside>':''}
 ${studyLink()}${manuals()}<h3>Prepará el turno <span id="count"></span></h3>${items.map((x,i)=>`<label class="check"><input type="checkbox" onchange="check(${i},this.checked)" ${db.checks[name+i]?'checked':''}>${x}</label>`).join('')}
 <p>Guía orientativa. Si sos menor, consultá también la autorización y documentación familiar. Revisá los requisitos completos antes de ir.</p><p>${link(['Trámite oficial',url])}　${extra?link([db.city===2?'Formularios':'Tipos de trámite',extra]):''}</p>${btn('Practicar ahora','learn()')}</section>`,3);check()
}
function check(i,v){if(i!=null){db.checks[city()+i]=v;save()}$('#count').textContent=document.querySelectorAll('.check :checked').length+' / '+cities[db.city][2].length}
const meter=(a,b)=>`<div class="meter"><div style="width:${a/b*100}%"></div></div>`
function home(){
 const modes=[['book','Estudiar por tema','6 lecciones con ejemplos','learn()'],['bolt','Práctica rápida','10 preguntas con explicación','practice()'],['again','Repasar errores',err().length?err().length+' para volver a intentar':'Tus errores aparecerán acá','mistakes()']]
 show(`<section class="hero"><div><small>${ic('car')} AUTO PARTICULAR · B1</small><h1>Simulacro PBA</h1><p>Prepará el teórico de manejo de la<br>Provincia de Buenos Aires.</p><div class="facts">${ic('list')} 40 preguntas　${ic('time')} 120 min</div>${btn((db.exam?'Retomar simulacro':'Empezar simulacro')+ic('arrow'),'intro()')}</div></section>
 ${db.exam?restartControl():''}
 ${studyLink()}<h2>Elegí cómo practicar</h2><div class="grid">${modes.map(([k,title,sub,fn],i)=>btn(`<i class="c${i}">${ic(k)}</i><b>${title}</b><span>${sub}</span>${ic('arrow')}`,fn,'mode')).join('')}</div>
 <div class="row"><h2>Tu progreso</h2>${btn('Ver detalle '+ic('arrow'),'progress()','link')}</div>${summary()}
 <div class="row"><h2>Primera licencia · ${city()}</h2>${btn('Ver requisitos '+ic('arrow'),'local()','link')}</div>`)
}
function summary(){let n=correct(bank());return `<section class="box"><div class="row"><b>Preguntas acertadas · ${city()}</b><strong>${n} de ${bank().length}</strong></div>${meter(n,bank().length)}<span>${n?'Las preguntas compartidas entre municipios conservan tu última respuesta.':'Empezá una práctica para registrar tu primer acierto.'}</span></section>`}
function topics(){
 return '<div class="grid">'+temas.map((name,t)=>{
  const ps=by(t), n=correct(ps)
  const label='<i class="c'+t%3+'">'+ic(['sign','cross','speed','safe','car','id'][t])+'</i><b>'+name+'</b><span>'+n+' de '+ps.length+' acertadas</span>'+meter(n,ps.length)+ic('arrow')
  return '<article class="topic">'+btn(label,'lesson('+t+')','mode')+'<button class="review" aria-label="Repasar '+name+'" onclick="reviewTopic('+t+')">'+ic('again')+'Repasar</button></article>'
 }).join('')+'</div>'
}
function reviewTopic(t){
 if(!by(t).some(p=>p.id in db.last))return practice(by(t))
 pop('<h2>¿Repasar desde cero?</h2><p>Vas a borrar los aciertos y errores de <b>'+temas[t]+'</b> y volver a practicar las '+by(t).length+' preguntas. Los demás temas y tus simulacros se conservan.</p><div class="row">'+btn('Cancelar','modal.close()','muted')+btn('Empezar de cero','restartTopic('+t+')')+'</div>')
}
function restartTopic(t){
 modal.close()
 const ps=by(t)
 for(const p of ps)delete db.last[p.id]
 save()
 practice(ps)
}
function progress(){show(`<h1>Mi progreso</h1>${summary()}<h2>Por tema</h2>${topics()}<h2>Últimos simulacros</h2>${db.history.map(h=>`<div class="box row"><b>${h.date} · ${h.city}</b>${h.n}/40 · ${h.el}/5 eliminatorias <strong>${h.ok?'Aprobado':'No aprobado'}</strong></div>`).join('')||'<p>Todavía no completaste un simulacro.</p>'}${btn('Repasar errores','mistakes()')}<p>Los datos se guardan en este navegador.</p>`,2)}
function learn(){show(`<h1>Aprender por tema</h1>${studyLink()}${manuals()}<p>Leé la regla, mirá un ejemplo y probá lo que aprendiste.</p>${topics()}<h2>Señales ilustradas</h2><div class="gallery">${by(0).filter(p=>p.img).map(p=>btn(sign(p.img)+p.options[0],'explain('+p.id+')','tile')).join('')}</div>`,1)}
function explain(id){let p=preguntas[id];pop(sign(p.img)+'<h2>'+p.options[0]+'</h2><p>'+p.why+'</p>'+cite(p))}
function lesson(t){let [title,rule,example]=lecciones[t];show(`<section class="paper">${btn('← Temas','learn()','link')}<h1>${temas[t]}</h1><h3>${title}</h3><p>${rule}</p>${t===0?sign('pare')+sign('ceda'):''}<aside><b>En la calle</b><br>${example}</aside>${btn('Practicar · '+by(t).length+' preguntas','practice(by('+t+'))')}</section>`,1)}
function sign(k){
 if(typeof k==='number')return lanusSign(k)
 const circle='<circle cx="50" cy="50" r="44" fill="white" stroke="#d82026" stroke-width="9"/>', slash='<path stroke="#d82026" stroke-width="8" d="M19 19l62 62"/>'
 const diamond='<path fill="#ffcb13" stroke="black" stroke-width="3" d="M50 3 97 50 50 97 3 50Z"/>'
 const label=(s,n=55,color='black')=>`<text x="50" y="51" dominant-baseline="central" text-anchor="middle" font-family="Arial" font-size="${n}" font-weight="900" fill="${color}">${s}</text>`
 const art={pare:'<path fill="#cf1725" stroke="white" stroke-width="2" d="M30 2H70L98 30V70L70 98H30L2 70V30Z"/>'+label('PARE',31,'white'),ceda:'<path d="M9 12H91L50 86Z" fill="white" stroke="#d82026" stroke-width="10" stroke-linejoin="round"/>',entrada:'<circle fill="#d82026" cx="50" cy="50" r="48"/><path stroke="white" stroke-width="15" d="M16 50H84"/>',e:circle+label('E')+slash,x:circle+label('E')+slash+'<path stroke="#d82026" stroke-width="8" d="M81 19 19 81"/>',curva:diamond+'<path d="M37 74V54Q37 40 56 40" stroke="black" fill="none" stroke-width="9"/><path d="M53 27L72 40 53 53Z"/>',cruce:diamond+'<path stroke="black" stroke-width="11" d="M50 23V77M24 50H76"/>',max:circle+label('60',49),izq:circle+'<path d="M65 76V40H36" stroke="black" fill="none" stroke-width="10"/><path d="M40 23L19 40 40 57Z"/>'+slash,sema:diamond+'<rect x="39" y="21" width="22" height="58" rx="4"/>'+['red','#ffdd00','#13ba62'].map((c,i)=>`<circle cx="50" cy="${33+i*17}" r="7" fill="${c}"/>`).join('')}
 return k?`<svg role="img" aria-label="Señal vial" viewBox="0 0 100 100">${art[k]}</svg>`:''
}
function shuffle(xs){
 let a=xs.slice()
 for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
function intro(){
 if(db.exam){active=db.exam;render();return}
 pop(`<h2>Simulacro · ${city()}</h2><p>${db.city===2?'Selección de práctica de Lanús con 16 generales, 10 específicas y 14 señales. La distribución es orientativa. ':''}40 preguntas de opción múltiple. Tenés hasta 2 horas. El reloj sigue si salís y podés retomar en este navegador.</p><aside>Necesitás al menos <b>30 aciertos</b> y acertar las <b>5 eliminatorias</b>. Las vas a conocer al finalizar.</aside><p>Podés volver atrás y cambiar tus respuestas. Las que dejes en blanco cuentan como errores. Usamos preguntas propias y el criterio provincial.</p>${btn('Iniciar examen','exam()')}`)
}
function makeExam(){
 if(db.city===2)return examenLanus()
 const critical=shuffle(temas.map((_,t)=>shuffle(by(t).filter(p=>p.critical))[0])).slice(0,5)
 const ids=critical.map(p=>p.id)
 for(let t=0;t<6;t++){
 const quota=[8,7,6,7,6,6][t]-critical.filter(p=>p.t===t).length
 ids.push(...shuffle(by(t).filter(p=>!p.critical)).slice(0,quota).map(p=>p.id))
 }
 return {ids:shuffle(ids),city:city(),deadline:Date.now()+7200000}
}
function start(x){
 active={...x,i:0,a:{},orders:x.ids.map(()=>shuffle([0,1,2]))}
 if(x.deadline){db.exam=active;save()}
 render()
}
function restartControl(){
 return '<div class="restart">'+btn(ic('again')+'Reiniciar simulacro','confirmRestart()','link')+'</div>'
}
function confirmRestart(){
 if(!db.exam)return
 if(Date.now()>=db.exam.deadline){intro();return}
 pop('<h2>¿Reiniciar simulacro?</h2><p>Se descartarán las respuestas del intento actual sin registrar un resultado. Empezás con otra selección de 40 preguntas y 2 horas completas.</p><p>Tu historial y el progreso por tema se conservan.</p><div class="row">'+btn('Cancelar','modal.close()','muted')+btn('Reiniciar simulacro','restartExam()')+'</div>')
}
function restartExam(){
 if(!db.exam||Date.now()>=db.exam.deadline){modal.close();intro();return}
 exam()
}
function exam(){modal.close();start(makeExam())}
function practice(ps){start({ids:(ps?shuffle(ps):shuffle(bank()).sort((a,b)=>Number(!!db.last[a.id])-Number(!!db.last[b.id])).slice(0,10)).map(p=>p.id)})}
function mistakes(){err().length?practice(err()):pop('<h2>Sin errores pendientes</h2><p>Las preguntas que falles se guardan acá hasta que las aciertes.</p>'+btn('Práctica rápida','modal.close();practice()'))}
function tick(){
 let left=Math.ceil((active.deadline-Date.now())/1000)
 if(left<=0){modal.close();finish(true);return true}
 $('#clock').textContent=[Math.floor(left/3600),Math.floor(left%3600/60),left%60].map(x=>String(x).padStart(2,'0')).join(':')
}
function render(top=true){
 let {i,a,ids,orders,deadline,city}=active,p=preguntas[ids[i]],done=!deadline&&a[i]!=null,last=i===ids.length-1
 show(`<section class="paper">
 <div class="row">${btn(deadline?'Guardar y salir':'Salir','home()','link')}<b id="clock">${deadline?'':temas[p.t]}</b></div>
 <h3>${deadline?'Simulacro · '+city:'Práctica'} · ${i+1} de ${ids.length}</h3>${meter(Object.keys(a).length,ids.length)}
 ${!deadline&&db.city===2?questionNumber(p):''}${sign(p.img)}<h2>${p.q}</h2>
 ${orders[i].map((v,j)=>`<button class="option ${done?(v===0?'good':v===a[i]?'bad':''):v===a[i]?'chosen':''}" aria-pressed="${v===a[i]}" onclick="answer(${v})" ${done?'disabled':''}><b>${'ABC'[j]}</b>${p.options[v]}</button>`).join('')}
 ${done?`<aside role="status"><b>${a[i]===0?'¡Bien!':'La correcta es «'+p.options[0]+'»'}</b><p>${p.why}</p>${cite(p)}</aside>`:''}
 <div class="row actions">${deadline?btn('Revisar / entregar','mapExam()','link'):''}
 ${i?btn('Anterior','move(-1)','muted'):''}
 ${done||deadline?btn(last?(deadline?'Revisar':'Resultado'):'Siguiente →',last?(deadline?'mapExam()':'finish()'):'move(1)'):''}</div>
 ${deadline?restartControl():''}</section>`,4,top)
 if(deadline&&!tick())timer=setInterval(tick,500)
}
function answer(v){
 const {i,a,ids,deadline}=active
 if(deadline?tick():a[i]!=null)return
 a[i]=v
 if(!deadline)db.last[ids[i]]=v===0
 save();render(false)
 if(!deadline)$('aside').scrollIntoView({block:'nearest'})
}
function move(n){active.i+=n;save();render()}
function mapExam(){
 let {ids,a}=active
 pop(`<h2>Revisá tus respuestas</h2><p>Quedan ${ids.length-Object.keys(a).length} sin responder. Tocá un número para volver. Las verdes ya tienen respuesta.</p><div class="numbers">${ids.map((id,i)=>btn(i+1,'modal.close();active.i='+i+';render()',a[i]!=null?'good':'muted')).join('')}</div>${btn('Entregar examen','modal.close();finish()')}`)
}
function essential(x,id){return x.eliminatorias?x.eliminatorias.includes(id):preguntas[id].critical}
function grade({ids,a,eliminatorias}){
 let wrong=ids.filter((id,i)=>a[i]!==0),n=ids.length-wrong.length,el=5-wrong.filter(id=>essential({eliminatorias},id)).length
 return {n,el,ok:n>=30&&el===5,wrong}
}
function finish(timeout=false){
 clearInterval(timer)
 let {ids,a,deadline,city}=active,{n,el,ok,wrong}=grade(active)
 ids.forEach((id,i)=>db.last[id]=a[i]===0)
 if(deadline){
 db.history.unshift({date:new Date().toLocaleDateString('es-AR'),city,n,el,ok})
 db.history=db.history.slice(0,30);delete db.exam
 }
 save()
 show(`<section class="paper"><small>${timeout?'TIEMPO AGOTADO':deadline?'SIMULACRO · '+city:'PRÁCTICA'}</small><h1>${deadline?ok?'¡Aprobaste!':'No aprobaste':'Práctica completa'}</h1>
 <h3>${n} de ${ids.length} correctas · ${+(100*n/ids.length).toFixed(1)}%</h3>
 ${deadline?`<aside>${el} de 5 eliminatorias correctas. ${el<5?'Una eliminatoria incorrecta o en blanco alcanza para desaprobar. ':''}${n<30?'Te faltaron '+(30-n)+' aciertos para llegar al 75%.':''}</aside>`:''}
 <div class="row">${wrong.length?btn('Reintentar errores','practice(['+wrong+'].map(id=>preguntas[id]))'):''}${btn('Inicio','home()','muted')}</div>
 <h2>Corrección</h2>${[...wrong,...ids.filter(id=>!wrong.includes(id))].map(id=>{
 let p=preguntas[id],i=ids.indexOf(id),bad=a[i]!==0
 return `<details ${bad?'open':''}><summary>${bad?'✗':'✓'} ${i+1}. ${p.q} ${deadline&&essential(active,id)?' · Eliminatoria':''}</summary>${active.eliminatorias?questionNumber(p):''}${sign(p.img)}${bad?'<p>Tu respuesta — '+(p.options[a[i]]||'En blanco')+'</p>':''}<strong>${p.options[0]}</strong><p>${p.why}</p>${cite(p)}</details>`
 }).join('')}</section>`,2)
}
function install(){if(installer){installer.prompt();installer=null;return}
 pop('<h2>Instalar Vía</h2><p>En Android abrí el menú de Chrome y elegí Agregar a pantalla principal → Instalar. En iPhone usá Compartir → Agregar a inicio en Safari.</p><p>Esperá a ver “Lista sin conexión” antes de desconectarte. Los enlaces externos necesitan internet.</p>')}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();installer=e})
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>$('#status').textContent='Lista sin conexión').catch(()=>$('#status').textContent='Sin caché offline')
$('#pin').innerHTML=ic('pin')
home()

