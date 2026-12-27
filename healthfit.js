// HealthFit — paso 1: copia de seguridad, modo keto y rutina combinada.
// Se carga antes del script principal de index.html y workout.html.
// Todo es opcional: sin activarlo, la app se comporta como siempre.
const HF=(()=>{
  const leer=k=>{try{return JSON.parse(localStorage.getItem(k));}catch(e){return null;}};
  const guardar=(k,v)=>localStorage.setItem(k,JSON.stringify(v));

  // ── RUTINA DE BISERIES (5 días, unos 45 min) ──────────────────────────────
  const planCombinado={
    1:{name:'Torso A',color:'#00BEB8',short:'TOR A'},
    2:{name:'Pierna A',color:'#F97316',short:'PIE A'},
    3:{name:'Torso + cardio',color:'#3B82F6',short:'T+C'},
    4:{name:'Torso B',color:'#EF4444',short:'TOR B'},
    5:{name:'Pierna B',color:'#8B5CF6',short:'PIE B'},
    6:{name:'Descanso',color:'#94A3B8',short:'REST'},
    0:{name:'Descanso',color:'#94A3B8',short:'REST'},
  };
  const ej=(name,sets,alts=[],nota='',mas={})=>({name,sets,numSets:parseInt(sets),alts,nota,...mas});
  // Dos ejercicios seguidos de músculos distintos. Comparten "bi" y van juntos.
  const bi=(letra,x,y)=>[[x,y],[y,x]].map(([e,otro],i)=>({...e,bi:letra,biPos:i+1,
    nota:`Biserie ${letra}${i+1} con ${otro.name.toLowerCase()}`+(e.nota?'. '+e.nota:'')}));
  const DESCANSO_BI={cambio:20,ronda:90};
  const sinKg={sinKg:true};
  // Las series de pierna no llevan "·RIR" a propósito: así el ajuste por
  // objetivo (fuerza) no les sube la carga. El equilibrio va primero y solo,
  // y ninguna biserie junta dos ejercicios exigentes de pierna.
  const prensa=()=>ej('Prensa de pierna','3×12',['Media sentadilla (hasta 90°)'],'Sin bajar más de 90°');
  const equilibrio=()=>ej('Equilibrio a una pierna','3×30 s',[],'Antes, 5 min de bici suave',sinKg);
  const plancha=()=>ej('Plancha','3×40 s',['Ab wheel'],'',sinKg);
  const crunch=()=>ej('Crunch en polea','3×12',['Ab wheel']);
  const ejercicios={
    'Torso A':[
      ...bi('A',ej('Press banca barra','3×6-8·RIR2',['Press banca mancuernas','Press en máquina']),ej('Remo polea sentado','3×8-10·RIR2',['Remo mancuerna un brazo'])),
      ...bi('B',ej('Press militar mancuernas','3×10·RIR2',['Press Arnold']),ej('Jalón al pecho','3×10·RIR2',['Jalón agarre neutro'])),
      ...bi('C',ej('Curl bíceps barra','3×12·RIR1',['Curl mancuernas alternado']),ej('Extensión tríceps polea','3×12·RIR1',['Press francés (barra EZ)'])),
    ],
    'Pierna A':[
      equilibrio(),
      ...bi('A',ej('Step-up a cajón bajo','3×10',[],'Por pierna, despacio',sinKg),plancha()),
      ...bi('B',prensa(),crunch()),
      ...bi('C',ej('Curl isquios máquina tumbado','3×12',['Curl isquios máquina sentado']),ej('Elevación gemelos','3×15',['Elevación gemelos sentado'])),
    ],
    'Torso + cardio':[
      ...bi('A',ej('Press inclinado mancuernas','3×10·RIR2',['Press inclinado barra']),ej('Remo polea sentado','3×10·RIR2',['Remo mancuerna un brazo'])),
      ...bi('B',ej('Elevaciones laterales','3×15·RIR1',['Elevaciones laterales cable']),ej('Face pull polea','3×15·RIR1',['Elevaciones posteriores mancuernas'])),
      ej('Intervalos en bici','1×10 min',[],'30 s fuerte y 60 s suave, 6 veces',sinKg),
    ],
    'Torso B':[
      ...bi('A',ej('Press inclinado barra','3×8·RIR2',['Press inclinado mancuernas']),ej('Jalón al pecho','3×8·RIR2',['Dominadas','Jalón agarre neutro'])),
      ...bi('B',ej('Press banca mancuernas','3×10·RIR2',['Press en máquina']),ej('Remo mancuerna un brazo','3×10·RIR2',['Remo polea sentado'],'Usa el mismo banco')),
      ...bi('C',ej('Curl martillo','3×12·RIR1',['Curl mancuernas alternado']),ej('Press francés (barra EZ)','3×12·RIR1',['Extensión tríceps polea'])),
    ],
    'Pierna B':[
      equilibrio(),
      ...bi('A',prensa(),plancha()),
      ...bi('B',ej('Hip thrust barra','3×10',['Puente de glúteo']),ej('Elevación gemelos sentado','3×15',['Elevación gemelos'])),
      ...bi('C',ej('Curl isquios máquina sentado','3×12',['Curl isquios máquina tumbado']),crunch()),
    ],
  };
  const fichas={
    'Puente de glúteo':{musculo:'Glúteo',sec:['Isquios','Core'],rest:60,como:'Tumbado boca arriba, rodillas dobladas y pies apoyados. Sube la cadera apretando el glúteo. Aguanta 1 segundo arriba. Baja despacio.',errores:['Arquear la espalda para subir más','Empujar con la punta del pie en vez del talón']},
    'Step-up a cajón bajo':{musculo:'Cuádriceps',sec:['Glúteo'],rest:75,como:'Apoya todo el pie en un cajón bajo. Sube empujando con esa pierna. Baja despacio, en 2 o 3 segundos.',errores:['Dejar que la rodilla se vaya hacia dentro','Impulsarte con la pierna de abajo']},
    'Equilibrio a una pierna':{musculo:'Core',sec:['Glúteo'],rest:30,como:'De pie sobre una pierna, rodilla ligeramente doblada. Mira a un punto fijo. Ten una pared cerca. Cambia de pierna.',errores:['Bloquear la rodilla estirada del todo']},
    'Media sentadilla (hasta 90°)':{musculo:'Cuádriceps',sec:['Glúteo'],rest:90,como:'Baja despacio sin pasar de 90°. Rodillas en línea con los pies. Sube controlando.',errores:['Bajar más de 90°','Dejar que las rodillas se junten']},
    'Intervalos en bici':{musculo:'Cardio',sec:[],rest:60,como:'Pedalea 30 segundos fuerte. Sigue 60 segundos suave. Repite 6 veces.',errores:['Empezar demasiado fuerte y no acabar']},
'Crunch en polea':{musculo:'Core',sec:[],rest:60,como:'De rodillas frente a la polea alta. Baja enrollando el tronco. Sube despacio.',errores:['Tirar con los brazos','Mover la cadera en vez del tronco']},
  };

  // El historial se guarda por fecha y posición, sin el nombre del ejercicio.
  // Por eso cada rutina vale "desde" una fecha: lo anterior conserva la suya.
  const historial=()=>leer('hf_rutinas')||[];
  function rutinaEn(fecha){
    let r='clasica';
    historial().forEach(h=>{if(h.desde<=fecha)r=h.id;});
    return r;
  }
  function planBase(fecha,dow,planClasico){
    return (rutinaEn(fecha)==='combinada'?planCombinado:planClasico)[dow];
  }
  const tieneDatos=e=>Array.isArray(e)&&e.some(x=>x&&(x.done||x.isExtra||x.customName||(x.series||[]).some(s=>s&&(s.done||s.kg>0||s.reps))));
  // planDe(fecha) = nombre del plan que tenía esa fecha antes del cambio
  function cambiarRutina(id,hoy,planDe){
    if(rutinaEn(hoy)===id&&!historial().some(h=>h.desde>hoy))return;
    Object.keys(localStorage).filter(k=>/^ex_\d{4}-\d\d-\d\d$/.test(k)&&k.slice(3)>=hoy).forEach(k=>{
      const f=k.slice(3);
      if(tieneDatos(leer(k)))guardar('plan_override_'+f,planDe(f));
      else localStorage.removeItem(k);
    });
    guardar('hf_rutinas',historial().filter(h=>h.desde<hoy).concat({desde:hoy,id}));
  }

  // La semana en curso cambia entera: los días ya entrenados conservan su plan
  function lunesDe(fecha){
    const d=new Date(fecha+'T12:00:00Z');d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7);
    return d.toISOString().slice(0,10);
  }
  const esClasico=n=>n!=='Descanso'&&!Object.values(planCombinado).some(p=>p.name===n);
  // Aparta lo escrito en un día (no lo borra) y lo deja libre para la rutina nueva
  function apartarDia(f){
    const v=localStorage.getItem('ex_'+f);
    if(v&&tieneDatos(leer('ex_'+f)))localStorage.setItem('hf_apartado_'+f,v);
    localStorage.removeItem('ex_'+f);localStorage.removeItem('plan_override_'+f);
  }
  // Activa las biseries una sola vez. Si luego vuelves a la clásica, se respeta.
  // Un día futuro no se ha entrenado: si tiene pesos escritos, eran de prueba.
  function activarBiseries(hoy,planDe){
    if(leer('hf_biseries_v2'))return;
    guardar('hf_biseries_v2',true);
    const fechas=new Set();
    for(let i=0;i<localStorage.length;i++){const m=/^(?:ex|plan_override)_(\d{4}-\d\d-\d\d)$/.exec(localStorage.key(i));if(m)fechas.add(m[1]);}
    fechas.forEach(f=>{
      if(f<hoy||!esClasico(planDe(f)))return;
      const hecho=(leer('ex_'+f)||[]).some(e=>e&&(e.done||(e.series||[]).some(s=>s&&s.done)));
      if(f>hoy||!hecho)apartarDia(f);
    });
    cambiarRutina('combinada',lunesDe(hoy),planDe);
  }

  // Acepta coma o punto decimal. Devuelve null si no es un número válido.
  function num(v){
    const t=String(v).trim().replace(',','.');
    return /^\d+(\.\d*)?$|^\.\d+$/.test(t)?parseFloat(t):null;
  }

  // ── MODO KETO ─────────────────────────────────────────────────────────────
  const ketoDef={ketoKcal:2100,ketoProt:160,ketoCarb:35};
  const limites={ketoKcal:[1500,4500],ketoProt:[80,260],ketoCarb:[15,80]};
  const acotar=(k,v)=>{const[a,b]=limites[k];return Number.isFinite(v)?Math.min(b,Math.max(a,Math.round(v))):ketoDef[k];};
  function objetivosKeto(s){
    const kcal=acotar('ketoKcal',s.ketoKcal??ketoDef.ketoKcal),prot=acotar('ketoProt',s.ketoProt??ketoDef.ketoProt),carb=acotar('ketoCarb',s.ketoCarb??ketoDef.ketoCarb);
    return {kcal,prot,carb,fat:Math.max(0,Math.round((kcal-prot*4-carb*4)/9)),maint:null,keto:true};
  }
  const comidasKeto=[
    {icon:'🍳',name:'Desayuno',desc:'3 huevos + ½ aguacate + café',p:21,c:5,f:27,k:350},
    {icon:'🥗',name:'Tupper',desc:'Pollo o ternera + verdura + 1 cda. de aceite',p:55,c:8,f:38,k:595},
    {icon:'🥜',name:'Snack',desc:'Yogur griego + whey + nueces',p:36,c:10,f:30,k:455},
    {icon:'🐟',name:'Cena',desc:'Pescado azul + ensalada + ½ aguacate',p:48,c:8,f:52,k:690},
  ];

  // ── COPIA DE SEGURIDAD ────────────────────────────────────────────────────
  function crearCopia(){
    const datos={};
    for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);datos[k]=localStorage.getItem(k);}
    return JSON.stringify({app:'mikefit',version:1,fecha:new Date().toISOString(),datos});
  }
  function leerCopia(texto){
    let c;try{c=JSON.parse(texto);}catch(e){throw new Error('El archivo no es una copia de MikeFit o está incompleto.');}
    if(!c||c.app!=='mikefit'||c.version!==1||!c.datos||typeof c.datos!=='object'||Array.isArray(c.datos))throw new Error('Este archivo no es una copia de MikeFit.');
    const ks=Object.keys(c.datos);
    if(!ks.length||ks.some(k=>typeof c.datos[k]!=='string'))throw new Error('La copia está dañada. No se ha cambiado nada.');
    return c;
  }
  function resumen(datos){
    let ent=0,comidas=0,pesos=0;
    Object.keys(datos).forEach(k=>{
      let v;try{v=JSON.parse(datos[k]);}catch(e){return;}
      if(k.startsWith('ex_')&&tieneDatos(v))ent++;
      if(k.startsWith('meals_'))comidas++;
      if(k==='peso_log'&&Array.isArray(v))pesos=v.length;
    });
    return {ent,comidas,pesos};
  }
  function restaurar(c){
    const antes={};
    for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);antes[k]=localStorage.getItem(k);}
    const poner=d=>{localStorage.clear();Object.keys(d).forEach(k=>localStorage.setItem(k,d[k]));};
    try{poner(c.datos);}catch(e){poner(antes);throw new Error('No cabe en este navegador. Tus datos siguen como estaban.');}
  }

  // ── VENTANA PROPIA (sin alert/confirm) ────────────────────────────────────
  function dialogo(titulo,texto,botones,extra){
    document.getElementById('hf-dlg')?.remove();
    const f=document.createElement('div');f.id='hf-dlg';f.setAttribute('role','dialog');f.setAttribute('aria-modal','true');
    f.style.cssText='position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;padding:20px';
    const c=document.createElement('div');c.style.cssText='background:var(--surface);color:var(--text);border-radius:18px;padding:20px;max-width:340px;width:100%;box-shadow:0 10px 40px rgba(0,0,0,.3)';
    const h=document.createElement('div');h.style.cssText='font-size:17px;font-weight:800;margin-bottom:8px';h.textContent=titulo;
    const p=document.createElement('div');p.style.cssText='font-size:14px;line-height:1.5;color:var(--text);white-space:pre-line;margin-bottom:16px';p.textContent=texto;
    c.append(h,p);if(extra)c.append(extra);
    botones.forEach(([t,fn,principal])=>{
      const b=document.createElement('button');b.textContent=t;
      b.style.cssText='display:block;width:100%;min-height:44px;margin-top:8px;border-radius:12px;font:700 14px Inter,sans-serif;cursor:pointer;'+(principal?'background:#007F7B;color:#fff;border:0':'background:transparent;color:var(--text);border:1px solid var(--muted)');
      b.onclick=()=>{f.remove();if(fn)fn();};c.append(b);
    });
    f.append(c);document.body.append(f);c.querySelector('button').focus();
  }

  return {DESCANSO_BI,planCombinado,ejercicios,fichas,rutinaEn,planBase,cambiarRutina,lunesDe,activarBiseries,apartarDia,esClasico,num,objetivosKeto,acotar,comidasKeto,crearCopia,leerCopia,resumen,restaurar,dialogo};
})();
