/* Idiomas de la interfaz. Español completo; Português: menús, cuenta y avisos (las lecciones siguen en español por ahora). */
(function(){
  const D={
    es:{
      slogan:"Un poco cada día",
      "nav.inicio":"Inicio","nav.atras":"Atrás","nav.traducir":"Traducir","nav.cuenta":"Cuenta","nav.progreso":"Progreso",
      "tema.claro":"Cambiar a tema claro","tema.oscuro":"Cambiar a tema oscuro","tema.aClaro":"Cambiar a claro","tema.aOscuro":"Cambiar a oscuro",
      "avisos":"Avisos","n.cerrar":"Quitar aviso","n.borrar":"Borrar todos","avisos.vacio":"Sin avisos por ahora.","avisos.ir":"Ir a practicar",
      "n.racha0":"Todavía no empezaste tu racha. Con 5 minutos alcanza.",
      "n.racha1":"Hoy practicaste. Mañana sumás el segundo día.",
      "n.rachaN":"Llevás {n} días seguidos practicando.",
      "n.rachaRiesgo":"Tu racha es de {n} días. Practicá hoy para no perderla.",
      "n.hoy":"Hoy todavía no practicaste.",
      "n.repasar1":"Tenés 1 verbo para repasar hoy.","n.repasarN":"Tenés {n} verbos para repasar hoy.","n.alDia":"No tenés repasos pendientes.",
      "n.afianzados":"Afianzaste {n} de 98 verbos irregulares ({p}%).",
      "menu.titulo":"¿Qué querés practicar hoy?",
      "menu.trad.d":"Español ⇄ Inglés · escribí cualquier palabra o frase","menu.trad.ph":"Traducí lo que quieras…","menu.phr":"Phrasal Verbs","menu.lnk":"Linkers","menu.spk":"Speaking","menu.spk.d":"Shadowing y práctica para hablar simple, con tu voz","menu.lnk.d":"40 conectores para unir ideas, en 5 grupos","menu.ped":"Pronunciación de -ed","menu.ped.d":"Cuándo suena /t/, /d/ o /ɪd/, con audio","menu.phr.d":"138 phrasal verbs en 10 grupos, de los más usados a los específicos","p.phr":"Phrasal Verbs","p.lnk":"Linkers","p.spk":"Speaking","p.ped":"Pronunciación de -ed","menu.ehs":"Inglés técnico (EHS)","menu.ehs.d":"Vocabulario de seguridad, salud y ambiente en 12 temas","p.ehs":"Inglés técnico (EHS)","menu.verbos":"Irregular Verbs","menu.verbos.d":"98 verbos por familias, con repaso espaciado",
      "menu.perfect":"Present Perfect","menu.perfect.d":"Simple y continuous: cinco actividades",
      "menu.oraciones":"Verbos en oraciones","menu.oraciones.d":"Presente, pasado y participio de cualquier verbo, regular o irregular",
      "menu.prep":"Preposiciones (in, on, at)","menu.prep.d":"Cuándo va cada una, con explicaciones y seis actividades",
      "login.google":"Continuar con Google","login.o":"o","login.invitado":"Entrar como invitado","login.cargando":"Cargando…",
      "login.legal":"Con Google, tu progreso se guarda en tu cuenta y lo recuperás en cualquier dispositivo. Como invitado, se guarda solo en este dispositivo.",
      "login.error":"No se pudo cargar el inicio de sesión. Podés entrar como invitado.","login.idioma":"Idioma",
      "c.cuenta":"Mi cuenta","c.progreso":"Mi progreso","c.prefs":"Preferencias",
      "c.hola":"Hola, {n}","c.invitado":"Modo invitado","c.invitado.d":"Tu progreso se guarda solo en este dispositivo.","c.entrar":"Entrar con Google","c.salir":"Cerrar sesión",
      "c.cambiarFoto":"Cambiar foto","c.quitar":"Quitar","c.nombre":"Nombre","c.apellido":"Apellido","c.pais":"País","c.elegirPais":"Elegí tu país","c.otro":"Otro","c.correo":"Correo",
      "c.correo.nota":"El correo es tu identificación y no se puede cambiar.","c.guardar":"Guardar","c.guardando":"Guardando…","c.guardado":"Perfil guardado.","c.errGuardar":"No se pudo guardar. Probá de nuevo.","c.errImg":"No se pudo leer esa imagen.",
      "c.sinNombre":"Tu perfil","c.sinPais":"Todavía no elegiste tu país.",
      "c.tema":"Tema de pantalla","c.tema.d":"Claro por defecto","c.voz":"Voz para escuchar","c.voz.d":"Elegí la voz en inglés y la velocidad","c.vel.n":"Normal","c.vel.l":"Lenta","c.voz.p":"Probar","c.idioma":"Idioma de la aplicación","c.idioma.d":"Elegí el idioma de la app",
      "c.baja":"Eliminar mi cuenta","c.baja.d":"Borra tu progreso y tu perfil de English Gym de forma permanente.",
      "c.baja.conf":"Se borran tu progreso y tu perfil de English Gym. Tu cuenta de Google no se modifica. No se puede deshacer.",
      "c.baja.si":"Sí, eliminar","c.baja.no":"Cancelar","c.baja.ing":"Eliminando…","c.baja.err":"No se pudo eliminar. Probá de nuevo.",
      "c.p.nota":"Un ejercicio cuenta como aprendido cuando lo respondés bien 3 veces (una vez por día). Si te equivocás, pierde un punto.",
      "c.lt":"Las correcciones de oraciones usan {a}: el texto que escribís para corregir se envía a su servicio. Tu progreso se guarda en este dispositivo y, si entraste con Google, también en tu cuenta. Tu perfil solo lo ves vos.",
      "c.pie":"© 2026 English Gym",
      "p.verbos":"Irregular Verbs","p.perfect":"Present Perfect","p.oraciones":"Verbos en oraciones","p.prep":"Preposiciones (in, on, at)",
      "s.guardado":"Progreso guardado.","s.errGuardar":"No se pudo guardar en tu cuenta. Queda en este equipo.","s.sinSesion":"No se pudo cargar el inicio de sesión. Podés practicar igual.","s.errLogin":"No se pudo iniciar sesión."
    }};
  let lang="es";
  try{const s=localStorage.getItem("ingles-lang");lang=D[s]?s:"es"}catch(e){}
  const t=(k,v)=>{let s=(D[lang]&&D[lang][k])||D.es[k]||k;if(v)for(const x in v)s=s.split("{"+x+"}").join(v[x]);return s};
  function apply(root){root=root||document;
    root.querySelectorAll("[data-i]").forEach(e=>{e.textContent=t(e.dataset.i)});
    root.querySelectorAll("[data-ip]").forEach(e=>{e.placeholder=t(e.dataset.ip)});
    root.querySelectorAll("[data-ia]").forEach(e=>{e.setAttribute("aria-label",t(e.dataset.ia))})}
  window.I18N={get lang(){return lang},t,apply,langs:[["es","Español"]],
    set(l){if(!D[l])return;try{localStorage.setItem("ingles-lang",l)}catch(e){}location.reload()}};
  document.documentElement.lang=lang;apply();
})();
