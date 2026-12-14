/* Idiomas de la interfaz. Español completo; Português: menús, cuenta y avisos (las lecciones siguen en español por ahora). */
(function(){
  const D={
    es:{
      slogan:"Un poco cada día",
      "nav.inicio":"Inicio","nav.atras":"Atrás","nav.adelante":"Adelante","nav.cuenta":"Cuenta",
      "tema.claro":"Cambiar a tema claro","tema.oscuro":"Cambiar a tema oscuro","tema.aClaro":"Cambiar a claro","tema.aOscuro":"Cambiar a oscuro",
      "avisos":"Avisos","avisos.vacio":"Sin avisos por ahora.","avisos.ir":"Ir a practicar",
      "n.racha0":"Todavía no empezaste tu racha. Con 5 minutos alcanza.",
      "n.racha1":"Hoy practicaste. Mañana sumás el segundo día.",
      "n.rachaN":"Llevás {n} días seguidos practicando.",
      "n.rachaRiesgo":"Tu racha es de {n} días. Practicá hoy para no perderla.",
      "n.hoy":"Hoy todavía no practicaste.",
      "n.repasar1":"Tenés 1 verbo para repasar hoy.","n.repasarN":"Tenés {n} verbos para repasar hoy.","n.alDia":"No tenés repasos pendientes.",
      "n.afianzados":"Afianzaste {n} de 76 verbos irregulares ({p}%).",
      "menu.titulo":"¿Qué querés practicar hoy?",
      "menu.verbos":"Irregular Verbs","menu.verbos.d":"76 verbos por familias, con repaso espaciado",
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
      "c.tema":"Tema de pantalla","c.tema.d":"Claro por defecto","c.idioma":"Idioma de la aplicación","c.idioma.d":"Elegí el idioma de la app",
      "c.pt.nota":"Por ahora, en portugués están los menús, la cuenta y los avisos. Las lecciones siguen en español.",
      "c.baja":"Eliminar mi cuenta","c.baja.d":"Borra tu progreso y tu perfil de English Gym de forma permanente.",
      "c.baja.conf":"Se borran tu progreso y tu perfil de English Gym. Tu cuenta de Google no se modifica. No se puede deshacer.",
      "c.baja.si":"Sí, eliminar","c.baja.no":"Cancelar","c.baja.ing":"Eliminando…","c.baja.err":"No se pudo eliminar. Probá de nuevo.",
      "c.p.nota":"Verbos: cuántos ya tenés afianzados. Ejercicios: tu mejor puntaje en cada actividad.",
      "c.lt":"Las correcciones de oraciones usan {a}: el texto que escribís para corregir se envía a su servicio. Tu progreso se guarda en este dispositivo y, si entraste con Google, también en tu cuenta. Tu perfil solo lo ves vos.",
      "c.pie":"© 2026 English Gym",
      "p.verbos":"Irregular Verbs","p.perfect":"Present Perfect","p.oraciones":"Verbos en oraciones","p.prep":"Preposiciones (in, on, at)",
      "s.guardado":"Progreso guardado.","s.errGuardar":"No se pudo guardar en tu cuenta. Queda en este equipo.","s.sinSesion":"No se pudo cargar el inicio de sesión. Podés practicar igual.","s.errLogin":"No se pudo iniciar sesión."
    },
    pt:{
      slogan:"Um pouco a cada dia",
      "nav.inicio":"Início","nav.atras":"Voltar","nav.adelante":"Avançar","nav.cuenta":"Conta",
      "tema.claro":"Mudar para o tema claro","tema.oscuro":"Mudar para o tema escuro","tema.aClaro":"Mudar para claro","tema.aOscuro":"Mudar para escuro",
      "avisos":"Avisos","avisos.vacio":"Sem avisos por enquanto.","avisos.ir":"Ir praticar",
      "n.racha0":"Você ainda não começou sua sequência. Cinco minutos já bastam.",
      "n.racha1":"Hoje você praticou. Amanhã você soma o segundo dia.",
      "n.rachaN":"Você está há {n} dias seguidos praticando.",
      "n.rachaRiesgo":"Sua sequência é de {n} dias. Pratique hoje para não perdê-la.",
      "n.hoy":"Hoje você ainda não praticou.",
      "n.repasar1":"Você tem 1 verbo para revisar hoje.","n.repasarN":"Você tem {n} verbos para revisar hoje.","n.alDia":"Você não tem revisões pendentes.",
      "n.afianzados":"Você já fixou {n} de 76 verbos irregulares ({p}%).",
      "menu.titulo":"O que você quer praticar hoje?",
      "menu.verbos":"Irregular Verbs","menu.verbos.d":"76 verbos por famílias, com revisão espaçada",
      "menu.perfect":"Present Perfect","menu.perfect.d":"Simple e continuous: cinco atividades",
      "menu.oraciones":"Verbos em frases","menu.oraciones.d":"Presente, passado e particípio de qualquer verbo, regular ou irregular",
      "menu.prep":"Preposições (in, on, at)","menu.prep.d":"Quando usar cada uma, com explicações e seis atividades",
      "login.google":"Continuar com o Google","login.o":"ou","login.invitado":"Entrar como convidado","login.cargando":"Carregando…",
      "login.legal":"Com o Google, seu progresso fica salvo na sua conta e você o recupera em qualquer dispositivo. Como convidado, ele fica salvo só neste dispositivo.",
      "login.error":"Não foi possível carregar o login. Você pode entrar como convidado.","login.idioma":"Idioma",
      "c.cuenta":"Minha conta","c.progreso":"Meu progresso","c.prefs":"Preferências",
      "c.hola":"Olá, {n}","c.invitado":"Modo convidado","c.invitado.d":"Seu progresso fica salvo só neste dispositivo.","c.entrar":"Entrar com o Google","c.salir":"Sair",
      "c.cambiarFoto":"Trocar foto","c.quitar":"Remover","c.nombre":"Nome","c.apellido":"Sobrenome","c.pais":"País","c.elegirPais":"Escolha seu país","c.otro":"Outro","c.correo":"E-mail",
      "c.correo.nota":"O e-mail é a sua identificação e não pode ser alterado.","c.guardar":"Salvar","c.guardando":"Salvando…","c.guardado":"Perfil salvo.","c.errGuardar":"Não foi possível salvar. Tente de novo.","c.errImg":"Não foi possível ler essa imagem.",
      "c.sinNombre":"Seu perfil","c.sinPais":"Você ainda não escolheu seu país.",
      "c.tema":"Tema da tela","c.tema.d":"Claro por padrão","c.idioma":"Idioma do aplicativo","c.idioma.d":"Escolha o idioma do app",
      "c.pt.nota":"Por enquanto, em português estão os menus, a conta e os avisos. As lições continuam em espanhol.",
      "c.baja":"Excluir minha conta","c.baja.d":"Apaga seu progresso e seu perfil do English Gym de forma permanente.",
      "c.baja.conf":"Seu progresso e seu perfil do English Gym serão apagados. Sua conta do Google não será alterada. Não é possível desfazer.",
      "c.baja.si":"Sim, excluir","c.baja.no":"Cancelar","c.baja.ing":"Excluindo…","c.baja.err":"Não foi possível excluir. Tente de novo.",
      "c.p.nota":"Verbos: quantos você já fixou. Exercícios: sua melhor pontuação em cada atividade.",
      "c.lt":"As correções de frases usam o {a}: o texto que você escreve para corrigir é enviado ao serviço deles. Seu progresso fica salvo neste dispositivo e, se você entrou com o Google, também na sua conta. Só você vê o seu perfil.",
      "c.pie":"© 2026 English Gym",
      "p.verbos":"Irregular Verbs","p.perfect":"Present Perfect","p.oraciones":"Verbos em frases","p.prep":"Preposições (in, on, at)",
      "s.guardado":"Progresso salvo.","s.errGuardar":"Não foi possível salvar na sua conta. Fica neste dispositivo.","s.sinSesion":"Não foi possível carregar o login. Você pode praticar mesmo assim.","s.errLogin":"Não foi possível entrar."
    }};
  let lang="es";
  try{const s=localStorage.getItem("ingles-lang");lang=D[s]?s:((navigator.language||"").toLowerCase().startsWith("pt")?"pt":"es")}catch(e){}
  const t=(k,v)=>{let s=(D[lang]&&D[lang][k])||D.es[k]||k;if(v)for(const x in v)s=s.split("{"+x+"}").join(v[x]);return s};
  function apply(root){root=root||document;
    root.querySelectorAll("[data-i]").forEach(e=>{e.textContent=t(e.dataset.i)});
    root.querySelectorAll("[data-ip]").forEach(e=>{e.placeholder=t(e.dataset.ip)});
    root.querySelectorAll("[data-ia]").forEach(e=>{e.setAttribute("aria-label",t(e.dataset.ia))})}
  window.I18N={get lang(){return lang},t,apply,langs:[["es","Español"],["pt","Português"]],
    set(l){if(!D[l])return;try{localStorage.setItem("ingles-lang",l)}catch(e){}location.reload()}};
  document.documentElement.lang=lang;apply();
})();
