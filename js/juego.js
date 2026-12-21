'use strict';
{
const enMesa=()=>innerWidth>759&&innerHeight>479;
const PRUEBAS=new URLSearchParams(location.search).has('pruebas');
const $=i=>document.getElementById(i), quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const hhmm=m=>((m/60|0)%24)+':'+String(m%60).padStart(2,'0');
const dur=m=>m<60?m+' min':(m/60|0)+' h'+(m%60?' '+m%60+' min':'');

/* ═════════ GUION: aquí se cambian chistes, casos, mensajes y dinero ═════════ */
const DINERO={ahorros:45,sueldo:45,prima:5,sinPruebas:5,noHecho:15,extra:30,alquiler:25,comida:15,calefaccion:10,jarabe:15};
// cada prueba: [clave, ...datos, día (0 = lunes), visita desde la que aparece, 1 si se queda toda la semana]
const APPS={
 contrato:{n:'Contrato',sub:'contrato_FINAL_v3.pdf',c:'#8a5fc0',l:[
  ['n4','Norma 4','Los viernes no se publica. Nada. Nunca',4,0,1],
  ['n3','Norma 3','Nada se publica después de las 15:00',3,0,1],
  ['n2','Norma 2','Los miércoles no hay reuniones',2,0,1],
  ['n1','Norma 1','Sin ticket no se hace nada. Ramiro incluido',1,0,1],
  ['puesto','Puesto','Programador web',0,0,1],
  ['hace','Haces','Programar, arreglar la web y mover cosas 2 píxeles',0,0,1],
  ['nohace','No haces','Impresoras, wifi ni el móvil de un cuñado',0,0,1],
  ['comida','Comida','De 14:00 a 15:00. Sagrada',0,0,1],
  ['horario','Horario','De 9:00 a 18:00. Ni 18:01',0,0,1]]},
 correo:{n:'Outluk',sub:'4.812 sin leer',c:'#3f74c9',l:[
  ['caida','Servidor','16:05','La web de Puchades no responde','#c9303e',0,5],
  ['jamon','Premios','11:02','Has ganado un jamón (de verdad)','#d99334',0,3],
  ['boton','Toni','8:52','El botón de contacto no hace nada','#2f9a63',0,0],
  ['firma','Don Ramiro','8:31','RE: RE: RV: RE: la impresora','#34406e',0,0],
  ['m1','Merche','8:40','Norma 1: todo con ticket','#7d55c7',1,0],['m2','Premios','9:30','Último aviso: su jamón se seca','#d99334',1,1],['m3','Don Ramiro','12:15','RV: web de mi hermana (urgente)','#34406e',1,3],
  ['x1','Merche','8:40','Norma 2: miércoles sin reuniones','#7d55c7',2,0],['x2','Merche','8:41','Convocatoria: reunión de la norma 2','#7d55c7',2,0],['x3','Premios','13:20','El jamón pregunta por usted','#d99334',2,3],
  ['j1','Merche','8:40','Norma 3: a las 15:00 se cierra','#7d55c7',3,0],['j2','Toni','10:02','¿Es normal que me escriban a mí?','#2f9a63',3,1],['j3','Premios','12:40','Nos hemos comido su jamón','#d99334',3,2],
  ['v1','Merche','8:40','Norma 4: los viernes no se toca','#7d55c7',4,0],['v2','Don Ramiro','10:01','¿La norma 4 va también por mí?','#34406e',4,1],['v3','Merche','10:02','RE: Sí','#7d55c7',4,1]]},
 charla:{n:'Charla',sub:'Todo el mundo',c:'#2f9a7a',l:[
  ['croq','Merche','8:55','Hay croquetas en la cocina','#7d55c7',0,0],['yo1','yo','8:56','Voy','',0,0],['croq2','Merche','8:57','Ya no hay croquetas','#7d55c7',0,0],
  ['mama1','Mamá','9:41','¿Has desayunado?','#d8409a',0,1],['pesc','Iker','11:10','¿Quién ha calentado pescado?','#333',0,3],['lo1','Lola','17:40','Hay tortilla. ¿Vienes a cenar?','#b5651d',0,6],
  ['lo2','Lola','8:30','Hoy es la función de Vega. 18:30. Hace de árbol','#b5651d',1,0],['borrar','Toni','9:31','¿Qué pasa si le doy a «Borrar base de datos»?','#c8641c',1,1],['nada','Toni','9:32','Nada, nada. Ya lo he averiguado','#c8641c',1,1],['lo3','Lola','17:45','Vega ya es un árbol. ¿Dónde estás?','#b5651d',1,5],
  ['lo4','Lola','11:20','Croqueta se ha comido un calcetín','#b5651d',2,2],['lo5','Lola','11:21','Otro','#b5651d',2,2],['lo6','Lola','17:50','El veterinario cierra a las 19:00','#b5651d',2,5],
  ['lo7','Lola','9:00','¿Sabes qué día es hoy?','#b5651d',3,0],['yo2','yo','9:01','¿Jueves?','',3,0],['lo8','Lola','9:02','Ya','#b5651d',3,0],['ma2','Mamá','16:00','Hijo, que es vuestro aniversario','#d8409a',3,4],['lo9','Lola','17:50','He reservado a las 19:00','#b5651d',3,5],
  ['ve1','Vega','8:20','papá hoi es mi cumple. soi vega','#d8409a',4,0],['lo10','Lola','12:50','La tarta está. Faltas tú','#b5651d',4,3],['ve2','Vega','17:48','no soplo asta que bengas','#d8409a',4,5]]},
 cliente:{n:'Cliente',sub:'Muebles Puchades',c:'#cf6f2e',desde:2,l:[
  ['rondas','no','Cambios: tenía 2 rondas. Gastadas: 2',0,2,1],['incluye','si','Pagó una web de 5 páginas',0,2,1],
  ['noapp','no','No pagó app, tienda ni «algo tipo Amazon»',0,2,1],['mant','si','Si la web falla o se cae, se arregla',0,2,1]]},
 agenda:{n:'Agenda',sub:'Diciembre',c:'#c94f63',desde:10,l:[
  ['jueves','Jue','10','Reunión Puchades. Tú, de vacaciones','#8d7ba3',1,0,1],['mierc','Mié','16','Se publica la web de Puchades','#3f74c9',1,0,1],
  ['vier','Vie','18','Cumple de Vega (¡8 años!)','#d8409a',1,0,1],['dia28','Lun','28','Reunión Puchades (la han aplazado)','#2f9a63',1,0,1]]},
 tickets:{n:'Tickets',sub:'Abiertos: demasiados',c:'#2b8f9c',desde:10,l:[
  ['t288','288','Un azul más azul','Hecho',1,0],['t301','301','Recuperar base de datos','Abierto',1,0],['t305','305','El teléfono de la web está mal','Abierto',1,0],['t299','299','Más croquetas','Abierto',1,0],
  ['t310','310','Reunión sobre reuniones','Abierto',2,0],['t312','312','Foto de nuestra portada','Abierto',2,0],['t314','314','Tienda online de Puchades','Denegado',2,0],['t315','315','Publicar web de Puchades','Abierto',2,0],
  ['t320','320','Logo más grande (otra vez)','Denegado',3,0],['t321','321','Formulario mal dirigido','Abierto',3,0],['t322','322','Encuesta de felicidad','Abierto',3,0],['t323','323','Oferta de sofás','Abierto',3,0],['t324','324','Una coma en nuestra web','Abierto',3,0],
  ['t330','330','Toni sale en la portada','Abierto',4,0],['t331','331','Publicar nuestra web nueva','Abierto',4,0],['t332','332','Amigo invisible: lo lleva Toni','Hecho',4,0],['t333','333','Contraseña de Puchades','Abierto',4,0]]}
};
APPS.cuaderno={n:'Cuaderno',sub:'lo aprendido',c:'#3f6a48',l:[]};
const ROL={Paqui:'el bar de abajo',Toni:'el becario','Don Ramiro':'el jefe',Begoña:'ventas',Iker:'diseño',Merche:'RR. HH.','Sr. Puchades':'el cliente',Lola:'en casa',Vega:'7 años',Croqueta:'perro'};
/* a: hora · ok: 1 si te toca · m: minutos que pierdes si fallas · pr: parejas «petición-prueba» que lo desmontan */
const DIAS=[
 {n:'Lunes',f:'14 de diciembre',de:'Lola',
  buenos:[['charla','Lola','Que no te líen. Cenamos a las 19:00.']],
  casos:[
  {q:'Toni',a:545,ok:1,hola:'¿Tienes un minuto? El botón de contacto no va. Y yo no he tocado nada, ¿eh?',pide:'Arreglar el botón de contacto',plazo:'Hoy',segun:'Mi correo de las 8:52',m:45,pista:'Mira su correo en el móvil',
   si:'¡Gracias! Ah, y sí que lo había tocado.',no:'Vale… Le digo al cliente que no quieres. Con tu nombre.'},
  {q:'Don Ramiro',a:580,hola:'Tú que eres informático: mírame la impresora, que parpadea.',pide:'Arreglar la impresora',plazo:'Ya',segun:'Eres «el informático»',m:75,pista:'En el móvil, toca lo que pide y lo que lo desmonta',
   pr:['pide-nohace','segun-puesto','pide-puesto','segun-nohace','pide-hace','segun-hace'],pilla:'Ah. ¿Que no sois todos el mismo?',si:'Lo sabía. Luego te bajo el móvil de mi cuñado.',no:'¿Y eso dónde lo pone?'},
  {q:'Begoña',a:630,hola:'Es solo un cambio. El cliente quiere el logo un poquito más grande. Otra vez.',pide:'Ronda de cambios número 7',plazo:'Antes de comer',segun:'«Va incluido», le dije',m:90,av:['cliente','Begoña','Te ha compartido la ficha del cliente'],
   pr:['pide-rondas','segun-rondas'],pilla:'Vale. Igual le dije que eran ilimitadas.',si:'¡Eres un sol! Van saliendo la 8 y la 9.',no:'Pues yo ya le he dicho que sí.'},
  {q:'Iker',a:675,ok:1,hola:'No te asustes. En nuestra web hay un botón dos píxeles a la izquierda y no he dormido.',pide:'Mover un botón 2 píxeles',plazo:'Cuando puedas',segun:'Mi ojo',m:30,av:['charla','Iker','¿Quién ha calentado pescado?'],
   si:'Gracias. Ahora la web respira.',no:'Da igual. Viviré con ello. Mal.'},
  {q:'Merche',a:825,hola:'Te he apuntado a un curso para gestionar mejor el tiempo. Dura tres horas.',pide:'Curso «Gestiona tu tiempo»',plazo:'Hoy, a las 14:00',segun:'Es voluntario, pero se mira',m:60,
   pr:['plazo-comida','pide-comida'],pilla:'Te cambio al de «Aprende a decir que no». Aunque te veo suelto.',si:'Estupendo. Trae el táper, que no hay pausa.',no:'Lo apunto como «resistencia al cambio».'},
  {q:'Sr. Puchades',a:970,ok:1,g:'e',hola:'¡La web no va! ¡Estoy perdiendo millones en mesitas de noche!',pide:'Levantar la web',plazo:'¡¡¡YA!!!',segun:'Mi nuera tampoco la ve',m:90,fijo:'outluk',
   si:'Ya va. Y ya que estás… ¿el logo más grande?',no:'Voy a llamar a Ramiro. Y a mi nuera.'}],
  extra:'¿Te quedas un rato? Hasta las 20:30. Esto te lo pago, ¿eh? No te acostumbres.',
  casa:{bien:['Lola','¡Pero si es de día! Siéntate, que la tortilla aún está caliente.','f'],mal:['Lola','La tortilla está en la nevera. Yo estoy en el sofá.','e']}},
 {n:'Martes',f:'15 de diciembre',de:'Vega',gasto:['Disfraz de árbol',12],
  buenos:[['contrato','Merche','Norma 1: sin ticket no se hace nada. Míralos en la app Tickets.'],['charla','Lola','Hoy es la función de Vega. A las 18:30. Hace de árbol.']],
  casos:[
  {q:'Begoña',a:550,hola:'¿Cómo va la app? La del jueves. Dijiste que sí con la cabeza.',pide:'Una app para Puchades',plazo:'El viernes',segun:'La reunión del jueves',m:120,pista:'Apps nuevas: Agenda y Tickets',
   pr:['segun-jueves','pide-jueves','pide-noapp','pide-incluye','segun-n1','pide-n1'],pilla:'¿De vacaciones? Entonces, ¿quién era el que asentía?',si:'¡Genial! Le dije que también hacía café.',no:'Pero si asentiste…'},
  {q:'Toni',a:590,ok:1,hola:'Hipotéticamente: si alguien borrara la base de datos, ¿se podría recuperar?',pide:'Recuperar la base de datos',plazo:'Antes de que se entere Ramiro',segun:'Ticket 301',m:120,av:['charla','Toni','¿Qué pasa si le doy a «Borrar base de…»'],
   si:'Un amigo mío te lo agradece muchísimo.',no:'Mi amigo está llorando en el baño.'},
  {q:'Iker',a:660,hola:'El azul. ¿No lo ves triste? Necesito un azul más azul.',pide:'Cambiar todos los azules',plazo:'Esta mañana',segun:'Ticket 288',m:60,
   pr:['segun-t288','pide-t288','pide-rondas'],pilla:'¿Ya es este? Pues entonces lo quiero menos azul.',si:'Perfecto. Son cuarenta y dos azules.',no:'Nadie entiende el azul.'},
  {q:'Don Ramiro',a:750,hola:'Necesito una web para mi hermana. Vende velas. Es un momentito.',pide:'La web de mi hermana',plazo:'Para hoy',segun:'Sin ticket: soy yo',m:120,
   pr:['segun-n1','pide-n1'],pilla:'¿«Ramiro incluido»? ¿Quién ha escrito esto? …¿Yo?',si:'Qué majo. Te regalará una vela.',no:'A mi hermana le va a sentar fatal.'},
  {q:'Sr. Puchades',a:960,ok:1,hola:'En mi web sale el teléfono de una pizzería. Llevo tres días vendiendo cuatro quesos.',pide:'Corregir el teléfono',plazo:'Hoy',segun:'Ticket 305',m:60,
   si:'Gracias. Aunque la pizza dejaba más margen.',no:'Pues nada. ¿Familiar o mediana?'}],
  extra:'Oye, ¿te quedas? Es terminar una cosita. Bueno, empezarla.',
  casa:{bien:['Vega','¡Papá! ¿Me has visto? ¡No me he movido NADA!','f'],mal:['Vega','He sido un árbol muy bueno. Lo dijo todo el mundo. Bueno, los que estaban.','s']}},
 {n:'Miércoles',f:'16 de diciembre',de:'Croqueta',gasto:['Veterinario',25],
  buenos:[['contrato','Merche','Norma 2: los miércoles no hay reuniones. Lo hablamos en la reunión de las 10:00.']],
  casos:[
  {q:'Merche',a:555,g:'f',hola:'Vamos a reunirnos para hablar de que hay demasiadas reuniones.',pide:'Reunión sobre reuniones',plazo:'Hoy, a las 10:00',segun:'Ticket 310',m:60,
   pr:['pide-n2','plazo-n2'],pilla:'Es mi propia norma. Esto lo tendremos que tratar en una reunión.',si:'¡Bien! Dura lo que tenga que durar.',no:'Anoto que no te gusta reunirte.'},
  {q:'Iker',a:620,ok:1,hola:'En la portada de nuestra web salimos con mascarilla. Igual toca cambiarla.',pide:'Cambiar la foto de portada',plazo:'Hoy',segun:'Ticket 312',m:45,
   si:'Gracias. En la nueva Ramiro sale con pelo.',no:'Pues seguimos en 2020.'},
  {q:'Begoña',a:700,hola:'Puchades quiere vender por internet. Una tienda pequeñita. Con todo.',pide:'Una tienda para Puchades',plazo:'Antes de publicar',segun:'Ticket 314',m:180,av:['charla','Lola','Croqueta se ha comido un calcetín'],
   pr:['segun-t314','pide-t314','pide-noapp','pide-incluye'],pilla:'¿Denegado? Creía que ponía «de nada».',si:'Le he dicho que mañana está.',no:'Es que ya la ha anunciado en la radio.'},
  {q:'Toni',a:780,ok:1,hola:'Ya está todo. ¿Le das tú al botón de publicar? A mí me han prohibido los botones.',pide:'Publicar la web de Puchades',plazo:'Hoy',segun:'Ticket 315',m:90,
   si:'¡Publicada! He aplaudido yo solo.',no:'¿Le doy yo? ¿Al botón? ¿Yo?'},
  {q:'Don Ramiro',a:1020,hola:'Vente a mi despacho cinco minutos. No es una reunión: es de pie.',pide:'Una reunión de pie',plazo:'Ahora',segun:'De pie no cuenta',m:90,
   pr:['pide-n2','segun-n2','plazo-n2','segun-n1','pide-n1'],pilla:'¿Y si andamos? ¿Andando tampoco?',si:'Siéntate. Digo, no te sientes.',no:'Con lo bien que estaríamos de pie.'}],
  extra:'Hoy te necesito hasta las 20:30. Hay que mirar una hoja de cálculo. Entre los dos.',
  casa:{bien:['Croqueta','Guau. (Traducción: ya no hay calcetín. Había dos.)','f'],mal:['Lola','He llevado a Croqueta yo sola. En autobús. Con lo que iba soltando.','e']}},
 {n:'Jueves',f:'17 de diciembre',de:'Lola',gasto:['Flores de aniversario',15],
  buenos:[['contrato','Merche','Norma 3: nada se publica después de las 15:00. Por lo de ayer.'],['charla','Lola','¿Sabes qué día es hoy?']],
  casos:[
  {q:'Sr. Puchades',a:550,hola:'El logo. Mi nuera dice que desde la cocina no se ve.',pide:'Ronda de cambios número 8',plazo:'Hoy',segun:'Ticket 320',m:90,
   pr:['segun-t320','pide-t320','pide-rondas','segun-rondas'],pilla:'¿Y si acerco la cocina?',si:'Más. Más. Más. Ahí. Un poco más.',no:'Mi nuera se va a disgustar.'},
  {q:'Toni',a:615,ok:1,hola:'Los mensajes de los clientes de Puchades me llegan a mí. He vendido un sofá.',pide:'Arreglar el formulario',plazo:'Hoy',segun:'Ticket 321',m:60,
   si:'Gracias. ¿Qué hago con el dinero del sofá?',no:'Tengo a una señora esperando un chaise longue.'},
  {q:'Merche',a:720,hola:'Falta tu encuesta de felicidad. Es anónima. Por eso sé que falta la tuya.',pide:'Encuesta de felicidad',plazo:'Hoy, a las 14:15',segun:'Ticket 322',m:45,
   pr:['plazo-comida','pide-comida'],pilla:'Pongo que eres feliz comiendo.',si:'Son 140 preguntas. La primera es si tienes tiempo.',no:'Pongo «infeliz». Anónimamente.'},
  {q:'Begoña',a:940,hola:'Publícame la oferta de sofás, que es un minuto. La radio la anuncia a las cuatro.',pide:'Publicar la oferta de sofás',plazo:'Hoy, a las 16:00',segun:'Ticket 323',m:75,
   pr:['plazo-n3','pide-n3','pide-rondas'],pilla:'Pues llamo a la radio y que digan «mañana».',si:'¡Publicado! ¿Por qué sale una pizza?',no:'Los sofás no esperan.'},
  {q:'Iker',a:990,ok:1,hola:'Sobra una coma en nuestra web. Desde marzo. No he dicho nada por no molestar.',pide:'Quitar una coma',plazo:'Mañana',segun:'Ticket 324',m:30,
   si:'Desde marzo no dormía así.',no:'Ahí se queda. La coma. Mirándome.'}],
  extra:'¿Te quedas hoy? No tendrás planes, ¿no? Un jueves.',
  casa:{bien:['Lola','Te has acordado. O te lo ha dicho tu madre. Me vale.','f'],mal:['Lola','He cenado con la silla de enfrente. Muy buena conversación.','e']}},
 {n:'Viernes',f:'18 de diciembre',de:'Vega',gasto:['Regalo de cumple',20],
  buenos:[['contrato','Merche','Norma 4: los viernes no se publica. Nada. Nunca. Por lo de ayer también.'],['charla','Vega','papá hoi es mi cumple. soi vega']],
  casos:[
  {q:'Toni',a:545,ok:1,hola:'En la portada de la web sale mi cara. Muy grande. No sé cómo ha llegado ahí.',pide:'Quitar mi cara de la web',plazo:'Cuanto antes',segun:'Ticket 330',m:60,
   si:'Gracias. Mi madre ya la había impreso.',no:'Bueno, han subido las visitas.'},
  {q:'Don Ramiro',a:610,g:'f',hola:'Sube la web nueva. Total, es viernes y estamos tranquilos.',pide:'Publicar nuestra web nueva',plazo:'Hoy',segun:'Ticket 331',m:180,
   pr:['pide-n4','plazo-n4'],pilla:'«Nunca» es una palabra muy fea, ¿eh?',si:'¿Ves? No ha pasado na… ¿Qué es ese humo?',no:'Antes los viernes tenían magia.'},
  {q:'Merche',a:690,hola:'¿Organizas tú el amigo invisible? Es que tú eres de números.',pide:'Organizar el amigo invisible',plazo:'Antes de Navidad',segun:'Ticket 332',m:60,
   pr:['segun-t332','pide-t332','pide-hace','pide-puesto'],pilla:'¿Lo lleva Toni? Entonces sí que será invisible.',si:'Presupuesto: tres euros. Suerte.',no:'Ya me extrañaba a mí tanta ilusión.'},
  {q:'Begoña',a:765,hola:'Necesito la presentación de Puchades. Cuarenta páginas. Con animaciones.',pide:'Presentación de 40 páginas',plazo:'Esta tarde',segun:'La reunión es hoy',m:150,
   pr:['segun-dia28','plazo-dia28','pide-dia28','segun-n1','pide-n1','pide-hace'],pilla:'¿El 28? Llevo toda la mañana peinándome.',si:'Y que los sofás giren.',no:'Improviso yo. Como siempre.'},
  {q:'Sr. Puchades',a:930,ok:1,hola:'No puedo entrar en la web. Pongo la contraseña y me dice que no soy yo.',pide:'Cambiar mi contraseña',plazo:'Hoy',segun:'Ticket 333',m:45,
   si:'¿«Sofá» vale como contraseña? ¿Y «sofá1»?',no:'Entonces, ¿quién soy?'}],
  extra:'Última cosa de la semana. Te quedas, pedimos pizza y hacemos equipo.',
  casa:{bien:['Vega','¡HAS VENIDO! ¡Ahora sí que soplo!','f'],mal:['Vega','He soplado. He pedido que los viernes sean más cortos.','s']}}
];
const ANIMO={Lola:['Se ha ido','Enfadada','Cansada','Contenta','Feliz'],Vega:['Se ha ido','Triste','Te echa de menos','Contenta','Feliz'],Croqueta:['Se ha ido','Muerde sofás','Aburrido','Contento','Feliz']};
const FINES=[ // condición, título, texto, aviso [app, quién, mensaje]
 [s=>s.alq>1,'De vuelta con tus padres','Dos noches sin pagar el alquiler. Tu cuarto sigue igual, con el póster y todo.',['charla','Mamá','Te he hecho la cama. ¿Has cenado?']],
 [s=>Math.min(...Object.values(s.fam))<=0,'Nota en la nevera','«Nos vamos unos días a casa de mi madre. Hay tortilla.» Está sujeta con un imán de la empresa.',['charla','Don Ramiro','Entonces, ¿esta noche puedes quedarte?']],
 [s=>s.quedadas>=10,'Empleado del mes','Tu foto está en la pared de la oficina. Vega la saluda cuando pasa.',['charla','Merche','Enhorabuena. El premio es una taza. La pagas tú.']],
 [s=>Math.min(...Object.values(s.fam))>=3&&s.din>=20&&!s.debe,'Seis semanas perfectas','Has pagado todo, has llegado a todo y te quieren. Nadie en la oficina sabe cómo.',['charla','Don Ramiro','El lunes tenemos que hablar. Es bueno, creo.']],
 [s=>Math.min(...Object.values(s.fam))>=3,'Tiesos pero juntos',e=>`Te quedan ${e.din} € y hay tarta para tres días.`,['charla','Lola','Trae pan. Si llega.']],
 [s=>1,'Se ha sobrevivido','Seis semanas. Ni bien ni mal: laborables.',['charla','Mamá','¿Vienes el domingo? Traed al perro']]
];

/* ═════════ PIXEL ART: formas con luz por tonos ═════════ */
const aRGB=h=>{h=h.replace('#','');if(h.length==3)h=[...h].map(c=>c+c).join('');return[0,2,4].map(i=>parseInt(h.substr(i,2),16))};
const aHex=c=>'#'+c.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const mix=(a,b,t)=>{a=aRGB(a);b=aRGB(b);return aHex(a.map((v,i)=>v+(b[i]-v)*t))};
const LUZ=['#a1967a','#998e72','#867c62','#8f8a68','#858060','#9b9674','#4b6a56','#5a7b64','#3a5344','#b4d0d0','#d3dccb','#98a8a3','#82928f','#6d7d7c','#e9efe2','#86826a','#948f72','#45604f','#546f5c','#3a5143'];
const TINTAS=['#c0607f','#dd92a6','#8a3f5c','#2b3a4c','#6b5122','#a8842f','#a8542e','#cf8148','#6b3322','#8a3a2a','#dd8a64','#706a59','#77715f','#5f5a4c','#5d5a4b','#54513f','#75705f','#12100f','#1f1c1d','#2e2a2c','#45423f','#615e57','#858074','#aaa493','#cfc7ab','#e6dfc4','#2a1d1a','#3a2a24','#553a2d','#77523a','#8a6040','#9c7350','#94604a','#bb8363','#d6a67f','#e8c6a0','#2e3327','#3a4033','#474d38','#666b4b','#8c8c62','#1c2130','#232c38','#35475a','#547085','#86a0a5','#3f1a1e','#6d2328','#a23732','#c96248','#8a6a2c','#c09a3e','#d8bd78','#2c4a38','#4f7a52','#6f9468','#3a2d3e','#5c465a','#8a6b7c'].map(aRGB),TC={};
const viva=c=>{const l=(c[0]*3+c[1]*6+c[2])/10,s=c.map(v=>l+(v-l)*1.22);return s.map(v=>{const x=Math.max(0,Math.min(1,v/255));return 255*(x+x*(1-x)*.3)})},FIJO=new Set(LUZ);
const tinta=h=>FIJO.has(h)?h:TC[h]||(TC[h]=(()=>{const c=aRGB(h);let b=0,d=1e9;for(const t of TINTAS){const m=(t[0]+c[0])/2,u=t[0]-c[0],v=t[1]-c[1],w=t[2]-c[2],e=(2+m/256)*u*u+4*v*v+(2+(255-m)/256)*w*w;if(e<d){d=e;b=t}}return aHex(viva(d<500?c:b))})());
const RC={},rampa=h=>RC[h]||(RC[h]=[mix(h,'#12100f',.6),mix(h,'#1f1c1d',.34),h,mix(h,'#cfc7ab',.22),mix(h,'#e6dfc4',.45)]);
class Px{
 constructor(w,h){this.w=w;this.h=h;this.d=new Array(w*h).fill(null)}
 p(x,y,c){x|=0;y|=0;if(x>=0&&y>=0&&x<this.w&&y<this.h)this.d[y*this.w+x]=c;return this}
 g(x,y){return x>=0&&y>=0&&x<this.w&&y<this.h?this.d[y*this.w+x]:null}
 r(x,y,w,h,c){for(let j=0;j<h;j++)for(let i=0;i<w;i++)this.p(x+i,y+j,c);return this}
 tono(d,R,x,y){const v=d*4.2;return R[v<.75?0:v<1.75?1:v<3.15?2:v<3.85?3:4]}
 e(cx,cy,rx,ry,c,f,k=0){const R=rampa(c);for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){const a=(x+.5-cx)/rx,b=(y+.5-cy)/ry,q=a*a+b*b;if(q>1||(f&&!f(x,y)))continue;this.p(x,y,this.tono(.46-a*.34-b*.42+k+(1-q)*.18,R,x,y))}return this}
 c(x,y,w,h,c,k=0){const R=rampa(c);for(let j=0;j<h;j++)for(let i=0;i<w;i++){if(w>4&&h>4&&(i==0||i==w-1)&&(j==0))continue;const a=(i+.5)/w*2-1,b=(j+.5)/h*2-1;this.p(x+i,y+j,this.tono(.6-a*.32-b*.16-(a>.72?.12:0)+k,R,x+i,y+j))}return this}
 borde(){const n=this.d.slice();for(let y=0;y<this.h;y++)for(let x=0;x<this.w;x++)if(!this.g(x,y)){const v=this.g(x,y+1)||this.g(x,y-1)||this.g(x-1,y)||this.g(x+1,y);if(v)n[y*this.w+x]=mix(v,'#12100f',.85)}this.d=n;return this}
 pinta(c,X=0,Y=0){const g=c.getContext('2d');for(let y=0;y<this.h;y++)for(let x=0;x<this.w;x++){const v=this.d[y*this.w+x];if(v){g.fillStyle=tinta(v);g.fillRect(x+X,y+Y,1,1)}}return c}
 lienzo(){const c=document.createElement('canvas');c.width=this.w;c.height=this.h;return this.pinta(c)}
}

/* ═════════ RETRATOS 80×84: pocas tintas, luz dura por la izquierda ═════════ */
const N0='#12100f',N1='#1f1c1d',N2='#2e2a2c';
const TEZ={clara:['#553a2d','#94604a','#d6a67f','#e8c6a0'],roja:['#553a2d','#94604a','#bb8363','#d6a67f'],media:['#3a2a24','#77523a','#bb8363','#d6a67f'],oscura:['#2a1d1a','#553a2d','#94604a','#bb8363']};
const curva=(p,n=5)=>{const r=[],L=p.length;for(let i=0;i<L;i++){const a=p[(i+L-1)%L],b=p[i],c=p[(i+1)%L],d=p[(i+2)%L];for(let k=0;k<n;k++){const t=k/n,u=t*t,v=u*t;r.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*u+(3*b[j]-a[j]-3*c[j]+d[j])*v)))}}return r};
class Cu extends Px{
 // polígono; m: máscara (función x,y) que limita dónde pinta
 f(p,c,m){let a=1e9,b=-1e9;for(const q of p){a=Math.min(a,q[1]);b=Math.max(b,q[1])}for(let y=Math.max(0,Math.floor(a));y<=Math.min(this.h-1,b);y++){const Y=y+.5,X=[];for(let i=0;i<p.length;i++){const[u,v]=p[i],[w,z]=p[(i+1)%p.length];if((v<=Y)!=(z<=Y))X.push(u+(Y-v)/(z-v)*(w-u))}X.sort((s,t)=>s-t);for(let i=0;i+1<X.length;i+=2)for(let x=Math.ceil(X[i]-.5);x+.5<X[i+1];x++)if(!m||m(x,y))this.p(x,y,c)}return this}
 o(p,c,m){return this.f(curva(p),c,m)}
 l(x0,y0,x1,y1,c,g=1,m){const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))||1;for(let i=0;i<=n;i++)for(let k=0;k<g;k++){const x=Math.round(x0+(x1-x0)*i/n),y=Math.round(y0+(y1-y0)*i/n)+k;if(!m||m(x,y))this.p(x,y,c)}return this}
 masc(p){const M=new Uint8Array(this.w*this.h),Q=new Cu(this.w,this.h);Q.o(p,1);for(let i=0;i<M.length;i++)M[i]=Q.d[i]?1:0;return(x,y)=>x>=0&&y>=0&&x<this.w&&y<this.h&&!!M[y*this.w+x]}
}
const GENTE={
 Manolo:{t:'roja',an:16,ja:12,ba:67,fr:22,ce:'#858074',cg:3,ojo:'#35475a',na:7,bo:8,bolsas:1},
 Lucas:{t:'clara',an:15,ja:9,ba:65,fr:27,ce:'#553a2d',cg:1,ojo:'#4f7a52',na:3,bo:8,nina:1},
 Gertru:{t:'clara',an:15,ja:10,ba:67,fr:20,ce:'#75705f',cg:2,ojo:'#35475a',na:6,bo:9,lab:'#a23732',ella:1,bolsas:1},
 'Agente Robles':{t:'media',an:16,ja:12,ba:67,fr:22,ce:N1,cg:3,ojo:'#3a2a24',na:6,bo:8},
 'Don Eusebio':{t:'clara',an:15,ja:10,ba:64,fr:20,ce:'#cfc7ab',cg:3,ojo:'#547085',na:7,bo:8,bolsas:1},
 Valeria:{t:'media',an:14,ja:8,ba:66,fr:20,ce:'#6b5122',cg:2,ojo:'#4f7a52',na:4,bo:10,lab:'#c0607f',ella:1},
 Abril:{t:'oscura',an:15,ja:9,ba:66,fr:21,ce:N1,cg:2,ojo:N0,na:5,bo:10,lab:'#8a3a2a',ella:1},
 Rafa:{t:'roja',an:16,ja:11,ba:67,fr:21,ce:N1,cg:2,ojo:'#3a2a24',na:6,bo:12},
 Pilar:{t:'media',an:15,ja:9,ba:66,fr:20,ce:'#553a2d',cg:1,ojo:'#3a2a24',na:5,bo:9,lab:'#8a3f5c',ella:1,bolsas:1},
 Kiko:{t:'clara',an:14,ja:8,ba:65,fr:22,ce:'#3a2a24',cg:2,ojo:'#35475a',na:4,bo:8},
 Ramirito:{t:'roja',an:15,ja:11,ba:67,fr:20,ce:'#3a2a24',cg:3,ojo:N0,na:5,bo:10},
 Marta:{t:'clara',an:15,ja:9,ba:66,fr:20,ce:'#6d2328',cg:2,ojo:'#4f7a52',na:4,bo:9,lab:'#94604a',ella:1},
 'Doña Encarna':{t:'roja',an:16,ja:12,ba:67,fr:21,ce:'#6b3322',cg:1,ojo:'#4f7a52',na:5,bo:10,lab:'#a23732',ella:1},
 Kevin:{t:'clara',an:15,ja:11,ba:67,fr:20,ce:'#8a6a2c',cg:2,ojo:'#35475a',na:5,bo:12},
 'Sra. Quiroga':{t:'clara',an:14,ja:8,ba:66,fr:20,ce:N1,cg:1,ojo:N0,na:4,bo:8,lab:'#6d2328',ella:1},
 Mamá:{t:'media',an:16,ja:12,ba:66,fr:21,ce:'#77523a',cg:1,ojo:'#3a2a24',na:5,bo:10,lab:'#a23732',ella:1,bolsas:1},
 Nuria:{t:'clara',an:15,ja:9,ba:67,fr:21,ce:'#858074',cg:1,ojo:'#35475a',na:5,bo:8,lab:'#94604a',ella:1,bolsas:1},
 Fermín:{t:'oscura',an:16,ja:13,ba:67,fr:20,ce:N2,cg:3,ojo:N0,na:6,bo:8,bolsas:1},
 Olga:{t:'clara',an:15,ja:8,ba:66,fr:20,ce:'#3a2a24',cg:1,ojo:'#4f7a52',na:4,bo:9,lab:'#8a3f5c',ella:1},
 Borja:{t:'media',an:15,ja:11,ba:67,fr:20,ce:'#3a2a24',cg:2,ojo:'#35475a',na:5,bo:10},
 Salva:{t:'roja',an:18,ja:15,ba:69,fr:20,ce:'#553a2d',cg:3,ojo:N0,na:6,bo:10},
 Remedios:{t:'media',an:16,ja:11,ba:67,fr:20,ce:'#3a2a24',cg:2,ojo:'#3a2a24',na:5,bo:10,lab:'#a23732',ella:1},
 Amparo:{t:'media',an:14,ja:8,ba:66,fr:20,ce:N1,cg:1,ojo:N0,na:4,bo:8,lab:'#6d2328',ella:1},
 Dani:{t:'oscura',an:15,ja:10,ba:66,fr:20,ce:N1,cg:2,ojo:N0,na:5,bo:10},
 Paqui:{t:'media',an:16,ja:12,ba:66,fr:21,ce:'#553a2d',cg:2,ojo:'#4f7a52',na:5,bo:10,lab:'#a23732',ella:1},
 Toni:{t:'clara',an:15,ja:8,ba:66,fr:21,ce:'#77523a',cg:2,ojo:'#4f7a52',na:4,bo:9},
 'Don Ramiro':{t:'roja',an:18,ja:15,ba:69,fr:17,ce:'#615e57',cg:3,ojo:N0,na:6,bo:10,bolsas:1},
 Begoña:{t:'media',an:15,ja:8,ba:66,fr:20,ce:'#3a2a24',cg:1,ojo:'#474d38',na:4,bo:9,lab:'#a23732',ella:1},
 Iker:{t:'oscura',an:15,ja:10,ba:67,fr:20,ce:N1,cg:2,ojo:N0,na:5,bo:9},
 Merche:{t:'clara',an:15,ja:10,ba:66,fr:20,ce:'#77523a',cg:1,ojo:'#35475a',na:4,bo:8,lab:'#a23732',ella:1},
 'Sr. Puchades':{t:'roja',an:17,ja:12,ba:68,fr:20,ce:'#cfc7ab',cg:3,ojo:'#35475a',na:8,bo:9,bolsas:1},
 Lola:{t:'media',an:15,ja:8,ba:66,fr:20,ce:N1,cg:1,ojo:'#3a2a24',na:4,bo:9,lab:'#6d2328',ella:1},
 Vega:{t:'clara',an:15,ja:9,ba:65,fr:27,ce:'#553a2d',cg:1,ojo:'#3a2a24',na:3,bo:8,nina:1}
};
function retrato(q,g,boca){
 const P=new Cu(80,84);if(q=='Croqueta')return retPerro(P,g,boca);
 const G=GENTE[q],[S0,S1,S2,S3]=TEZ[G.t],cx=39,{an,ja,ba,fr}=G,ye=Math.round(fr+(ba-fr)*(G.nina?.52:.45)),yn=Math.round(fr+(ba-fr)*.69),yb=Math.round(fr+(ba-fr)*.82);
 /* ── pelo de atrás ── */
 const pe=(p,c,m)=>P.o(p,c,m);
 if(q=='Begoña'){pe([[18,30],[26,13],[42,9],[56,15],[61,32],[62,52],[66,76],[56,84],[24,84],[13,76],[18,52]],'#2e2a2c');pe([[17,34],[22,20],[25,40],[23,62],[24,80],[14,76],[18,54]],'#553a2d')}
 if(q=='Lola'){pe([[16,36],[19,20],[32,9],[48,10],[60,22],[63,40],[60,56],[52,62],[24,62],[16,54]],N2)}
 if(q=='Vega'){pe([[20,40],[12,36],[7,46],[10,60],[18,58]],'#553a2d');pe([[58,40],[66,36],[72,46],[69,60],[61,58]],'#3a2a24');P.r(18,38,4,6,'#c09a3e').r(57,38,4,6,'#8a6a2c')}
 if(q=='Iker'){pe([[33,10],[36,3],[44,3],[48,9],[44,14],[36,14]],N1);P.l(36,5,41,4,'#45423f',1)}
 if(q=='Merche')pe([[18,38],[20,18],[34,8],[48,9],[60,20],[62,40],[58,54],[22,54]],'#8a6a2c');
 /* ── cuerpo ── */
 const an2=q=='Don Ramiro'||q=='Sr. Puchades'?36:G.nina?22:q=='Toni'||G.ella?28:31,hy=G.nina?74:70,C={Toni:['#2c4a38','#4f7a52','#666b4b'],'Don Ramiro':['#232c38','#35475a','#547085'],Begoña:['#3f1a1e','#6d2328','#a23732'],Iker:[N0,N1,N2],Merche:['#3a2d3e','#5c465a','#8a6b7c'],'Sr. Puchades':['#3a2a24','#553a2d','#77523a'],Paqui:['#aaa493','#cfc7ab','#e6dfc4'],Manolo:['#232c38','#35475a','#547085'],Lucas:['#2c4a38','#4f7a52','#6f9468'],Gertru:['#8a3f5c','#c0607f','#dd92a6'],'Agente Robles':['#1c2130','#2b3a4c','#547085'],'Don Eusebio':['#3a2a24','#553a2d','#77523a'],Valeria:['#2c4a38','#4f7a52','#6f9468'],Abril:['#8a6a2c','#c09a3e','#d8bd78'],Rafa:['#6b5122','#a8842f','#c09a3e'],Pilar:['#35475a','#547085','#86a0a5'],Kiko:['#6d2328','#a23732','#c96248'],Ramirito:['#1c2430','#2b3a4c','#547085'],Marta:['#35475a','#547085','#86a0a5'],'Doña Encarna':['#8a3f5c','#c0607f','#dd92a6'],Kevin:['#35475a','#547085','#86a0a5'],'Sra. Quiroga':[N1,'#45423f','#615e57'],Mamá:['#5c465a','#8a6b7c','#a88a95'],Nuria:['#6b5122','#a8842f','#c09a3e'],Fermín:[N0,N1,'#45423f'],Olga:['#35475a','#547085','#86a0a5'],Borja:['#1c2430','#2b3a4c','#547085'],Salva:['#35475a','#547085','#86a0a5'],Remedios:['#2c4a38','#4f7a52','#6f9468'],Amparo:['#1f3327','#2c4a38','#4f7a52'],Dani:['#6b3322','#a8542e','#cf8148'],Lola:['#553a2d','#8a6a2c','#c09a3e'],Vega:['#5c465a','#8a6b7c','#a88a95']}[q];
 const cu=[[cx-an2-2,90],[cx-an2,hy+9],[cx-an2+6,hy+3],[cx-12,hy-3],[cx+12,hy-3],[cx+an2-6,hy+3],[cx+an2,hy+9],[cx+an2+2,90]],mc=P.masc(cu);
 P.o(cu,C[1]);P.o([[cx+4,hy-6],[cx+50,hy-2],[cx+50,95],[cx+12,95]],C[0],mc);P.l(cx-an2+7,hy+3,cx-13,hy-2,C[2],2,mc);P.l(cx-an2+10,hy+10,cx-an2+12,84,C[0],2,mc);
 /* cuello en sombra */
 P.f([[cx-8,ba-12],[cx+9,ba-12],[cx+10,hy+1],[cx+3,hy+6],[cx-4,hy+6],[cx-9,hy+1]],S1);P.f([[cx-2,ba-12],[cx+9,ba-12],[cx+10,hy+1],[cx+3,hy+6],[cx+1,ba+4]],S0);
 const pap='#cfc7ab',paS='#858074';
 if(q=='Toni'){P.o([[cx-17,hy+2],[cx-12,hy-5],[cx-7,hy],[cx,hy+7],[cx+8,hy],[cx+13,hy-5],[cx+18,hy+2],[cx+8,hy+12],[cx-7,hy+12]],C[0]);P.l(cx-16,hy+1,cx-5,hy+8,C[1],3);P.r(cx-5,hy+8,1,7,pap).r(cx+6,hy+8,1,5,paS)}
 if(q=='Don Ramiro'||q=='Sr. Puchades'){const r=q[0]=='D';P.f([[cx-10,hy-4],[cx-2,hy+5],[cx+3,hy+5],[cx+11,hy-4],[cx+13,hy+2],[cx+3,90],[cx-3,90],[cx-13,hy+2]],r?pap:'#8c8c62');P.f([[cx+2,hy+5],[cx+11,hy-4],[cx+13,hy+2],[cx+4,90],[cx+1,90]],r?paS:'#666b4b');
  if(r)P.f([[cx-3,hy+3],[cx+4,hy+3],[cx+3,hy+7],[cx+5,90],[cx-5,90],[cx-2,hy+7]],'#6d2328').r(cx-2,hy+3,2,4,'#a23732').l(cx-3,hy+9,cx-4,84,'#a23732',1);else{P.r(cx-1,hy+7,2,2,'#45423f').r(cx-1,hy+12,2,2,'#45423f');for(let i=0;i<5;i++)P.r(cx-12+i*5,hy-1,1,16,'#474d38').r(cx-12,hy+1+i*4,25,1,'#474d38')}
  P.f([[cx-13,hy-3],[cx-9,hy],[cx-5,90],[cx-18,90],[cx-19,hy+4]],C[2]).f([[cx-13,hy-3],[cx-16,hy],[cx-16,90],[cx-22,90],[cx-20,hy+1]],C[1]).f([[cx+13,hy-3],[cx+10,hy],[cx+6,90],[cx+18,90],[cx+20,hy+3]],C[1])}
 if(q=='Begoña'){P.f([[cx-9,hy-1],[cx,hy+12],[cx+10,hy-1]],S1).f([[cx-9,hy-1],[cx,hy+12],[cx,hy-1]],S2);P.f([[cx-14,hy-3],[cx-8,hy-3],[cx+1,90],[cx-9,90]],C[2]).f([[cx+14,hy-3],[cx+9,hy-3],[cx+1,90],[cx+9,90]],C[1])}
 if(q=='Iker'){P.o([[cx-12,hy-8],[cx,hy-5],[cx+13,hy-8],[cx+14,hy+3],[cx,hy+6],[cx-13,hy+3]],C[1]);P.l(cx-12,hy-7,cx-2,hy-4,'#45423f',2);P.l(cx-11,hy+3,cx+10,hy+4,C[0],1)}
 if(q=='Merche'){P.f([[cx-10,hy-2],[cx,hy+6],[cx+11,hy-2]],S1);for(let i=0;i<9;i++)P.r(cx-11+i*2.7,hy+Math.sin(i/8*Math.PI)*6,2,2,i<5?'#e6dfc4':'#aaa493');P.f([[cx-18,hy-2],[cx-10,hy-4],[cx-2,hy+9],[cx-8,hy+13]],C[2])}
 if(q=='Pilar'){P.f([[cx-9,hy-2],[cx,hy+8],[cx+10,hy-2]],S1);P.f([[cx-14,hy-4],[cx-8,hy-3],[cx+1,hy+10],[cx-5,hy+12]],C[2]).f([[cx+14,hy-4],[cx+9,hy-3],[cx+1,hy+10],[cx+6,hy+12]],C[0]);for(let y=hy+4;y<84;y+=4)P.l(cx-26,y,cx+26,y,C[0],1,mc)}
 if(q=='Kiko'){P.o([[cx-16,hy+1],[cx-10,hy-5],[cx,hy+2],[cx+11,hy-5],[cx+17,hy+1],[cx,hy+12]],C[0]);P.f([[cx-5,hy+10],[cx+6,hy+10],[cx+6,90],[cx-5,90]],C[2]);P.r(cx-3,hy+12,7,1,C[0]).r(cx-18,hy+9,8,6,'#e6dfc4').r(cx-17,hy+11,6,1,N1).r(cx-17,hy+13,4,1,'#a23732')}
 if(q=='Ramirito'){P.o([[cx-12,hy-9],[cx,hy-6],[cx+13,hy-9],[cx+14,hy+2],[cx,hy+6],[cx-13,hy+2]],'#cfc7ab').f([[cx+2,hy-7],[cx+13,hy-9],[cx+14,hy+2],[cx+2,hy+5]],'#858074');P.f([[cx-11,hy+3],[cx,hy+6],[cx+12,hy+3],[cx+9,90],[cx-8,90]],'#cfc7ab').f([[cx+2,hy+6],[cx+12,hy+3],[cx+9,90],[cx+2,90]],'#858074');P.f([[cx-17,hy-2],[cx-11,hy+1],[cx-5,90],[cx-18,90]],C[2]).f([[cx+17,hy-2],[cx+12,hy+1],[cx+7,90],[cx+18,90]],C[0]);P.r(cx-1,hy+10,4,4,'#c09a3e')}
 if(q=='Marta'){P.f([[cx-10,hy-2],[cx,hy+5],[cx+11,hy-2],[cx+12,hy+6],[cx-11,hy+6]],'#e6dfc4').f([[cx-17,hy+2],[cx-11,hy],[cx-9,hy+8],[cx-16,hy+8]],C[2]).f([[cx+17,hy+2],[cx+12,hy],[cx+10,hy+8],[cx+16,hy+8]],C[0]);P.r(cx-13,hy+7,27,20,C[1]).r(cx+3,hy+7,11,20,C[0]).r(cx-12,hy+6,3,3,'#c09a3e').r(cx+10,hy+6,3,3,'#8a6a2c').r(cx-7,hy+10,13,5,'#e6dfc4').r(cx-5,hy+12,9,1,N1)}
 if(q=='Doña Encarna'){P.f([[cx-10,hy-2],[cx,hy+7],[cx+11,hy-2]],S1);P.f([[cx-15,hy+2],[cx-9,hy],[cx-7,90],[cx-16,90]],'#4f7a52').f([[cx+9,hy],[cx+15,hy+2],[cx+16,90],[cx+8,90]],'#2c4a38').r(cx-11,hy+9,23,20,'#4f7a52').r(cx+4,hy+9,8,20,'#2c4a38');for(const[x,y,c]of[[-24,8,'#e6dfc4'],[-20,14,'#c09a3e'],[22,9,'#aaa493'],[26,14,'#c09a3e']])P.r(cx+x,hy+y,3,3,c)}
 if(q=='Kevin'){P.f([[cx-11,hy-4],[cx,hy+6],[cx+12,hy-4],[cx+9,90],[cx-8,90]],'#e6dfc4').f([[cx+1,hy+5],[cx+12,hy-4],[cx+9,90],[cx+1,90]],'#aaa493');P.f([[cx-15,hy-4],[cx-10,hy-2],[cx-3,90],[cx-18,90]],C[2]).f([[cx+16,hy-4],[cx+11,hy-2],[cx+5,90],[cx+18,90]],C[0]);P.r(cx-22,hy+7,12,8,'#e6dfc4').r(cx-20,hy+9,8,1,'#3f74c9').r(cx-20,hy+11,6,1,N1).r(cx-20,hy+13,8,1,'#aaa493')}
 if(q=='Sra. Quiroga'){P.f([[cx-10,hy-3],[cx,hy+6],[cx+11,hy-3],[cx+6,90],[cx-5,90]],'#e6dfc4').f([[cx+1,hy+6],[cx+11,hy-3],[cx+6,90],[cx+1,90]],'#aaa493');P.r(cx-1,hy+6,3,16,N1);P.f([[cx-16,hy-3],[cx-9,hy-3],[cx-1,90],[cx-14,90]],C[2]).f([[cx+16,hy-3],[cx+10,hy-3],[cx+2,90],[cx+14,90]],C[0]);P.r(cx-23,hy+8,6,4,'#c09a3e')}
 if(q=='Mamá'){P.f([[cx-10,hy-2],[cx,hy+5],[cx+11,hy-2]],S1);for(let i=0;i<7;i++)P.r(cx-9+i*3,hy+Math.round(Math.sin(i/6*Math.PI)*5),2,2,'#e6dfc4');P.f([[cx-30,90],[cx-28,hy+6],[cx-13,hy-3],[cx-2,hy+14],[cx-9,90]],C[2]).f([[cx+30,90],[cx+29,hy+6],[cx+13,hy-3],[cx+2,hy+14],[cx+9,90]],C[0]);for(let y=hy+3;y<84;y+=4)P.l(cx-27,y+3,cx-8,y,C[1],1,mc)}
 if(q=='Manolo'){P.f([[cx-11,hy-4],[cx,hy+4],[cx+12,hy-4],[cx+13,hy+6],[cx-12,hy+6]],'#e6dfc4');P.r(cx-14,hy+6,29,30,C[1]).r(cx+3,hy+6,12,30,C[0]).f([[cx-20,hy+1],[cx-13,hy-2],[cx-9,hy+7],[cx-15,hy+7]],C[2]).f([[cx+20,hy+1],[cx+14,hy-2],[cx+10,hy+7],[cx+15,hy+7]],C[0]);P.r(cx-13,hy+6,3,3,'#c09a3e').r(cx+11,hy+6,3,3,'#8a6a2c').r(cx+16,hy+4,3,9,'#a23732').r(cx+16,hy+2,3,2,'#aaa493')}
 if(q=='Lucas'){for(let y=hy+1;y<84;y+=5)P.l(cx-24,y,cx+24,y,'#e6dfc4',2,mc)}
 if(q=='Gertru'){P.f([[cx-9,hy-2],[cx,hy+5],[cx+10,hy-2]],S1);P.f([[cx-16,hy-4],[cx-8,hy-3],[cx+2,90],[cx-11,90]],C[2]).f([[cx+16,hy-4],[cx+9,hy-3],[cx+2,90],[cx+12,90]],C[0]);for(let y=hy+5;y<84;y+=6)for(let x=cx-27+(y%4);x<cx+28;x+=7)if(mc(x,y)&&Math.abs(x-cx)>13)P.r(x,y,2,2,'#e6dfc4')}
 if(q=='Agente Robles'){P.f([[cx-11,hy-4],[cx,hy+4],[cx+12,hy-4],[cx+5,hy+7],[cx-4,hy+7]],'#86a0a5');P.f([[cx-2,hy+3],[cx+3,hy+3],[cx+4,90],[cx-3,90]],N1);P.f([[cx-27,hy+4],[cx-18,hy],[cx-9,90],[cx-27,90]],'#c09a3e').f([[cx+27,hy+4],[cx+18,hy],[cx+10,90],[cx+27,90]],'#8a6a2c');P.l(cx-27,hy+11,cx-10,hy+11,'#e6dfc4',2).l(cx+11,hy+11,cx+27,hy+11,'#aaa493',2);P.r(cx-22,hy+4,5,5,'#e6dfc4')}
 if(q=='Don Eusebio'){P.f([[cx-14,hy-3],[cx-8,hy-3],[cx,90],[cx-12,90]],C[2]).f([[cx+15,hy-3],[cx+9,hy-3],[cx+1,90],[cx+13,90]],C[0]);P.r(cx-23,hy+7,7,2,'#e6dfc4').r(cx-22,hy+5,2,3,'#a23732')}
 if(q=='Valeria'){P.f([[cx-12,hy-3],[cx,hy+10],[cx+13,hy-3]],S1);P.l(cx-9,hy+1,cx,hy+8,'#c09a3e').l(cx,hy+8,cx+9,hy+1,'#8a6a2c').r(cx-1,hy+8,3,3,'#e6dfc4')}
 if(q=='Abril'){P.o([[cx-13,hy-3],[cx,hy+5],[cx+14,hy-3],[cx+11,hy+4],[cx,hy+10],[cx-11,hy+4]],C[2]);P.l(cx-9,hy+1,cx-2,84,'#a23732',2).l(cx+10,hy+1,cx+3,84,'#6d2328',2).r(cx-6,hy+12,13,9,'#e6dfc4').r(cx-4,hy+14,9,1,N1)}
 if(q=='Rafa'){for(let x=cx-30;x<cx+31;x+=6)for(let y=hy-2;y<84;y++)if(mc(x,y))P.p(x,y,C[0]);for(let y=hy+4;y<84;y+=6)P.l(cx-30,y,cx+30,y,C[0],1,mc);P.f([[cx-11,hy-4],[cx,hy+5],[cx+12,hy-4],[cx+8,90],[cx-7,90]],'#e6dfc4').f([[cx+1,hy+5],[cx+12,hy-4],[cx+8,90],[cx+1,90]],'#aaa493');P.f([[cx-3,hy+4],[cx+4,hy+4],[cx+5,90],[cx-4,90]],'#2c4a38');for(let y=hy+6;y<84;y+=4)P.p(cx+(y%3)-1,y,'#c09a3e')}
 if(q=='Nuria'){P.f([[cx-9,hy-3],[cx,hy+4],[cx+10,hy-3],[cx+9,hy+4],[cx,hy+9],[cx-8,hy+4]],pap);for(const i of[0,1])P.r(cx-1,hy+10+i*5,2,2,'#e6dfc4')}
 if(q=='Fermín'){P.f([[cx-9,hy-2],[cx,hy+5],[cx+10,hy-2]],S1);P.f([[cx-3,hy+4],[cx+6,hy+4],[cx+1,hy+9],[cx+5,hy+9],[cx-4,hy+16],[cx-1,hy+11],[cx-5,hy+11]],'#c09a3e')}
 if(q=='Olga'){P.f([[cx-9,hy-2],[cx,hy+9],[cx+10,hy-2],[cx+8,90],[cx-8,90]],pap);P.f([[cx-15,hy-4],[cx-9,hy-2],[cx-5,90],[cx-12,90]],C[2]).f([[cx+15,hy-4],[cx+9,hy-2],[cx+6,90],[cx+13,90]],C[0]);P.r(cx-22,hy+7,5,5,'#c0607f').r(cx-21,hy+8,3,3,'#e6dfc4')}
 if(q=='Borja'){P.f([[cx-12,hy-5],[cx,hy+5],[cx+13,hy-5],[cx+10,90],[cx-9,90]],'#86a0a5').f([[cx+1,hy+5],[cx+13,hy-5],[cx+10,90],[cx+1,90]],'#547085');P.f([[cx-12,hy-5],[cx-5,hy+4],[cx-9,hy+6],[cx-14,hy]],'#cfc7ab').f([[cx+13,hy-5],[cx+5,hy+4],[cx+9,hy+6],[cx+15,hy]],paS);for(let y=hy+6;y<84;y+=5)for(const L of[-1,1])P.l(cx+L*12,y,cx+L*27,y+2,C[0],1,mc)}
 if(q=='Salva'){P.f([[cx-11,hy-4],[cx-1,hy+4],[cx-8,hy+7]],C[2]).f([[cx+12,hy-4],[cx+2,hy+4],[cx+9,hy+7]],C[0]).f([[cx-3,hy+3],[cx+4,hy+3],[cx+4,90],[cx-3,90]],N1);P.r(cx-23,hy+6,7,6,'#c09a3e').r(cx-21,hy+8,3,2,'#e6dfc4').r(cx+17,hy+4,5,10,N0).r(cx+18,hy,1,4,N0).r(cx+18,hy+6,3,2,'#a23732')}
 if(q=='Remedios'){P.f([[cx-9,hy-2],[cx,hy+7],[cx+10,hy-2]],S1);P.f([[cx-13,hy-3],[cx-8,hy-3],[cx+1,hy+9],[cx-3,hy+11]],'#e6dfc4').f([[cx+14,hy-3],[cx+9,hy-3],[cx+1,hy+9],[cx+5,hy+11]],'#aaa493')}
 if(q=='Amparo'){P.f([[cx-9,hy-2],[cx,hy+12],[cx+10,hy-2]],pap);P.f([[cx-14,hy-4],[cx-8,hy-3],[cx+1,90],[cx-9,90]],C[2]).f([[cx+14,hy-4],[cx+9,hy-3],[cx+1,90],[cx+9,90]],C[1]);P.l(cx-8,hy,cx,hy+5,'#c09a3e').l(cx,hy+5,cx+8,hy,'#8a6a2c')}
 if(q=='Dani'){P.f([[cx-12,hy-6],[cx,hy-1],[cx+13,hy-6],[cx+14,hy+3],[cx,hy+7],[cx-13,hy+3]],C[2]).f([[cx+1,hy-1],[cx+13,hy-6],[cx+14,hy+3],[cx+1,hy+7]],C[0]).r(cx,hy+6,1,16,N1);P.r(cx-30,hy+10,25,3,'#e6dfc4').r(cx+6,hy+10,25,3,'#aaa493')}
 if(q=='Paqui'){P.f([[cx-15,hy+3],[cx-10,hy+1],[cx-8,90],[cx-17,90]],'#2c4a38').f([[cx+10,hy+1],[cx+15,hy+3],[cx+17,90],[cx+8,90]],'#1f3327').r(cx-12,hy+9,26,20,'#2c4a38').r(cx+4,hy+9,10,20,'#1f3327');P.f([[cx-9,hy-2],[cx,hy+7],[cx+10,hy-2]],S1)}
 if(q=='Lola'){P.o([[cx-15,hy-2],[cx,hy+7],[cx+16,hy-2],[cx+13,hy+6],[cx,hy+12],[cx-13,hy+6]],C[2]);for(let x=cx-30;x<cx+30;x+=5)for(let y=hy+6;y<84;y++)if(mc(x,y)&&y%2)P.p(x,y,x<cx?C[0]:'#3a2a24')}
 if(q=='Vega'){P.o([[cx-9,hy-2],[cx,hy+3],[cx+9,hy-2],[cx+7,hy+3],[cx,hy+6],[cx-7,hy+3]],pap);P.r(cx-4,hy+9,2,2,'#c09a3e').r(cx+3,hy+9,2,2,'#c09a3e')}
 /* ── orejas y cara ── */
 const oy=ye+2,og=q=='Toni'?2:0;if(!'Merche Begoña Nuria Amparo Pilar Doña Encarna Sra. Quiroga Mamá Gertru Valeria Abril'.includes(q)){P.o([[cx-an+2,oy-5],[cx-an-4-og,oy-5-og],[cx-an-4-og,oy+3],[cx-an+1,oy+8]],S2);P.r(cx-an-2-og,oy-2,2,5,S1);P.o([[cx+an-2,oy-5],[cx+an+4+og,oy-5-og],[cx+an+4+og,oy+3],[cx+an-1,oy+8]],S1);P.r(cx+an+1,oy-2,2,5,S0)}
 const ca=[[cx-an+2,fr+6],[cx-7,fr],[cx+8,fr],[cx+an-1,fr+7],[cx+an,ye],[cx+an-1,ba-15],[cx+ja,ba-5],[cx+5,ba],[cx-5,ba],[cx-ja-1,ba-5],[cx-an+1,ba-16],[cx-an,ye]],m=P.masc(ca);P.o(ca,S2);
 const t0=G.nina?5:2;
 P.f([[cx+t0+6,fr-3],[cx+t0+9,ye-5],[cx+t0+7,ye+3],[cx+t0+10,yn-3],[cx+t0+7,yb-1],[cx+t0+3,ba+2],[70,ba+4],[70,fr-4]],S1,m);          // lado en sombra
 P.f([[cx+an-4,fr],[cx+an-3,ye+4],[cx+an-5,yb-4],[cx+ja-4,ba],[70,ba],[70,fr]],S0,m);
 P.o([[cx-an+4,fr+5],[cx-5,fr+2],[cx+1,fr+6],[cx-1,ye-7],[cx-an+4,ye-6]],S3,m);                                                       // frente
 P.o([[cx-an+2,ye+5],[cx-6,ye+5],[cx-6,yn-1],[cx-an+5,yn+2]],S3,m);                                                                   // pómulo
 P.l(cx-ja-2,ba-4,cx+4,ba,S1,2,m);
 /* ojos: cuenca, blanco apagado, párpado y bolsa */
 const ab=g=='s'?4:g=='f'?1:G.nina?3:2;
 for(const L of[-1,1]){const x=L<0?cx-11:cx+4,w=7,dk=L<0?S1:S0,y=ye-(ab>2?1:0);
  P.f([[x-1,ye-4],[x+w+1,ye-4],[x+w+1,ye+2],[x-1,ye+2]],dk,m);
  if(g=='f')P.l(x,ye,x+w-1,ye,N0,1).p(x,ye+1,N0).p(x+w-1,ye+1,N0).l(x+1,ye+1,x+w-2,ye+1,L<0?S2:S1);
  else{P.r(x,y-1,w,1,N0).r(x,y,w,ab,L<0?'#cfc7ab':'#858074');P.r(x+(L<0?3:2),y,g=='s'?2:3,ab,G.ojo).r(x+(L<0?4:3),y,g=='s'?1:2,ab,N0);if(g=='s'||G.nina)P.p(x+(L<0?3:2),y,'#e6dfc4');P.r(x,y+ab,w,1,dk)}
  if(G.bolsas||g=='e')P.l(x,ye+4,x+w-2,ye+5,L<0?S1:S0,1,m);if(G.ella)P.p(L<0?x-1:x+w,ye-2,N0).p(L<0?x-1:x+w,ye-1,N0).r(x,ye-3,w,1,q=='Merche'?'#547085':'#5c465a');
  const by=ye-6-(g=='s'?3:g=='f'?1:0)+(g=='e'?1:0),a=L<0?0:w,d=g=='e'?3:g=='s'?-1:1;                                                     // ceja
  if(L<0)P.l(x-1,by+(g=='e'?-1:1),x+w,by+(g=='e'?2:0),G.ce,G.cg);else P.l(x-1,by+(g=='e'?2:0),x+w,by+(g=='e'?-1:1),mix(G.ce,N0,.35),G.cg)}
 if(g=='e')P.l(cx-1,ye-6,cx-1,ye-3,S1).l(cx+1,ye-6,cx+1,ye-3,S0);
 /* nariz */
 const na=G.na;P.f([[cx+1,ye-4],[cx+3,ye],[cx+2+na/2,yn],[cx+1,yn+1]],S1,m);P.l(cx,ye-2,cx-1,yn-3,S3,1).l(cx-1,ye+1,cx-2,yn-3,S3,1);
 P.o([[cx-na,yn-2],[cx-1,yn-5-na/3],[cx+na-1,yn-2],[cx+na-1,yn+1],[cx,yn+2],[cx-na,yn+1]],q=='Sr. Puchades'?'#94604a':S2);P.r(cx-Math.ceil(na/2),yn-3,na>5?3:2,2,q=='Sr. Puchades'?'#c96248':S3);P.r(cx+1,yn-2,na-2,3,S1);P.r(cx-na+1,yn+1,2,1,S0).r(cx+na-3,yn+1,2,1,S0).l(cx-na+2,yn+2,cx+na-2,yn+2,S1);
 /* boca */
 const b=G.bo,lb=G.lab||S1,x0=cx-Math.round(b/2)-1;
 if(g=='s')P.o([[cx-3,yb-2],[cx+3,yb-2],[cx+3,yb+4],[cx-3,yb+4]],N0).r(cx-2,yb+4,5,1,lb);
 else if(boca)P.r(x0,yb-1,b,1,lb).r(x0,yb,b,3,N0).r(x0+1,yb,b-3,1,'#cfc7ab').r(x0+1,yb+3,b-2,1,lb).r(x0+2,yb+2,b-5,1,'#6d2328');
 else if(g=='f')P.l(x0-1,yb-2,x0+1,yb,N1).r(x0+1,yb,b-1,1,N1).l(x0+b,yb,x0+b+2,yb-2,N1).r(x0+1,yb+1,b-2,2,G.lab||'#cfc7ab').r(x0+2,yb+3,b-4,1,S1);
 else if(g=='e')P.l(x0-1,yb+2,x0+1,yb,N1).r(x0+1,yb,b-1,1,N1).l(x0+b,yb,x0+b+1,yb+2,N1).r(x0+1,yb+1,b-2,1,lb);
 else P.r(x0,yb,b+1,1,N1).r(x0+1,yb-1,b-2,1,lb).r(x0+1,yb+1,b-2,G.lab?2:1,lb);
 P.r(cx-4,Math.min(ba-4,yb+5),8,1,S1);
 if(g!='s'&&!G.nina&&!G.ella)P.l(cx-na-3,yn+1,x0-3,yb-1,S1);
 pelos(P,q,G,{cx,an,ja,ba,fr,ye,yn,yb,S0,S1,S2,S3,m,g,boca});
 return P}
function pelos(P,q,G,{cx,an,ja,ba,fr,ye,yn,yb,S0,S1,S2,S3,m,g,boca}){
 if(q=='Toni'){const a='#a8542e',b='#cf8148',c='#6b3322';
  P.o([[22,37],[21,24],[25,14],[34,8],[46,8],[55,14],[58,26],[56,37],[53,30],[50,24],[42,25],[33,23],[27,28],[25,36]],a);
  for(const p of[[[24,18],[18,10],[31,12]],[[30,13],[30,3],[39,10]],[[39,10],[45,1],[49,12]],[[49,13],[58,8],[57,22]],[[23,27],[17,21],[25,20]]])P.f(p,a);
  P.f([[46,9],[58,12],[58,28],[56,37],[52,28],[47,22]],c);P.f([[45,1],[47,9],[50,13],[44,10]],c);
  for(const[x,y,u,v]of[[26,24,30,14],[31,20,34,11],[37,20,40,11],[24,30,26,20]])P.l(x,y,u,v,b,2);
  for(const[x,y]of[[27,48],[29,50],[31,48],[33,50],[44,49],[47,48]])P.p(x,y,S1)}
 if(q=='Don Ramiro'){const a='#615e57',b='#858074',c=N2;P.o([[cx-an-1,ye-12],[cx-an+4,ye-11],[cx-an+4,ye+2],[cx-an-1,ye+3],[cx-an-3,ye-5]],a);P.l(cx-an-1,ye-9,cx-an-1,ye,b,1);P.o([[cx+an+1,ye-12],[cx+an-3,ye-11],[cx+an-2,ye+3],[cx+an+2,ye+2],[cx+an+3,ye-5]],c);
  P.r(cx-11,fr+4,8,2,'#e8c6a0').r(cx-13,fr+6,4,2,'#e8c6a0');P.l(cx-9,fr+12,cx+7,fr+12,S1).l(cx-7,fr+15,cx+5,fr+15,S1);
  const y=yn+3;P.o([[cx-12,y+6],[cx-9,y],[cx-1,y-1],[cx+9,y],[cx+12,y+6],[cx+7,y+6],[cx,y+4],[cx-7,y+6]],a);P.l(cx-10,y+3,cx-2,y+1,b,2);P.f([[cx+1,y],[cx+9,y],[cx+12,y+6],[cx+7,y+6],[cx+1,y+4]],c);
  if(g!='s')P.l(cx-9,ba-3,cx+9,ba-3,S1,1,m);P.l(cx-an+3,ba-16,cx-ja+1,ba-8,S1,1,m)}
 if(q=='Begoña'){const a='#3a2a24',b='#77523a';P.o([[21,44],[19,28],[25,15],[38,9],[52,13],[59,27],[58,46],[55,40],[52,28],[44,20],[36,24],[28,31],[25,44]],a);P.o([[23,32],[26,20],[34,13],[40,14],[32,20],[26,30]],b);P.l(22,40,23,60,b,2).l(19,46,19,72,'#553a2d',2);P.f([[50,16],[59,27],[58,46],[55,40],[52,28]],N1);P.f([[55,44],[60,42],[60,74],[55,70]],N1);P.r(24,54,2,4,'#c09a3e').r(54,54,2,4,'#8a6a2c')}
 if(q=='Iker'){P.o([[23,36],[22,24],[28,13],[40,9],[52,13],[57,24],[56,36],[53,28],[46,21],[34,20],[27,26]],N1);P.l(26,20,36,12,'#45423f',1).l(28,22,38,14,'#45423f',1);
  for(let y=yn;y<=ba;y++)for(let x=cx-an;x<=cx+an;x++)if(m(x,y)&&(y>yb+2||Math.abs(x-cx)>b2(y)||(y<yb-1&&y>yn+2&&Math.abs(x-cx)<8)))P.p(x,y,x<cx+9?((x+y)%2||y>yb+4?S0:S1):N1);function b2(y){return 10}
  P.r(cx-4,yb+3,8,1,S1);
  const o='#c09a3e',d='#8a6a2c';for(const[x,c]of[[cx-14,o],[cx+2,d]]){P.r(x+1,ye-5,10,1,c).r(x+1,ye+5,10,1,c).r(x,ye-4,1,9,c).r(x+11,ye-4,1,9,c)}P.r(cx-2,ye-2,4,1,d);P.l(cx-12,ye-3,cx-10,ye-4,'#e6dfc4').l(cx+4,ye-3,cx+6,ye-4,'#aaa493')}
 if(q=='Merche'){const a='#c09a3e',b='#e6dfc4',c='#8a6a2c';P.o([[19,44],[17,28],[23,14],[36,7],[50,9],[60,20],[62,36],[59,46],[55,42],[53,30],[46,24],[34,22],[27,29],[25,42],[23,47]],a);P.f([[47,0],[70,0],[70,70],[52,70],[53,30],[50,25]],c,(x,y)=>P.g(x,y)==a);P.o([[22,28],[27,16],[38,10],[42,12],[31,18],[26,28]],'#d8bd78');P.l(28,15,36,11,b,1).l(21,36,22,42,'#d8bd78',2);P.l(44,10,52,24,c,1);
  const o='#a23732';for(const[x,c]of[[cx-14,o],[cx+2,'#6d2328']]){P.r(x,ye-5,12,2,c).r(x,ye-4,1,8,c).r(x+11,ye-4,1,8,c).r(x+1,ye+4,10,1,c)}P.p(cx-15,ye-6,o).p(cx+14,ye-6,'#6d2328').r(cx-2,ye-3,4,1,o);P.l(cx-12,ye+2,cx-10,ye,'#e6dfc4')}
 if(q=='Sr. Puchades'){P.o([[cx-an-1,ye-6],[cx-an+3,ye-6],[cx-an+3,ye+4],[cx-an-1,ye+3]],'#aaa493');P.r(cx+an-2,ye-6,4,9,'#615e57');const a='#666b4b',b='#8c8c62',c='#2e3327';
  P.o([[16,30],[18,17],[30,8],[48,8],[60,17],[62,29],[50,27],[30,27]],a);P.f([[46,8],[60,17],[62,29],[50,27]],'#474d38');P.o([[12,33],[20,26],[40,25],[58,27],[58,31],[38,30],[18,35]],c);P.l(22,18,32,11,b,2).l(16,31,30,28,'#474d38',1);for(let i=0;i<5;i++)P.l(22+i*7,14,20+i*8,25,'#474d38');
  const y=yn+3,t=mix('#e6dfc4','#cfc7ab',.4);P.o([[cx-13,y+5],[cx-9,y],[cx-1,y-1],[cx+9,y],[cx+13,y+5],[cx+6,y+6],[cx,y+4],[cx-6,y+6]],'#cfc7ab');P.l(cx-10,y+2,cx-3,y,'#e6dfc4',2);P.f([[cx+1,y],[cx+9,y],[cx+13,y+5],[cx+6,y+6],[cx+1,y+4]],'#858074');P.l(cx-9,fr+13,cx+6,fr+13,S1)}
 if(q=='Nuria'){const a='#aaa493',b='#e6dfc4',c='#615e57';P.o([[20,48],[19,27],[26,14],[39,10],[52,13],[60,27],[60,48],[55,45],[54,32],[47,27],[34,27],[27,31],[25,46]],a);P.f([[49,8],[64,10],[64,52],[54,52],[54,32],[49,27]],c,(x,y)=>P.g(x,y)==a);for(let x=27;x<52;x+=4)P.l(x,27,x+1,32-(x%3),x<46?a:c,3);P.l(25,22,35,14,b,2).l(22,30,22,44,b,2);const o='#6d2328';for(const x of[cx-13,cx+3]){P.r(x,ye+3,10,1,o).r(x,ye+4,1,3,o).r(x+9,ye+4,1,3,o).r(x+1,ye+7,8,1,o)}P.r(cx-3,ye+4,6,1,o);for(let i=0;i<7;i++)P.p(24-(i>3?1:0),ye+6+i*4,'#c09a3e').p(55+(i>3?1:0),ye+6+i*4,'#8a6a2c')}
 if(q=='Fermín'){const a='#2e2a2c',b='#615e57',c=N1;P.o([[22,36],[23,20],[31,11],[40,9],[50,12],[57,22],[57,36],[53,28],[45,22],[34,22],[27,27]],a);for(const[x,y,L]of[[19,26,44],[22,30,46],[25,34,36],[55,30,44],[58,26,46],[60,32,38]]){for(let i=0;i<L;i++)P.r(x+(i>>3)%2,y+i,3,1,x>40?c:(i%5==0?b:a))}P.r(26,16,24,3,'#6d2328').r(44,16,8,3,'#3f1a1e');
  const y=yn+3;P.o([[cx-14,y-3],[cx-9,y+1],[cx,y-1],[cx+9,y+1],[cx+14,y-3],[cx+13,ba],[cx+6,ba+13],[cx-5,ba+13],[cx-13,ba]],'#75705f');P.f([[cx+3,y-4],[cx+16,y-4],[cx+16,ba+16],[cx+4,ba+16]],'#45423f',(x,v)=>P.g(x,v)=='#75705f');for(const[x,v]of[[-9,4],[-6,9],[-2,12],[-10,0]])P.l(cx+x,ba+v-8,cx+x+1,ba+v-3,'#aaa493');if(boca||g=='s')P.r(cx-5,yb,9,3,N0).r(cx-4,yb,6,1,'#cfc7ab');else if(g=='f')P.l(cx-6,yb,cx-4,yb+1,N0).r(cx-4,yb+1,7,1,N0).l(cx+3,yb+1,cx+5,yb,N0);else P.r(cx-5,yb+1,9,1,N0)}
 if(q=='Olga'){const a='#c0607f',b='#dd92a6',c='#8a3f5c';P.o([[24,38],[23,28],[27,20],[33,17]],N2);P.f([[50,16],[58,24],[57,40],[53,34]],N1);P.o([[22,26],[26,12],[40,5],[55,9],[61,20],[58,27],[50,21],[42,24],[34,32],[27,30]],a);P.f([[50,4],[64,10],[62,30],[50,21]],c,(x,y)=>P.g(x,y)==a);P.l(28,20,42,9,b,2).l(30,27,44,14,b,2).l(35,29,47,18,b,1);P.r(21,52,3,3,'#c09a3e').r(20,55,5,5,'#c09a3e').r(21,56,3,3,S0).r(55,52,3,3,'#8a6a2c').r(54,55,5,5,'#8a6a2c').r(55,56,3,3,N2);P.p(cx-5,yn+1,'#e6dfc4').r(cx-14,ye-7,2,2,S2)}
 if(q=='Borja'){const a='#3a2a24',b='#77523a',c=N1;P.o([[23,34],[22,22],[28,12],[41,7],[54,12],[58,23],[56,34],[54,25],[46,18],[34,18],[26,24]],a);P.f([[47,5],[62,12],[60,38],[53,30],[47,18]],c,(x,y)=>P.g(x,y)==a);for(let i=0;i<5;i++)P.l(27+i*4,19-i,33+i*5,9,b,1);P.l(30,13,40,9,'#9c7350',1);for(let y=yb+3;y<ba;y+=2)for(let x=cx-9;x<cx+10;x+=2)if(m(x,y))P.p(x,y,S1);if(g!='s'&&g!='e')P.r(cx-5,yb,9,2,'#e6dfc4').r(cx-5,yb-1,9,1,N1).r(cx-5,yb+2,9,1,N1).l(cx-7,yb-2,cx-5,yb-1,N1).l(cx+4,yb-1,cx+6,yb-2,N1)}
 if(q=='Salva'){const a='#2b3a4c',b='#547085',c='#1c2430';P.o([[21,27],[21,18],[30,9],[48,9],[58,18],[58,27]],a);P.f([[46,6],[62,14],[62,28],[46,28]],c,(x,y)=>P.g(x,y)==a);P.r(20,25,39,3,c);P.o([[17,31],[22,27],[42,26],[56,28],[50,31],[34,31]],N0);P.l(25,18,33,12,b,2);P.o([[35,18],[40,14],[45,18],[43,24],[37,24]],'#c09a3e').r(39,17,2,5,'#e6dfc4');P.r(cx-an,ye-6,3,9,'#553a2d').r(cx+an-3,ye-6,3,9,N2);P.l(cx-8,ba-3,cx+7,ba-3,S1,1,m)}
 if(q=='Remedios'){const a='#4f7a52',b='#6f9468',c='#2c4a38',p='#3a2a24';P.o([[22,42],[21,28],[28,16],[40,13],[53,17],[59,28],[57,42],[54,32],[46,25],[34,25],[27,31],[25,42]],p);P.l(30,24,33,19,'#aaa493',2).l(34,23,38,18,'#aaa493',1);P.o([[21,28],[25,14],[39,8],[54,13],[60,28],[53,22],[40,19],[28,22]],a);P.f([[47,6],[64,12],[64,32],[47,20]],c,(x,y)=>P.g(x,y)==a);P.l(27,19,37,12,b,2);for(const[x,y]of[[30,17],[36,12],[42,15],[34,20],[49,13],[54,20],[46,10]])P.r(x,y,2,2,'#e6dfc4');P.o([[56,24],[64,22],[65,30],[58,30]],c);P.r(22,54,2,2,'#c09a3e').r(56,54,2,2,'#8a6a2c');P.l(cx-13,ye+6,cx-10,ye+5,S1).l(cx+10,ye+5,cx+12,ye+6,S0)}
 if(q=='Amparo'){const a=N1,b='#45423f';P.o([[18,56],[18,30],[24,15],[38,9],[53,13],[61,29],[61,56],[55,57],[54,34],[49,24],[40,22],[30,28],[25,34],[24,57]],a);P.f([[50,8],[66,12],[66,62],[54,62],[54,34],[50,24]],N0,(x,y)=>P.g(x,y)==a);P.l(24,24,34,14,b,2).l(21,34,21,52,b,2).l(27,24,38,15,'#615e57',1);P.r(22,57,2,4,'#c09a3e').r(56,57,2,4,'#8a6a2c')}
 if(q=='Dani'){const a=N2,b='#5c465a',o='#cf8148',d='#a8542e';P.o([[23,34],[22,26],[26,22],[53,22],[57,26],[56,34],[53,30],[27,30]],a);P.o([[21,27],[23,14],[33,7],[47,7],[57,14],[59,27],[50,25],[30,25]],o);P.f([[46,4],[62,12],[62,30],[46,26]],d,(x,y)=>P.g(x,y)==o);P.o([[32,25],[36,18],[45,18],[49,25]],S2);P.r(31,25,19,2,d);P.l(26,18,33,11,'#e6dfc4',2);P.r(56,22,7,3,d);P.r(cx-an-5,(ye-2),4,6,N1).l(cx-an-3,(ye-2)+6,cx-9,yb+3,N1,1).r(cx-10,yb+2,3,2,N1)}
 if(q=='Manolo'){const a='#858074',b='#aaa493',c='#615e57';P.o([[19,27],[20,14],[30,7],[46,7],[57,13],[59,27]],'#35475a');P.f([[46,4],[62,12],[62,27],[46,27]],'#232c38',(x,y)=>P.g(x,y)==tinta('#35475a'));P.o([[12,27],[16,23],[50,23],[56,27],[40,30],[14,30]],'#547085').r(40,24,14,4,'#35475a');P.r(30,13,12,7,'#e6dfc4').r(32,15,8,1,'#a23732').r(32,17,6,1,N1);
  P.r(22,31,3,12,a).r(55,31,3,12,c);P.o([[cx-11,yb-3],[cx-5,yb-7],[cx,yb-5],[cx+6,yb-7],[cx+12,yb-3],[cx+10,yb+1],[cx+4,yb-1],[cx-4,yb-1],[cx-10,yb+1]],a);P.l(cx-9,yb-3,cx-3,yb-5,b,2).l(cx+4,yb-5,cx+9,yb-3,c,2)}
 if(q=='Lucas'){const a='#77523a',b='#9c7350',c='#553a2d';P.o([[21,44],[19,28],[25,16],[38,10],[53,14],[60,28],[58,44],[55,34],[47,32],[40,29],[33,33],[25,33]],a);P.f([[48,9],[64,16],[64,46],[55,42],[54,32],[47,30]],c,(x,y)=>P.g(x,y)==tinta(a));P.l(26,27,36,15,b,2).l(31,28,42,16,b,1);P.o([[34,11],[32,4],[37,7],[41,2],[42,10]],a);
  for(const[x,y]of[[26,50],[29,52],[32,50],[46,50],[49,52],[52,50]])P.p(x,y,S1);if(g!='s')P.r(cx-2,yb,2,2,'#e6dfc4').r(cx+1,yb,2,2,'#cfc7ab');P.r(cx+7,ye+7,5,3,'#e6dfc4').p(cx+9,ye+8,'#aaa493')}
 if(q=='Gertru'){const a='#aaa493',b='#cfc7ab',c='#75705f';P.o([[20,40],[19,26],[26,13],[40,8],[54,13],[60,26],[59,40],[54,30],[44,24],[33,24],[25,31]],a);P.f([[47,6],[64,14],[64,42],[54,38],[53,28],[46,22]],c,(x,y)=>P.g(x,y)==tinta(a));
  for(const[x,y]of[[21,17],[31,9],[43,9],[54,17],[17,29],[60,29],[37,18],[26,23],[49,22]]){const d=x>46;P.o([[x-5,y-3],[x+4,y-3],[x+4,y+3],[x-5,y+3]],d?'#8a3f5c':'#c0607f').l(x-4,y-2,x+2,y-2,d?'#c0607f':'#dd92a6',1).r(x-1,y-2,1,5,d?'#5c465a':'#8a3f5c')}
  P.l(cx-12,ye+6,cx-7,ye+8,S1).l(cx-10,yn+2,cx-9,yb+1,S1).l(cx-4,fr+4,cx+4,fr+4,S1);P.r(21,55,3,3,'#e6dfc4').r(56,55,3,3,'#aaa493')}
 if(q=='Agente Robles'){const n='#2b3a4c';P.o([[15,21],[18,9],[32,3],[48,3],[61,9],[64,21],[50,24],[28,24]],n);P.f([[47,1],[67,8],[66,24],[47,24]],'#1c2130',(x,y)=>P.g(x,y)==tinta(n));P.l(21,12,34,6,'#547085',2);for(let i=0;i<12;i++)for(const j of[0,1])P.r(20+i*3.4,20+j*3,3.4,3,(i+j)%2?'#e6dfc4':N1);P.o([[20,27],[58,27],[60,32],[40,35],[18,32]],N0).l(23,29,40,30,'#45423f',1);P.o([[36,9],[41,6],[46,9],[44,16],[38,16]],'#c09a3e').p(41,11,'#e6dfc4');
  P.r(22,33,2,9,N1).r(56,33,2,9,N0);P.o([[cx-8,yb-3],[cx,yb-6],[cx+9,yb-3],[cx+8,yb-1],[cx,yb-3],[cx-7,yb-1]],N1);P.r(cx-13,ye+6,8,1,S1)}
 if(q=='Don Eusebio'){const a='#cfc7ab',b='#e6dfc4',c='#858074';P.o([[cx-an+1,ye+9],[cx-9,yn+2],[cx-3,yb-2],[cx+4,yb-2],[cx+10,yn+2],[cx+an-1,ye+9],[cx+an-2,ba-2],[cx+9,ba+12],[cx,ba+17],[cx-9,ba+11],[cx-an+1,ba-2]],a);P.f([[cx+4,yb],[cx+an+2,ye+8],[cx+an,ba],[cx+8,ba+14],[cx+2,ba+18]],c,(x,y)=>P.g(x,y)==tinta(a));for(const x of[-10,-5,0])P.l(cx+x,yb+7,cx+x+1,ba+9,b,1);P.r(cx-5,yb,9,boca?4:2,N1).r(cx-4,yb,7,1,'#94604a');
  P.o([[18,28],[17,20],[27,11],[45,9],[60,15],[64,24],[58,28],[38,24]],N1);P.l(24,18,40,13,'#45423f',2).r(44,7,3,4,N1);P.r(20,30,3,10,a).r(56,30,3,10,c);const o='#c09a3e';for(const x of[cx-13,cx+3]){P.r(x,ye-4,10,1,o).r(x,ye+4,10,1,o).r(x-1,ye-3,1,7,o).r(x+10,ye-3,1,7,o)}P.r(cx-2,ye-1,4,1,o)}
 if(q=='Valeria'){const a='#c09a3e',b='#d8bd78',c='#8a6a2c';P.o([[17,84],[16,40],[22,20],[33,10],[47,10],[58,19],[63,40],[63,84],[54,84],[55,46],[52,30],[44,21],[38,21],[29,31],[26,46],[26,84]],a);P.f([[48,7],[68,20],[68,88],[53,88],[54,46],[51,28],[45,20]],c,(x,y)=>P.g(x,y)==tinta(a));for(const x of[19,22])P.l(x,36,x,82,b,1);P.l(26,24,37,13,b,2).l(41,12,41,20,c,1);
  P.o([[21,20],[37,14],[39,20],[35,26],[24,28]],'#8a3f5c').o([[42,14],[57,20],[56,27],[46,26],[42,20]],'#8a3f5c').l(25,22,32,18,'#dd92a6',2).l(46,18,52,21,'#c0607f',1);P.r(cx-13,ye+6,5,2,'#dd8a64').r(24,53,2,6,'#e6dfc4').r(55,53,2,6,'#aaa493')}
 if(q=='Abril'){const a='#3a2a24',b='#553a2d',c=N1;for(const[x,y,r]of[[19,36,9],[17,24,10],[25,12,11],[39,7,11],[53,12,11],[62,24,10],[60,37,9],[31,18,8],[46,18,8]]){P.o([[x-r,y-2],[x-3,y-r],[x+4,y-r],[x+r,y-1],[x+4,y+r],[x-4,y+r]],x>47?c:a);for(let i=0;i<5;i++)P.p(x-r+3+i*2,y-r+4+(i*5)%9,x>47?'#2e2a2c':b)}
  P.o([[19,20],[30,13],[47,13],[60,20],[59,25],[46,19],[31,19],[20,25]],'#c09a3e').l(24,20,34,15,'#d8bd78',1);P.r(21,53,3,4,'#c96248').r(56,53,3,4,'#a23732')}
 if(q=='Rafa'){const a='#2e2a2c',b='#615e57';P.r(22,27,3,14,'#858074').r(55,27,3,14,'#615e57');P.o([[17,25],[20,12],[34,5],[50,5],[60,11],[61,19],[48,17],[40,23],[28,22],[20,27]],a);P.l(24,15,38,9,b,2).l(28,18,46,10,b,1).l(19,26,24,23,'#12100f',1);
  if(g!='s'&&g!='e')P.f([[cx-9,yb-2],[cx+9,yb-2],[cx+5,yb+4],[cx-5,yb+4]],N1).r(cx-8,yb-1,16,2,'#fff').r(cx-5,yb+1,10,2,'#e6dfc4').r(cx+2,yb-1,2,2,'#c09a3e');P.l(cx-13,ye+6,cx-9,yb-2,S1);P.r(cx-13,ye+5,5,2,'#c96248')}
 if(q=='Pilar'){const a='#77523a',b='#9c7350',c='#553a2d';P.o([[19,50],[18,30],[24,15],[38,9],[53,13],[61,28],[61,50],[56,48],[54,33],[46,25],[33,28],[26,36],[24,50]],a);P.f([[49,8],[66,12],[66,56],[55,56],[54,33],[48,25]],c,(x,y)=>P.g(x,y)==a);P.l(25,24,36,13,b,2).l(22,32,22,46,b,2).l(30,24,42,14,b,1);
  P.l(20,30,24,15,N0,3).l(24,15,38,6,N0,3).l(38,6,52,10,N0,3).l(52,10,60,26,N0,3);P.o([[16,36],[21,33],[25,38],[24,48],[18,49],[15,44]],N1).r(18,38,3,7,'#a23732');P.o([[57,36],[62,34],[65,42],[62,49],[57,47]],N0);P.l(19,49,25,yb+4,N1,2).l(25,yb+4,cx-11,yb+4,N1,2).r(cx-12,yb+3,5,4,N0).r(cx-11,yb+4,2,1,'#615e57')}
 if(q=='Kiko'){const a='#c09a3e',b='#d8bd78',c='#8a6a2c';P.f([[23,36],[24,28],[30,33],[34,27],[39,33],[45,27],[49,32],[55,28],[56,36]],'#3a2a24');P.o([[20,30],[21,15],[31,6],[47,6],[58,15],[59,30],[50,28],[30,28]],a);P.f([[46,3],[62,12],[62,31],[46,28]],c,(x,y)=>P.g(x,y)==a);P.f([[19,25],[60,25],[60,31],[19,31]],a).f([[46,25],[60,25],[60,31],[46,31]],c);for(let x=21;x<59;x+=4)P.r(x,26,1,4,x<46?b:'#6b5122');P.l(26,18,34,10,b,2);P.o([[35,1],[43,1],[46,5],[43,9],[35,9],[32,5]],'#a23732').r(35,3,3,2,'#c96248');
  for(const[x,y]of[[27,47],[29,49],[31,47],[33,49],[30,51],[45,48],[48,49]])P.p(x,y,S1);P.r(cx-13,ye+5,3,2,'#e6dfc4').r(cx-12,ye+5,1,2,'#aaa493')}
 if(q=='Ramirito'){const a='#3a2a24',b='#77523a',c=N1;P.o([[22,38],[20,24],[26,12],[40,6],[55,10],[61,22],[57,38],[54,27],[46,19],[33,20],[26,27]],a);P.f([[47,4],[64,10],[64,40],[54,30],[47,18]],c,(x,y)=>P.g(x,y)==a);for(let i=0;i<6;i++)P.l(24+i*4,20-i*1.5,36+i*4,8,b,1);P.l(28,12,42,7,'#9c7350',2);
  const o=N0;for(const x of[cx-14,cx+2]){P.f([[x,ye-4],[x+12,ye-4],[x+11,ye+4],[x+7,ye+6],[x+2,ye+5]],o);P.l(x+2,ye-2,x+5,ye-2,'#547085',1).l(x+2,ye-1,x+3,ye+1,'#35475a',1)}P.r(cx-2,ye-3,4,2,o);for(let y=yb+3;y<ba;y+=2)for(let x=cx-9;x<cx+9;x+=3)if(m(x,y))P.p(x,y,S1);P.r(cx-an-3,ye+5,2,2,'#c09a3e')}
 if(q=='Marta'){const a='#6d2328',b='#a23732',c='#3f1a1e';P.o([[33,9],[34,2],[42,-1],[49,3],[49,10]],a).f([[43,-1],[50,3],[50,11],[44,10]],c,(x,y)=>P.g(x,y)==a);P.o([[21,42],[20,28],[26,15],[39,9],[53,13],[60,28],[58,42],[55,31],[47,23],[34,23],[26,31],[24,42]],a);P.f([[49,9],[64,14],[64,44],[55,40],[54,30],[48,22]],c,(x,y)=>P.g(x,y)==a);P.l(26,23,36,13,b,2).l(31,24,44,15,b,1).l(36,2,40,1,b,2);
  P.l(51,23,66,14,'#c09a3e',3).f([[64,13],[69,11],[68,16]],'#e6dfc4').r(51,23,3,3,'#c0607f');P.l(cx-13,ye+6,cx-9,ye+7,S1).p(cx-12,yn+1,S1).p(cx-9,yn+2,S1).p(cx-14,yn+3,S1);P.r(24,51,2,2,'#aaa493').r(55,51,2,2,'#75705f')}
 if(q=='Doña Encarna'){const a='#8a5c3a',b='#c96248',c='#6b3322',d='#a8542e';for(const[x,y,r]of[[20,40,8],[18,28,8],[23,17,9],[33,10,9],[45,9,9],[55,15,9],[61,26,8],[60,39,8],[21,50,7],[59,50,7],[30,20,6],[40,17,6],[50,20,6]]){P.o([[x-r,y],[x,y-r],[x+r,y],[x,y+r]],x>48?c:d);P.l(x-r+3,y-1,x-1,y-r+3,x>48?a:b,2)}
  for(const[x,y]of[[23,12],[18,14],[21,8],[27,8],[28,14]])P.r(x-2,y-2,5,5,'#dd92a6');P.r(22,10,4,4,'#c09a3e');P.r(22,56,3,3,'#e6dfc4').r(55,56,3,3,'#aaa493');P.r(cx-13,ye+6,6,2,'#c96248')}
 if(q=='Kevin'){const a='#c09a3e',b='#d8bd78',c='#8a6a2c';P.o([[22,34],[21,22],[28,11],[42,6],[56,11],[59,24],[57,34],[54,24],[44,17],[34,21],[26,24]],a);P.f([[47,4],[64,11],[62,36],[54,30],[53,23],[46,17]],c,(x,y)=>P.g(x,y)==a);P.l(27,18,42,9,b,2).l(34,19,50,10,b,1);P.f([[24,14],[33,2],[46,3],[40,12]],a).l(27,12,34,4,b,2);
  if(g!='s'&&g!='e')P.f([[cx-8,yb-2],[cx+8,yb-2],[cx+5,yb+4],[cx-5,yb+4]],N1).r(cx-7,yb-1,14,2,'#e6dfc4').r(cx-5,yb+1,10,2,'#cfc7ab').r(cx-5,yb-1,2,2,'#fff');P.r(cx+an-2,ye+1,4,6,N1).l(cx+an,ye+6,cx+9,yb+1,N1,1)}
 if(q=='Sra. Quiroga'){const a=N1,b='#45423f';P.o([[19,56],[18,28],[24,13],[39,8],[54,12],[61,28],[61,56],[54,56],[54,34],[25,34],[25,56]],a);P.f([[50,6],[66,12],[66,60],[54,60],[54,34],[50,32]],N0,(x,y)=>P.g(x,y)==a);P.r(24,31,31,4,a);P.l(24,22,34,12,b,2).l(21,32,21,50,b,2).l(27,22,38,13,'#615e57',1);for(let x=26;x<54;x+=4)P.r(x,32,1,3,b);
  for(const x of[cx-14,cx+2]){P.f([[x-1,ye-3],[x+12,ye-3],[x+10,ye+4],[x+1,ye+4]],'#35475a').l(x-1,ye-4,x+12,ye-4,N0,2).l(x+2,ye-1,x+5,ye-1,'#86a0a5',1)}P.r(cx-2,ye-3,4,1,N0);P.r(22,58,2,5,'#e6dfc4').r(56,58,2,5,'#aaa493');P.l(cx-11,yn+3,cx-9,yb-1,S1)}
 if(q=='Mamá'){const a='#8a5c3a',b='#bb8363',c='#553a2d';for(const[x,y,r]of[[21,38,6],[19,28,7],[25,18,8],[35,12,8],[46,12,8],[55,19,7],[60,29,7],[58,39,6],[32,21,5],[42,20,5],[50,24,5]]){P.o([[x-r,y],[x,y-r],[x+r,y],[x,y+r]],x>48?c:'#77523a');P.l(x-r+2,y-1,x-1,y-r+3,x>48?'#77523a':a,2);P.p(x-2,y+1,b)}
  const o='#8a3f5c';for(const x of[cx-14,cx+2]){P.r(x,ye-5,12,1,o).r(x,ye+4,12,1,o).r(x-1,ye-4,1,8,o).r(x+12,ye-4,1,8,o)}P.r(cx-2,ye-2,4,1,o);P.r(22,48,3,4,'#c09a3e').r(55,48,3,4,'#8a6a2c');P.l(cx-13,ye+7,cx-9,ye+8,S1).l(cx-10,yn+2,cx-9,yb,S1);P.r(cx-13,yn-1,4,2,'#c96248')}
 if(q=='Paqui'){const a='#8a3a2a',b='#c96248',c='#3f1a1e';P.o([[27,16],[30,5],[40,1],[50,5],[53,16],[46,20],[34,20]],a).f([[43,0],[51,5],[54,16],[45,20]],c,(x,y)=>P.g(x,y)==a);P.o([[21,42],[20,28],[27,16],[40,13],[53,16],[59,28],[58,42],[54,32],[47,25],[34,24],[27,31],[25,40]],a);P.f([[48,12],[62,12],[62,46],[53,46],[54,32],[48,25]],c,(x,y)=>P.g(x,y)==a);P.l(26,24,35,18,b,2).l(33,9,38,5,b,2);P.l(22,12,58,6,'#c09a3e',2).r(57,5,3,3,'#d6a67f');P.r(21,54,2,2,'#c09a3e').r(20,56,1,4,'#c09a3e').r(23,56,1,4,'#c09a3e').r(21,60,2,1,'#c09a3e');P.r(56,54,2,2,'#8a6a2c').r(55,56,1,4,'#8a6a2c').r(58,56,1,4,'#8a6a2c').r(56,60,2,1,'#8a6a2c')}
 if(q=='Lola'){const a=N2,b='#5c465a';for(const[x,y,r]of[[20,30,6],[20,42,6],[22,53,5],[25,20,7],[33,13,7],[43,12,7],[52,17,7],[58,27,6],[60,39,6],[58,51,5],[28,24,4],[36,20,4],[45,20,4],[52,26,4]]){P.o([[x-r,y],[x,y-r],[x+r,y],[x,y+r]],x>50?N1:a);P.l(x-r+2,y-1,x-1,y-r+2,x>50?'#45423f':b,1)}P.r(23,57,2,3,'#86a0a5').r(55,57,2,3,'#547085')}
 if(q=='Vega'){const a='#553a2d',b='#77523a',c='#3a2a24';P.o([[21,46],[20,32],[27,20],[40,16],[53,21],[59,33],[57,46],[54,38],[26,38],[24,46]],a);P.f([[48,18],[59,33],[57,46],[54,38],[48,37]],c);for(let x=25;x<54;x+=5)P.f([[x,34],[x+5,34],[x+3,41-(x%3)]],x<45?a:c);P.l(27,28,35,20,b,2).l(40,16,40,30,c,1);for(const[x,y]of[[28,54],[31,55],[46,54]])P.p(x,y,S1);if(g=='f')P.r(cx-1,yb+1,2,2,N0)}
}
function retPerro(P,g,boca){const a='#77523a',b='#9c7350',c='#553a2d',d='#3a2a24',w='#cfc7ab',z='#aaa493';
 P.o([[14,90],[18,66],[30,58],[50,58],[62,66],[66,90]],a);P.o([[46,58],[62,66],[66,90],[48,90]],c);P.o([[28,64],[50,64],[46,90],[32,90]],w);P.f([[24,62],[56,62],[54,67],[26,67]],'#6d2328');P.r(38,66,5,5,'#c09a3e');
 const k=[[22,34],[28,18],[40,14],[52,18],[58,34],[54,50],[44,60],[36,60],[26,50]],m=P.masc(k);P.o(k,b);P.f([[48,12],[60,18],[60,62],[46,62]],a,m);P.f([[54,20],[60,24],[60,56],[52,52]],c,m);P.f([[37,14],[43,14],[45,34],[36,34]],w,m);
 P.o([[20,20],[28,18],[25,36],[20,48],[13,44],[14,30]],c);P.l(17,30,16,42,a,2);P.o([[60,20],[53,18],[56,36],[61,48],[67,44],[66,30]],d);
 P.o([[30,44],[40,38],[50,44],[50,54],[41,60],[31,54]],w);P.f([[43,40],[50,44],[50,54],[43,59]],z);P.o([[35,41],[40,39],[46,41],[43,46],[38,46]],N0);P.r(37,41,3,1,'#858074');
 for(const L of[0,1]){const x=L?46:28;if(g=='f')P.l(x,32,x+6,32,N0,2).p(x,34,N0).p(x+6,34,N0);else{P.r(x,g=='s'?28:30,6,g=='s'?6:5,N0).r(x+1,g=='s'?29:31,2,2,w);if(g=='e')P.l(x-1,L?28:25,x+7,L?25:28,d,2)}}
 P.l(40,46,40,51,N1);if(g=='f'||boca)P.o([[34,51],[41,53],[48,51],[44,58],[38,58]],N1).o([[37,54],[44,54],[43,63],[38,63]],'#c96248');else P.l(34,51,40,52,N1).l(41,52,47,51,N1);return P}

/* ventanilla: quien te habla, en grande, detrás de tu mesa */
function cara(q,g,boca){const c=$('cara'),x=c.getContext('2d');x.clearRect(0,0,80,84);const k=q+g+boca;(RET[k]||(RET[k]=retrato(q,g,boca).lienzo()));x.drawImage(RET[k],0,0)}
const RET={};let quienT='';
function ventanilla(q){const E=$('escena');if(E.classList.contains('bar')!=!!(q&&bar)){E.classList.toggle('bar',!!(q&&bar));quienT=''}const antes=E.classList.contains('cara');E.classList.toggle('cara',!!q);if(!q){quienT='';return}if(q!=quienT||!antes){quienT=q;midT();const c=$('cara');c.classList.remove('entra');void c.offsetWidth;c.classList.add('entra')}}
function midT(){const E=$('escena');if(!E.classList.contains('cara'))return;const w=E.clientWidth,h=E.clientHeight,d=devicePixelRatio||1,m=Math.round(enMesa()?h*.075:Math.min(h*.36,260)),k=Math.max(1,Math.floor(Math.min((h-m)/85,(enMesa()?w*.42:w)/84)*d))/d,c=$('cara'),f=$('tf'),W=Math.ceil(w/k),H=Math.ceil((h-m)/k);E.style.setProperty('--m',m+'px');E.style.setProperty('--k',k+'px');c.style.width=80*k+'px';c.style.height=84*k+'px';{const x=Math.round((enMesa()?Math.max(24,w*.36-40*k):(w-80*k)/2)*d)/d;c.style.left=x+'px';E.style.setProperty('--cx',x+80*k+'px')}f.width=W;f.height=H;f.style.width=W*k+'px';f.style.height=H*k+'px';
 if(bar){const P=new Cu(W,H),c=W>>1;P.r(0,0,W,H,'#553a2d');for(let y=0;y<H;y+=7)for(let x=(y/7%2)*6-6;x<W;x+=12)P.r(x,y,11,6,(x*3+y*5)%7<2?'#6b3322':'#77523a');
  for(const y of[Math.round(H*.34),Math.round(H*.62)]){P.r(0,y,W,3,'#2a1d1a').r(0,y,W,1,'#9c7350');for(let x=3,i=0;x<W;i++){const n=i*7+y,w=5+n%3,a=13+n*5%9,k=['#2c4a38','#6b3322','#8a6a2c','#35475a','#6d2328','#aaa493'][n%6];P.r(x,y-a,w,a,k).r(x+1,y-a-4,w-2,4,k).r(x+1,y-a-5,w-2,1,'#c09a3e').r(x,y-a,1,a,mix(k,'#e6dfc4',.3)).r(x+1,y-a+4,w-2,5,'#cfc7ab');x+=w+2+(n%4==0?5:0)}}
  for(const x of[c-58,c+52]){P.r(x+3,0,1,10,N0).f([[x-3,16],[x+1,9],[x+6,9],[x+10,16]],'#c09a3e').r(x-2,16,12,1,'#e6dfc4')}return P.pinta(f)}
 const P=new Cu(W,H),o=H-34;P.r(0,0,W,H,'#86826a').r(0,o,W,34,'#45604f').r(0,o-1,W,1,'#12100f').r(0,o,W,1,'#546f5c');for(let x=(W>>1)%26;x<W;x+=26)P.r(x,o+3,1,31,'#3a5143');
 const v=(x,w2)=>{P.r(x,6,w2,o-18,N1).r(x-2,o-12,w2+4,3,'#615e57');for(let y=8;y<o-14;y++)P.r(x+2,y,w2-4,1,['#8f8a78','#757058','#45423f'][y%3]);P.r(x+(w2>>1),8,1,o-22,'#2e2a2c')};const a=(W>>1)-46;v(a-34,30);v((W>>1)+46,30);if(W>190){v(a-84,30);v((W>>1)+96,30)}
 P.f([[0,0],[W*.3,0],[W*.62,H],[W*.2,H]],'#948f72',(x,y)=>y<o-1&&P.g(x,y)=='#86826a');P.pinta(f)}
/* ═════════ MUÑECOS 26×42: silueta, dos tonos y poco más ═════════ */
const TRAJE={Manolo:['#232c38','#35475a','#547085','#35475a'],Lucas:['#2c4a38','#4f7a52','#6f9468','#35475a'],Gertru:['#8a3f5c','#c0607f','#dd92a6','#c0607f'],'Agente Robles':['#8a6a2c','#c09a3e','#d8bd78','#2b3a4c'],'Don Eusebio':['#3a2a24','#553a2d','#77523a','#45423f'],Valeria:['#2c4a38','#4f7a52','#6f9468','#cfc7ab'],Abril:['#8a6a2c','#c09a3e','#d8bd78','#35475a'],Rafa:['#6b5122','#a8842f','#c09a3e','#553a2d'],Pilar:['#35475a','#547085','#86a0a5','#3a2d3e'],Kiko:['#6d2328','#a23732','#c96248','#35475a'],Ramirito:['#1c2430','#2b3a4c','#547085','#cfc7ab'],Marta:['#35475a','#547085','#86a0a5','#35475a'],'Doña Encarna':['#8a3f5c','#c0607f','#dd92a6','#45423f'],Kevin:['#35475a','#547085','#86a0a5','#35475a'],'Sra. Quiroga':[N1,'#45423f','#615e57',N1],Nuria:['#6b5122','#a8842f','#c09a3e','#45423f'],Fermín:[N0,N1,'#45423f','#35475a'],Olga:['#35475a','#547085','#86a0a5','#2e2a2c'],Borja:['#1c2430','#2b3a4c','#547085','#615e57'],Salva:['#35475a','#547085','#86a0a5','#1c2430'],Remedios:['#2c4a38','#4f7a52','#6f9468','#cfc7ab'],Amparo:['#1f3327','#2c4a38','#4f7a52','#2e2a2c'],Dani:['#6b3322','#a8542e','#cf8148','#35475a'],Toni:['#2c4a38','#4f7a52','#6f9468','#35475a'],'Don Ramiro':['#1c2430','#2b3a4c','#35475a','#1c2430'],Begoña:['#3f1a1e','#6d2328','#a23732','#2e2a2c'],Iker:[N0,N1,'#45423f',N2],Merche:['#3a2d3e','#5c465a','#8a6b7c','#2e2a2c'],'Sr. Puchades':['#3a2a24','#553a2d','#77523a','#45423f'],Yo:['#8a3a2a','#c96248','#dd8a64','#232c38'],Lola:['#6b5122','#a8842f','#c09a3e','#35475a'],Vega:['#5c465a','#8a6b7c','#a88a95','#3a2d3e']};
function muneco(q,esp,f){
 const k=q=='Vega'||q=='Lucas',P=new Cu(26,42),[c0,c1,c2,pa]=TRAJE[q],T=TEZ[(GENTE[q]||{t:'clara'}).t],[s0,s1,s2,s3]=T,gr=q=='Don Ramiro'||q=='Sr. Puchades'?1:0,sub=f%2?1:0,a=f==1?1:0,b=f==3?1:0,y=-sub+(k?8:0),pd=mix(pa,N0,.4);
 // piernas
 const h=k?35:29;P.r(8-gr,h-sub,4+gr,41-h-a*3+sub,pa).r(14,h-sub,4+gr,41-h-b*3+sub,pd).r(12,h-sub,2,3,pd);P.r(7-gr,40-a*3,5+gr,2,N0).r(14,40-b*3,5+gr,2,N0);
 // cuerpo
 const yh=(k?13:15)+y,yb=(k?27:30)+y,w=7+gr*2-(k?1:0);
 P.f([[13-w,yh+2],[13-w+3,yh],[13+w-3,yh],[13+w,yh+2],[13+w-1,yb],[13-w+1,yb]],c1);P.f([[15,yh],[13+w-3,yh],[13+w,yh+2],[13+w-1,yb],[15,yb]],c0);P.r(13-w+1,yh+2,1,yb-yh-5,c2).r(13-w+3,yh,4,1,c2);
 // brazos
 const L=13-w-1,R=13+w-2,al=yb-yh-3;P.r(L,yh+3+b,3,al,c1).r(L,yh+3+b,1,al,c2).r(L+3,yh+5,1,al-2,c0);P.r(R,yh+3+a,3,al,c0).r(R-1,yh+5,1,al-2,mix(c0,N0,.5));P.r(L,yh+3+b+al,3,2,s2).r(R,yh+3+a+al,3,2,s1);
 // cabeza
 const t=k?2+y:3+y,H=12;                                                                              // y de arriba de la cabeza
 P.r(11,t+H-1,4,4,s1).r(13,t+H-1,2,4,s0);
 P.f([[9,t+2],[11,t],[15,t],[17,t+2],[17,t+8],[15,t+12],[11,t+12],[9,t+8]],esp?s1:s2);P.f([[14,t],[15,t],[17,t+2],[17,t+8],[15,t+12],[14,t+12]],esp?s0:s1);P.r(8,t+5,1,3,s2).r(17,t+5,1,3,s1);
 const pe={Manolo:['#615e57','#858074','#aaa493'],Lucas:['#553a2d','#77523a','#9c7350'],Gertru:['#75705f','#aaa493','#cfc7ab'],'Agente Robles':[N0,N1,'#45423f'],'Don Eusebio':['#858074','#cfc7ab','#e6dfc4'],Valeria:['#8a6a2c','#c09a3e','#d8bd78'],Abril:[N1,'#3a2a24','#553a2d'],Rafa:[N0,N1,'#45423f'],Pilar:['#553a2d','#77523a','#9c7350'],Kiko:['#8a6a2c','#c09a3e','#d8bd78'],Ramirito:[N1,'#3a2a24','#77523a'],Marta:['#3f1a1e','#6d2328','#a23732'],'Doña Encarna':['#6b3322','#a8542e','#c96248'],Kevin:['#8a6a2c','#c09a3e','#d8bd78'],'Sra. Quiroga':[N0,N1,'#45423f'],Nuria:['#615e57','#aaa493','#e6dfc4'],Fermín:[N1,'#2e2a2c','#615e57'],Olga:['#8a3f5c','#c0607f','#dd92a6'],Borja:[N1,'#3a2a24','#77523a'],Salva:['#1c2430','#2b3a4c','#547085'],Remedios:['#2c4a38','#4f7a52','#6f9468'],Amparo:[N0,N1,'#45423f'],Dani:['#a8542e','#cf8148','#e6dfc4'],Toni:['#6b3322','#a8542e','#cf8148'],'Don Ramiro':[N2,'#615e57','#858074'],Begoña:[N1,'#3a2a24','#77523a'],Iker:[N0,N1,'#45423f'],Merche:['#8a6a2c','#c09a3e','#d8bd78'],'Sr. Puchades':['#474d38','#666b4b','#8c8c62'],Yo:[N1,'#3a2a24','#553a2d'],Lola:[N0,N2,'#5c465a'],Vega:['#3a2a24','#553a2d','#77523a']}[q]||PELO3[q],[p0,p1,p2]=pe;
 if(!esp){
  if(q!='Iker')P.r(10,t+6,2,1,s0).r(14,t+6,2,1,N1);P.p(11,t+6,N0).p(15,t+6,N0);P.p(13,t+7,s1).p(13,t+8,s1);P.r(11,t+10,3,1,s0);
  if(q=='Toni')P.r(11,yh+1,1,4,'#cfc7ab').r(15,yh+1,1,4,'#858074');
  if(gr){const g=q[0]=='D';P.f([[11,yh],[15,yh],[14,yh+9],[12,yh+9]],g?'#cfc7ab':'#8c8c62');if(g)P.r(13,yh+1,1,9,'#a23732');P.r(10,t+9,6,2,g?'#615e57':'#cfc7ab').r(14,t+9,2,2,g?N2:'#858074')}
  if(q=='Begoña')P.f([[11,yh],[15,yh],[13,yh+5]],s1).r(11,t+10,3,1,'#a23732');if(q=='Merche')P.r(10,yh+1,6,1,'#e6dfc4').r(9,t+5,4,1,'#a23732').r(13,t+5,4,1,'#6d2328').r(11,t+10,3,1,'#a23732');
  if(q=='Iker')P.r(9,t+5,4,3,'#c09a3e').r(14,t+5,3,3,'#8a6a2c').r(10,t+6,2,1,N0).r(15,t+6,1,1,N0).r(10,t+10,6,2,s0).r(12,t+10,2,1,N0);
  if(q=='Yo')P.r(10,yh,6,2,c2).r(12,yh+2,1,3,'#cfc7ab');if(q=='Lola')P.r(10,yh,6,2,c2)}
 const cu=q=='Don Ramiro'?0:1;
 if(esp&&cu)P.f([[8,t+2],[11,t-2],[15,t-2],[18,t+2],[18,t+8],[16,t+11],[10,t+11],[8,t+8]],p1).f([[14,t-2],[15,t-2],[18,t+2],[18,t+8],[16,t+11],[14,t+11]],p0).r(10,t,3,1,p2);
 else if(cu&&q!='Sr. Puchades')P.f([[8,t+6],[8,t+1],[11,t-2],[15,t-2],[18,t+1],[18,t+6],[17,t+4],[15,t+3],[10,t+3],[9,t+6]],p1).f([[14,t-2],[15,t-2],[18,t+1],[18,t+6],[17,t+4],[14,t+3]],p0).r(10,t,3,1,p2);
 if(q=='Manolo'){P.r(8,t-3,10,4,'#35475a').r(14,t-3,4,4,'#232c38');if(!esp)P.r(7,t+1,9,1,'#547085').r(10,t+9,6,1,'#aaa493').r(10,yh+4,7,8,'#547085').r(10,yh,1,4,'#547085').r(15,yh,1,4,'#35475a')}
 if(q=='Lucas'){P.r(12,t-4,2,2,p1);for(let y=yh+1;y<yb-1;y+=3)P.r(9,y,8,1,'#e6dfc4')}
 if(q=='Gertru'){P.r(7,t+1,2,6,p1).r(17,t+1,2,6,p0);for(const[x,v]of[[7,-1],[10,-3],[14,-3],[17,-1],[6,3],[18,3]])P.r(x,t+v,3,2,x>13?'#8a3f5c':'#c0607f');if(!esp)P.r(13,yh,1,14,c0).r(11,t+10,3,1,'#a23732')}
 if(q=='Agente Robles'){P.r(7,t-4,12,4,'#2b3a4c').r(14,t-4,5,4,'#1c2130').r(8,t,10,1,'#e6dfc4');if(!esp)P.r(8,t+1,10,1,N0).r(12,t-3,2,2,'#c09a3e').r(10,t+9,6,1,N1);P.r(8,yh+4,10,2,'#e6dfc4')}
 if(q=='Don Eusebio'){P.r(7,t-3,12,3,N1).r(6,t-1,4,2,N1).r(13,t-4,1,1,N1);if(!esp)P.f([[9,t+7],[17,t+7],[16,t+15],[13,t+17],[10,t+15]],'#cfc7ab').f([[14,t+7],[17,t+7],[16,t+15],[14,t+16]],'#858074').r(12,t+10,3,1,N1)}
 if(q=='Valeria'){P.r(6,t+1,3,16,p1).r(17,t+1,3,16,p0).r(8,t-1,10,2,p1);if(!esp)P.r(8,t,4,2,'#8a3f5c').r(14,t,4,2,'#8a3f5c').r(11,t+10,3,1,'#c0607f');else P.r(8,t+4,10,13,p1).r(14,t+4,4,13,p0)}
 if(q=='Abril'){P.r(5,t-2,4,9,p1).r(17,t-2,4,9,p0).r(7,t-5,12,5,p1).r(14,t-5,5,5,p0).r(7,t,12,1,'#c09a3e');if(!esp)P.r(11,yh+6,5,4,'#e6dfc4').r(10,yh,1,6,'#a23732').r(15,yh,1,6,'#a23732')}
 if(q=='Rafa'){P.r(7,t-3,11,4,p1).r(6,t-1,3,3,p1).r(15,t-3,3,3,p0);if(!esp)P.r(11,t+9,5,2,'#fff').r(12,yh,2,10,'#2c4a38');P.r(19,yh+14,6,5,'#553a2d').r(21,yh+13,2,1,'#553a2d')}
 if(q=='Pilar'){P.r(7,t+1,2,9,p1).r(17,t+1,2,9,p0).r(8,t-1,10,2,p1).r(8,t-2,10,1,N0).r(6,t+5,2,4,N1).r(18,t+5,2,4,N0);if(!esp)P.r(8,t+10,4,1,N0)}
 if(q=='Kiko'){P.r(8,t-3,10,6,p1).r(14,t-3,4,6,p0).r(7,t+1,12,2,p1).r(15,t+1,4,2,p0).r(11,t-5,4,3,'#a23732');if(!esp)P.r(9,t+3,2,1,'#3a2a24').r(14,t+3,2,1,'#3a2a24').r(9,yh+5,3,2,'#e6dfc4')}
 if(q=='Ramirito'){P.r(8,t-3,10,3,p1).r(14,t-3,4,3,p0).r(10,t-3,4,1,p2);if(!esp)P.r(9,t+5,4,3,N0).r(14,t+5,4,3,N0).r(13,t+5,1,1,N0).r(11,yh-1,5,9,'#cfc7ab')}
 if(q=='Marta'){P.r(11,t-5,5,4,p1).r(14,t-5,2,4,p0).r(15,t-3,6,1,'#c09a3e');if(!esp)P.r(9,yh+4,9,8,c1).r(9,yh,2,4,c1).r(16,yh,2,4,c0).r(11,yh+5,5,2,'#e6dfc4').r(11,yh,5,4,'#cfc7ab')}
 if(q=='Doña Encarna'){P.r(6,t+1,3,9,p1).r(17,t+1,3,9,p0).r(8,t-3,10,4,p1).r(14,t-3,4,4,p0).r(7,t-1,12,2,p1).r(8,t-3,3,3,'#dd92a6').p(9,t-2,'#c09a3e');if(!esp)P.r(9,yh+3,8,9,'#4f7a52').r(14,yh+3,3,9,'#2c4a38').r(11,t+10,3,1,'#a23732')}
 if(q=='Kevin'){P.r(8,t-4,8,3,p1).r(10,t-4,4,1,p2).r(15,t-3,3,3,p0);if(!esp)P.f([[10,yh],[16,yh],[14,yh+9],[12,yh+9]],'#e6dfc4').r(10,t+9,6,2,'#e6dfc4').r(8,yh+5,3,3,'#e6dfc4')}
 if(q=='Sra. Quiroga'){P.r(7,t+1,2,11,p1).r(17,t+1,2,11,p0).r(8,t-1,10,4,p1).r(14,t-1,4,4,p0);if(!esp)P.r(9,t+5,4,2,'#35475a').r(14,t+5,4,2,'#35475a').f([[11,yh],[16,yh],[13,yh+7]],'#e6dfc4').r(13,yh+2,1,7,N1)}
 if(q=='Nuria'){P.r(7,t+1,2,9,p1).r(17,t+1,2,9,p0).r(8,t-1,10,2,p1);if(!esp)P.r(9,t+7,3,1,'#6d2328').r(14,t+7,3,1,'#6d2328').r(11,yh+1,5,2,'#cfc7ab')}
 if(q=='Fermín'){P.r(7,t+2,2,16,p1).r(17,t+2,2,16,p0).r(8,t+1,10,1,'#6d2328');if(!esp)P.f([[9,t+8],[17,t+8],[16,t+15],[13,t+17],[10,t+15]],'#75705f').f([[14,t+8],[17,t+8],[16,t+15],[14,t+16]],'#45423f').r(12,t+10,2,1,N0).r(12,yh+6,3,3,'#c09a3e');else P.r(9,t+3,8,14,p1)}
 if(q=='Olga'){P.r(9,t-3,8,2,p1).r(13,t-4,5,3,p1).r(16,t-2,3,5,p0).r(11,t-3,4,1,p2);if(!esp)P.r(10,yh,6,7,'#cfc7ab').r(8,t+8,1,2,'#c09a3e').r(17,t+8,1,2,'#8a6a2c').r(11,t+10,3,1,'#8a3f5c')}
 if(q=='Borja'){P.r(10,t-2,6,1,p2);if(!esp)P.f([[10,yh],[16,yh],[15,yh+12],[11,yh+12]],'#86a0a5').r(11,t+9,4,1,'#e6dfc4')}
 if(q=='Salva'){P.r(8,t-2,10,5,p1).r(14,t-2,4,5,p0);if(!esp)P.r(7,t+3,11,1,N0).r(12,t-1,2,3,'#c09a3e').r(12,yh,2,10,N1).r(8,yh+4,2,2,'#c09a3e')}
 if(q=='Remedios'){P.r(8,t-2,10,5,p1).r(14,t-2,4,5,p0).p(10,t-1,'#e6dfc4').p(13,t+1,'#e6dfc4').p(16,t,'#e6dfc4').r(18,t+2,2,3,p0);if(!esp)P.r(10,t+3,6,1,'#3a2a24').r(10,yh,2,3,'#e6dfc4').r(15,yh,2,3,'#aaa493').r(11,t+10,3,1,'#a23732')}
 if(q=='Amparo'){P.r(7,t+1,2,11,p1).r(17,t+1,2,11,p0).r(8,t-1,10,2,p1).r(8,t+1,1,9,p2);if(!esp)P.f([[11,yh],[15,yh],[13,yh+7]],'#cfc7ab').r(11,t+10,3,1,'#6d2328')}
 if(q=='Dani'){P.r(8,t-2,10,5,p1).r(14,t-2,4,5,p0).r(17,t+1,3,1,p0);if(!esp)P.r(11,t+1,4,2,s2).r(8,yh+7,10,1,'#e6dfc4')}
 if(q=='Toni')P.r(8,t-3,2,3,p1).r(11,t-4,2,3,p1).r(14,t-4,2,3,p0).r(17,t-2,2,3,p0);
 if(q=='Don Ramiro'){P.r(8,t+3,2,5,p1).r(17,t+3,1,5,p0);if(esp)P.f([[8,t+4],[18,t+4],[18,t+9],[16,t+11],[10,t+11],[8,t+9]],p1).f([[14,t+4],[18,t+4],[18,t+9],[16,t+11],[14,t+11]],p0);else P.r(11,t+1,2,1,s3)}
 if(q=='Begoña'){P.r(7,t+1,2,15,p1).r(17,t+1,2,15,p0);if(esp)P.r(8,t+6,6,11,p1).r(14,t+6,5,11,p0).r(9,t+4,1,11,p2)}
 if(q=='Iker')P.r(11,t-5,4,3,p1).r(14,t-5,1,3,p0);
 if(q=='Merche'){P.r(7,t+1,2,9,p1).r(17,t+1,2,9,p0).r(8,t-1,10,2,p1).r(7,t+2,1,5,p2)}
 if(q=='Lola'){P.r(6,t+1,3,10,p1).r(17,t+1,3,10,p0).r(8,t-3,10,3,p1).r(14,t-3,4,3,p0).r(7,t+2,1,3,p2);for(const[x,v]of[[6,0],[19,0],[9,-3],[16,-3]])P.p(x,t+v,null)}
 if(q=='Vega')P.r(5,t+3,3,6,p1).r(18,t+3,3,6,p0).r(7,t+3,1,2,'#c09a3e').r(18,t+3,1,2,'#8a6a2c');
 if(q=='Sr. Puchades'){P.f([[7,t+3],[9,t-1],[16,t-1],[19,t+3]],p1).f([[14,t-1],[16,t-1],[19,t+3],[14,t+3]],p0);if(esp)P.f([[8,t+3],[18,t+3],[16,t+10],[10,t+10]],'#858074');else P.r(6,t+3,9,1,'#2e3327').r(8,t+4,1,4,'#aaa493')}
 if(q=='Yo'){P.r(7,t+4,2,5,'#cfc7ab').r(17,t+4,2,5,'#858074').r(9,t-3,8,1,'#cfc7ab').r(8,t-2,1,6,'#cfc7ab').r(17,t-2,1,6,'#858074');if(esp)P.f([[9,yh],[17,yh],[16,yh+5],[10,yh+5]],c0)}
 return P}
function perro(f){const P=new Cu(30,22),a='#77523a',b='#9c7350',c='#553a2d',w='#cfc7ab';P.r(f?2:1,f?4:6,2,6,a);P.f([[4,9],[19,9],[20,16],[4,16]],b).f([[4,13],[20,13],[20,16],[4,16]],a);for(const x of[5,8,15,18])P.r(x,16,2,5,x%2?w:c);P.r(17,9,2,6,'#6d2328');P.f([[18,3],[25,3],[27,8],[25,13],[18,12]],b);P.r(25,7,4,5,w).r(28,7,2,2,N0).r(23,6,2,2,N0);P.f([[17,3],[20,3],[20,12],[17,10]],c);if(f)P.r(26,12,2,3,'#c96248');return P}
/* ═════════ ANDAR: frente, espalda y perfil. Pasos 0-7, quieto 8 y 9 ═════════ */
const PELO3={Manolo:['#615e57','#858074','#aaa493'],Lucas:['#553a2d','#77523a','#9c7350'],Gertru:['#75705f','#aaa493','#cfc7ab'],'Agente Robles':[N0,N1,'#45423f'],'Don Eusebio':['#858074','#cfc7ab','#e6dfc4'],Valeria:['#8a6a2c','#c09a3e','#d8bd78'],Abril:[N1,'#3a2a24','#553a2d'],Rafa:[N0,N1,'#45423f'],Pilar:['#553a2d','#77523a','#9c7350'],Kiko:['#8a6a2c','#c09a3e','#d8bd78'],Ramirito:[N1,'#3a2a24','#77523a'],Marta:['#3f1a1e','#6d2328','#a23732'],'Doña Encarna':['#6b3322','#a8542e','#c96248'],Kevin:['#8a6a2c','#c09a3e','#d8bd78'],'Sra. Quiroga':[N0,N1,'#45423f'],Nuria:['#615e57','#aaa493','#e6dfc4'],Fermín:[N1,'#2e2a2c','#615e57'],Olga:['#8a3f5c','#c0607f','#dd92a6'],Borja:[N1,'#3a2a24','#77523a'],Salva:['#1c2430','#2b3a4c','#547085'],Remedios:['#2c4a38','#4f7a52','#6f9468'],Amparo:[N0,N1,'#45423f'],Dani:['#a8542e','#cf8148','#e6dfc4'],Toni:['#6b3322','#a8542e','#cf8148'],'Don Ramiro':[N2,'#615e57','#858074'],Begoña:[N1,'#3a2a24','#77523a'],Iker:[N0,N1,'#45423f'],Merche:['#8a6a2c','#c09a3e','#d8bd78'],'Sr. Puchades':['#474d38','#666b4b','#8c8c62'],Yo:[N1,'#3a2a24','#553a2d'],Lola:[N0,N2,'#5c465a'],Vega:['#3a2a24','#553a2d','#77523a']};
function paso(f){if(f>7)return{b:f==9?-1:0,x:[0,0],l:[0,0]};const a=f/8*Math.PI*2,c=Math.cos(a),s=Math.sin(a);return{b:Math.abs(c)<.5?1:0,x:[c,-c],l:[Math.max(0,-s),Math.max(0,s)]}}
/* vista: 0 de frente, 1 de espaldas, 2 hacia la derecha, 3 hacia la izquierda */
function figura(q,v,f){
 if(v>1){const P=perfil(q,f);if(v==2)return P;const R=new Cu(26,42);for(let y=0;y<42;y++)for(let x=0;x<26;x++)R.d[y*26+25-x]=P.d[y*26+x];return R}
 const w=paso(f),B=muneco(q,v,0),P=new Cu(26,42),k=q=='Vega'||q=='Lucas',cad=k?34:29,[,,,pa]=TRAJE[q],pd=mix(pa,N0,.4),gr=q=='Don Ramiro'||q=='Sr. Puchades'?1:0,T=TEZ[(GENTE[q]||{t:'clara'}).t],[c0,c1,c2]=TRAJE[q],hom=k?24:18,man=k?34:30;
 // piernas: la que avanza baja un píxel, la que vuela sube
 const pie=(x,i,c)=>{const y=41-(f<8&&w.x[i]*(v?-1:1)<-.3?1:0)-Math.round(w.l[i]*3),an=4+gr;P.r(x,cad-w.b,an,Math.max(3,y-cad+w.b),c);P.r(x-(i?0:1),y-1,an+1,2,N0)};
 const del=w.x[0]*(v?-1:1)>0?[1,0]:[0,1];for(const i of del)pie(i?14:8-gr,i,i?pd:pa);P.r(12,cad-w.b,2,3,pd);
 // tronco y cabeza del muñeco quieto, sin brazos
 const an=7+gr*2-(k?1:0),L=13-an-1,R=13+an-2;for(let y=0;y<cad+1;y++)for(let x=0;x<26;x++){const c=B.d[y*26+x];if(!c)continue;if(y>=hom&&y<=man+1&&(x<L+3||x>=R))continue;P.p(x,y-w.b,c)}
 // brazos: se balancean al revés que las piernas
 for(const i of[0,1]){const x=i?R:L,o=f>7?0:Math.round(w.x[i?0:1]*2*(v?-1:1)),al=man-hom-1;P.r(x,hom-w.b,3,al+o,i?c0:c1);if(!i)P.r(x,hom-w.b,1,al+o,c2);P.r(x,hom-w.b+al+o,3,2,i?T[1]:T[2])}
 if(q=='Begoña'&&!v)P.r(7,hom-w.b,1,2,PELO3[q][1]);
 return P}
function perfil(q,f){
 const P=new Cu(26,42),w=paso(f),k=q=='Vega'||q=='Lucas',[c0,c1,c2,pa]=TRAJE[q],pd=mix(pa,N0,.45),[s0,s1,s2,s3]=TEZ[(GENTE[q]||{t:'clara'}).t],[p0,p1,p2]=PELO3[q],gr=q=='Don Ramiro'||q=='Sr. Puchades'?1:0,hy=(k?34:29)-w.b,S=k?4.5:6;
 const tramo=(x0,y0,x1,y1,g,c)=>{const n=Math.max(1,Math.round(y1-y0));for(let i=0;i<=n;i++)P.r(Math.round(x0+(x1-x0)*i/n-g/2),Math.round(y0)+i,g,1,c)};
 const pierna=(i,c)=>{const fx=13+w.x[i]*S-w.l[i]*3.4,fy=39-w.l[i]*3,kx=13+w.x[i]*S*.45+w.l[i]*3,ky=(hy+fy)/2;tramo(13,hy-1,kx,ky,5+gr*.5,c);tramo(kx,ky,fx,fy,4,c);P.r(Math.round(fx-2),Math.round(fy),6,2,N0);};
 const yh=(k?21:15)-w.b,yb=hy+1,g=5+gr*1.5,al=k?10:12;
 const brazo=(i,c,cl,m,d=0)=>{const a=w.x[1-i]*(k?4:5),x=13+d,hx=x+a,hyy=yh+3+al-Math.abs(w.x[1-i])*1.5,cx=x+a*.35-.8;tramo(x,yh+2,cx,yh+2+al*.5,3,c);tramo(cx,yh+2+al*.5,hx,hyy,3,c);if(cl)P.r(x-1,yh+2,1,Math.round(al*.5),cl);P.r(Math.round(hx-1),Math.round(hyy),3,2,m)};
 // 0 = lejano, 1 = cercano
 brazo(0,c0,0,s1);pierna(0,pd);pierna(1,pa);
 const bar=q=='Don Ramiro'?2:q=='Sr. Puchades'?2:0;
 P.f([[13-g+1,yh+1],[13-g+3,yh],[13+g-2,yh],[13+g-1,yh+2],[13+g-1+bar,yb-5],[13+g-1+bar,yb],[13-g+1,yb]],c1);P.f([[13-g+1,yh+1],[13-g+3,yh],[13-g+3,yb],[13-g+1,yb]],c0);P.r(13-g+3,yh,g*2-5,1,c2);
 if(gr){P.r(13+g-3,yh,3,2,q[0]=='D'?'#cfc7ab':'#8c8c62');if(q[0]=='D')P.r(13+g-2,yh+2,2,5,'#a23732')}
 if(q=='Yo')P.r(13-g+1,yh,4,4,c0);if(q=='Toni')P.r(13-g+1,yh,4,4,c0);
 // cabeza de perfil, mirando a la derecha
 const t=(k?10:3)-w.b;P.r(11,t+11,4,5,s1);
 P.f([[9,t+2],[11,t],[16,t],[17,t+2],[17,t+9],[16,t+12],[12,t+12],[9,t+9]],s2);P.f([[9,t+3],[12,t+3],[12,t+12],[10,t+10],[9,t+9]],s1);P.r(17,t+6,gr?2:1,2,s2).r(17,t+7,q=='Sr. Puchades'?3:1,1,s1).r(13,t+11,4,1,s1);
 P.r(15,t+5,1,2,N0).r(14,t+4,3,1,q=='Merche'?'#a23732':p0);P.r(11,t+5,2,3,s1).p(11,t+6,s0);P.r(15,t+9,2,1,q=='Begoña'||q=='Merche'||q=='Lola'?'#a23732':s0);
 if(q!='Don Ramiro'&&q!='Sr. Puchades'){P.f([[7,t+8],[7,t+1],[10,t-2],[15,t-2],[18,t+1],[17,t+3],[13,t+3],[12,t+5],[10,t+6],[10,t+10],[8,t+10]],p1);P.f([[7,t+8],[7,t+2],[9,t+2],[9,t+10],[8,t+10]],p0);P.r(11,t-1,4,1,p2)}
 if(q=='Dani')P.r(7,t-2,11,5,p1).r(7,t-2,2,5,p0).r(5,t+1,3,1,p0).r(7,yh+7,9,1,'#e6dfc4');
 if(q=='Amparo'){P.r(7,t+1,5,12,p1).r(7,t+2,1,11,p0).r(9,t+2,1,8,p2)}
 if(q=='Toni')P.r(9,t-4,2,3,p1).r(12,t-4,2,3,p1).r(15,t-4,2,4,p1).r(17,t-2,2,2,p1).r(6,t,2,2,p0);
 if(q=='Don Ramiro'){P.r(8,t+4,4,6,p1).r(8,t+4,1,6,p0).r(14,t+8,4,2,p1).r(12,t+1,3,1,s3)}
 if(q=='Begoña'){P.r(7,t+3,4,14,p1).r(6,t+5,2,12,p0).r(9,t+3,1,10,p2)}
 if(q=='Iker'){P.r(7,t-5,4,4,p1).r(7,t-5,1,4,p0);P.r(14,t+4,4,3,'#c09a3e').p(15,t+5,N0).p(16,t+5,s3).r(11,t+5,3,1,'#8a6a2c');P.r(13,t+9,4,3,s0).r(11,yh-1,5,2,c2)}
 if(q=='Merche'){P.r(6,t+1,6,10,p1).r(6,t+3,2,8,p0).r(8,t-1,2,6,p2);P.r(12,t+5,3,1,'#a23732');P.r(11,yh,6,1,'#e6dfc4')}
 if(q=='Lola'){P.f([[5,t+6],[6,t],[10,t-3],[15,t-3],[17,t],[12,t+4],[11,t+11],[7,t+12]],p1);P.r(5,t+5,2,6,p0).r(9,t-2,3,1,p2)}
 if(q=='Vega')P.r(5,t+4,4,7,p1).r(5,t+4,1,7,p0).r(8,t+4,1,2,'#c09a3e');
 if(q=='Sr. Puchades'){P.r(8,t+4,3,5,'#aaa493').r(14,t+8,4,2,'#cfc7ab');P.f([[7,t+3],[9,t-1],[15,t-1],[18,t+3]],p1);P.r(7,t+2,3,2,p0).r(14,t+3,7,1,'#2e3327').r(10,t,4,1,p2)}
 if(q=='Yo'){P.r(10,t+4,4,5,'#cfc7ab').r(10,t+4,1,5,'#858074').r(11,t+5,2,3,'#858074');P.r(11,t-2,2,6,'#cfc7ab').r(10,t-3,4,1,'#cfc7ab')}
 brazo(1,c0,0,s1,-1);brazo(1,c1,c2,s2);
 return P}

/* iconos */
const ICO={
 contrato(P){P.r(1,1,17,17,'#8a5fc0');P.r(5,4,9,11,'#fff').r(12,4,2,2,'#cdb7ea').r(6,7,6,1,'#8a5fc0').r(6,9,7,1,'#b79fd8').r(6,11,7,1,'#b79fd8').r(6,13,4,1,'#c9303e')},
 correo(P){P.r(1,1,17,17,'#3f74c9');P.r(4,5,11,9,'#fff');for(let i=0;i<6;i++)P.p(4+i,5+i,'#86a9e6').p(14-i,5+i,'#86a9e6');P.r(13,3,4,4,'#ff4f5e')},
 charla(P){P.r(1,1,17,17,'#2f9a7a');P.r(4,5,11,7,'#fff').r(5,4,9,9,'#fff').r(6,13,2,2,'#fff').p(6,15,'#fff');for(const x of[6,9,12])P.r(x,8,1,2,'#2f9a7a')},
 agenda(P){P.r(1,1,17,17,'#c94f63');P.r(4,4,11,11,'#fff').r(4,4,11,3,'#7c2338');for(let i=0;i<9;i++)P.r(5+i%3*3,8+(i/3|0)*2,2,1,i==4?'#ff4f5e':'#d8c3cb')},
 cliente(P){P.r(1,1,17,17,'#cf6f2e');P.r(5,5,9,5,'#ffe3b8').r(3,8,3,5,'#fff').r(13,8,3,5,'#fff').r(5,10,9,3,'#ffd08a').r(4,13,1,2,'#5c2c14').r(14,13,1,2,'#5c2c14')}
};
;ICO.tickets=P=>{P.r(1,1,17,17,'#2b8f9c');P.r(3,6,13,8,'#fff').p(3,9,'#2b8f9c').p(3,10,'#2b8f9c').p(15,9,'#2b8f9c').p(15,10,'#2b8f9c');for(let y=6;y<14;y+=2)P.p(11,y,'#2b8f9c');P.r(5,8,5,1,'#8fc9cf').r(5,11,4,1,'#8fc9cf').r(13,8,1,3,'#d8374a')};
const ico=(k,c=document.createElement('canvas'))=>{c.width=c.height=19;const P=new Px(19,19);ICO[k](P);P.p(1,1,null).p(17,1,null).p(1,17,null).p(17,17,null);return P.pinta(c)};
const marcaIco=(k,c)=>{const P=new Px(11,11);P.r(1,0,9,11,k=='si'?'#2f9a63':'#d8374a').r(0,1,11,9,k=='si'?'#2f9a63':'#d8374a');if(k=='si')[[2,5],[3,6],[4,7],[5,6],[6,5],[7,4],[8,3]].forEach(([x,y])=>P.r(x,y,1,2,'#fff'));else for(let i=0;i<6;i++)P.r(2+i,2+i,2,1,'#fff').r(7-i,2+i,2,1,'#fff');c.width=c.height=11;P.pinta(c)};
function selloPx(c,col){const P=new Px(23,22);P.e(11.5,5,5.2,4.6,'#b5733c');P.c(9,8,5,6,'#8f542b');P.c(2,13,19,5,'#c98a4c');P.c(1,17,21,4,col);return P.borde().pinta(c)}
const moneda=()=>{const P=new Px(9,9);P.e(4.5,4.5,4.4,4.4,'#f0a93c');P.r(4,2,2,5,'#fff0b8').r(3,3,1,3,'#b5701c');return P.lienzo()};
function fondo(noche){const P=new Px(90,130),A=noche?['#171238','#241a4e','#3a2566','#5b3078']:['#f7c873','#f3a06a','#df7172','#a8527e'];for(let y=0;y<130;y++)for(let x=0;x<90;x++){const t=y/130*4;P.p(x,y,A[Math.max(0,Math.min(3,Math.floor(t)))])}
 P.r(0,0,90,130,noche?'#2a1f4d':'#f0b871');const C=noche?'#392a63':'#e79f63';for(let x=0,i=2;x<90;i++){const w=10+i*7%10,a=14+i*13%22;P.r(x,130-a,w,a,C);x+=w}if(noche)P.e(76,18,5,5,'#f6ecc8');return P.lienzo().toDataURL()}
const FON=[fondo(0),fondo(1)];


/* ═════════ SONIDO: todo se fabrica aquí, sin archivos de audio ═════════ */
/* Lo que suena tiene tres salidas: efectos (fx), ambiente (am) y eco de la sala (eco). */
const KSO='tienes-un-minuto-sonido';let ac=null,voz=(()=>{try{const v=localStorage.getItem(KSO);return v==null?2:+v}catch(e){return 2}})(),BU=null;
const az=(a,b)=>a+Math.random()*(b-a);
function monta(){const g=(v,d)=>{const n=ac.createGain();n.gain.value=v;n.connect(d);return n},c=ac.createDynamicsCompressor();c.threshold.value=-14;c.ratio.value=5;c.attack.value=.004;c.release.value=.18;c.connect(ac.destination);
 const sr=ac.sampleRate,buf=(s,f,ch=1)=>{const b=ac.createBuffer(ch,s*sr|0,sr);for(let k=0;k<ch;k++)f(b.getChannelData(k));return b},out=g(1,c),fx=g(1.5,out),ba=filtro('highpass',110,.6),am=g(0,ba),con=ac.createConvolver(),eco=g(1,con);
 con.buffer=buf(1.1,d=>{let l=0;for(let i=0;i<d.length;i++){l+=((Math.random()*2-1)-l)*.35;d[i]=l*Math.pow(1-i/d.length,3.2)}},2);con.connect(g(.8,out));ba.connect(out);
 BU={out,fx,am,eco,mu:g(0,out),blanco:buf(2,d=>{for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}),pardo:buf(7,d=>{const n=d.length,m=sr/2|0,r=new Float32Array(n+m);let l=0;for(let i=0;i<n+m;i++)r[i]=l=l*.985+(Math.random()*2-1)*.09;for(let i=0;i<n;i++)d[i]=i<m?r[i]*i/m+r[n+i]*(1-i/m):r[i]})}}
function despierta(){try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();monta();fondos();nivelS()}if(ac.state!='running')ac.resume()}catch(e){}}
/* por dónde sale cada ruido: volumen, izquierda o derecha, cuánto eco */
function sal(v=1,pan=0,eco=.12,bus='fx'){const g=ac.createGain();g.gain.value=v;let u=g;if(pan&&ac.createStereoPanner){u=ac.createStereoPanner();u.pan.value=Math.max(-.85,Math.min(.85,pan));g.connect(u)}u.connect(BU[bus]);if(eco){const e=ac.createGain();e.gain.value=eco*(bus=='am'?amV:1);u.connect(e).connect(BU.eco)}return g}
/* volumen de una nota: sube y se apaga como una campana o, si se sostiene (so), aguanta y luego cae */
const sube=(p,n,a,v,d,so)=>{v=Math.max(.0002,v);d=Math.max(d,a+.01);p.setValueAtTime(.0001,n);p.exponentialRampToValueAtTime(v,n+a);if(so){p.setValueAtTime(v,n+Math.max(a,d*.6));p.linearRampToValueAtTime(.0001,n+d)}else p.exponentialRampToValueAtTime(.0001,n+d)};
const filtro=(k,f,q=1)=>{const b=ac.createBiquadFilter();b.type=k;b.frequency.value=f;b.Q.value=q;return b};
/* una nota: frecuencia, duración y opciones {t forma, v volumen, f2 final, en retraso, a ataque, lp filtro} */
function nota1(f,d,{t='sine',v=.1,f2=0,en=0,a=.003,lp=0,o=null,vib=0}={}){if(!ac||!voz)return;const n=ac.currentTime+en,w=ac.createOscillator(),g=ac.createGain();w.type=t;w.frequency.setValueAtTime(f,n);if(f2)w.frequency.exponentialRampToValueAtTime(f2,n+d);if(vib){const l=ac.createOscillator(),m=ac.createGain();l.frequency.value=6;m.gain.value=vib;l.connect(m).connect(w.frequency);l.start(n);l.stop(n+d)}sube(g.gain,n,a,v,d,/sa|sq/.test(t)||a>=.01);let u=w;if(lp){const b=filtro('lowpass',lp,.8);w.connect(b);u=b}u.connect(g).connect(o||sal());w.start(n);w.stop(n+d+.02)}
/* un soplo de ruido filtrado: duración y opciones {k filtro, f, f2, q, v, en, a} */
function soplo(d,{k='bandpass',f=1500,f2=0,q=1,v=.1,en=0,a=.002,o=null}={}){if(!ac||!voz)return;v*=d<.06?3.4:d<.13?1.8:1;const n=ac.currentTime+en,w=ac.createBufferSource(),b=filtro(k,f,q),g=ac.createGain();w.buffer=BU.blanco;w.loop=true;if(f2)b.frequency.setValueAtTime(f,n),b.frequency.exponentialRampToValueAtTime(f2,n+d);sube(g.gain,n,a,v,d,a>=.01);w.connect(b).connect(g).connect(o||sal());w.start(n,Math.random()*1.8);w.stop(n+d+.02)}
function pip(f,d=.06,t='square',v=.04,f2=f){nota1(f,d,{t,v,f2,lp:t=='sine'?0:3200})}

/* voces: una sílaba es un zumbido por dos filtros con forma de vocal */
const VOC=[[730,1250],[500,1800],[320,2250],[540,920],[360,800]];
function silaba(f,d,v,en,o,ella,k=Math.random()*5|0){if(!ac||!voz)return;const n=ac.currentTime+en,w=ac.createOscillator(),g=ac.createGain(),e=ella?1.16:1;w.type='sawtooth';w.frequency.setValueAtTime(f*az(.97,1.05),n);w.frequency.linearRampToValueAtTime(f*az(.86,1.1),n+d);sube(g.gain,n,.014,v*.55,d,1);for(const[i,q]of[[0,5],[1,8]]){const b=filtro('bandpass',VOC[k][i]*e,q),m=ac.createGain();m.gain.value=i?.7:1.3;w.connect(b).connect(m).connect(g)}g.connect(o);w.start(n);w.stop(n+d+.02);if(Math.random()<.4)soplo(.022,{f:az(2600,4600),q:1.5,v:v*.22,en,o})}
let bocaS=null;const calla=()=>{if(bocaS&&ac){bocaS.gain.cancelScheduledValues(0);bocaS.gain.setTargetAtTime(0,ac.currentTime,.02)}bocaS=null};
const tonoDe=q=>Math.max(82,Math.min(330,(TONO[q]||(GENTE[q]?.ella?400:230))*.52));
/* Croqueta ladra; los demás balbucean más o menos lo que dice el texto */
function balbuceo(q,t){calla();if(!ac||!voz)return;if(q=='Croqueta')return son.ladra(1);if(!GENTE[q])return;bocaS=sal(1,0,.1);const f=tonoDe(q),o=bocaS;let en=.05,n=0;for(const p of String(t).split(/\s+/)){for(let i=0;i<Math.max(1,Math.round(p.length/3.2));i++){const d=az(.075,.105);silaba(f*(1+.1*Math.sin(n*1.7)),d,.26,en,o,GENTE[q].ella);en+=d*.95;n++}en+=/[.?!…]$/.test(p)?.2:/,$/.test(p)?.1:.02;if(n>15)break}}

const son={
 /* interfaz */
 toca(){if(typeof fase!='undefined'&&/mini|practica|curro/.test(fase))return son.tecla();const o=sal(1,0,.04);soplo(.014,{f:2600,q:1.2,v:.22,o});nota1(1500,.022,{v:.16,f2:900,o});soplo(.012,{f:3400,q:1.4,v:.1,en:.055,o})},
 tecla(v=1,o=sal(1,0,.05)){const g=az(.8,1.25);soplo(.011,{f:3300*g,q:1.1,v:.24*v,o});soplo(.03,{f:820*g,q:2.2,v:.3*v,en:.003,o});soplo(.01,{f:2500*g,q:1.4,v:.08*v,en:az(.055,.08),o})},
 escribe(n=4){if(!ac)return;const o=sal(1,0,.05);for(let i=0,t=0;i<n;i++,t+=az(.05,.1))teclaEn(t,1,o)},
 sello(){const o=sal(1,0,.35);nota1(165,.2,{t:'triangle',v:.6,f2:46,o});soplo(.06,{k:'lowpass',f:1400,v:.5,o});soplo(.02,{f:2800,v:.2,o});soplo(.07,{f:1700,q:2,v:.06,en:.16,o})},
 papel(v=1,en=0,o=sal(1,0,.1)){for(let i=0;i<5;i++)soplo(az(.03,.07),{k:'highpass',f:az(2200,4200),v:.08*v*az(.5,1),en:en+i*.032,a:.008,o})},
 mal(){const o=sal(1,0,.1);for(const f of[139,147])nota1(f,.24,{t:'sawtooth',v:.07,lp:1100,o})},
 pilla(){const o=sal(1,0,.3);[523,659,784,1047].forEach((f,i)=>{nota1(f,.22,{t:'triangle',v:.15,en:i*.075,o});nota1(f*2,.12,{v:.035,en:i*.075,o})})},
 cola(){const o=sal(1,0,.25);[[311,.2],[294,.2],[277,.5]].forEach(([f,d],i)=>nota1(f,d,{t:'sawtooth',v:.12,lp:900,en:i*.2,a:.03,vib:i>1?9:0,f2:i>1?f*.94:f,o}))},
 ojo(){const o=sal(1,0,.3);[660,880].forEach((f,i)=>nota1(f,.3,{t:'triangle',v:.12,en:i*.12,o}))},
 vibra(){const o=sal(1,0,.05);for(const t of[0,.3]){nota1(156,.21,{t:'sawtooth',v:.14,lp:520,en:t,a:.015,o});soplo(.2,{f:1300,q:3,v:.045,en:t,a:.02,o})}},
 correo(){const o=sal(1,0,.3);nota1(988,.5,{v:.12,o});nota1(1319,.7,{v:.12,en:.11,o});nota1(2637,.3,{v:.025,en:.11,o})},
 pop(yo){const o=sal(1,0,.06);nota1(yo?620:430,.07,{v:.3,f2:yo?1150:820,o});soplo(.008,{f:2500,v:.08,o})},
 tono(){const o=sal(1,0,.15);for(let r=0;r<2;r++)[784,988,1175,988,1319,1175].forEach((f,i)=>{nota1(f,.14,{t:'square',v:.055,lp:3500,en:r*1.1+i*.12,o})})},
 /* dinero */
 caja(n=5){const o=sal(1,0,.2),k=Math.min(4,1+(n/12|0));for(let i=0;i<k;i++)for(const f of[2093,3136,4434])nota1(f*az(.99,1.01),.28,{v:.045,en:.1+i*.075,o});if(n>30){soplo(.05,{f:900,v:.3,o});soplo(.12,{f:3800,q:3,v:.12,en:.05,o})}},
 pierde(){const o=sal(1,0,.15);[3136,2637,2093].forEach((f,i)=>nota1(f,.12,{v:.045,en:.16+i*.09,f2:f*.9,o}))},
 /* la oficina */
 paso(q,x,casa){if(!ac||!voz)return;const yo=q=='Yo',[v,p]=yo?[1,0]:lejos(x);if(v<.06)return;const o=sal((yo?.75:.9)*v*MZ.pa,p,casa?.04:.2),g=az(.88,1.14),duro=/Ramiro|Puchades|Quiroga|Begoña/.test(q)?1.8:1;if(casa){nota1(125*g,.07,{v:.45,f2:65,o});return soplo(.05,{k:'lowpass',f:520,v:.16,o})}nota1(170*g,.055,{v:.42,f2:80,o});soplo(.03,{f:1150*g,q:1.1,v:.2*duro,o});soplo(.013,{f:2900*g,q:1.2,v:.05*duro,en:.018,o})},
 ficha(){const o=sal(1,0,.35);soplo(.03,{f:700,v:.5,o});nota1(120,.09,{t:'triangle',v:.4,f2:60,o});nota1(1568,.8,{v:.12,en:.14,o});nota1(3150,.4,{v:.03,en:.14,o})},
 ascensor(v=1,p=0,bus='fx',en=0){const o=sal(v,p,.35,bus);nota1(1047,.9,{v:.13,en,o});nota1(784,1.2,{v:.13,en:en+.28,o});soplo(1,{k:'lowpass',f:500,v:.12,en:en+.7,a:.25,o});nota1(90,.12,{v:.2,f2:55,en:en+1.65,o})},
 puerta(v=1,p=0,bus='fx',en=0){const o=sal(v,p,.35,bus);nota1(310,.28,{t:'sawtooth',v:.025,f2:420,lp:1500,en,a:.05,o});nota1(105,.13,{v:.17,f2:55,en:en+.36,o});soplo(.05,{f:900,v:.25,en:en+.36,o})},
 impresora(v=1,p=0,bus='fx',n=4){const o=sal(v,p,.2,bus);soplo(.3,{f:500,q:3,v:.14,a:.1,o});for(let i=0;i<n;i++){const t=.3+i*.42;nota1(210,.26,{t:'sawtooth',v:.05,f2:300,lp:1300,en:t,a:.02,o});soplo(.16,{k:'highpass',f:2300,v:.07,en:t+.18,a:.05,o});soplo(.02,{f:1400,v:.16,en:t+.36,o})}},
 cafetera(v=1,p=0,bus='fx'){const o=sal(v,p,.15,bus);for(let i=0;i<9;i++)soplo(.1,{f:az(700,1100),q:2,v:.17,en:i*.08,a:.01,o});nota1(95,.75,{t:'sawtooth',v:.1,lp:500,a:.05,o});soplo(1.7,{f:1500,f2:2700,q:1.6,v:.1,en:.95,a:.2,o});for(let i=0;i<9;i++)nota1(az(420,900),.04,{v:.04,en:1+i*.16,f2:az(700,1300),o});for(let i=0;i<3;i++)nota1(1760,.09,{t:'square',v:.025,en:2.75+i*.16,o})},
 micro(){const o=sal(1,0,.2);nota1(100,1,{t:'sawtooth',v:.04,lp:600,a:.1,o});soplo(1,{f:500,v:.05,a:.1,o});nota1(2093,1.1,{v:.16,en:1.02,o});nota1(4186,.5,{v:.03,en:1.02,o})},
 cisterna(){const o=sal(1,0,.4);soplo(.04,{f:1200,v:.3,o});soplo(2.4,{f:1700,f2:420,q:.8,v:.32,en:.08,a:.18,o});for(let i=0;i<10;i++)nota1(az(160,380),.09,{v:.1,en:1.3+i*.12,f2:az(300,620),o});son.puerta(.7,0,'fx',2.5)},
 silbato(){const o=sal(1,0,.3);nota1(2350,.5,{t:'square',v:.04,vib:60,lp:5000,o})},
 persiana(){const o=sal(1,0,.35);for(let i=0;i<13;i++)soplo(.02,{f:az(2300,3800)+i*60,q:3,v:.2*(1-i/22),en:i*.032,o});nota1(74,.7,{t:'sawtooth',v:.16,lp:260,a:.08,o})},
 acecho(){const o=sal(1,0,.4);for(const f of[73,78,110])nota1(f*2,1.6,{t:'sawtooth',v:.07,lp:480,a:.02,o});nota1(65,.4,{v:.4,f2:38,o})},
 ejem(v=1,p=0,bus='fx'){const o=sal(v,p,.2,bus);for(const[t,d]of[[0,.12],[.2,.2]]){silaba(118,d,.28,t,o,0,3);soplo(d,{f:900,q:1.4,v:.14,en:t,a:.02,o})}},
 tos(v=1,p=0,bus='fx'){const o=sal(v,p,.3,bus);for(const t of[0,.27]){soplo(.13,{f:1050,q:1,v:.35,en:t,a:.006,o});nota1(170,.1,{t:'sawtooth',v:.07,f2:100,lp:900,en:t,o})}},
 risa(v=1,p=0,bus='fx',f=210){const o=sal(v,p,.3,bus);for(let i=0;i<5;i++)silaba(f*(1.25-i*.07),.09,.26,i*.14,o,f>180,0)},
 ladra(v=1,p=0,bus='fx',n=2){if(!ac||!voz)return;const o=sal(v,p,.22,bus);for(let i=0;i<n;i++){const t=i*.24;nota1(560*az(.95,1.06),.12,{t:'sawtooth',v:.13,f2:240,lp:1700,en:t,a:.008,o});soplo(.09,{f:1000,q:1.2,v:.28,en:t,a:.006,o})}},
 telefono(v=1,p=0,bus='fx',n=2){const o=sal(v,p,.3,bus);for(let r=0;r<n;r++)for(let i=0;i<14;i++)nota1(i%2?1320:1060,.045,{t:'square',v:.06,lp:3000,en:r*1.5+i*.045,o})},
 silla(v=1,p=0,bus='fx'){const o=sal(v,p,.2,bus),f=az(420,640);nota1(f,.2,{t:'sawtooth',v:.035,f2:f*1.5,lp:2200,a:.04,o});nota1(f*1.4,.13,{t:'sawtooth',v:.028,f2:f,lp:2200,en:.23,a:.03,o})},
 grapa(v=1,p=0,bus='fx'){const o=sal(v,p,.2,bus);soplo(.02,{f:2400,q:2,v:.35,o});soplo(.025,{f:1300,q:2,v:.35,en:.07,o})},
 cajon(v=1,p=0,bus='fx'){const o=sal(v,p,.25,bus);soplo(.35,{f:650,f2:1100,q:1.5,v:.14,a:.1,o});nota1(140,.1,{v:.13,f2:75,en:.36,o});soplo(.03,{f:1900,v:.15,en:.36,o})},
 moto(){const o=sal(1,-.6,.3,'am');nota1(95,3.4,{t:'sawtooth',v:.13,f2:62,lp:620,a:1.3,o});nota1(143,3.4,{t:'square',v:.04,f2:94,lp:800,a:1.3,o})},
 aspira(v=1,p=0){const o=sal(v,p,.3,'am');nota1(185,4.5,{t:'sawtooth',v:.07,f2:178,lp:1100,a:.7,o});soplo(4.5,{f:1300,q:.7,v:.1,a:.7,o})},
 paloma(){const o=sal(1,0,.3);for(let i=0;i<11;i++)soplo(.05,{f:az(700,1200),q:1,v:.1*(1-i/16),en:i*.075,a:.012,o});for(const t of[1,1.45])nota1(330,.3,{v:.12,f2:290,en:t,a:.06,vib:26,o})},
 apaga(){const o=sal(1,0,.4);soplo(.04,{f:1100,v:.5,o});nota1(420,1.1,{t:'sawtooth',v:.13,f2:32,lp:1200,o})},
 enciende(){const o=sal(1,0,.35);soplo(.03,{f:1300,v:.45,o});nota1(60,.7,{t:'sawtooth',v:.1,f2:240,lp:900,a:.3,o});nota1(1400,.1,{v:.06,en:.5,o})},
 ronca(){const o=sal(1,0,.2);for(const t of[0,1.5]){for(let i=0;i<20;i++)soplo(.045,{f:260+i*9,q:2.5,v:.14+i*.012,en:t+i*.04,a:.006,o});soplo(.5,{f:900,f2:420,q:1.3,v:.07,en:t+.9,a:.1,o})}},
 caeweb(){const o=sal(1,0,.35);for(let i=0;i<3;i++){nota1(880,.16,{t:'square',v:.08,lp:2600,en:i*.4,o});nota1(622,.16,{t:'square',v:.08,lp:2600,en:i*.4+.18,o})}son.apaga()},
 pita(v=1,p=0){const o=sal(v,p,.3);for(const t of[0,.17,.34])nota1(1245,.09,{t:'square',v:.06,lp:3000,en:t,o})},
 zas(){const o=sal(1,0,.15);soplo(.03,{f:1800,v:.7,o});nota1(160,.07,{v:.4,f2:60,o})},
 seis(){const o=sal(1,0,.6);for(const t of[0,.75])for(const[k,v]of[[1,.13],[2.4,.05],[3.9,.025]])nota1(523*k*(t?.794:1),1.9,{v,en:t,o})},
 dia(){const o=sal(1,0,.5);for(const t of[0,.3,.6])nota1(98,.3,{t:'triangle',v:.2*(t>.5?1.2:.8),f2:46,en:t,o}),soplo(.1,{k:'lowpass',f:700,v:.1,en:t,o});for(const f of[131,165,196,262])nota1(f,1.5,{t:'sawtooth',v:.055,lp:800,en:.6,a:.04,o})},
 casa(){const o=sal(1,0,.1);for(let i=0;i<7;i++)nota1(az(3200,5200),.07,{v:.04,en:i*.07,o});son.puerta(.9,0,'fx',.6);const l=sal(.6,.4,.1);for(const t of[1.3,1.55])nota1(600,.1,{t:'sawtooth',v:.16,f2:270,lp:1800,en:t,o:l})},
 noche(){const o=sal(1,0,.3);soplo(.02,{f:2000,v:.3,o});[659,523,440,392].forEach((f,i)=>nota1(f,.7,{t:'triangle',v:.09,en:.25+i*.26,o}))},
 copas(v=1,p=0,bus='fx'){const o=sal(v,p,.2,bus);for(let i=0;i<3;i++)for(const k of[1,2.76])nota1(az(2200,3100)*k,.2,{v:.04/k,en:i*az(.06,.13),o})},
 tragaperras(v=1,p=0,bus='am'){const o=sal(v,p,.2,bus);[659,784,1047,784,1319,1047,1568].forEach((f,i)=>nota1(f,.1,{t:'square',v:.06,lp:3500,en:i*.1,o}))},
 vapor(v=1,p=0,bus='am'){soplo(1.5,{k:'highpass',f:2600,v:.12,a:.2,o:sal(v,p,.2,bus)})}
};
function teclaEn(en,v,o){const g=az(.8,1.25);soplo(.011,{f:3300*g,q:1.1,v:.24*v,en,o});soplo(.03,{f:820*g,q:2.2,v:.3*v,en:en+.003,o})}

/* ───── el ambiente: capas que no paran y ruidos sueltos de la gente ───── */
let amV=0,CA=null,ruT=0,moS=null,horaA=0,tacT=0,avT=0;
const MESAS={Iker:-3.15,Begoña:3.15,Toni:-8.6,Merche:8.4,Nuria:18.4,Olga:22.2,Borja:25.7,Fermín:29.3,Kiko:-5.9,Pilar:13.2,Ramirito:20.3,Marta:27.5};
/* cuánto se oye algo según lo lejos que estés, y por qué lado */
function lejos(x){const d=x-esc.donde();return[1/(1+d*d/26),d/9]}
/* murmullo: varias personas hablando a la vez sin decir nada. Se calcula una vez y da vueltas */
function murmullo(cb){const sr=22050,n=sr*13,b=ac.createBuffer(1,n,sr),o=b.getChannelData(0),V=[104,126,188,212,148];let k=0;
 const una=()=>{const base=V[k],e=base>170?1.16:1;let i=Math.random()*sr|0,fa=0,y=[0,0,0,0];const fin=i+n-sr;while(i<fin){const L=3+Math.random()*9|0;for(let j=0;j<L&&i<fin;j++){const d=sr*az(.1,.21)|0,[a,c]=VOC[Math.random()*5|0],f0=base*(1.12-.2*j/L)*az(.95,1.06),R=[a*e,c*e].map((f,u)=>{const r=Math.exp(-Math.PI*(u?130:85)/sr);return[2*r*Math.cos(2*Math.PI*f/sr),-r*r,(1-r)*(u?1.1:1)]});
   for(let m=0;m<d;m++,i++){fa+=f0/sr;if(fa>1)fa--;const x=(fa*2-1)*Math.sin(Math.PI*m/d),p=R[0][2]*x+R[0][0]*y[0]+R[0][1]*y[1];y[1]=y[0];y[0]=p;const q=R[1][2]*x+R[1][0]*y[2]+R[1][1]*y[3];y[3]=y[2];y[2]=q;o[i%n]+=p+q*.7}}i+=sr*az(.3,1.7)|0}
  if(++k<V.length)return setTimeout(una,30);let m=0;for(let i=0;i<n;i++)m=Math.max(m,Math.abs(o[i]));for(let i=0;i<n;i++)o[i]*=.8/m;cb(b)};una()}
function bucle(buf,k,f,q=1,r=1){const w=ac.createBufferSource(),b=filtro(k,f,q),g=ac.createGain();w.buffer=buf;w.loop=true;w.playbackRate.value=r;g.gain.value=0;w.connect(b).connect(g).connect(BU.am);w.start(0,Math.random()*buf.duration);return g.gain}
function zumbido(fs,lp){const g=ac.createGain(),b=filtro('lowpass',lp,.7);g.gain.value=0;for(const[f,v]of fs){const w=ac.createOscillator(),m=ac.createGain();w.type='sawtooth';w.frequency.value=f;m.gain.value=v;w.connect(m).connect(b);w.start()}b.connect(g).connect(BU.am);return g.gain}
function fondos(){CA={aire:bucle(BU.pardo,'lowpass',1100),silbo:bucle(BU.blanco,'bandpass',1900,.5),luz:zumbido([[100,.5],[200,.3]],700),calle:bucle(BU.pardo,'bandpass',260,.6,.8),venti:bucle(BU.blanco,'bandpass',620,1.6),zumba:zumbido([[118,.6],[237,.3]],900),nevera:zumbido([[50,.6],[100,.6],[150,.2]],420)};
 murmullo(b=>{CA.gente=bucle(b,'bandpass',560,.7);CA.barra=bucle(b,'bandpass',1000,.4,1.06);CA.barra2=bucle(b,'bandpass',700,.5,.9)});clearInterval(tacT);tacT=setInterval(ambiente,250)}
/* ruidos sueltos: [peso, dónde, qué] */
const SUELTOS=[[4,'*',(v,p)=>{const o=sal(v*1.3,p,.25,'am');let t=0;for(let i=0;i<az(5,16);i++){teclaEn(t,.55,o);t+=Math.random()<.12?az(.2,.4):az(.07,.15)}}],[2,'*',(v,p)=>{const o=sal(v,p,.2,'am');for(let i=0;i<az(1,4);i++)soplo(.012,{f:2700,v:.2,en:i*az(.14,.3),o})}],[1.2,'*',(v,p)=>son.silla(v,p,'am')],[1,'*',(v,p)=>son.tos(v*.8,p,'am')],[1,'*',(v,p)=>son.grapa(v*.8,p,'am')],[1,'*',(v,p)=>son.cajon(v,p,'am')],[1,'*',(v,p)=>son.papel(1,0,sal(v*1.5,p,.2,'am'))],[1,'Begoña',(v,p)=>son.risa(v*.8,p,'am',235)],[1.1,'Begoña',(v,p)=>son.telefono(v,p,'am',2)],[.8,'Merche',(v,p)=>son.telefono(v,p,'am',1)],[1,11.1,(v,p)=>son.impresora(v,p,'am',2+Math.random()*3|0)],[.7,-5.9,(v,p)=>son.cafetera(v*.9,p,'am')],[.6,-13.2,(v,p)=>son.ascensor(v*.8,p,'am')],[.6,14.95,(v,p)=>son.puerta(v*.8,p,'am')],[.5,0,()=>son.moto()]];
const pesa1=l=>{let r=Math.random()*l.reduce((a,x)=>a+x[0],0);return l.find(x=>(r-=x[0])<0)||l[0]};
const ENBAR=[[4,0,(v,p)=>son.copas(1.2,az(-.8,.8),'am')],[1.5,0,()=>son.vapor(1,-.4)],[1,0,()=>son.tragaperras(.5,.7)],[1,0,()=>son.risa(.6,az(-.8,.8),'am',az(120,240))]],ENCASA=[[2,0,()=>son.copas(.5,-.5,'am')],[1,0,()=>son.ladra(.22,-.6,'am',1)],[1.4,0,()=>{const o=sal(.6,.4,.25,'am');[[392,0],[440,.28],[523,.56],[440,.84],[392,1.25]].forEach(([f,t])=>nota1(f,.3,{t:'triangle',v:.08,en:t,a:.04,vib:5,o}))}],[1,0,()=>son.puerta(.25,.8,'am')],[.6,0,()=>son.moto()]];
/* cada cuarto de segundo: dónde estás, qué hora es y qué se tiene que oír */
function ambiente(){if(!ac||ac.state!='running'||!CA)return;const n=ac.currentTime,casa=/casa|finde|fin$/.test(fase)||s.mom=='casa',bb=!casa&&!!bar,of=!casa&&!bb,corte=$('escena').classList.contains('corte'),tar=s.hora>=1080&&s.mom=='dia',mini=/mini|practica|chat/.test(fase),x=of?esc.donde():0,sv=of?Math.max(1/(1+(x-13.1)**2/9),1/(1+(x-29.3)**2/9)):0,q=s.sem;
 amV=voz<2||corte?0:mini?.5:fase=='caso'?.75:1;const a=(g,v)=>g&&g.setTargetAtTime(v,n,.35);BU.am.gain.setTargetAtTime(amV*MZ.am,n,corte?.03:.4);BU.mu.gain.setTargetAtTime(voz<2?0:(corte?.3:mini?.55:fase=='caso'?.6:bb?.35:1)*MZ.mu*.8,n,.6);
 const V={...(of?{aire:tar?.006:.009,silbo:tar?.0008:.0016,luz:.0012,calle:.012,venti:sv*.016,zumba:sv*.008,gente:tar?0:.065+q*.01}:bb?{aire:.015,calle:.02,barra:.11,barra2:.1}:{aire:.01,calle:.025,silbo:.002,nevera:.035,gente:.012})};for(const k in CA)a(CA[k],V[k]||0);
 if(casa&&(tacN=(tacN+1)%4)==0&&amV){const o=sal(.5,.5,.1,'am');soplo(.012,{f:(tic2^=1)?2600:2000,q:4,v:.14,o})}
 if(of&&fase!='inicio'&&s.mom=='dia'){if(horaA&&horaA<1080&&s.hora>=1080)son.seis();horaA=s.hora}else if(casa)horaA=0;
 if(of&&typeof averia=='function'&&averia()&&voz&&fase=='libre'&&(avT-=.25)<=0){const[v,p]=lejos(13.1);son.pita(Math.max(.22,v),p);avT=2.4}
 if(of&&perroT&&voz&&fase=='libre'&&(peT-=.25)<=0){const[v,p]=lejos(esc.perroX());son.ladra(Math.max(.25,v),p);peT=az(2.2,4)}
 if(!amV)return;if((ruT-=.25)<=0){ruT=bb?az(.9,2.6):casa?az(4,9):tar?az(6,12):az(1.5,4.6)/(1+q*.14)/(mini?.6:1);
  if(bb)return pesa1(ENBAR)[2]();if(casa)return pesa1(ENCASA)[2]();if(tar){const[v,p]=lejos(az(-12,25));return Math.random()<.5?son.aspira(v*.8,p):son.silla(v,p,'am')}
  const r=pesa1(SUELTOS);let d=r[1];if(d=='*'){const l=Object.keys(MESAS).filter(k=>esta(k)&&Math.abs(MESAS[k]-x)<13);d=MESAS[l[Math.random()*l.length|0]]??0}else if(typeof d=='string')d=MESAS[d];const[v,p]=lejos(d);if(v>.07)r[2](Math.min(.8,v*1.3),p)}}
let tacN=0,tic2=0,peT=0;
/* la mosca zumba hasta que la espantas */
function zumbaMosca(p){if(p==null){if(moS){const m=moS;moS=null;m.g.gain.setTargetAtTime(0,ac.currentTime,.02);setTimeout(()=>m.w.stop(),200)}return}if(!ac||!voz)return;if(!moS){const w=ac.createOscillator(),l=ac.createOscillator(),lg=ac.createGain(),g=ac.createGain(),b=filtro('bandpass',950,1.1),u=ac.createStereoPanner?ac.createStereoPanner():ac.createGain();w.type='sawtooth';w.frequency.value=205;l.frequency.value=9;lg.gain.value=13;l.connect(lg).connect(w.frequency);g.gain.value=0;w.connect(b).connect(g).connect(u).connect(BU.fx);w.start();l.start();moS={w,g,u}}const n=ac.currentTime;moS.g.gain.setTargetAtTime(.02,n,.05);moS.g.gain.setTargetAtTime(.1,n+.15,.2);moS.w.frequency.setTargetAtTime(az(180,240),n,.1);moS.u.pan?.setTargetAtTime((p-50)/55,n,.2)}

/* ───── la música: «Píxeles tranquilos», chiptune suave con los agudos recortados. Se va variando sola ───── */
const MU={paso:0,prox:0,frase:null,PU:null,sem:Date.now()&0xffff};
const muM=n=>440*Math.pow(2,(n-69)/12);
function muRnd(){MU.sem=MU.sem+0x6D2B79F5|0;let t=Math.imul(MU.sem^MU.sem>>>15,1|MU.sem);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
const MU_AC=[[45,[57,60,64]],[41,[57,60,65]],[36,[55,60,64]],[43,[55,59,62]]],MU_ES=[69,71,72,74,76,79,81,84];
/* una melodía de cuatro compases; cada vuelta puede cambiar */
function muFrase(){const f=[];let i=muRnd()*MU_ES.length|0;for(let c=0;c<4;c++)for(let s=0;s<16;s+=2)if(muRnd()<.55){i=Math.max(0,Math.min(MU_ES.length-1,i+(muRnd()*5|0)-2));f.push([c*16+s,MU_ES[i],1+(muRnd()*3|0)])}MU.frase=f}
function muPulso(f,t,d,v,lp){if(!MU.PU){const n=32,re=new Float32Array(n),im=new Float32Array(n);for(let k=1;k<n;k++)im[k]=2/(k*Math.PI)*Math.sin(k*Math.PI*.25);MU.PU=ac.createPeriodicWave(re,im)}
 const w=ac.createOscillator(),g=ac.createGain(),b=filtro('lowpass',lp,.7);w.setPeriodicWave(MU.PU);w.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.005);g.gain.setValueAtTime(v,t+d*.7);g.gain.linearRampToValueAtTime(0,t+d);w.connect(b).connect(g).connect(BU.mu);w.start(t);w.stop(t+d+.05)}
function muTri(f,t,d,v){const w=ac.createOscillator(),g=ac.createGain();w.type='triangle';w.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.setValueAtTime(v,t+d*.85);g.gain.linearRampToValueAtTime(0,t+d);w.connect(g).connect(BU.mu);w.start(t);w.stop(t+d+.05)}
function muHat(t,v){const s=ac.createBufferSource(),b=filtro('highpass',6000,1),g=ac.createGain();s.buffer=BU.blanco;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+.03);s.connect(b).connect(g).connect(BU.mu);s.start(t,Math.random());s.stop(t+.05)}
function muSuena(s,t,sd){const bar=s/16|0,k=s%16,[raiz,ac0]=MU_AC[bar%4];if(s%64==0&&(!MU.frase||muRnd()<.6))muFrase();
 if(k%2==0)muTri(muM(raiz-12+(k%8==4?12:0)),t,sd*1.7,.3);muPulso(muM(ac0[k%ac0.length]+12),t,sd*.8,.075,1300);if(k%4==2)muHat(t,.05);
 for(const[p,n,l]of MU.frase)if(p==s%64)muPulso(muM(n),t,sd*l*1.8,.11,1700)}
/* el reloj: va colocando notas un poco por delante. Con el sonido sin música no suena nada */
function muReloj(){if(!ac||!BU||ac.state!='running')return;const n=ac.currentTime;if(voz<2||document.hidden){MU.prox=0;return}const sd=60/88/4;if(MU.prox<n)MU.prox=n+.06;while(MU.prox<n+.2){muSuena(MU.paso,MU.prox,sd);MU.paso++;MU.prox+=sd}}
setInterval(muReloj,40);
/* ───── la mezcla: cada uno pone la música, el ambiente, los efectos y los pasos como quiera. Se guarda ───── */
const KMZ='tienes-un-minuto-mezcla';
const MZ=(()=>{const d={mu:.3,am:.55,fx:.8,pa:.4};try{return{...d,...JSON.parse(localStorage.getItem(KMZ)||'{}')}}catch(e){return d}})();
function guardaMZ(){try{localStorage.setItem(KMZ,JSON.stringify(MZ))}catch(e){}}
function aplicaMZ(){if(!BU)return;const n=ac.currentTime;BU.fx.gain.setTargetAtTime(1.5*MZ.fx,n,.05)}
function panelSon(abre){let p=$('mezcla');const b=$('son');
 if(!p){p=document.createElement('div');p.id='mezcla';p.setAttribute('role','dialog');p.setAttribute('aria-label','Sonido');
  const fila=(k,t)=>`<label class="mz"><span>${t}</span><input type="range" min="0" max="100" step="5" data-k="${k}" value="${Math.round(MZ[k]*100)}" aria-label="${t}"><output>${Math.round(MZ[k]*100)}</output></label>`;
  p.innerHTML=`<b>Sonido</b>${fila('mu','Música')}${fila('am','Ambiente de oficina')}${fila('fx','Efectos')}${fila('pa','Pasos')}<label class="mzc"><input type="checkbox" id="mzoff"> Sin sonido</label>`;
  p.addEventListener('pointerdown',e=>e.stopPropagation());p.addEventListener('click',e=>e.stopPropagation());p.addEventListener('keydown',e=>{e.stopPropagation();if(e.key=='Escape'){panelSon(0);b.focus()}});
  p.addEventListener('input',e=>{const i=e.target;if(i.dataset.k){MZ[i.dataset.k]=i.value/100;i.nextElementSibling.textContent=i.value;guardaMZ();aplicaMZ();if(i.dataset.k=='pa')son.paso('Yo',0,0);if(i.dataset.k=='fx')son.ojo()}else if(i.id=='mzoff'){voz=i.checked?0:2;try{localStorage.setItem(KSO,voz)}catch(e){}if(!voz)zumbaMosca(null);despierta();nivelS();altavoz()}});
  p.hidden=true;$('escena').append(p)}
 const ver=abre??p.hidden;p.hidden=!ver;b.setAttribute('aria-expanded',ver);if(ver){$('mzoff').checked=!voz;p.querySelector('input').focus()}}
addEventListener('pointerdown',e=>{if(e.target.closest?.('#son'))return;const p=$('mezcla');if(p&&!p.hidden)panelSon(0)});
/* el botón: todo, solo efectos, nada */
const VOL=['Sin sonido','Solo efectos','Con música y ambiente'];let voT=0;
function nivelS(){if(!BU)return;aplicaMZ();const n=ac.currentTime;BU.out.gain.setTargetAtTime(voz?1:0,n,.03);if(voz<2){BU.am.gain.setTargetAtTime(0,n,.1);BU.mu.gain.setTargetAtTime(0,n,.1)}}
function altavoz(){const b=$('son'),P=new Px(11,11),c='#fff3df';P.r(1,4,2,3,c).r(3,3,1,5,c).r(4,2,1,7,c);if(voz){P.r(7,4,1,3,c);if(voz>1)P.r(9,2,1,7,c)}else for(let i=0;i<4;i++)P.p(6+i,4+i,'#ff7d74').p(9-i,4+i,'#ff7d74');b.replaceChildren(P.lienzo());b.setAttribute('aria-pressed',!!voz);b.setAttribute('aria-label',voz?'Sonido: ajustar volúmenes':'Sonido: apagado. Ajustar volúmenes')}
$('son').setAttribute('aria-haspopup','dialog');$('son').setAttribute('aria-expanded','false');$('son').onclick=e=>{e.stopPropagation();despierta();panelSon()};altavoz();
/* los navegadores solo dejan sonar después de tocar; y si cambias de pestaña, silencio */
for(const t of['pointerdown','pointerup','keydown'])addEventListener(t,despierta,true);
document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume()});
addEventListener('input',e=>e.target.matches?.('input')&&son.tecla(1.1));

/* ═════════ ESCENA: sala con volumen, todo pintado a píxel ═════════ */
Object.assign(TRAJE,{Sonia:['#2c4a38','#4f7a52','#6f9468','#35475a'],Lorena:['#6d2328','#a23732','#c96248','#2e2a2c'],Jaime:['#553a2d','#77523a','#9c7350','#35475a'],'Álex':['#35475a','#547085','#86a0a5','#2e2a2c'],Rosa:['#8a6a2c','#c09a3e','#d8bd78','#45423f']});
Object.assign(PELO3,{Sonia:[N1,'#3a2a24','#553a2d'],Lorena:['#6b3322','#a8542e','#cf8148'],Jaime:[N0,N1,'#45423f'],'Álex':['#553a2d','#77523a','#9c7350'],Rosa:['#75705f','#aaa493','#cfc7ab']});
for(const[a,b]of[['Sonia','Olga'],['Lorena','Pilar'],['Jaime','Borja'],['Álex','Fermín'],['Rosa','Merche']])if(!GENTE[a]&&GENTE[b])GENTE[a]={...GENTE[b]};
Object.assign(ROL,{Sonia:'administración',Lorena:'compras',Jaime:'soporte','Álex':'calidad',Rosa:'nóminas'});
const esc=(()=>{
 const nada={gesto(){},habla(){},enHaz:()=>false,tecleo(){},fuera:()=>false,sale(){},marcas(){},barre(){},libre(){},ir(k){llega(k)},luz(){},mide(){},casa(){},apagon(){},persiana(){},toca(){},tecla(){},palanca(){},emo(){},alto(){},perro(){}};
 if(!window.THREE)return nada;
 let R;try{R=new THREE.WebGLRenderer({canvas:$('lienzo'),antialias:false})}catch(e){return nada}
 const T=THREE,S=new T.Scene(),K=Math.SQRT2,D=24,DV=17,cam=new T.OrthographicCamera(-5,5,3,-3,.1,60);
 
 const tx=c=>{const t=new T.CanvasTexture(c.lienzo?c.lienzo():c);t.magFilter=t.minFilter=T.NearestFilter;t.generateMipmaps=false;t.colorSpace=T.SRGBColorSpace;return t};
 // superficie con cantos de luz y grano
 const lisa=(w,h,c,arriba)=>{const P=new Px(w,h),Q=rampa(c);P.r(0,0,w,h,c);if(w>3&&h>3){P.r(0,0,w,1,Q[3]).r(0,h-1,w,1,Q[arriba?3:0]).r(w-1,0,1,h,Q[1])}return P};
 const lam=P=>new T.MeshBasicMaterial({map:tx(P)});
 // sombras: una mancha plana, sin luces
 const negro=new T.MeshBasicMaterial({color:'#12100f',transparent:true,opacity:.3,depthWrite:false}),mancha=(()=>{const P=new Px(20,10);for(let y=0;y<10;y++)for(let x=0;x<20;x++)if(((x-9.5)/10)**2+((y-4.5)/5)**2<=1)P.p(x,y,'#12100f');return new T.MeshBasicMaterial({map:tx(P),transparent:true,opacity:.34,depthWrite:false})})();
 function sombra(x,z,w,d,m=mancha){const s=new T.Mesh(new T.PlaneGeometry(w,d),m);s.rotation.x=-Math.PI/2;s.position.set(x,.016,z);S.add(s);return s}
 const inv=new T.MeshBasicMaterial({visible:false});
 /* caja: solo se ven la cara de arriba y la de delante; cada una se pinta aparte */
 function caja(w,h,d,c,x,y,z,o={}){const W=Math.max(1,Math.round(w*D)),H=Math.max(1,Math.round(h*DV)),Z=Math.max(1,Math.round(d*DV));
  const a=lisa(W,Z,o.ca||c,1),b=lisa(W,H,c);o.arriba&&o.arriba(a,W,Z);o.frente&&o.frente(b,W,H);
  const m=new T.Mesh(new T.BoxGeometry(w,h,d),[inv,inv,o.brilla?new T.MeshBasicMaterial({map:tx(a)}):lam(a),inv,o.brilla?new T.MeshBasicMaterial({map:tx(b)}):lam(b),inv]);
  m.position.set(x,y+h/2,z);if(!o.sin&&y<.1)sombra(x+.1,z+.1,w+.2,d+.24,negro);S.add(m);return m}
 // plano vertical pintado, siempre de cara
 const tintes=[];
 function cartel(P,x,y,z,som=1){const t=tx(P),m=new T.Mesh(new T.PlaneGeometry(P.w/D,P.h/D*K),new T.MeshBasicMaterial({map:t,alphaTest:.5,side:T.DoubleSide}));m.geometry.translate(0,P.h/D*K/2,0);m.position.set(x,y,z);m.customDepthMaterial={};S.add(m);tintes.push(m);return m}
 // suelo: baldosa de oficina
 {const P=new Px(48,34),A=['#a1967a','#998e72'];for(let j=0;j<2;j++)for(let i=0;i<2;i++){const c=A[(i+j)%2];P.r(i*24,j*17,24,17,c).r(i*24,j*17+16,24,1,'#867c62').r(i*24+23,j*17,1,17,'#867c62');for(let n=0;n<5;n++)P.p(i*24+(n*11+i*7+j*3)%22,j*17+(n*7+j*5+i)%15,A[(i+j+1)%2])}
  const t=tx(P);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(31,6);const m=new T.Mesh(new T.PlaneGeometry(62,12),new T.MeshBasicMaterial({map:t}));m.rotation.x=-Math.PI/2;m.position.set(7,0,3.4);S.add(m)}
 // alfombra
 {const w=154,h=62,P=new Px(w,h);P.r(0,0,w,h,'#3f1a1e').r(3,3,w-6,h-6,'#8a6a2c').r(4,4,w-8,h-8,'#572025').r(8,8,w-16,h-16,'#3f1a1e').r(9,9,w-18,h-18,'#5f2226');
  const m=new T.Mesh(new T.PlaneGeometry(w/D,h/DV),lam(P));m.rotation.x=-Math.PI/2;m.position.set(0,.012,2.1);S.add(m)}
 // pared: pintura vieja en dos colores
 const PZ=-2.6,PB=-4.6;
 {const W=216,P=new Px(W,340),a='#8f8a68';P.r(0,0,W,340,a);for(let x=0;x<W;x+=72)P.r(x,0,1,314,'#858060');for(let i=0;i<26;i++)P.r(i*53%W,252+i*17%58,2+i%3,1,'#858060');P.r(0,312,W,28,'#4b6a56').r(0,311,W,1,'#3a5344').r(0,312,W,1,'#5a7b64').r(0,334,W,6,'#262321').r(0,334,W,1,'#45423f');
  const t=tx(P);t.wrapS=T.RepeatWrapping;t.repeat.x=62/9;const m=new T.Mesh(new T.PlaneGeometry(62,20),new T.MeshBasicMaterial({map:t}));m.position.set(7,10,PB);S.add(m)}
 // ventanas: cielo gris y bloques
 const ciudad=n=>{const P=new Px(54,34),[a,b,c,d,e]=n?['#171a24','#1c2130','#12100f','#1f1c1d','#262321']:['#b4d0d0','#d3dccb','#98a8a3','#82928f','#6d7d7c'];P.r(0,0,54,34,a).r(0,14,54,20,b);if(!n)P.r(6,5,13,2,'#e9efe2').r(9,3,7,2,'#e9efe2').r(36,9,12,2,'#e9efe2').r(39,7,6,2,'#e9efe2');let x=-2,i=1;while(x<54){const w=7+i*5%7,h=9+i*7%13;P.r(x,34-h,w,h,i%2?c:d);x+=w;i++}x=-4;i=2;while(x<54){const w=9+i*3%6,h=5+i*5%9;P.r(x,34-h,w,h,e);for(let u=x+2;u<x+w-1;u+=3)for(let y=36-h;y<33;y+=3)if((u*5+y*3+i)%5<(n?2:3))P.p(u,y,n?'#c09a3e':'#858074');x+=w;i++}P.r(9,8,1,10,d).r(7,10,5,1,d);return P};
 const dia=tx(ciudad(0)),nox=tx(ciudad(1)),mNox=new T.MeshBasicMaterial({map:nox,transparent:true,opacity:0}),mDia=new T.MeshBasicMaterial({map:dia});
 const solM=new T.MeshBasicMaterial({color:'#fff0bd',transparent:true,opacity:.26,depthWrite:false});
 const quad=(v,m)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([0,1,2,0,2,3].flatMap(i=>v[i]),3));const q=new T.Mesh(g,m);S.add(q)};
 for(const x of[-8.8,-2.75,3.4,19.6,22.6,25.6,28.6]){caja(2.5,2.16,.1,'#2e2a2c',x,.5,PB+.05,{sin:1});for(const[m,z]of[[mDia,.115],[mNox,.12]]){const q=new T.Mesh(new T.PlaneGeometry(2.25,1.95),m);q.position.set(x,1.58,PB+z);S.add(q)}
  caja(.12,1.95,.03,'#2e2a2c',x,.6,PB+.13,{sin:1});caja(2.25,.1,.03,'#2e2a2c',x,1.88,PB+.13,{sin:1});caja(2.7,.12,.26,'#858074',x,.4,PB+.14,{sin:1});
  const a=x-1.1,b=x+1.1,d=1.9;for(const[u,v]of[[a,x-.06],[x+.06,b]])quad([[u+.5,.02,-1.9],[u+.5+d,.02,.9],[v+.5+d,.02,.9],[v+.5,.02,-1.9]],solM)}
 // tubos fluorescentes
 for(const x of[-16.4,-11,-5.8,5.8,11.2,17,22.6,28])caja(2.6,.14,.1,'#e6dfc4',x,4.1,PB+.3,{sin:1,frente:(P,W,H)=>P.r(0,0,W,1,'#2e2a2c').r(0,0,3,H,'#2e2a2c').r(W-3,0,3,H,'#2e2a2c')});
 // ascensor, dirección, servidor y baño
 caja(2,2.7,.12,'#2e2a2c',-13.2,0,PB+.05,{sin:1,frente:(P,W,H)=>{P.r(3,4,W-6,H-4,'#75705f').r(W/2|0,4,1,H-4,N0).r(3,4,1,H-4,'#aaa493').r((W/2|0)+1,4,1,H-4,'#aaa493').r(W-7,4,4,H-4,'#615e57').r(3,H-12,W-6,1,'#615e57')}});caja(.7,.3,.06,N0,-13.2,2.76,PB+.08,{sin:1,frente:(P,W,H)=>P.r(0,0,W,H,N0).r(W/2-2,1,5,1,'#c96248').r(W/2-1,2,3,1,'#c96248').r(W/2,3,1,1,'#c96248')});
 const puerta=(x,c,d,e,f)=>caja(1.25,2.5,.1,N2,x,0,PZ+.05,{sin:1,frente:(P,W,H)=>{P.r(0,0,W,H,N1).r(3,3,W-6,H-3,c).r(3,3,1,H-3,d).r(W-7,3,4,H-3,e).r(W-9,24,2,2,'#c09a3e');f&&f(P,W,H)}});
 puerta(5.35,'#553a2d','#77523a','#3a2a24',(P,W)=>P.r(7,9,W-15,9,'#c09a3e').r(9,11,W-19,1,'#553a2d').r(9,14,W-22,1,'#553a2d'));
 caja(1.1,2.1,.7,N2,13.1,0,-4.2,{ca:'#45423f',frente:(P,W,H)=>{P.r(0,0,W,H,N1);for(let y=3;y<H-4;y+=6)P.r(2,y,W-4,4,'#2e2a2c').r(4,y+1,2,1,'#6f9468').r(7,y+1,2,1,y%4?'#c09a3e':'#6f9468').r(W-9,y+1,5,1,'#615e57').r(W-9,y+2,5,1,N0)}});
 puerta(14.95,'#35475a','#547085','#232c38',(P,W)=>P.r(W/2-3,9,5,4,'#cfc7ab').r(W/2-4,14,7,8,'#cfc7ab').r(W/2-3,22,2,5,'#cfc7ab').r(W/2,22,2,5,'#cfc7ab'));
 let busto=null;
 // despacho de Ramiro: cristal y persiana
 const luzR=new T.Mesh(new T.PlaneGeometry(1.55,1.42),new T.MeshBasicMaterial({color:'#d8bd78'}));luzR.position.set(0,1.83,PZ+.08);S.add(luzR);luzR.visible=false;
 {const a=muneco('Don Ramiro',0,0),P=new Px(26,22);for(let i=0;i<26*22;i++)P.d[i]=a.d[i+26*2];busto=cartel(P,1.1,.62,-3.72,0);const C=new Px(24,6);C.r(0,0,24,6,'#c09a3e').r(3,2,18,1,'#3a2a24').r(5,4,14,1,'#3a2a24');cartel(C,5.35,2.56,PZ+.1,0)}
 const per2=(()=>{const P=new Px(37,24);for(let y=0;y<24;y++)P.r(0,y,37,1,['#aaa493','#858074','#45423f'][y%3]);P.r(8,0,1,24,'#615e57').r(28,0,1,24,'#615e57');const m=cartel(P,0,2.54,PZ+.14,0);m.geometry.translate(0,-24/D*K,0);return m})();let perF='',perY=1;
 // rincón del café
 caja(1.8,.95,.75,'#553a2d',-7.4,0,-4.15,{ca:'#858074',frente:(P,W,H)=>P.r(W/2,1,1,H-2,N1).r(W/2-4,5,2,3,'#aaa493').r(W/2+3,5,2,3,'#aaa493')});
 {const P=new Px(20,22);P.r(1,1,18,20,N1).r(1,1,2,20,'#45423f').r(4,3,12,5,'#2c4a38').r(5,4,5,1,'#6f9468').r(13,4,2,2,'#a23732').r(4,10,12,9,N0).r(8,14,4,4,'#cfc7ab').r(9,14,2,1,'#3a2a24');cartel(P,-7.7,.95,-4.1,0);const Q=new Px(14,6);Q.r(1,3,12,2,'#cfc7ab').r(3,1,4,2,'#a8842f').r(8,1,4,2,'#77523a');cartel(Q,-6.8,.95,-4.05,0)}
 const rel=(()=>{const c=document.createElement('canvas');c.width=c.height=17;const t=new T.CanvasTexture(c);t.magFilter=t.minFilter=T.NearestFilter;t.generateMipmaps=false;t.colorSpace=T.SRGBColorSpace;const m=new T.Mesh(new T.PlaneGeometry(17/D,17/D*K),new T.MeshBasicMaterial({map:t,transparent:true}));m.position.set(-9.9,1.02,PB+.08);S.add(m);return{c,t}})();
 function ponReloj(h){const P=new Px(17,17);for(let y=0;y<17;y++)for(let x=0;x<17;x++){const d=(x-8)**2+(y-8)**2;if(d<=66)P.p(x,y,d<=42?'#cfc7ab':N1)}for(const[x,y]of[[8,3],[13,8],[8,13],[3,8]])P.p(x,y,'#45423f');const l=(a,n,c)=>{for(let i=0;i<=n;i++)P.p(Math.round(8+Math.sin(a)*i),Math.round(8-Math.cos(a)*i),c)};l(h/720*Math.PI*2,3,N0);l(h/60*Math.PI*2,5,'#a23732');const g=rel.c.getContext('2d');g.clearRect(0,0,17,17);P.pinta(rel.c);rel.t.needsUpdate=true}ponReloj(540);
 // cartel de motivación: un reloj y un puño
 {const P=new Cu(26,36);P.r(0,0,26,36,'#6d2328').r(1,1,24,34,'#a23732');P.f([[1,34],[1,24],[13,14],[25,24],[25,34]],'#c09a3e');P.f([[8,30],[8,15],[11,11],[17,11],[19,16],[18,30]],N1).r(9,14,2,6,'#615e57').r(12,13,2,5,'#615e57').r(15,14,2,4,'#45423f');P.r(4,3,18,2,'#e6dfc4').r(7,6,12,2,'#e6dfc4').r(4,30,18,3,'#e6dfc4').r(6,31,14,1,'#6d2328');cartel(P,6.4,.35,PB+.06,0)}
 // corcho con papeles
 {const P=new Px(36,24);P.r(0,0,36,24,N2).r(1,1,34,22,'#77523a');for(const[x,y,w,h,c]of[[3,3,8,10,'#cfc7ab'],[13,5,7,6,'#c09a3e'],[22,3,10,7,'#aaa493'],[14,13,9,8,'#e6dfc4'],[25,12,7,9,'#cfc7ab'],[4,15,7,6,'#858074']]){P.r(x,y,w,h,c).p(x+(w>>1),y,'#a23732');for(let i=2;i<h-1;i+=2)P.r(x+1,y+i,w-2-i%3,1,'#858074')}cartel(P,-17.1,.6,PB+.06,0)}
 // archivadores
 {const fr=(P,W,H)=>{P.r(0,0,W,H,N2);for(let i=0;i<3;i++){const x=2+i*((W-2)/3|0),w=((W-2)/3|0)-2;for(let j=0;j<3;j++){const h=(H-3)/3|0,y=2+j*h;P.r(x,y,w,h-1,'#615e57').r(x,y,w,1,'#858074').r(x,y,1,h-1,'#75705f').r(x+w-2,y,2,h-1,'#45423f').r(x+3,y+3,w-7,2,'#cfc7ab').r(x+4,y+6,w-9,1,N1)}}};caja(2.2,1.8,.5,N2,8.75,0,-4.25,{ca:'#75705f',frente:fr});const P=new Px(22,10);P.r(0,4,22,6,'#77523a').r(0,4,22,1,'#9c7350').r(8,6,6,1,N1).r(3,0,14,4,'#cfc7ab').r(4,2,14,1,'#858074');cartel(P,8.45,1.8,-4.25,0)}
 // impresora
 const chiv=(()=>{caja(1.5,.75,.8,'#615e57',11.1,0,-3.95,{ca:'#858074',frente:(P,W,H)=>{P.r(W/2,1,1,H-2,N1).r(W/2-4,4,2,3,'#cfc7ab').r(W/2+3,4,2,3,'#cfc7ab')}});
  caja(1.1,.55,.65,'#aaa493',11.1,.75,-3.95,{ca:'#858074',arriba:(P,W,H)=>P.r(3,2,W-6,H-5,'#45423f').r(5,1,12,4,'#e6dfc4'),frente:(P,W,H)=>P.r(3,3,W-10,2,N1).r(4,5,W-14,3,'#e6dfc4').r(W-6,2,4,3,N1)});return caja(.12,.12,.04,'#c96248',11.51,1.1,-3.6,{sin:1})})();
 // plantas de oficina, medio vivas
 const planta=(x,z,t)=>{const P=new Cu(30,42);for(const[a,b,c,d,e,k]of[[15,30,3,18,6,'#2c4a38'],[15,30,27,17,23,'#2e3327'],[15,30,7,8,11,'#4f7a52'],[15,30,23,7,19,'#2c4a38'],[15,30,14,3,16,'#4f7a52'],[14,30,1,27,4,'#2c4a38'],[16,30,29,28,25,'#2e3327']])P.f([[a-2,b],[c,d],[(c+e)/2+2,d+1],[a+2,b]],k);P.l(14,28,14,6,'#6f9468',1).l(12,27,7,10,'#6f9468',1);P.f([[8,28],[22,28],[20,41],[10,41]],'#6b3322').f([[16,28],[22,28],[20,41],[16,41]],'#3a2a24').r(7,27,16,3,'#8a3a2a').r(16,27,7,3,'#6b3322');cartel(P,x,0,z);sombra(x+.2,z+.05,.9,.4)};
 planta(10.9,2.1,1);planta(-10,2.6,0);
 // silla de oficina vista por detrás: el respaldo asoma alrededor de quien se sienta
 const silla=(x,z,c=N1,l='#45423f')=>{const P=new Px(30,24);P.r(3,0,24,19,c).r(4,0,22,1,l).r(3,1,1,17,l).r(26,1,1,17,'#12100f').r(2,2,1,15,c).r(27,2,1,15,c).r(5,2,20,2,l).r(12,19,6,5,'#12100f').r(4,22,22,2,c);cartel(P,x,.5,z-.16,0)};
 // ── la cocina: nevera, muebles altos, azulejos y microondas ──
 {const P=new Px(46,12);for(let y=0;y<12;y+=4)for(let x=(y/4%2)*3;x<46;x+=6)P.r(x,y,5,3,'#cfc7ab').r(x,y,5,1,'#e6dfc4');cartel(P,-7.4,.95,PB+.05,0);
  const A=new Px(46,16);A.r(0,0,46,16,'#553a2d').r(0,15,46,1,'#2a1d1a');for(const x of[1,24])A.r(x,1,21,13,'#77523a').r(x,1,21,1,'#9c7350').r(x+19,6,1,3,'#c09a3e');cartel(A,-7.4,1.55,PB+.05,0)}
 caja(.85,1.95,.62,'#e6dfc4',-5.3,0,-4.25,{ca:'#cfc7ab',frente:(P,W,H)=>P.r(0,H*.38|0,W,1,'#aaa493').r(W-5,6,2,8,'#858074').r(W-5,(H*.38|0)+5,2,10,'#858074').r(4,8,5,4,'#c09a3e').r(5,9,3,2,'#a23732')});
 {const P=new Px(20,11);P.r(0,0,20,11,'#cfc7ab').r(1,1,13,9,N1).r(2,2,11,7,'#35475a').r(15,2,4,2,'#615e57').r(15,5,4,1,'#615e57').r(16,8,2,2,'#7bd36b');cartel(P,-5.3,1.95,-4.2,0)}
 {const P=new Px(18,12);P.r(0,0,18,12,'#e6dfc4').r(0,0,18,1,'#aaa493').r(2,3,14,1,'#2e2a2c').r(2,6,10,1,'#858074').r(2,8,12,1,'#858074').r(7,0,4,2,'#a23732');cartel(P,-5.3,1.25,-3.93,0)}
 // ── Navidad: árbol en recepción, regalos y guirnalda de luces en la pared ──
 {const P=new Cu(34,54);for(let i=0;i<5;i++){const w=8+i*6,y=4+i*8;P.r(17-w/2,y,w,9,i%2?'#3d6040':'#2c4a38').r(17-w/2,y+8,w,1,'#1f3327')}P.r(14,44,6,8,'#553a2d').r(14,1,6,5,'#eabf4e').r(16,0,2,1,'#eabf4e');
  for(const[x,y,c]of[[13,12,'#d94a3d'],[20,20,'#eabf4e'],[10,26,'#86a0a5'],[23,30,'#d94a3d'],[15,36,'#eabf4e'],[7,40,'#e8a0b4'],[26,40,'#86a0a5'],[17,22,'#e6dfc4']])P.r(x,y,2,2,c);cartel(P,-15.6,0,-4.1);
  const R=new Px(30,9);R.r(0,2,10,7,'#a23732').r(4,2,2,7,'#eabf4e').r(0,4,10,1,'#eabf4e').r(11,3,9,6,'#35475a').r(15,3,1,6,'#e6dfc4').r(21,1,9,8,'#4f7a52').r(21,4,9,1,'#d94a3d');cartel(R,-15.6,0,-3.85,0)}
 {const W=62*24,P=new Px(W,14);for(let x=0;x<W;x++){const y=Math.round(3+Math.sin(x/36*Math.PI)*2.4);P.r(x,y,1,3,'#2c4a38')}for(let x=12;x<W;x+=24)P.r(x,Math.round(6+Math.sin(x/36*Math.PI)*2.4),3,3,['#d94a3d','#eabf4e','#86a0a5','#e8a0b4'][x/24%4|0]);const t=tx(P),m=new T.Mesh(new T.PlaneGeometry(62,14/D*K),new T.MeshBasicMaterial({map:t,transparent:true,alphaTest:.5}));m.position.set(7,1.45,PB+.2);S.add(m);tintes.push(m)}
 // ── más cosas en las paredes: KPIs en verde, el amigo invisible y una pila de cajas ──
 {const P=new Px(28,20);P.r(0,0,28,20,N1).r(1,1,26,15,'#17231d');[[4,10,3],[9,7,6],[14,9,4],[19,4,9]].forEach(([x,y,h],i)=>P.r(x,y+(9-h),3,h,i==3?'#7bd36b':'#c09a3e'));P.r(12,16,4,4,N1);cartel(P,24.1,.5,PB+.06,0)}
 {const P=new Px(14,18);P.r(0,0,14,18,'#e6dfc4').r(0,0,14,1,'#aaa493').r(2,2,10,2,'#a23732').r(2,6,9,1,'#858074').r(2,9,10,1,'#858074').r(2,12,7,1,'#858074').r(9,13,3,3,'#4f7a52').r(6,0,2,2,'#c09a3e');cartel(P,-10.4,.6,PB+.06,0)}
 caja(.62,.42,.5,'#c09a3e',-11.75,0,-4.25,{ca:'#d1a866',frente:(P,W,H)=>P.r(0,H/2|0,W,1,'#8a6a2c')});caja(.5,.32,.42,'#a8842f',-11.71,.42,-4.25,{sin:1,ca:'#c09a3e'});
 // ── sala de reuniones al otro lado del cristal: dos que no se levantan de la reunión de las 9 ──
 const sala=()=>{const P=new Px(54,33);P.r(0,0,54,33,'#5d6b72').r(0,22,54,11,'#35475a').r(3,3,20,12,'#e6dfc4').r(5,6,12,1,'#3a6ea5').r(5,9,15,1,'#a23732').r(5,12,9,1,'#3a6ea5');
  for(const[q,x]of[['Álex',24],['Rosa',36]]){const a=muneco(q,0,0);for(let y=0;y<24;y++)for(let u=0;u<26;u++){const c=a.d[y*26+u];if(c)P.p(x+u-8,y+1,c)}}
  P.r(6,21,44,4,'#8a6040').r(6,21,44,1,'#9c7350').r(8,25,40,3,'#553a2d').r(14,20,6,2,'#e6dfc4').r(33,19,3,3,'#e6dfc4');for(let i=0;i<9;i++)P.p(40+i,i,'#ffffff33').p(42+i,i,'#ffffff22');return P};
 
 // mesa simple para las salas
 const mesaR=(x,z,w,c)=>caja(w,.72,.9,c,x,0,z,{ca:'#9c7350',frente:(P,W,H)=>P.r(0,0,W,1,'#b07a4e')});
 // ── las salas del fondo ──
 {const suelo=(x0,x1,c1,c2,k=1)=>{const w=Math.round((x1-x0)*D),d=Math.round((PZ-PB)*DV),P=new Px(w,d);for(let y=0;y<d;y+=8*k)for(let x=0;x<w;x+=12*k){P.r(x,y,12*k,8*k,((x/12/k+y/8/k)|0)%2?c1:c2)}const m=new T.Mesh(new T.PlaneGeometry(x1-x0,PZ-PB),lam(P));m.rotation.x=-Math.PI/2;m.position.set((x0+x1)/2,.006,(PZ+PB)/2);S.add(m)};
  suelo(-26,-11,'#a1967a','#998e72',2);suelo(-11,-4.6,'#e6dfc4','#cfc7ab');suelo(-4.6,-.9,'#35475a','#3a4d61',3);suelo(-.9,7.6,'#6d2328','#742a2e',3);suelo(7.6,14,'#8f8a7a','#86826f',2);suelo(14,17,'#e3e9e6','#bccbc9');suelo(17,40,'#9c7350','#8a6040',2);
  const al=2.5;for(const x of[-11,-4.6,-.9,7.6,14,17])caja(.14,al,PZ-PB,'#aaa493',x,0,(PZ+PB)/2,{sin:1,ca:'#cfc7ab'});
  const cri=(x0,x1,c='#9fc3c9',op=.2,huecos=[])=>{let a=x0;for(const[g0,g1]of[...huecos,[x1,x1]]){if(g0>a){const w=g0-a,xc=(a+g0)/2;caja(w,.9,.12,'#a39f86',xc,0,PZ+.02,{sin:1,ca:'#c8c0a0'});const v=new T.Mesh(new T.PlaneGeometry(w,1.6),new T.MeshBasicMaterial({color:c,transparent:true,opacity:op,depthWrite:false}));v.position.set(xc,1.7,PZ+.03);S.add(v);caja(w,.1,.1,'#45423f',xc,2.5,PZ+.02,{sin:1});for(let u=a+1.2;u<g0-.3;u+=1.2)caja(.06,1.6,.05,'#45423f',u,.9,PZ+.04,{sin:1})}a=g1}};
  cri(-4.6,-.9);cri(-.9,7.6,'#9fc3c9',.2,[[4.7,6]]);cri(14,17,'#dfe6e3',.75,[[14.3,15.6]]);
  // reunión: mesa, pizarra y dos que no salen de ahí
  mesaR(-2.75,-3.45,2.6,'#8a6040');{const P=new Px(40,22);P.r(0,0,40,22,'#aaa493').r(1,1,38,20,'#f1ebd3').r(4,5,22,1,'#3a6ea5').r(4,9,28,1,'#a23732').r(4,13,16,1,'#3a6ea5').r(26,14,10,5,'#4f7a52');cartel(P,-2.75,.55,PB+.06,0)}
  // despacho de Ramiro: alfombra, librería, diploma y su mesa
  {const P=new Px(110,24);P.r(0,0,110,24,'#8a3f3a').r(3,3,104,18,'#a8542e').r(6,6,98,12,'#8a3f3a');const m=new T.Mesh(new T.PlaneGeometry(110/D,24/DV),lam(P));m.rotation.x=-Math.PI/2;m.position.set(1.6,.01,-3.6);S.add(m)}
  caja(1.3,1.9,.45,'#6b4429',-.1,0,-4.3,{ca:'#4a2e1c',frente:(P,W,H)=>{P.r(0,0,W,H,'#4a2e1c');for(let y=2;y<H-6;y+=10){P.r(2,y+8,W-4,2,'#6b4429');for(let x=3;x<W-4;x+=4)P.r(x,y,3,8,['#a23732','#35475a','#c09a3e','#4f7a52','#e6dfc4'][(x+y)%5])}}});
  {const P=new Px(18,14);P.r(0,0,18,14,'#c09a3e').r(2,2,14,10,'#f1ebd3').r(4,4,10,1,'#858074').r(4,7,8,1,'#858074').r(7,9,4,3,'#a23732');cartel(P,5.9,.7,PB+.06,0)}
  mesaR(1.1,-3.25,2.1,'#553a2d');planta(6.9,-4.15,1);
  // impresora: resmas de papel
  for(let i=0;i<3;i++)caja(.5,.22,.38,'#f1ebd3',9.95+i*.02,i*.22,-3.75,{sin:1,ca:'#e6dfc4'});
  // baño: dos cabinas y un lavabo
  for(const x of[14.65,15.55]){caja(.8,1.7,.12,'#e6dfc4',x,0,PB+.4,{sin:1,frente:(P,W,H)=>P.r(0,0,W,2,'#aaa493').r(W-5,H/2|0,3,3,'#a23732')});caja(.08,1.7,.6,'#aaa493',x+.45,0,PB+.4,{sin:1})}
  caja(.9,.85,.5,'#e6dfc4',16.45,0,-4.25,{ca:'#cfc7ab',arriba:(P,W,H)=>P.r(4,2,W-8,H-4,'#86a0a5')});
  // descanso: sofá, mesita, nevera de agua y plantas
  {const P=new Px(160,26);P.r(0,0,160,26,'#8a3f3a').r(4,4,152,18,'#a8542e');const m=new T.Mesh(new T.PlaneGeometry(160/D,26/DV),lam(P));m.rotation.x=-Math.PI/2;m.position.set(23,.01,-3.7);S.add(m)}
  caja(2.6,.5,.75,'#4f7a52',22.4,0,-4.1,{ca:'#5d8a60',frente:(P,W,H)=>P.r(0,0,W,3,'#6e9a6e').r(W/3|0,3,1,H-3,'#3d6040').r(2*W/3|0,3,1,H-3,'#3d6040')});caja(2.6,.6,.2,'#3d6040',22.4,.5,-4.4,{sin:1,ca:'#4f7a52'});
  caja(1,.4,.6,'#8a5c3a',25.4,0,-3.6,{ca:'#9c7350',arriba:(P,W,H)=>P.r(6,3,7,5,'#e6dfc4').r(16,4,5,4,'#c09a3e')});
  {const P=new Px(14,30);P.r(2,0,10,12,'#86a0a5').r(3,1,8,10,'#a8c4ca').r(0,12,14,18,'#e6dfc4').r(0,12,14,1,'#cfc7ab').r(5,16,4,2,'#35475a');cartel(P,18.9,0,-4.1)}
  planta(17.6,-4.1,1);planta(29.6,-4.1,1);planta(-17.9,-4.1,1);
  // recepción: máquina de chocolatinas
  caja(.9,1.9,.6,'#a23732',-11.7,0,-4.2,{ca:'#6d2328',frente:(P,W,H)=>{P.r(2,2,W-4,H-4,'#6d2328').r(3,3,W-10,H-12,'#e6dfc4');for(let y=5;y<H-14;y+=6)P.r(4,y,W-13,3,['#eabf4e','#a23732','#35475a'][y%3]);P.r(W-6,6,3,8,'#2e2a2c').r(4,H-7,W-12,4,'#2e2a2c')}});
 }
 // muñecos
 const G={};
 for(const n in TRAJE){const t=[0,1,2,3].map(e=>{const a=[];for(let f=0;f<10;f++)Object.defineProperty(a,f,{configurable:true,get(){const v=tx(figura(n,e,f));Object.defineProperty(a,f,{value:v});return v}});return a});const m=new T.Mesh(new T.PlaneGeometry(26/D,42/D*K),new T.MeshBasicMaterial({map:t[0][8],alphaTest:.5,side:T.DoubleSide}));m.geometry.translate(0,42/D*K/2,0);m.customDepthMaterial={};const s=sombra(0,0,.85,.34);s.position.set(0,.02,.02);m.add(s);S.add(m);G[n]={m,t,vista:0,and:0,vel:0,ruta:[],fin:null,fase:Math.random()*9}}
 const puesto=(n,x,z,k)=>{caja(2.3,.72,.9,'#553a2d',x,0,z+.8,{ca:'#8a6040',frente:(P,W,H)=>P.r(0,0,W,1,'#9c7350').r(3,3,W-6,H-5,'#3a2a24').r(4,4,W-8,H-7,'#4a3228')});
  const M=new Px(26,18);M.r(1,1,24,13,N1).r(1,1,24,1,'#615e57').r(1,1,1,13,'#45423f').r(9,5,8,4,N2).r(11,14,4,3,N1).r(8,16,10,1,'#45423f');cartel(M,x+.4,.72,z+.78,0);
  const O=new Px(16,9);if(k==0)O.r(1,2,6,7,'#c09a3e').r(2,0,1,3,'#a23732').r(4,0,1,3,'#35475a').r(9,6,6,2,'#cfc7ab');if(k==1)O.r(0,5,11,2,'#cfc7ab').r(1,3,10,2,'#aaa493').r(0,7,12,2,'#6d2328').r(13,4,3,5,'#e6dfc4');if(k==2)O.r(1,3,5,5,'#4f7a52').r(6,4,1,3,'#4f7a52').r(8,7,8,1,'#cfc7ab');if(k==4)O.r(0,2,7,6,N1).r(1,3,5,3,'#6f9468').r(8,6,7,2,'#a23732').r(9,4,5,2,'#35475a');if(k==3)O.r(1,1,9,8,'#77523a').r(2,2,7,6,'#aaa493').r(4,3,3,4,'#35475a').r(12,5,4,4,'#8a6b7c');cartel(O,x-.72,.72,z+.85,0);
  silla(x,z);G[n].casa=[x,z];G[n].m.position.set(x,.14,z)};
 puesto('Iker',-3.15,-1.75,0);puesto('Begoña',3.15,-1.75,1);puesto('Toni',-8.6,-.9,2);puesto('Merche',8.4,-.9,3);puesto('Nuria',18.4,-.9,1);puesto('Olga',22.2,-1.75,2);puesto('Borja',25.7,-1.75,0);puesto('Fermín',29.3,-1.75,4);
 puesto('Kiko',-5.9,1.2,0);puesto('Pilar',13.2,1.2,2);puesto('Ramirito',20.3,1.2,3);puesto('Marta',27.5,1.2,1);puesto('Sonia',16.75,1.2,4);puesto('Lorena',23.9,1.2,2);puesto('Jaime',30.3,1.2,0);for(const[n,x]of[['Álex',-3.45],['Rosa',-2.05]]){silla(x,-3.95);G[n].m.position.set(x,.14,-3.95);G[n].m.visible=true}for(const[n,x]of[['Doña Encarna',-12.2],['Kevin',-14],['Sra. Quiroga',-15.8]])G[n].casa=[x,2.2];
 // recepción de Salva, con el logo de la empresa
 caja(2.6,1,.7,'#553a2d',-16.4,0,-.1,{ca:'#8a6040',frente:(P,W,H)=>P.r(0,0,W,2,'#9c7350').r(4,5,W-8,H-8,'#3a2a24').r(5,6,W-10,H-10,'#4a3228').r((W>>1)-9,8,18,3,'#c09a3e')});G.Salva.casa=[-16.4,-.9];G.Salva.m.position.set(-16.4,.14,-.9);
 {const P=new Cu(44,20);P.r(0,0,44,20,N1).r(1,1,42,18,'#35475a');P.f([[6,15],[11,5],[16,15]],'#c09a3e').f([[11,5],[16,15],[11,15]],'#8a6a2c').r(20,6,18,3,'#e6dfc4').r(20,11,13,2,'#aaa493');cartel(P,-16.4,1.05,PB+.06,0)}
 {const P=new Px(20,14);P.r(1,1,15,10,N1).r(1,1,15,1,'#615e57').r(2,3,6,3,'#547085').r(9,3,6,3,'#547085').r(2,7,6,3,'#2c4a38').r(9,7,6,3,'#547085').r(6,11,5,2,'#45423f');cartel(P,-15.6,1,0,0)}
 // Remedios, el cubo y el cartel de suelo mojado
 G.Remedios.casa=[6.2,2.2];G.Remedios.m.position.set(6.2,0,2.2);{const P=new Cu(22,40);P.l(16,2,11,27,'#9c7350',1).l(17,2,12,27,'#77523a',1);P.f([[3,26],[17,26],[15,39],[5,39]],'#547085').f([[11,26],[17,26],[15,39],[11,39]],'#35475a').r(2,25,16,2,'#86a0a5').r(7,23,8,3,'#cfc7ab');cartel(P,7.1,0,2.35,0);sombra(7.1,2.4,.9,.35);const Q=new Cu(16,22);Q.f([[7,0],[9,0],[14,21],[2,21]],'#c09a3e').f([[8,0],[9,0],[14,21],[8,21]],'#8a6a2c').r(7,7,2,6,N1).r(7,15,2,2,N1);cartel(Q,5.1,0,2.9,0);sombra(5.1,2.95,.7,.3)}
 // contabilidad: caja fuerte; redes: aro de luz; consultoría: pizarra; sistemas: más armarios
 caja(1,1.05,.6,'#45423f',18.2,0,-4.25,{ca:'#615e57',frente:(P,W,H)=>P.r(2,2,W-4,H-4,'#2e2a2c').r(3,3,W-6,H-6,'#45423f').r(W-11,6,6,6,'#aaa493').r(W-9,8,2,2,N1).r(5,6,2,5,'#858074')});
 {const P=new Px(22,44);for(let y=0;y<22;y++)for(let x=0;x<22;x++){const d=(x-10.5)**2+(y-10.5)**2;if(d<112&&d>60)P.p(x,y,d<92?'#e6dfc4':'#858074')}P.r(10,21,2,19,N1).r(5,40,12,2,N1).r(8,8,6,9,N1).r(9,9,4,7,'#547085');cartel(P,20.95,0,-.6,0)}
 {const P=new Cu(30,26);P.r(0,0,30,26,'#8a3f5c').r(1,1,28,24,'#c0607f');P.f([[15,21],[5,11],[7,6],[11,5],[15,9],[19,5],[23,6],[25,11]],'#e6dfc4');cartel(P,21.1,.45,PB+.06,0)}
 {const P=new Cu(50,34);P.r(0,0,50,34,'#615e57').r(1,1,48,32,'#e6dfc4').l(6,27,16,20,'#a23732',2).l(16,20,26,23,'#a23732',2).l(26,23,42,7,'#a23732',2);P.f([[42,3],[46,10],[38,9]],'#a23732').r(5,5,1,24,N1).r(5,29,40,1,N1).r(9,5,7,6,'#c09a3e').r(18,5,7,6,'#86a0a5').r(10,7,4,1,N1).r(19,7,4,1,N1);cartel(P,27.1,.3,PB+.06,0)}
 for(const x of[31.6,32.7])caja(1,2.2,.7,N2,x,0,-4.2,{ca:'#45423f',frente:(P,W,H)=>{P.r(0,0,W,H,N1);for(let y=3;y<H-4;y+=5)P.r(2,y,W-4,3,'#2e2a2c').r(4,y+1,1,1,y%3?'#6f9468':'#c96248').r(6,y+1,1,1,'#c09a3e').r(W-8,y+1,4,1,'#615e57')}});
 {const P=new Cu(40,22);for(const[a,b,c]of[[0,3,'#a23732'],[4,6,'#35475a'],[8,2,'#c09a3e'],[2,9,'#4f7a52']])for(let x=0;x<40;x++)P.p(x,a+Math.round(Math.sin(x/39*Math.PI)*(b+6)),c);cartel(P,30.4,.9,PB+.06,0)}
 planta(15.95,-2.25,1);planta(32.3,2.9,1);planta(1.25,-2.3,1);planta(-18.3,-1.2,1);
 for(const n of['Don Ramiro','Sr. Puchades','Amparo','Dani','Doña Encarna','Kevin','Sra. Quiroga','Manolo','Lucas','Gertru','Agente Robles','Don Eusebio','Valeria','Abril','Rafa']){G[n].m.position.set(n=='Don Ramiro'?5.35:-13.2,0,n=='Don Ramiro'?-2.3:-4.25);G[n].m.visible=false}
 // tu mesa
 caja(4.4,.7,1.15,'#553a2d',0,0,2.1,{ca:'#8a6040',frente:(P,W,H)=>{P.r(0,0,W,1,'#9c7350');for(const x of[4,W-30])P.r(x,3,26,H-4,'#3a2a24').r(x+1,4,24,H-6,'#4a3228').r(x+10,6,6,1,'#c09a3e')},arriba:(P,W,H)=>P.r(38,5,30,13,'#474d38').r(70,12,11,7,'#cfc7ab').r(71,14,8,1,'#858074').r(71,16,6,1,'#858074').r(3,4,16,12,'#cfc7ab').r(5,6,16,12,'#e6dfc4').r(7,8,11,1,'#858074').r(7,10,9,1,'#858074').r(7,12,11,1,'#858074').r(13,14,6,3,'#a23732')});
 {const P=new Px(36,30);P.r(1,1,34,23,N1).r(1,1,34,1,'#615e57').r(1,1,1,23,'#45423f').r(3,3,30,19,'#17231d');[[5,5,9],[7,7,14],[7,9,8],[9,11,16],[9,13,7],[7,15,12],[5,17,4]].forEach(([x,y,w],i)=>P.r(x,y,w,1,i%3==1?'#c09a3e':'#6f9468'));P.r(15,24,6,4,N1).r(11,27,14,2,N2);cartel(P,1.3,.7,1.85,0)}
 caja(1,.06,.34,'#aaa493',1.3,.7,2.42,{sin:1,arriba:(P,W,H)=>{for(let y=1;y<H-1;y+=2)for(let x=1;x<W-1;x+=2)P.p(x,y,'#615e57')}});
 {const P=new Cu(18,28);P.r(3,25,11,2,N1).r(8,10,1,15,'#45423f').r(7,8,1,3,'#45423f');P.f([[4,2],[12,2],[16,9],[0,9]],'#2c4a38').f([[9,2],[12,2],[16,9],[9,9]],'#1f3327').r(2,9,12,1,'#d8bd78');cartel(P,-1.8,.7,2,0)}
 // tú, con cascos, y la silla
 G.Yo.m.material.map=G.Yo.t[1][8];G.Yo.m.position.set(.35,0,3.02);
 {const P=new Px(26,26);P.r(4,1,18,14,N1).r(4,1,18,1,'#45423f').r(4,1,1,14,'#45423f').r(12,15,3,6,N0).r(5,21,16,2,N1).r(4,23,3,2,N0).r(19,23,3,2,N0).r(12,23,3,2,N0);cartel(P,.35,0,3.3,0)}
 // ── la casa, en x = 60 ──
 const X0=60;
 {const P=new Px(240,340);P.r(0,0,240,340,'#9c7350');for(let x=0;x<240;x+=8)P.r(x,0,1,340,'#8a6040');P.r(0,312,240,28,'#553a2d').r(0,311,240,1,'#2a1d1a').r(0,312,240,1,'#77523a').r(0,334,240,6,'#2a1d1a');
  const t=tx(P);t.wrapS=T.RepeatWrapping;t.repeat.x=4.4;const m=new T.Mesh(new T.PlaneGeometry(44,20),new T.MeshBasicMaterial({map:t}));m.position.set(X0,10,PZ);S.add(m);
  const F=new Px(96,68);for(let y=0;y<4;y++)for(let x=0;x<4;x++){const c=(x+y)%2?'#8a8069':'#7d735e';F.r(x*24,y*17,24,17,c).r(x*24,y*17,24,1,mix(c,'#ffffff',.4)).r(x*24,y*17+16,24,1,mix(c,'#33202f',.25)).r(x*24+23,y*17,1,17,mix(c,'#33202f',.2))}const f=tx(F);f.wrapS=f.wrapT=T.RepeatWrapping;f.repeat.set(11,3);const s=new T.Mesh(new T.PlaneGeometry(44,12),new T.MeshBasicMaterial({map:f}));s.rotation.x=-Math.PI/2;s.position.set(X0,0,3.4);s.receiveShadow=true;S.add(s);
  const A=new Px(120,50);A.r(0,0,120,50,'#2c4a38').r(3,3,114,44,'#c09a3e').r(4,4,112,42,'#2c4a38').r(8,8,104,34,'#35563f');const z=new T.Mesh(new T.PlaneGeometry(5,50/DV),lam(A));z.rotation.x=-Math.PI/2;z.position.set(X0,.012,1.3);z.receiveShadow=true;S.add(z);
  // ventana, nevera con dibujos, cocina, sofá, radiador, cuadros
  caja(2.2,2.1,.1,'#2e2a2c',X0-.4,1.2,PZ+.05,{sin:1});const v=new T.Mesh(new T.PlaneGeometry(1.95,1.9),new T.MeshBasicMaterial({map:nox}));v.position.set(X0-.4,2.25,PZ+.12);S.add(v);caja(.09,1.9,.03,'#2e2a2c',X0-.4,1.3,PZ+.13,{sin:1});for(const x of[-1.5,.7])caja(.5,2.2,.06,'#f0a93c',X0+x,1.15,PZ+.16,{sin:1,frente:(P,W,H)=>{for(let i=2;i<W;i+=4)P.r(i,0,1,H,'#d98c2c')}});
  caja(1.2,.62,.14,'#f4efe6',X0-.4,.1,PZ+.1,{sin:1,frente:(P,W,H)=>{for(let i=2;i<W;i+=3)P.r(i,1,1,H-2,'#c9bfae')}});
  caja(1.15,2.35,.8,'#e8eef2',X0-4.2,0,-2.1,{frente:(P,W,H)=>P.r(0,13,W,1,'#9aa8b8').r(3,5,2,6,'#8494a8').r(3,17,2,10,'#8494a8').r(10,17,8,10,'#fff8ea').r(12,22,2,4,'#8a5836').r(11,19,4,4,'#4cbc76').r(19,4,6,5,'#f9d65c').r(20,20,5,6,'#f5a3b4').p(13,17,'#d8374a').p(21,4,'#d8374a')});
  caja(1.9,1,.8,'#c98a5a',X0-2.6,0,-2.1,{ca:'#f0e6d2',arriba:(P,W,H)=>P.r(6,3,14,8,'#39405c').r(8,5,4,4,'#d8374a').r(14,5,4,4,'#6a7196').r(26,3,13,8,'#b9c4d4').r(28,5,9,4,'#8494a8'),frente:(P,W,H)=>P.r(3,3,18,H-5,'#39405c').r(5,6,14,H-11,'#ffb95e').r(24,3,18,H-5,'#b5733c').r(32,7,3,1,'#ffcf70')});
  {const P=new Px(18,13);P.c(1,4,16,8,'#d8374a');P.r(2,3,14,2,'#7c2338').r(8,0,2,3,'#39405c');cartel(P.borde(),X0-2.95,1,-2.1,0)}
  caja(2.6,.5,1,'#3f7f86',X0+3.6,0,-1.6,{ca:'#57a0a4',arriba:(P,W,H)=>P.r(W/2,0,1,H,'#2f6d70').r(6,4,12,9,'#ffcf70')});caja(2.6,1.15,.3,'#3f7f86',X0+3.6,0,-2.1,{ca:'#57a0a4',frente:(P,W,H)=>P.r(W/2,2,1,H,'#2f6d70')});for(const x of[2.2,5])caja(.3,.75,1.1,'#4a9096',X0+x,0,-1.6,{ca:'#68b0b2'});
  for(const[x,y,w,a,c,d]of[[3.6,2.2,20,16,'#9ed8ef','#4cbc76']]){const P=new Px(w,a);P.r(0,0,w,a,'#8a5836').r(1,1,w-2,a-2,'#fff8ea').r(3,3,w-6,a-6,c);P.e(w/2,a-5,4,3,d);cartel(P,X0+x,y,PZ+.06,0)}
  // mesa puesta
  caja(3,.72,1.2,'#a9683c',X0,0,1.25,{ca:'#fff3df',frente:(P,W,H)=>P.r(0,0,W,4,'#f3c4b8').r(6,5,W-12,H,'#6b3c28')});
  for(const[x,z,c]of[[-.95,1.15,'#fff'],[.95,1.15,'#fff'],[0,1.5,'#fff']]){const P=new Px(13,6);P.e(6.5,3,6.3,2.8,'#f4efe6');P.e(6.5,2.6,4,1.6,'#d8cdbc');cartel(P,X0+x,.73,z,0)}
  {const P=new Px(20,11);P.e(10,6,9.4,4.6,'#f4efe6');P.e(10,4.6,7.4,3.6,'#f0b23c');P.r(6,4,3,1,'#c9802c').r(11,3,3,1,'#c9802c');cartel(P.borde(),X0,.73,1.05,0)}
  {const P=new Px(26,40);P.r(12,0,2,26,'#39405c');P.c(3,25,20,9,'#f0a93c');P.r(4,34,18,2,'#fff6cc');cartel(P.borde(),X0,2.05,1.3,0)}
  {const P=new Px(34,13);P.e(17,8,16,5,'#8460cf');P.e(17,6.5,12,3.4,'#b59ae6');cartel(P.borde(),X0-3,0,1.75,0)}
  planta(X0+5.2,1.2,1)}
 const can=[0,1].map(f=>tx(perro(f))),per=cartel(perro(0),X0-2.9,.05,1.85);G.Lola.m.position.set(X0-1,0,.25);G.Vega.m.position.set(X0+.95,0,.3);
 
 let ft=0,ultT=0,prisaR=0,jx=0,jy=0,ladoK='',lugar=0,corte=0,camX=0,libre=0,alLlegar=null,cerca='',marc={},bar=null;const tec={};
 // sitio: [dónde te pones x,z, y el bulto que se toca x,y,z]
 const SITIOS={Manolo:[10.1,1.5,10.1,1,.4],Lucas:[-3.5,3.1,-3.5,.8,2],Gertru:[-11.9,3.4,-10.6,1,1.9],'Agente Robles':[-17.2,3.3,-17.2,1,2.2],'Don Eusebio':[-8.6,2.6,-8.6,1,1.5],Valeria:[3.5,3.1,3.5,1,2],Abril:[5,1.2,5,1,.1],Rafa:[8.9,2.7,8.9,1,1.6],cosa:[0,3,0,.4,3],Kiko:[-5.9,2.85,-5.9,1,1.2],Pilar:[13.2,2.85,13.2,1,1.2],Ramirito:[20.3,2.85,20.3,1,1.2],Marta:[27.5,2.85,27.5,1,1.2],'Doña Encarna':[-12.2,3.3,-12.2,1,2.2],Kevin:[-14,3.3,-14,1,2.2],'Sra. Quiroga':[-15.8,3.3,-15.8,1,2.2],perro:[0,3,0,.4,3],Nuria:[18.4,.75,18.4,1,-.9],Olga:[22.2,.05,22.2,1,-1.75],Borja:[25.7,.05,25.7,1,-1.75],Fermín:[29.3,.05,29.3,1,-1.75],Salva:[-16.4,1.2,-16.4,1,-.9],Remedios:[6.2,3.2,6.2,1,2.2],Amparo:[-12.9,1.2,-12.9,1,.1],Dani:[-14.6,1.2,-14.6,1,.1],Iker:[-3.15,.05,-3.15,1,-1.75],Begoña:[3.15,.05,3.15,1,-1.75],Toni:[-8.6,.75,-8.6,1,-.9],Merche:[8.4,.75,8.4,1,-.9],'Don Ramiro':[5.35,-.45,5.35,1,-1.5],'Sr. Puchades':[-11.6,1.2,-11.6,1,.1],cafe:[-7.4,-3.3,-7.4,1.2,-4.15],impresora:[11.1,-3.05,11.1,.9,-3.95],servidor:[13.1,-3.25,13.1,1.2,-4.2],wc:[14.95,-1.5,14.95,1.2,-2.5],salida:[-13.2,-3.5,-13.2,1.2,-4.5],sitio:[.35,3.02,.35,.7,2.9]},SILLA=[.35,3.02];
 const MT={m:(()=>{const P=new Px(15,19);P.r(1,0,13,15,'#d8374a').r(0,1,15,13,'#d8374a').r(6,15,4,1,'#d8374a').r(7,16,2,1,'#d8374a').r(6,3,3,6,'#fff').r(6,10,3,2,'#fff');return P})(),c:(()=>{const P=new Px(13,10);for(let i=0;i<6;i++)P.r(1+i,1+i,11-2*i,1,'#ffcf70');return P})(),t:(()=>{const P=new Px(15,19);P.r(1,0,13,15,'#2f5fb8').r(0,1,15,13,'#2f5fb8').r(6,15,4,1,'#2f5fb8').r(7,16,2,1,'#2f5fb8').r(6,3,3,5,'#fff').r(3,7,9,1,'#fff').r(4,8,7,1,'#fff').r(5,9,5,1,'#fff').r(6,10,3,1,'#fff').r(7,11,1,1,'#fff');return P})()};
 const flecha={};for(const k in SITIOS){const[,,x,y,z]=SITIOS[k];flecha[k]={};for(const t in MT){const m=cartel(MT[t].borde(),x,0,z+.05,0);m.visible=false;m.userData.y=y+(k=='sitio'?1.5:'salida wc servidor cafe impresora'.includes(k)?1.6:1.62);flecha[k][t]=m}}
 // el haz de luz que sale del despacho
 const haz=(()=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(9),3));const m=new T.Mesh(g,new T.MeshBasicMaterial({color:'#e6dfc4',transparent:true,opacity:.5,depthWrite:false,side:T.DoubleSide}));m.visible=false;m.frustumCulled=false;S.add(m);return m})(),AN=.2,LA=11.5,OZ=-2.4;
 const perO=cartel(perro(0),0,.02,3);perO.visible=false;const coO=cartel((()=>{const P=new Px(16,18);P.r(3,9,6,6,'#c09a3e');return P})(),0,.02,3);coO.visible=false;const nadie=q=>q=='cosa'?!coO.visible:q=='perro'?!perO.visible:G[q]&&!G[q].m.visible&&q!='Don Ramiro'&&q!='Sr. Puchades';
 const enHaz=()=>{if(!bar||!haz.visible)return false;const p=G.Yo.m.position,a=Math.atan2(p.x,p.z-OZ);return Math.abs(a-bar.a)<AN&&Math.hypot(p.x,p.z-OZ)<LA};
 // por dónde se puede andar
 const MUROS=[[-7.35,-4.45,.9,2.55],[11.75,14.65,.9,2.55],[18.85,21.75,.9,2.55],[26.05,28.95,.9,2.55],[17,19.95,-3,.45],[20.6,23.65,-3,-.3],[24.3,27.15,-3,-.3],[27.4,31.5,-3,-.3],[-17.9,-14.9,-3,.75],[5.8,7.6,1.85,2.6],[4.8,5.4,2.7,3.1],[15.5,16.4,-3,-1.9],[15.3,18.2,.9,2.55],[22.45,25.35,.9,2.55],[28.95,31.85,.9,2.55],[-12.15,-11.1,-5,-3.85],[-12.1,-11.4,-5,-3.9],[-16.4,-14.8,-5,-3.6],[7.6,9.9,-5,-3.95],[9.6,10.3,-5,-3.5],[.95,1.55,-3,-1.9],[-5.75,-4.6,-5,-3.85],[-2.5,2.5,1.2,2.95],[-4.6,-1.75,-3,-.3],[1.75,4.6,-3,-.3],[-10.1,-7.1,-1.5,.45],[6.95,9.95,-1.5,.45],[-8.35,-6.45,-5,-3.7],[10.3,11.9,-5,-3.5],[12.5,13.7,-5,-3.8],[-4.6,7.6,-5,-2.45],[14,40,-5,-2.45],[-11.15,-10.85,-5,-2.55],[7.45,7.75,-5,-2.55],[-10.6,-9.5,2.2,3],[10.4,11.4,1.7,2.5]],CE=.35,NX=142,NZ=23,ax=i=>-18+i*CE,az=j=>-4.4+j*CE;
 const libreEn=(x,z)=>x>-18&&x<31.5&&z>-4.5&&z<3.5&&!MUROS.some(m=>x>m[0]&&x<m[1]&&z>m[2]&&z<m[3]);
 function camino(x0,z0,x1,z1){const ce=(x,z)=>{let b=-1,d=1e9;for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++)if(libreEn(ax(i),az(j))){const q=(ax(i)-x)**2+(az(j)-z)**2;if(q<d){d=q;b=j*NX+i}}return b},a=ce(x0,z0),b=ce(x1,z1),de=new Int32Array(NX*NZ).fill(-1),co=[b];de[b]=b;for(let h=0;h<co.length;h++){const c=co[h];if(c==a)break;const i=c%NX,j=c/NX|0;for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const I=i+u,J=j+v,n=J*NX+I;if(I<0||J<0||I>=NX||J>=NZ||de[n]>=0||!libreEn(ax(I),az(J))||(u&&v&&(!libreEn(ax(I),az(j))||!libreEn(ax(i),az(J)))))continue;de[n]=c;co.push(n)}}
  const r=[];if(de[a]<0)return r;for(let c=a,g=0;c!=b&&g++<999;){c=de[c];r.push([ax(c%NX),az(c/NX|0)])}return r}
 const recto=(a,b)=>{const d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(d/.1);for(let i=1;i<n;i++)if(!libreEn(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n))return false;return true};
 const va=(a,b)=>{const c=camino(...a,...b);if(c.length)c.pop();c.push(b);return alisa(a,c)};
 const alisa=(a,r)=>{const o=[];let i=-1,p=a;while(i<r.length-1){let j=r.length-1;while(j>i+1&&!recto(p,r[j]))j--;o.push(r[j]);p=r[j];i=j}return o};
 // vapor, motas de luz, emoticonos
 const vap=[].map(i=>{const P=new Px(3,3);P.r(0,1,3,1,'#fff').r(1,0,1,3,'#fff');const m=cartel(P,.08,1,2.3,0);m.material.transparent=true;m.material.alphaTest=0;m.userData.f=i/3;return m});
 const mot=(()=>{const g=new T.BufferGeometry(),v=[];for(let i=0;i<46;i++)v.push(-6+i*2.63%12,.3+i*.37%2.2,-2+i*.71%3);g.setAttribute('position',new T.Float32BufferAttribute(v,3));const p=new T.Points(g,new T.PointsMaterial({color:'#fff2c4',size:1,sizeAttenuation:false,transparent:true,opacity:.75}));S.add(p);return p})();
 const EMO={'!':P=>P.r(6,3,3,6,'#d8374a').r(6,10,3,2,'#d8374a'),'♥':P=>P.r(4,4,3,3,'#ee4f6a').r(8,4,3,3,'#ee4f6a').r(4,6,7,2,'#ee4f6a').r(5,8,5,1,'#ee4f6a').r(6,9,3,1,'#ee4f6a').r(7,10,1,1,'#ee4f6a').p(5,5,'#fff'),'x':P=>{for(let i=0;i<7;i++)P.r(3+i,3+i,2,1,'#33202f').r(10-i,3+i,2,1,'#33202f')},'.':P=>P.r(3,7,2,2,'#33202f').r(6,7,2,2,'#33202f').r(9,7,2,2,'#33202f')};
 const emo={};for(const k in EMO){const P=new Px(15,18);P.r(1,0,13,14,'#fff').r(0,1,15,12,'#fff').r(6,14,4,1,'#fff').r(7,15,2,1,'#fff');EMO[k](P);const m=cartel(P.borde(),-.95,1.5,.72,0);m.visible=false;emo[k]=m}
 let emoA=null,emoT=0;
 // noche, sustos y apagones: un filtro por encima, con el cerco duro de la lámpara
 const fil=new T.ShaderMaterial({uniforms:{n:{value:0},t:{value:new T.Vector3()},c:{value:new T.Vector2()},r:{value:1}},vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform float n,r;uniform vec3 t;uniform vec2 c;void main(){vec2 d=(gl_FragCoord.xy-c)/r;d.y*=1.25;float l=length(d);vec3 k=l<.62?vec3(1.,.94,.8):l<1.?mix(t,vec3(1.,.9,.74),.55):t;gl_FragColor=vec4(mix(vec3(1.),k,n),1.);}',transparent:true,depthTest:false,depthWrite:false,blending:T.CustomBlending,blendSrc:T.DstColorFactor,blendDst:T.ZeroFactor});
 {const q=new T.Mesh(new T.PlaneGeometry(2,2),fil);q.frustumCulled=false;q.renderOrder=900;S.add(q)}
 haz.renderOrder=950;for(const m of[...Object.values(emo),...Object.values(flecha).flatMap(Object.values)]){m.material.transparent=true;m.renderOrder=960}
 const c1=new T.Color(),mez=0;
 let noche=0,meta=0,base=-2.8,baseM=-2.8,cpu=41;
 function encua(){if(lugar||!libre)return;const c=document.body.className;if(enMesa()){const H=$('escena').clientHeight/cpu;baseM=Math.min(5.2-H,-G.Yo.m.position.z*.707+.35);return}baseM=/chatea/.test(c)?-2.5:Math.max(-6.2,-G.Yo.m.position.z*.707-$('escena').clientHeight/cpu*(/libre|curra/.test(c)&&!/opta/.test(c)?($('escena').clientHeight<400?.1:.2):.25))}
 let foco=0;function pinta(){const c=lugar>1,n=corte||(c?1:Math.max(noche,foco*.6));mNox.opacity=noche;mDia.color.set('#ffffff');solM.opacity=.26*(1-noche);mot.visible=false;
  const x=c?X0:-1.25,y=c?1.3:.9,z=c?1.2:2.4,u=fil.uniforms;u.n.value=n;u.t.value.set(...(corte?[.1,.11,.17]:c?[.56,.5,.55]:[.4,.44,.6]));u.c.value.set((x-red(camX)-lugar)*D+$('lienzo').width/2,((y-z)/K-base)*D);u.r.value=corte?.01:(c?5.2:2.7)*D}
 let listo=0;function mide(){const b=$('escena'),w=b.clientWidth,h=b.clientHeight;if(!w||!h)return;const dpr=devicePixelRatio||1,cu=enMesa()?Math.min(lugar?90:74,Math.max(34,h/(lugar?6.4:9.4))):Math.min(92,Math.max(36,w/10,Math.min(h/8.8,w/7.2))),p=Math.max(1,Math.round(cu*dpr/D)),rw=Math.ceil(w*dpr/p/2)*2,rh=Math.ceil(h*dpr/p/2)*2;cpu=p*D/dpr;
  const dl=$('dial');baseM=lugar?(document.body.classList.contains('casa')?-1.75:-2.2):-2.45;encua();if(quieto)base=baseM;
  R.setPixelRatio(1);if($('lienzo').width!=rw||$('lienzo').height!=rh)R.setSize(rw,rh,false);const s=$('lienzo').style;s.width=rw*p/dpr+'px';s.height=rh*p/dpr+'px';cam.left=-rw/D/2;cam.right=rw/D/2;cam.top=rh/D/2;cam.bottom=-rh/D/2;cam.updateProjectionMatrix();pos(rh);listo&&R.render(S,cam)}
 function pos(rh=$('lienzo').height){const p=G.Yo.m.position,si=libre&&!lugar,a=si?red(p.x)+firme(0,camX-p.x):red(camX),b=si?red(-p.z/K)+firme(1,base+p.z/K):red(base),cy=b+rh/D/2;cam.position.set(lugar+a,20/K+cy/K,20/K-cy/K);cam.rotation.set(-Math.PI/4,0,0)}
 const ro=new ResizeObserver(()=>{mide();midT()});ro.observe($('escena'));
 let antes=0,t=0,salto=0,act=null;const lad=[0,0];
 const toco=k=>{cerca=k;G.Yo.mira=k!='sitio';alLlegar&&alLlegar(k)};
 // hacia dónde mira: de lado salvo que suba o baje claramente; un paso completo cada 1,7 unidades
 const gira=(g,dx,dz)=>{const a=Math.abs(dx),b=Math.abs(dz)*.8,lado=g.vista>1?a>b*.6:a>b*1.2;g.vista=lado?(dx>0?2:3):dz<0?1:0},zanca=g=>((g.and/(g.vel>5?2.1:1.65)*8)|0)%8;
 // la distancia de la cámara al muñeco solo cambia cuando ya toca de verdad un píxel
 const fir=[0,0];function firme(i,v){v*=D;if(Math.abs(v-fir[i])>.85)fir[i]=Math.round(v);return fir[i]/D}
 // todo cae en píxeles enteros: muñecos y cámara se redondean juntos
 const red=v=>Math.round(v*D)/D,redZ=z=>red(z/K)*K;
 function dibuja(){const g=[];for(const n in G){const p=G[n].m.position;g.push([p,p.x,p.y,p.z]);p.x=red(p.x);p.y=red(p.y/K)*K;p.z=redZ(p.z)}pos();R.render(S,cam);for(const[p,x,y,z]of g)p.set(x,y,z)}
 let nF=0,uX=0,uB=0;function frame(ms){for(const n of['Kiko','Pilar','Ramirito','Marta'])G[n].m.visible=!!esta(n);const dt=Math.min(.05,(ms-antes)/1000||0);antes=ms;t+=dt;
  for(const n in G){const g=G[n],m=g.m;let f=8,e=n=='Yo'&&!lugar&&(!libre||g.mira||Math.hypot(m.position.x-.35,m.position.z-3.02)<.2)?1:0;
   if(g.ruta.length){m.position.y=0;let lar=0,u=m.position.x,v=m.position.z;for(const[x,z]of g.ruta){lar+=Math.hypot(x-u,z-v);u=x;v=z}
    const tope=n=='Yo'?(prisaR||tec.S?Math.min(6.6,3.6+lar*.4):3.2):Math.min(4.6,3+lar*.15);g.vel+=(tope-g.vel)*Math.min(1,dt*9);let q=g.vel*dt;g.and+=q;
    while(q>0&&g.ruta.length){const[x,z]=g.ruta[0],dx=x-m.position.x,dz=z-m.position.z,d=Math.hypot(dx,dz);if(d>.02)gira(g,dx,dz);
     if(d<=q){m.position.x=x;m.position.z=z;q-=d;g.ruta.shift();if(!g.ruta.length){g.vel=0;if(n=='Yo')prisaR=0;if(g.enCasa&&Math.abs(x)<13&&n!='Yo')m.position.y=.14;const c=g.fin;g.fin=null;c&&c();break}}
     else{m.position.x+=dx/d*q;m.position.z+=dz/d*q;q=0}}
    if(g.ruta.length){e=g.vista;f=zanca(g)}}
   else if(n=='Yo'&&g.anda){e=g.vista;f=zanca(g)}
   else if(g.tec>0){g.tec-=dt;f=9}else if(!quieto&&n!=act)f=((t*1.1+g.fase)|0)%2?8:9;
   if(n==act&&salto>0){salto-=dt;m.position.y=Math.abs(Math.sin(salto*14))*.45}else if(n==act&&!g.ruta.length)m.position.y=0;
   if(n=='Yo'&&!(salto>0)&&(g.ruta.length||g.anda))m.position.y=f%4>=2?K/D:0;
   if(f!=g.pf){if(f%4==0&&f<8&&m.visible&&g.pf<8)son.paso(n,m.position.x,lugar);g.pf=f}const q=g.t[e][f];if(m.material.map!==q)m.material.map=q}
  if(!quieto){for(const m of vap){const f=(t*.45+m.userData.f)%1;m.position.y=1.15+f*.9;m.position.x=.08+Math.sin(f*7)*.05;m.material.opacity=.6*(1-f)}const a=mot.geometry.attributes.position;for(let i=0;i<a.count;i++)a.setY(i,.3+((a.getY(i)-.3+dt*.06)%2.2));a.needsUpdate=true}
  if(emoA){emoT-=dt;emoA.position.y=1.5+(quieto?0:Math.abs(Math.sin(t*6))*.12);if(emoT<=0){emoA.visible=false;emoA=null}}
  {const q=can[quieto?1:(t*5|0)%2];if(perO.material.map!==q)perO.material.map=q;if(per.material.map!==q){per.material.map=q;per.customDepthMaterial.map=q}}
  {const o=perF=='mira'?.14:perF=='aviso'?(quieto||(t*9|0)%2?.82:.94):1;perY+=(o-perY)*Math.min(1,dt*14);if(quieto)perY=o;per2.scale.y=perY}
  for(const k in flecha)for(const y in flecha[k]){const f=flecha[k][y];f.visible=!!libre&&marc[k]==y&&act!=k;f.position.y=f.userData.y+(quieto?0:Math.round(Math.sin(t*5)*2)/24)}
  foco+=((perF?(perF=='mira'?.75:.4):0)-foco)*Math.min(1,dt*5);
  if(bar){bar.t+=dt*1000;const f=bar.t/bar.d;if(f>=1){bar=null;haz.visible=false}else{bar.a=(f*2.7-1.35)*bar.s;const q=haz.geometry.attributes.position,c=a=>[Math.sin(a)*LA,Math.cos(a)*LA+OZ];const[x1,z1]=c(bar.a-AN),[x2,z2]=c(bar.a+AN);q.setXYZ(0,0,.035,OZ);q.setXYZ(1,x1,.035,z1);q.setXYZ(2,x2,.035,z2);q.needsUpdate=true;haz.visible=true;haz.material.opacity=.5}}
  if(libre){const y=G.Yo,p=y.m.position,u=(tec.R||0)-(tec.L||0)||jx,v=(tec.D||0)-(tec.U||0)||jy,fu=Math.min(1,Math.hypot(u,v));if((u||v)&&libre==2&&fase=='libre'&&!fijo){if(!y.anda){y.anda=1;alLlegar&&alLlegar('nada')}y.mira=0;y.ruta=[];y.fin=null;ft=(jx||jy)&&fu>.95?ft+dt:0;y.vel+=((tec.S||ft>.7?5.4:3.2*Math.max(.45,fu))-y.vel)*Math.min(1,dt*(tec.S||ft>.7?6:9));const q=y.vel*dt/Math.hypot(u,v);y.and+=y.vel*dt;gira(y,u,v);if(libreEn(p.x+u*q,p.z))p.x+=u*q;if(libreEn(p.x,p.z+v*q))p.z+=v*q;if(cerca&&Math.hypot(p.x-SITIOS[cerca][0],p.z-SITIOS[cerca][1])>.95)cerca=''}
   else if(y.anda){y.anda=0;y.vel=0;cerca=''}
   const bw=$('escena').clientWidth/2/cpu+.2;let i=0,d=0;for(const k in marc)if(marc[k]!='c'){const q=SITIOS[k][2]-camX;if(q<-bw)i=1;if(q>bw)d=1}if(i!=lad[0]){lad[0]=i;$('izq').hidden=!i}if(d!=lad[1]){lad[1]=d;$('der').hidden=!d}}
  {const hw=$('escena').clientWidth/2/cpu,o=libre?Math.max(Math.max(-15,hw-23.6),Math.min(Math.min(27.8,37.6-hw),G.Yo.m.position.x-.2)):0;if(Math.abs(o-camX)>.01){camX=quieto?o:camX+(o-camX)*Math.min(1,dt*5);pos()}}
  if(libre==2){const p=G.Yo.m.position;let k='',d=1;if(!G.Yo.ruta.length)for(const q in SITIOS){if(nadie(q))continue;const[a,c,x,,z]=SITIOS[q];let w=Math.min(Math.hypot(p.x-a,p.z-c)/1.25,Math.hypot(p.x-x,p.z-z)/1.75);if(marc[q])w-=.25;if(w<d){d=w;k=q}}if(k!=ladoK){ladoK=k;alLado(k)}
   if(k&&!$('cerca').hidden){const[,,x,y,z]=SITIOS[k],c=$('cerca'),W=$('escena').clientWidth,H=$('escena').clientHeight,u=Math.round(Math.max(6,Math.min(W-c.offsetWidth-6,(x-camX)*cpu+W/2-c.offsetWidth/2))),v=Math.round(Math.max(60,Math.min(H-(enMesa()?88:44),H-((y-z)/K-.75-base)*cpu)));c.style.translate=u+'px '+v+'px'}}
  encua();
  chiv.visible=quieto||(t*2|0)%2==0;
  if(Math.abs(baseM-base)>.01){base+=(baseM-base)*Math.min(1,dt*7);pos()}
  if(Math.abs(meta-noche)>.001)noche+=(meta-noche)*Math.min(1,dt*1.5);const bc=document.body.classList,tap=bc.contains('mini')||bc.contains('mira')&&!enMesa()||$('escena').classList.contains('cara')&&$('cara').offsetParent&&!emoA;if(tap)return;const qu=!bar&&!emoA&&salto<=0&&Math.abs(camX-uX)<.004&&Math.abs(base-uB)<.004&&Math.abs(meta-noche)<.01&&!G.Yo.anda&&!Object.values(G).some(g=>g.ruta.length);uX=camX;uB=base;if(qu&&++nF%4)return;pinta();dibuja()}
 R.setAnimationLoop(frame);mide();listo=1;
 if(PRUEBAS)window.__esc={frame,R,G,sitios:()=>SITIOS,mundo:()=>{const p=G.Yo.m.position;return[+p.x.toFixed(2),+p.z.toFixed(2)]},yo:()=>[(red(G.Yo.m.position.x)-cam.position.x)*D,G.Yo.vista],para:()=>R.setAnimationLoop(null)};
 const pon=(n,r,f)=>{const g=G[n];if(quieto){const u=r[r.length-1];if(u)g.m.position.set(u[0],0,u[1]);f&&f();return}if(!g.ruta.length)g.vel=0;g.ruta=r;g.fin=f};
 const VUELTA=['Iker','Begoña','Toni','Merche','Nuria','Olga','Borja','Fermín','Kiko','Pilar','Ramirito','Marta','Sonia','Lorena','Jaime'],
  DEST=[[-7.4,-3.3,'cafe'],[-6.3,-3.4,'cafe'],[-9.2,-3.1,'cafe'],[11.1,-3.05,'imp'],[9.2,-3.2,'imp'],[14.95,-1.65,'wc'],[-2.95,2.35,'tu'],[2.95,2.35,'tu']];
 let fuera=null;const boc=(()=>{const P=new Px(22,13);P.r(1,0,20,10,'#f1ebd3').r(0,1,22,8,'#f1ebd3').r(4,10,4,2,'#f1ebd3').r(4,12,2,1,'#f1ebd3');for(const x of[6,10,14])P.r(x,4,2,2,N1);const m=cartel(P,0,2.6,0,0);S.remove(m);m.visible=false;return m})();
 function vuelta(){if(fuera||libre!=2||quieto||corte)return;const c=VUELTA.filter(n=>G[n]&&G[n].casa&&G[n].m.visible&&!marc[n]&&n!=act&&!G[n].ruta.length&&Math.abs(G[n].m.position.x-G[n].casa[0])<.05);if(!c.length)return;
  const n=c[Math.random()*c.length|0],g=G[n],[hx,hz]=g.casa,lejos=DEST.filter(d=>Math.abs(d[0]-hx)<16),d=lejos[Math.random()*lejos.length|0];if(!d)return;fuera=n;
  const vuelve=()=>{boc.visible=false;g.m.remove(boc);pon(n,va([g.m.position.x,g.m.position.z],[hx,hz]),()=>{g.m.position.set(hx,.14,hz);fuera=null})};
  pon(n,va([hx,hz],[d[0],d[1]]),()=>{if(d[2]=='tu'||Math.random()<.5){g.m.add(boc);boc.position.set(0,2.62,.02);boc.visible=true}setTimeout(vuelve,3500+Math.random()*3000)})}
 return{vuelta,mide,donde:()=>G.Yo.m.position.x,perroX:()=>perO.position.x,
  gesto(k){const p=(G[act]||G.Yo).m.position;if(emoA)emoA.visible=false;emoA=emo[k];if(emoA){emoA.position.x=p.x-.95;emoA.position.z=p.z;emoA.visible=true;emoT=2.2}if(k=='!'&&!quieto)salto=.67},
  habla(n){act=n},enHaz,tecleo(){G.Yo.tec=.07},
  fuera:n=>G[n].m.visible,
  // Ramiro y Puchades entran y salen; v=2: Ramiro te corta el paso en el ascensor
  sale(n,v){if(!VAN.split(',').includes(n))return;const g=G[n],R=n=='Don Ramiro',p=g.m.position;if(R&&busto)busto.visible=!v;if(v){g.m.visible=true;p.set(v==2?-9.9:R?5.35:-13.2,0,v==2?.6:R?-2.3:-4.25);pon(n,v==2?[[-12,-1.3]]:R?[[SITIOS[n][2],SITIOS[n][4]]]:va([p.x,p.z],[SITIOS[n][2],SITIOS[n][4]]))}else{pon(n,R?[[5.35,-2.3]]:va([p.x,p.z],[-13.2,-4.25]),()=>g.m.visible=false)}},
  marcas(m){marc=m},barre(ms){if(!ms){bar=null;haz.visible=false;return}bar={t:0,d:ms,s:Math.random()<.5?1:-1,a:0}},
  libre(v,f){act=null;if(emoA){emoA.visible=false;emoA=null}const y=G.Yo;if(!v){libre=0;marc={};bar=null;haz.visible=false;$('izq').hidden=$('der').hidden=true;lad[0]=lad[1]=0;for(const n of['Kiko','Pilar','Ramirito','Marta'])if(G[n].m.visible!=esta(n))G[n].m.visible=esta(n);for(const n of['Don Ramiro','Sr. Puchades','Amparo','Dani','Doña Encarna','Kevin','Sra. Quiroga','Manolo','Lucas','Gertru','Agente Robles','Don Eusebio','Valeria','Abril','Rafa']){G[n].ruta=[];G[n].m.visible=false}if(busto)busto.visible=true;return}for(const n of['Kiko','Pilar','Ramirito','Marta'])G[n].m.visible=esta(n);if(!libre){cerca='sitio';y.mira=0}libre=2;alLlegar=f},
  ir(k){const y=G.Yo,p=y.m.position,o=[SITIOS[k][0],SITIOS[k][1]],c=camino(p.x,p.z,...o);y.mira=0;alLlegar&&alLlegar('nada');if(Math.hypot(p.x-o[0],p.z-o[1])<.5){return toco(k)}cerca='';act=null;c.push(o);pon('Yo',alisa([p.x,p.z],c),()=>toco(k))},
  alto(){const y=G.Yo;y.ruta=[];y.fin=null;y.vel=0;y.anda=0},cosa(x,z,f){coO.visible=x!=null;if(x==null)return;const P=new Px(16,18);f(P);coO.material.map=tx(P.borde());coO.material.needsUpdate=true;coO.position.set(x,.02,z);const u=x+(x<0?.5:-.5);SITIOS.cosa=[u,Math.min(3.35,z),x,.3,z]},perro(x,z){perO.visible=x!=null;if(x==null)return;perO.position.set(x,.02,z);const l=[x+(x<0?1.1:-1.1),Math.min(3.35,z+.1)];SITIOS.perro=[l[0],l[1],x,.4,z];for(const k in flecha.perro){const f=flecha.perro[k];f.position.x=x;f.position.z=z+.05;f.userData.y=1.1}},
  apagon(v){corte=v?1:0;$('escena').classList.toggle('corte',!!v)},
  persiana(f){perF=f},
  emo(k){if(emoA)emoA.visible=false;emoA=emo[k];emoA.visible=true;emoA.position.x=G.Yo.m.position.x-.95;emoA.position.z=G.Yo.m.position.z;emoT=2},
  toca(px,py,arr){if(libre!=2)return;{const a=performance.now();prisaR=tec.S||a-ultT<380?1:0;ultT=a}const b=$('escena'),x=camX+(px-b.clientWidth/2)/cpu,v=base+(b.clientHeight-py)/cpu,z=-v*K;let k=null,d=1;if(!arr)for(const q in SITIOS){if(nadie(q))continue;const[a,c,bx,by,bz]=SITIOS[q],w=Math.min(Math.hypot(x-bx,(v-(by-bz)/K)*.8),Math.hypot(x-a,v+c/K)*1.5);if(w<d){d=w;k=q}}
   if(k)return this.ir(k);const y=G.Yo,p=y.m.position,c=camino(p.x,p.z,x,Math.max(-2,Math.min(3.4,z)));y.mira=0;act=null;cerca='';if(!arr)alLlegar&&alLlegar('nada');if(c.length>1)c.shift();if(c.length)pon('Yo',alisa([p.x,p.z],c))},
  tecla(k,on){const d={Shift:'S',ArrowLeft:'L',a:'L',ArrowRight:'R',d:'R',ArrowUp:'U',w:'U',ArrowDown:'D',s:'D'}[k.length==1?k.toLowerCase():k];if(d)tec[d]=on},palanca(x,y,todo){jx=x;jy=y;if(todo)for(const k in tec)tec[k]=0},
  casa(v){lugar=v?X0:0;const y=G.Yo;y.ruta=[];libre=0;camX=0;y.mira=0;y.enCasa=!!v;if(v){y.m.position.set(X0+6,0,1.5);pon('Yo',[[X0+2.25,1.5]])}else y.m.position.set(.35,0,3.02);mide()},
  luz(m,ya){ponReloj(m%720);meta=Math.max(0,Math.min(1,(m-990)/150));if(quieto||ya)noche=meta}};
})();

/* ═════════ MÓVIL ═════════ */
let app='contrato',visto=new Set,avisoT=0,caida=0;
const toca=k=>s.sem>0||(APPS[k].desde||0)<=s.d*10+s.i;
const items=k=>k=='cuaderno'?[]:[...(k=='contrato'?NORMA.map((n,i)=>[n.id,'Norma de hoy'+(NORMA.length>1?` ${i+1}`:''),n.t]):[]),...APPS[k].l.filter(l=>{const n=APPS_N[k],[d,i,p]=l.slice(n);return s.sem?p||s.sem==1&&k=='tickets'&&d==s.d:d==s.d?i<=s.i:p&&d<s.d}),...(k=='tickets'?TKS:s.sem&&dia()[k]||[])];
const APPS_N={contrato:3,correo:5,charla:5,cliente:3,agenda:5,tickets:4};
const ev=(k,c,h,st='')=>`<button class="ev ${c}" data-d="${k}" aria-pressed="false" ${st?`style="${st}"`:''}>${h}</button>`;
const VISTA={
 contrato:l=>`<div class="doc">${l.map(([k,a,b])=>ev(k,a[0]=='N'&&a[2]=='r'?'norma'+(k[0]=='h'&&k[1]=='o'?' hoy':''):'',`<small>${a}</small><span>${b}</span>`)).join('')}</div>`,
 correo:l=>caida?`<div class="crash"><b>${caida==2?'Outluk está cerrado':'Outluk no responde'}</b><p>${caida==2?'Qué paz.':'El aviso de error también ha fallado.'} Mientras siga así no entra ningún correo. Mañana entrarán todos juntos.</p><div class="prog"><i id="pro"></i></div><button class="boton" id="reini">Abrir Outluk (15 min)</button></div>`:`<div class="mail">${fase=='manana'?'':hoyC.map((c,i)=>cor.has(i)?ev('z'+i,'',`<span>${c[1][0]}</span><b>${c[1]}</b><time>${hhmm(c[0])}</time><p>${c[4]}</p>`,'--k:#5f5a4c'):'').reverse().join('')}${l.map(([k,q,h,t,c])=>ev(k,'',`<span>${q[0]}</span><b>${q}</b><time>${h}</time><p>${t}</p>`,'--k:'+c)).join('')}</div>`,
 charla:l=>`<div class="chat">${l.map(([k,q,h,t,c])=>ev(k,q=='yo'?'yo':'',(q=='yo'?'':`<b>${q}</b>`)+t+`<time>${h}</time>`,'--k:'+c)).join('')}</div>`,
 agenda:l=>`<div class="age">${l.map(([k,d,n,t,c])=>ev(k,'',`<span>${d}<b>${n}</b></span>${t}`,'--k:'+c)).join('')}</div>`,
 cliente:l=>`<div class="cli">${l.map(([k,m,t])=>ev(k,'',`<canvas data-m="${m}"></canvas><span>${t}</span>`)).join('')}</div>`,
 tickets:l=>`<div class="tic">${l.map(([k,n,t,e])=>ev(k,'',`<b>${n}</b><span>${t}</span><em class="${e[0]}">${e}</em>`)).join('')}</div>`
};
function pilaPx(v){const P=new Px(11,6),c=v>20?'#8fdcb4':'#ff5a64';P.r(0,0,10,6,'#fff').r(1,1,8,4,'#2b1f3a').r(10,2,1,2,'#fff').r(1,1,Math.max(1,Math.round(v/100*8)),4,c);const g=$('pila').getContext('2d');g.clearRect(0,0,11,6);P.pinta($('pila'));$('bat').textContent=v+' %'}
/* ═════════ EL MÓVIL, EN TRES PESTAÑAS ═════════ */
const GRUPO=[['contrato','Normas',['contrato','cliente']],['tickets','Tickets',['tickets','agenda']],['correo','Mensajes',['correo','charla']]],grupoDe=a=>GRUPO.find(g=>g[2].includes(a));
const ORDEN=k=>k.startsWith('hoy')?-1:['n1','nohace','hace','puesto','horario','comida','n2','n3','n4'].indexOf(k);
const CABE={cliente:'Lo que pagó Puchades',agenda:'Agenda',correo:'Correo',charla:'Chat'};
function pinMovil(abajo=1){const g=grupoDe(app),vivas=g?g[2].filter(a=>toca(a)&&(a=='correo'||items(a).length)):[];if(g)for(const a of vivas)if(!(a=='correo'&&caida))items(a).forEach(x=>visto.add(x[0]));
 const pf=app!='cuaderno'&&g[0]=='tickets'?prog().filter(p=>p.d>nDia()):[],cuerpoM=g?vivas.map(a=>{const v=VISTA[a](a=='contrato'?[...items(a)].sort((x,y)=>ORDEN(x[0])-ORDEN(y[0])):items(a));return(CABE[a]&&(vivas.length>1||a!=g[0])?`<h4 data-sec="${a}">${CABE[a]}${a=='correo'&&!caida&&fase!='manana'?'<button id="cierrao">Cerrar Outluk</button>':''}</h4>`:'')+v}).join('')+(pf.length?`<h4>Tus encargos con fecha</h4><div class="age">${pf.map(p=>`<div class="ev" style="--k:#a23732"><span>${DC3[p.d%5]}<b>${p.h}/${p.n}</b></span>${p.t}</div>`).join('')}</div>`:'')+(!vivas.length&&!pf.length?'<p class="na">Nada por aquí todavía.</p>':''):VISTA.cuaderno();
 const antes=$('app').querySelector('.cont'),sc=antes&&antes.dataset.g==(g?g[0]:app)?antes.scrollTop:0;
 $('app').innerHTML=`<div class="cab" style="--c:${APPS[g?g[0]:app].c}">${g?g[1]:'Cuaderno'}</div><div class="cont" data-g="${g?g[0]:app}">${cuerpoM}</div><nav class="dock">${GRUPO.map(([k,n,l])=>{const nu=l.reduce((a,q)=>a+(toca(q)?items(q).filter(x=>!visto.has(x[0])).length:0),0),x=k=='correo'&&caida;return`<button data-t="${k}" aria-selected="${g&&g[0]==k}"><canvas data-i="${k=='correo'?'charla':k}"></canvas><span>${n}</span>${x?'<span class="globito x">!</span>':nu>0&&!(g&&g[0]==k)?`<span class="globito">${nu}</span>`:''}</button>`}).join('')}</nav><div id="pie"><button data-sel="no" class="sn" aria-label="No me toca"><canvas data-m="no"></canvas>No me toca</button><button id="guarda">Cerrar</button><button data-sel="si" class="ss" aria-label="Me pongo"><canvas data-m="si"></canvas>Me pongo</button></div>`;
 asoma();dibIcos();$('app').querySelector('.cont').scrollTop=sc;marca()}
/* los dibujos pequeños se calculan una vez y luego se copian */
const COPIA={};
const copiaDe=(k,f)=>COPIA[k]||(COPIA[k]=(()=>{const c=document.createElement('canvas');f(c);return c})());
const estampa=(c,k,f)=>{if(c.dataset.ya==k)return;const o=copiaDe(k,f);c.width=o.width;c.height=o.height;c.getContext('2d').drawImage(o,0,0);c.dataset.ya=k};
function dibIcos(){document.querySelectorAll('canvas[data-i]').forEach(c=>estampa(c,'i'+c.dataset.i,o=>ico(c.dataset.i,o)));document.querySelectorAll('canvas[data-m]').forEach(c=>estampa(c,'m'+c.dataset.m,o=>marcaIco(c.dataset.m,o)));document.querySelectorAll('canvas[data-q]').forEach(c=>{const q=c.dataset.q,g=c.dataset.g||'n';estampa(c,'q'+q+g,o=>{o.width=o.height=70;const x=o.getContext('2d');x.fillStyle='#474d38';x.fillRect(0,0,70,70);retrato(q,g,0).pinta(o,-5,-12)})})}
$('movil').addEventListener('click',e=>{const b=e.target.closest('[data-sel]');if(!b||fase!='caso')return;e.stopPropagation();sella(b.dataset.sel=='si')});
const tiembla=()=>{son.vibra();const m=$('movil').classList;m.remove('vibra');void $('movil').offsetWidth;m.add('vibra')};
const enPc=()=>innerWidth>759;
const mira=v=>{if(enMesa()||enPc()&&fase!='libre')return;document.body.classList.toggle('mira',!!v);if(!v)esc.mide()};
function asoma(){$('punto').hidden=!Object.keys(APPS).some(k=>toca(k)&&items(k).some(x=>!visto.has(x[0])))}
function aviso(a){if(a&&!enPc()){asoma();const c=$('asoma').classList;c.remove('vibra');void $('asoma').offsetWidth;c.add('vibra');return son.vibra()}document.querySelector('.aviso')?.remove();if(!a)return;const b=document.createElement('button');b.className='aviso';b.innerHTML=`<canvas data-i="${a[0]}"></canvas><span><b>${a[1]}</b>${a[2]}</span>`;b.dataset.t=a[0];document.querySelector('.pant').append(b);dibIcos();tiembla();clearTimeout(avisoT);avisoT=setTimeout(()=>b.remove(),4200)}
const tarj=(i,q,t)=>`<div class="av"><canvas data-i="${i}"></canvas><span><b>${q}</b>${t}</span></div>`;
function bloqueo(h,f,dentro,n){aviso();destapa();modo('grande');$('app').innerHTML=`<div class="bloq" style="background-image:url(${FON[n]})"><p class="h">${h}</p><p class="f">${f}</p><div class="abajo">${dentro}</div></div>`;dibIcos();esc.mide()}
const modo=m=>{document.body.className=m;recoloca()},recoloca=()=>{if(agarre){agarre.b.classList.remove('cogido');agarre=null}for(const e of[$('pet'),$('movil'),$('plan')]){const q=sitioDe().get(e);e.style.translate=q&&(q[0]||q[1])?`${q[0]}px ${q[1]}px`:''}};
function tapa(h,c=''){destapa();const d=document.createElement('div');d.className='tapa '+c;d.innerHTML=h;document.querySelector('.pant').append(d);dibIcos();return d}
const destapa=()=>document.querySelector('.tapa')?.remove();

/* ═════════ SUCESOS AL AZAR ═════════ */
let sucT=[],hoySuc=new Set;
const luego=(f,m)=>sucT.push(setTimeout(f,m));
function limpia(){$('pet').classList.remove('vuela');sucT.forEach(clearTimeout);sucT=[];destapa();document.querySelectorAll('.folio').forEach(f=>f.remove());$('mesa').classList.remove('oscuro');$('escena').classList.remove('alarma');esc.apagon(0)}
const gasta=m=>{sobra(m);hud()};
const SUCESOS={
 outluk(){caida=1;nota('Outluk se ha cerrado. Hoy no entran más correos. Mañana entrarán todos.','pista');aviso(['correo','Outluk','Outluk ha dejado de funcionar']);son.mal();if(app=='correo')pinMovil();else{const b=document.querySelector('.dock [data-t=correo]');b&&(b.querySelector('.globito')?.remove(),b.insertAdjacentHTML('beforeend','<span class="globito x">!</span>'))}},
 actualiza(){tiembla();const d=tapa('<b class="gr">Actualizando</b><b class="num">0 %</b><div class="prog"><i></i></div><p>No apagues el móvil. No lo mires. No respires.</p>','negra');let v=0;const t=()=>{v=Math.min(100,v+(v>80?3:9));d.querySelector('.num').textContent=v+' %';d.querySelector('i').style.width=v+'%';if(v<100)luego(t,quieto?60:380);else luego(()=>{destapa();nota('Móvil actualizado. Ahora es igual, pero más lento.','pista')},500)};luego(t,300)},
 apagon(){son.apaga();esc.apagon(1);$('mesa').classList.add('oscuro');nota('Se ha ido la luz. Ramiro busca el interruptor.','pista');luego(()=>{esc.apagon(0);$('mesa').classList.remove('oscuro');son.enciende();nota('Ha vuelto la luz. Era la cafetera.','pista')},7000)},
 llamada(){const m=Math.random()<.5;son.tono();tiembla();
  tapa(`<canvas data-i="charla"></canvas><b class="gr">${m?'Mamá':'Número oculto'}</b><p>${m?'Llamando (tercera vez)':'Llamando justo ahora'}</p><div class="dos"><button class="boton r" data-ll="no">Colgar</button><button class="boton v" data-ll="${m?'mama':'spam'}">Coger</button></div>`,'negra')},
 folios(){son.impresora(1.1,.2,'fx',5);nota('¡La impresora! Imprime sola. Quita los folios.','ko');for(let i=0;i<7;i++)luego(()=>{const f=document.createElement('button');f.className='folio';f.style.cssText=`left:${4+Math.random()*50}%;top:${24+Math.random()*28}%;--r:${Math.random()*30-15}deg`;f.innerHTML='<i></i><i></i><i></i><i></i>';f.setAttribute('aria-label','Quitar folio');f.onclick=e=>{e.stopPropagation();f.remove();son.papel(1.6);if(!document.querySelector('.folio'))nota('Cuarenta copias de un recibo de pádel.','pista')};document.body.append(f);son.papel()},i*160)},
 simulacro(){son.silbato();$('escena').classList.add('alarma');for(let i=0;i<6;i++)luego(()=>pip(i%2?620:820,.28,'square',.05),i*320);tiembla();tapa(`<b class="gr">Simulacro de incendio</b><p>Merche tiene un chaleco y un silbato.</p><div class="dos"><button class="boton b" data-ll="loco">Disimulo (−5 €)</button><button class="boton" data-ll="baja">Bajo (10 min)</button></div>`,'roja')}
};
function suceso(k){if(fase!='caso'||document.querySelector('.tapa'))return;hoySuc.add(k);if(k=='llamada'||k=='simulacro')mira(1);if(k=='folios')mira(0);SUCESOS[k]()}
function sortea(c){const k=c.fijo||(hoySuc.size<pl('sucesos')&&Math.random()<.35+s.sem*.08?(l=>l[Math.random()*l.length|0])(Object.keys(SUCESOS).filter(x=>!hoySuc.has(x))):0);if(k)luego(()=>suceso(k),c.fijo?1800:2500+Math.random()*4500)}
function contesta(k){destapa();mira(0);$('escena').classList.remove('alarma');
 if(k=='mama'){gasta(5);dinero(5);nota('«¿Has comido? ¿Con pan?» 5 minutos. Te ha hecho un Bizum de 5 €.','pista')}
 else if(k=='spam'){gasta(10);nota('Era una encuesta sobre tu colchón. Pierdes 10 minutos.','ko')}
 else if(k=='loco'){dinero(-5);nota('Merche te ha visto. Multa de 5 €.','ko')}
 else if(k=='baja'){gasta(10);nota('Diez minutos en la acera. Toni ha traído una nube para asar.','pista')}
 else nota('Has colgado. Volverán a llamar.','pista')}
function reinicia(b){b.disabled=true;b.textContent='Reiniciando…';let v=0;const t=()=>{const p=$('pro');if(p)p.style.width=v+'%';if(v<99){v=Math.min(99,v+11);luego(t,quieto?20:230)}else luego(()=>{caida=0;gasta(15);const n=s.hoyg.length;s.hoyg.forEach(mete);s.hoyg=[];if(fase=='libre')objetivo();if(app=='correo')pinMovil();nota(n?`Outluk ha vuelto. Con ${n==1?'un encargo':n+' encargos'} para ti.`:'Outluk ha vuelto. Nadie sabe por qué.','pista');son.pilla()},quieto?60:1300)};t()}

/* ═════════ JUEGO ═════════ */
const limpio=()=>({sem:0,hechos:0,hi:0,vp:0,lk:0,mar:[],rv:[],col:[],li:[],nv:[],racha:0,lis:[],guar:[],hoyg:[],mil:0,quej:[],am:{Toni:0,Iker:0,Begoña:0,Merche:0,Nuria:0,Fermín:0,Olga:0,Salva:0,Remedios:0,Pilar:0,Kiko:0,Marta:0},fl:{},tuper:0,cub:-1,azar:[],vera:{on:0,cv:0,no:0,soplo:0,ent:0,si:0},suel:0,d:0,i:0,hora:540,sale:1080,din:DINERO.ahorros,antes:DINERO.ahorros,pri:0,des:0,ext:0,otros:0,fam:{Lola:3,Vega:3,Croqueta:3},frio:0,res:0,alq:0,quedadas:0,pilla:0,cola:0,on:0,fin:0,mom:'dia',ayer:[]});
let s=limpio(),fase='intro',caso=null,sel={p:null,d:null},prueba=false,seg=0,salta=null,habT=0,texto='';
const CLAVE='tienes-un-minuto-semana',guarda=()=>{try{localStorage.setItem(CLAVE,JSON.stringify(s))}catch(e){}},lee=()=>{try{const g=JSON.parse(localStorage.getItem(CLAVE));return g&&g.fam&&(g.d>0||g.sem>0)&&!g.fin?g:null}catch(e){return null}},olvida=()=>{try{localStorage.removeItem(CLAVE)}catch(e){}};
const late=e=>{e.classList.remove('golpe');void e.offsetWidth;e.classList.add('golpe')};
const sobra=m=>{s.hora=Math.max(540,s.hora+m);if(m)late($('sale'))};
const dinero=(n,k='otros')=>{s.din+=n;s[k]+=n;late($('euros'));n>0?son.caja(n):n<0&&son.pierde()};
function hud(){cuerpo();$('reloj').textContent=hhmm(s.hora|0);$('sale').lastElementChild.textContent=hhmm(s.hora|0);$('sale').classList.toggle('mal',s.hora>=1080);$('euros').lastElementChild.textContent=s.din+' €';$('euros').classList.toggle('mal',s.din<0);$('escena').classList.toggle('noche',s.hora>1035);pilaPx(Math.max(2,Math.round(96-(s.hora-540)/540*82)))}
function nota(t,c=''){const n=$('nota');n.hidden=!t;$('mesa').classList.toggle('con',!!t);if(t){n.textContent=t;n.className=c;void n.offsetWidth;n.classList.add('sube')}esc.mide()}
const TONO={Toni:430,'Don Ramiro':150,Begoña:360,Iker:210,Merche:400,'Sr. Puchades':120,Lola:330,Vega:620,Croqueta:240};
function habla(q,t,g='n'){const nue=$('dial').hidden;$('dial').hidden=false;if(nue)late($('dial'));
 ventanilla(fase=='casa'?'':q);$('quien').innerHTML=q+`<small>${ROL[q]}</small>`;clearInterval(habT);const d=$('dice');let i=0;
 const pon=()=>{d.textContent=t.slice(0,i);const r=document.createElement('i');r.textContent=t.slice(i);d.append(r)};
 if(quieto){d.textContent=t;cara(q,g,0);balbuceo(q,t)}else{pon();cara(q,g,1);calla();const hab=ac&&voz?bocaS=sal(1,0,.1):null;habT=setInterval(()=>{i+=2;pon();cara(q,g,(i>>2)%2);if(i%4==0&&/[a-záéíóúñü]/i.test(t.slice(i-2,i+2)))q=='Croqueta'?i%24==4&&son.ladra(.8):silaba(tonoDe(q)*(1+(i*7%5)/24),.085,.26,0,hab,GENTE[q]?.ella);if(i>=t.length){clearInterval(habT);cara(q,g,0)}},38)}
 esc.mide()}
const fila=(k,l,v)=>`<button class="l ev" data-p="${k}" aria-pressed="false"><small>${l}</small><span>${v}</span></button>`;
function mesaHoja(c){const P=$('posit'),N=$('normas');if(!P||!N)return;const t=x=>String(x??'').replace(/<[^>]*>/g,'');P.innerHTML=`<b>${t(c.pide)}</b><em>${t(c.plazo)}</em><small>— ${t(c.q).split(' ').pop()[0]||''}.</small>`;
 let l=[];try{l=items('contrato').filter(([k,a])=>/^Norma|^No haces|^Comida/.test(a))}catch(e){}N.innerHTML='<h3>Normas de hoy</h3>'+l.slice(0,5).map(([k,a,b])=>`<p class="${/hoy/.test(a)?'hoy':''}">${t(b)}</p>`).join('')}
function pinPet(){const c=caso,p=$('pet');p.className='';if(!c){p.innerHTML='<h2><span>Tu mesa</span></h2><div class="vacio">Viene alguien…</div>';return}void p.offsetWidth;p.classList.add('entra');
 p.innerHTML=`<h2><canvas data-q="${c.q}"></canvas><span>${c.q}<small>${ROL[c.q]}</small></span></h2>`+fila('pide','Pide',c.pide+(c.len&&NORMA.length?marcaLen(c.len):''))+fila('plazo',c.ex?'Hasta':'Para',c.plazo)+fila('segun',c.ex||c.fav?'Paga':'Según',c.segun);dibIcos();mesaHoja(c)}
const sellos=(a,b,c='')=>{$('bsi').querySelector('span').textContent=a;$('bno').querySelector('span').textContent=b;$('subsi').textContent=c;$('subsi').hidden=!c};
/* los tres sellos de la mesa */
(()=>{const s=(id,c,d,e,f)=>{const P=new Cu(34,28),cv=document.createElement('canvas');cv.width=34;cv.height=28;P.f([[13,1],[21,1],[23,4],[21,8],[13,8],[11,4]],'#2e2a2c').f([[17,1],[21,1],[23,4],[21,8],[17,8]],'#1f1c1d').r(13,2,3,1,'#aaa493').r(14,8,6,5,'#45423f').r(14,8,2,5,'#858074').r(4,13,26,4,'#615e57').r(4,13,26,1,'#aaa493').r(2,17,30,10,c).r(2,17,30,1,d).r(2,26,30,1,e);f(P);P.pinta(cv);$(id).querySelector('i').replaceChildren(cv)};
 const w='#e6dfc4';s('bno','#a23732','#c96248','#6d2328',P=>{for(let i=0;i<7;i++)P.r(13+i,18+i,2,1,w).r(19-i,18+i,2,1,w)});s('bsi','#4f7a52','#6f9468','#2c4a38',P=>P.l(12,21,15,24,w,2).l(15,24,21,18,w,2));
 const P=new Px(34,28),cv=document.createElement('canvas');cv.width=34;cv.height=28;P.r(9,0,16,28,N0).r(9,0,16,1,'#615e57').r(9,0,1,28,'#615e57').r(11,3,12,20,'#86a0a5').r(11,3,12,6,'#547085').r(12,11,8,3,w).r(14,16,8,3,'#8fb284').r(12,21,5,1,w).r(15,25,4,1,'#615e57');P.pinta(cv);const i=$('asoma').querySelector('i');i.querySelector('svg').replaceWith(cv);const d=document.createElement('canvas');d.width=34;d.height=28;P.pinta(d);$('tel').querySelector('svg').replaceWith(d);const Q=new Px(34,28);Q.r(8,2,19,25,'#12100f').r(9,3,17,23,'#e6dfc4').r(9,3,17,5,'#a23732');for(const x of[12,17,22])Q.r(x,0,2,5,'#aaa493');for(const y of[11,16,21])Q.r(11,y,3,3,'#615e57').r(12,y+1,1,1,'#e6dfc4').r(16,y+1,8,1,'#858074');Q.pinta($('bpl').querySelector('canvas'))})();
function marca(){document.querySelectorAll('button.ev').forEach(b=>b.setAttribute('aria-pressed',b.dataset.p?b.dataset.p==sel.p:b.dataset.d==sel.d));$('prueba').hidden=!prueba;$('bno').classList.toggle('lista',prueba&&fase=='caso');$('bsi').disabled=$('bno').disabled=fase!='caso'}

function amanece(){limpia();creaFechas();HC.k=-1;casosDe();subeNivel();$('accion').className='';fase='manana';s.mom='dia';s.i=0;s.hora=540;s.sale=1080;s.antes=s.din;s.suel=s.suel=s.pri=s.des=s.ext=s.otros=0;caida=0;hoySuc=new Set;app='contrato';nuevoCuerpo();vale();guarda();son.dia();ini=JSON.stringify(s);hoyNoticia();nota('');esc.casa(0);esc.luz(540,1);hud();modo('grande');
 pared(dia().n,dia().f);const l=[...s.ayer.slice(0,3),...(s.mil?[['correo','Outluk',`Buenos días. Tienes ${(1000*s.mil).toLocaleString('es-ES',{useGrouping:true})} correos sin leer. Dejaste Outluk cerrado.`]]:[]),...dia().buenos,...cartasArco(),...avisoNorma(),...cartasF()];let k=0;sigue=()=>{const a=l[k++];carta(a[1],a[2]);if(a[3]){$('otro').textContent=a[3];$('otro').hidden=false}accion(k<l.length?['sig','Siguiente']:['fichar','Fichar'])};diario(sigue)}
let sigue=null;
const pared=(a,b='')=>{$('pared').hidden=!a;$('pared').innerHTML=a?`<h1>${a}</h1><p>${b}</p>`:''};
const accion=(...l)=>{$('accion').className='';$('accion').innerHTML=l.map(([id,t,c],i)=>`<button class="boton ${c||''}" id="${id}">${t}</button>`).join('')};
function carta(q,t,o='',cara1=0){balbuceo(q,t);clearInterval(habT);$('dial').hidden=false;const v=fase=='libre'&&(GENTE[q]||q=='Croqueta')&&(cara1||!(q=='Don Ramiro'||q=='Sr. Puchades'))?q:'';ventanilla(v);if(v)cara(v,'n',0);else late($('dial'));$('quien').textContent=q;$('dice').textContent=t;$('otro').textContent=o;$('otro').hidden=!o;setTimeout(pinUsa);esc.mide()}
function compara(){if(!sel.p||!sel.d||fase!='caso'||prueba||caso.ex||caso.fav)return;
 if((caso.pr||[]).includes(sel.p+'-'+sel.d)){prueba=true;marca();mira(0);son.pilla();esc.gesto('!');habla(caso.q,caso.pilla,'s');nota('¡Pillado! Ahora dile que no.')}
 else{son.mal();const e=document.querySelectorAll('.ev[aria-pressed=true]');e.forEach(x=>x.classList.add('mal'));gasta(5);nota('Eso no se contradice. Pierdes 5 minutos.','ko');fase='mal';
  setTimeout(()=>{if(fase!='mal')return;fase='caso';sel={p:null,d:null};e.forEach(x=>x.classList.remove('mal'));marca()},450)}}
$('mesa').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const D=b.dataset;
 if(b.id=='asoma'){son.toca();return mira(1)}if(b.id=='guarda'){son.toca();return mira(0)}if(/^op\d$/.test(b.id)&&(fase=='libre'||fase=='finde')){son.toca();return opc[+b.id[2]]?.[1]()}if(b.id=='lunes'){son.toca();return amanece()}if(b.id=='comojuega'){son.toca();return guia()}if(b.id=='prac'){son.toca();$('dial').hidden=true;return practica()}if(b.id=='sig'){son.toca();return sigue()}if(b.id=='fichar'){despierta();son.ficha();visto.add('x');return jornada()}if(b.id=='nueva'){despierta();olvida();s=limpio();s.on=1;visto=new Set;return guiaVista()||navigator.webdriver?amanece():guia(amanece)}if(b.id=='sigue'){despierta();s={...limpio(),...lee()};s.am={...limpio().am,...s.am};visto=new Set;return amanece()}
 if(b.id=='copiar')return copia(b);if(b.id=='dormir')return duerme();if(D.pago)return paga(D.pago);
 if(b.className=='folio'){b.remove();son.papel(1.6);if(!document.querySelector('.folio'))nota('Cuarenta copias de un recibo de pádel.','pista');return}
 if(D.ll){son.toca();return contesta(D.ll)}if(b.id=='reini')return reinicia(b);if(b.id=='cierrao'){caida=2;son.mal();nota('Outluk cerrado. Hoy, silencio. Mañana, ya veremos.','pista');return pinMovil()}
 if(D.t){app=D.t;sel.d=null;son.toca();aviso();pinMovil()}
 else if(fase=='caso'&&D.p){sel.p=sel.p==D.p?null:D.p;son.toca();marca();compara()}
 else if(fase=='caso'&&D.d){sel.d=sel.d==D.d?null:D.d;son.toca();marca();compara()}});
function sella(si){if(fase!='caso'||document.querySelector('.folio'))return;mira(0);fase='sello';const c=caso,hj=$(enMesa()?'pet':'dial'),se=enMesa()&&selEn;selEn=null;limpia();marca();
 const cv=document.createElement('canvas');cv.width=23;cv.height=22;cv.className='cae';selloPx(cv,si?'#4f7a52':'#a23732');if(se)cv.style.cssText=`left:${se[0]}%;top:${se[1]}%`;{const o=$(si?'bsi':'bno').querySelector('i canvas');cv.width=o.width;cv.height=o.height;cv.getContext('2d').drawImage(o,0,0)}hj.append(cv);setTimeout(()=>cv.remove(),quieto?90:520);
 setTimeout(()=>{son.sello();const z=document.createElement('div');z.className='tinta '+(si?'si':'no');z.textContent=c.ex?(si?'Me quedo':'Me voy'):si?'Me pongo':'No me toca';if(se)z.style.cssText=`left:${se[0]}%;top:${se[1]}%`;hj.append(z)},quieto?0:190);
 let t,n,k='',g='f',em='♥';
 if(c.fav){t=si?c.si:c.no;n=si?c.n:'Otra vez será.';k=si?'pista':'';g=si?'f':'n';em=si?'♥':'.';efecto(si?c.e:c.ne)}
 else if(c.ex){if(si){t='Sabía que podía contar contigo. Yo me voy, que tengo pádel.';n=`+${DINERO.extra} €. Sales a las 20:30.`;k='pista';dinero(DINERO.extra,'ext');s.quedadas++}else{t='Ah. Bueno. Que descanses. Supongo.';n='A casa.';g='e';em='.'}}
 else if(si&&c.ok){t=c.si;n=c.vd!=null?`Te tocaba. Lo tienes en el planner, ${cuando(c.vd)}.`:`Te tocaba. Hazlo ${DONDE[LUGAR[c.pide]||'sitio']}.`}
 else if(si){t=c.si;n=`Te lo han colado: ${dur(c.m)} de trabajo que no te tocaba.`;k='ko';s.cola++}
 else if(c.ok){t=c.no;n=`Esto sí te tocaba: −${DINERO.noHecho} €.`;k='ko';g='e';em='x';dinero(-DINERO.noHecho,'des')}
 else if(prueba){t='Vale, vale. Me voy.';if(c.luego!=null){t='Vale. Pues para su día.';apuntaF(c,c.luego)}{const pa=prima();n=pa?`Marrón esquivado: +${DINERO.prima} € de prima.`:'Marrón esquivado. Hoy ya no quedan primas.';if(pa)dinero(DINERO.prima,'pri')}g='n';em='.';s.pilla++}
 else{t=c.no;n=`Era un marrón, pero sin pruebas: −${DINERO.sinPruebas} €.`;k='ko';g='e';em='x';dinero(-DINERO.sinPruebas,'des')}
 n+=cuentaError(k=='ko',c);
 setTimeout(()=>{k=='ko'?son.cola():0;habla(c.q,t,g);esc.gesto(em);nota(n,k);hud();let h=0;salta=()=>{if(h)return;h=1;salta=null;fase='sale';clearInterval(habT);finCaso(c,si)};setTimeout(()=>salta&&!h&&salta(),quieto?4500:2600+(t.length+n.length)*44)},quieto?100:620)}
$('bsi').onclick=()=>sella(1);document.querySelector('.sellos').addEventListener('click',e=>{if(fase!='libre'||!enMesa())return;const b=$('bsi').getBoundingClientRect();if(e.clientX>=b.left&&e.clientX<=b.right&&e.clientY>=b.top&&e.clientY<=b.bottom)$('obj').click()});addEventListener('keydown',e=>{if(fase=='libre'&&enMesa()&&e.key=='Enter'&&!e.repeat&&!e.target.closest?.('input,textarea,button,#mezcla')){e.preventDefault();$('obj').click()}});addEventListener('keydown',e=>{if(fase!='caso'||!enMesa()||e.repeat||e.target.closest?.('input,textarea,button,#mezcla'))return;if(e.key=='Escape'&&!$('bno').disabled){e.preventDefault();$('bno').click()}else if(e.key=='Enter'&&!$('bsi').disabled){e.preventDefault();$('bsi').click()}});$('bno').onclick=()=>sella(0);let dedo=0,dedoT=0;
const enEsc=e=>{const b=$('escena').getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
$('escena').onpointerdown=e=>{if(e.target.closest('button'))return;if(salta)return salta();if(fase=='curro')return teclea();if(fase=='caso'&&!dejalo())return;if(fase=='libre'&&$('escena').classList.contains('cara'))return vale();if(fase=='libre'||fase=='chat'){dedo=1;dedoT=e.timeStamp;esc.toca(...enEsc(e))}};
$('escena').onpointermove=e=>{if(dedo&&e.timeStamp-dedoT>160){dedoT=e.timeStamp;esc.toca(...enEsc(e),1)}};
addEventListener('pointerup',()=>dedo=0);addEventListener('pointercancel',()=>dedo=0);
setInterval(()=>{if(document.hidden)return;if(['caso','libre','chat','mini','curro'].includes(fase))tictac();if(!['caso','libre','chat'].includes(fase))return;if(++tic%2==0){s.hora++;hud();if(tic%10==0)esc.luz(s.hora);if(fase=='libre'){const n=tareas.length;correoEntra();arcos();const p=cu.vej>=70|(cu.vej>=100)*2|(cu.ene<30)*4|comeYa()*8;tareas.length!=n||p!=cu.p?(cu.p=p,objetivo()):refBal()}}if(fase=='libre'&&espT>0&&--espT==0){suelta();objetivo()}if(fase!='caso')return;seg++;
 if(seg>=90&&seg%10==0&&!caso.ex&&!caso.fav){gasta(5);if(seg==90){son.mal();esc.gesto('.');habla(caso.q,'…y total, que el domingo fuimos a ver a mi cuñada, que se ha comprado una freidora…','f');nota('Te cuenta su finde. Cada poco pierdes 5 minutos.','ko')}}},1000);

/* ───── en casa ───── */
let fact=[];
const muda=(q,n)=>s.fam[q]=Math.max(0,Math.min(4,s.fam[q]+n));
function aCasa(){fijo=0;perroT=0;esc.perro(null);$('urg').hidden=true;esc.libre(0);if(s.mom!='casa'){s.col=[...msgs];cierraDia();s.hora+=cu.nieve||0;s.sale=Math.round(s.hora);s.mom='casa';son.casa();dinero(DINERO.sueldo,'suel');const tarde=s.sale>=1140;s.tarde=tarde;muda(dia().de,tarde?-1:1);if(s.sale>=1260&&dia().de!='Lola')muda('Lola',-1)}
 fase='casa';caso=null;limpia();$('dial').hidden=true;ventanilla('');nota('');modo('casa');pared('');document.querySelectorAll('.tinta').forEach(x=>x.remove());$('otro').hidden=true;esc.luz(1200,1);esc.casa(1);s.hora=s.sale;hud();
 fact=[['alquiler','Alquiler',DINERO.alquiler+SUBE.alquiler[s.sem]],['comida',s.tuper?'Comida (táper de Iker)':'Comida',s.tuper?0:DINERO.comida+SUBE.comida[s.sem]+(s.nw&&s.nw.comida||0)],['calefaccion','Calefacción',DINERO.calefaccion+SUBE.calefaccion[s.sem]+(s.nw&&s.nw.calef||0)]];if(s.res)fact.push(['jarabe','Jarabe para Vega',DINERO.jarabe]);if(dia().gasto)fact.push(['gasto',...dia().gasto]);fact.push(...arcoCasa());
 let r=s.din;fact=fact.map(f=>{const p=r>=f[2];if(p)r-=f[2];return[...f,p]});pinCasa();
 setTimeout(()=>{if(fase=='casa'){const l=dia().casa[s.tarde?'mal':'bien'];habla(...l)}},quieto?50:1000)}
const queda=()=>s.din-fact.reduce((a,f)=>a+(f[3]?f[2]:0),0);
function pinCasa(){const r=queda(),de=dia().de,gan=s.din-s.antes;
 const SI={alquiler:s.alq?'Si no: os echan del piso':'Si no: primer aviso del casero',comida:'Si no: pan con pan. Todos peor',calefaccion:s.frio?'Si no: Vega se pondrá mala':'Si no: esta noche, frío',jarabe:'Si no: Vega sigue tosiendo',gasto:`Si no: ${de} se lleva un disgusto`,...ARCO_SI},
  QUIEN={alquiler:'el casero',comida:'todos',calefaccion:'todos',jarabe:'Vega',gasto:de,...ARCO_QUIEN},
  ESTADO=q=>[q=='Vega'&&s.res?'Resfriada':ANIMO[q][s.fam[q]],q=='Vega'&&s.frio?'tiene frío':q=='Lola'&&s.tarde?'llegas tarde':''].filter(Boolean).join(' · ');
 $('cuentas').innerHTML=`<h2><span>¿En qué gastamos hoy?</span></h2><p class="hoy">Tienes ${s.din} €. Hoy has ganado ${gan} €.<br>Toca una línea para pagarla o no.</p><div class="facts">${fact.map(([k,n,v,p])=>`<button data-pago="${k}" aria-pressed="${p}"><i></i><span>${n}<small class="${p?'ok':'ko'}">${p?'Pagado · para '+(QUIEN[k]||'casa'):SI[k]||'Sin pagar'}</small></span><b>${v} €</b></button>`).join('')}</div><p class="queda"><span>Te quedan</span><b class="${r<10?'poco':''}">${r} €</b></p><div class="fam">${Object.keys(s.fam).map(q=>{const v=s.fam[q];return`<div><canvas data-q="${q}" data-g="${v>2?'f':v>1?'n':v>0?'s':'e'}"></canvas><b>${q}</b><span>${ESTADO(q)}</span></div>`}).join('')}</div>`;dibIcos();$('mesa').scrollTop=0;esc.mide()}
function paga(k){const f=fact.find(f=>f[0]==k);if(!f[3]&&queda()<f[2]){son.mal();late(document.querySelector('.queda'));return}f[3]=!f[3];f[3]?son.sello():son.toca();const t=$('mesa').scrollTop;pinCasa();$('mesa').scrollTop=t}
function duerme(){if(fase!='casa')return;const no=k=>fact.some(f=>f[0]==k&&!f[3]);s.din=queda();s.ayer=[...s.lis.filter(t=>t.men).map(t=>['charla',t.q,'Ayer dijiste «casi». Se lo dije a todo el mundo. −5 €.']),...s.quej].slice(0,2);s.din-=5*s.lis.filter(t=>t.men).length;s.lis.forEach(t=>{if(t.men&&t.q in s.am)s.am[t.q]=Math.max(-2,s.am[t.q]-1);delete t.men});s.quej=[];s.tuper=0;mira(0);s.debe=(s.debe||0)+fact.filter(f=>!f[3]).length;
 if(no('alquiler')){s.alq++;s.ayer.push(['correo','El casero','Falta el alquiler de ayer. Este es el primer aviso. Y el último.'])}
 if(no('comida')){for(const q in s.fam)muda(q,-1);s.ayer.push(['charla','Lola','Anoche cenamos pan con pan. Vega pregunta si era un juego.'])}
 if(s.res){if(no('jarabe')){muda('Vega',-1);s.ayer.push(['charla','Lola','Vega sigue tosiendo. Croqueta tose por imitación.'])}else s.res=0}
 if(no('calefaccion')){s.frio++;if(s.frio>1)muda('Vega',-1);if(s.frio>1&&!s.res){s.res=1;s.ayer.push(['charla','Lola','Vega está resfriada. Hace falta jarabe.'])}else s.ayer.push(['charla','Lola','Vega ha dormido con el abrigo puesto. Y con el mío.'])}else s.frio=0;
 if(no('gasto')){muda(dia().de,-1);s.ayer.push(['charla','Lola',(s.sem?0:{1:'El árbol salió en pijama. Muy moderno.',2:'Croqueta sigue raro. Ha ladrado a un calcetín.',3:'Ni una flor. Ni de plástico.'}[s.d])||'Lo de ayer no se pagó. Vega lo ha dibujado, para que no se nos olvide.'])}
 arcoDuerme(no);son.noche();if(s.alq>1||Math.min(...Object.values(s.fam))<=0||s.d==4&&(s.vera.si||s.sem==ULT))return final();if(s.d==4){s.sem++;s.d=0;return finde()}s.d++;amanece()}

function final(){fase='fin';s.fin=1;olvida();nota('');modo('grande');esc.casa(1);esc.luz(1200,1);pared('');const f=FINES.find(f=>f[0](s)),t=typeof f[2]=='function'?f[2](s):f[2];hud();
 carta(f[1],t,`${f[3][1]}: «${f[3][2]}»`);accion(['copiar','Copiar','b'],['nueva','Otra vez']);$('dial').classList.add('fin');
 texto=`¿Tienes un minuto?\nMi final: «${f[1]}», en la semana ${s.sem+1}.\n${s.pilla} marrones pillados, ${s.cola} colados, ${s.quedadas} noches en la oficina y ${s.din} € en el banco.`;s.alq>1||s.cola>5?son.cola():son.pilla()}
function copia(b){const ko=()=>b.textContent='No se pudo';try{navigator.clipboard.writeText(texto).then(()=>b.textContent='¡Copiado!',ko)}catch(e){ko()}}
function inicio(){hud();const g=lee();modo('grande');$('dial').hidden=true;pared('¿Tienes un minuto?','Seis semanas en la oficina');accion(...(g?[['nueva','De cero','b'],['sigue','Seguir: '+DIAS[g.d].n.toLowerCase()+' '+fechaDe(g,7*(g.sem||0)+g.d).getDate()]]:[['nueva','Empezar']]),['comojuega','Cómo se juega','b'],['prac','Practicar','b'],['niv','Elegir semana','b']);$('accion').className='inis';esc.mide()}
/* ═════════ LA JORNADA: andas, te llaman, decides y haces el trabajo ═════════ */
const LUGAR={'Levantar la web':'servidor','Recuperar la base de datos':'servidor','Publicar la web de Puchades':'servidor','Arreglar la impresora':'impresora','Publicar nuestra web nueva':'servidor','Publicar la oferta de sofás':'servidor'};
const DONDE={sitio:'en tu mesa',servidor:'en el servidor',impresora:'en la impresora'};
let ritmo=40,pend=[],activos=[],tareas=[],msgs=[],hecho={},hechas=0,cafe=0,ini='',opc=[],tic=0,notT=0;
const avisa=(t,c='pista',ms=4200)=>{nota(t,c);clearTimeout(notT);notT=setTimeout(()=>{if(fase=='libre')nota('')},ms)};
const vale=()=>{calla();clearInterval(habT);$('dial').hidden=true;ventanilla('');opc=[];setTimeout(pinUsa);accion();document.body.classList.remove('opta');document.querySelectorAll('.tinta').forEach(x=>x.remove())};
function elige(l){opc=l;setTimeout(pinUsa);if(fase=='libre')nota('');accion(...l.map((o,i)=>['op'+i,o[0],i?'b':'']));document.body.classList.add('opta');esc.mide()}
function jornada(){limpia();finRonda();pared('');$('dial').classList.remove('fin');$('otro').hidden=true;vale();caso=null;hechas=0;hecho={};cafe=0;activos=[];tareas=[...vencen(),...s.lis.map(t=>({...t}))];s.lis=[];DC=[];if(s.mil)tareas.unshift({t:'Vaciar el correo',m:30,k:'sitio',fija:1});hechasL=[];cor=new Set;hoyC=[];planA=-1;avi18=0;msgs=[];tic=0;s.i=0;
 DC=casosDe();ritmo=Math.max(15,Math.min(40,Math.round((pl('minutos')-DC.reduce((a,c)=>a+(c.ok?c.m:0),0))/DC.length)));pend=[...DC];sacaCorreos();espT=0;msgs=[...(s.col||[])];s.col=[];
 fase='libre';modo('libre');esc.libre(1,llega);app='contrato';nota('');preparaLios();hud();suelta();pinMovil();objetivo();if(!conC())avisa(enMesa()?'Anda con las flechas o con un clic (doble clic para correr). Busca a quien tenga un «!»':'Mueve la palanca (a tope, corres), acércate a quien tenga un «!» y pulsa el botón','pista',9000);esc.mide()}
function suelta(){const tope=pl('aLaVez');for(let k=0;k<pend.length&&activos.length<tope;k++){const c=pend[k];if(activos.some(a=>a.q==c.q))continue;pend.splice(k,1);k=-1;activos.push(c);if(c.i!=null)s.i=Math.max(s.i,c.i);esc.sale(c.q,1);if(hechas)avisa(`${c.q} te llama`)}pinMovil()}
function objetivo(){correoEntra();avisaCuerpo();const M={};let o;const v=tareas.find(t=>!libreT(t)),h1=tareas.find(libreT);for(const a of activos)M[a.q]='m';for(const q in ratos())if(!hecho[q]&&!M[q])M[q]='c';for(const t of tareas)M[libreT(t)?t.k:t.dec?t.q:t.ped]=libreT(t)?'t':'m';
 if(perroT)M.perro='m';if(cu.vej>=70)M.wc=cu.vej>=100?'m':'c';if(cu.ene<30||comeYa())M.cafe=M.cafe||'c';
 if(averia())o=['servidor',averia().t,'¡corre al servidor!'];else if(perroT)o=['perro','Busca a Croqueta','antes de que la vea Merche'];else if(cu.vej>=100)o=['wc','¡Al baño, ya!','a la derecha, pasado el servidor'];else if(v)o=v.dec?[v.q,'Dile que hoy no llegas',v.q]:[v.ped,'Pídele el favor',v.ped];else if(h1)o=[h1.k,h1.t,DONDE[h1.k]];else if(activos.length)o=[activos[0].q,`${activos[0].q} te llama`,ROL[activos[0].q]];else if(s.hora<1050&&prog().some(p=>p.d>nDia())){const p=prog().find(p=>p.d>nDia());o=[p.k,'Adelanta: '+p.t.toLowerCase(),cuando(p.d)+', '+DONDE[p.k]]}else if(pend.length)o=['sitio','Nadie te llama. Respira','date una vuelta o habla con alguien'];else{o=['salida','Ya está todo. ¡A casa!','el ascensor, a la izquierda'];M.salida='t'}
 const n=tareas.length+activos.length-1;$('obj').innerHTML=`<b>${o[1]}</b><small>${o[2]}${n>0?` · y ${n} más`:''}</small>`;$('obj').dataset.k=o[0];esc.marcas(M);$('pto').hidden=!msgs.length;$('tel').classList.toggle('llama',!!msgs.length);$('leer').hidden=!msgs.length;$('leer').textContent=msgs.length>1?`${msgs.length} mensajes. Leer`:'Un mensaje. Leer';refMovil();pinPlan();pinUsa()}
$('obj').onclick=()=>{son.toca();vale();esc.ir($('obj').dataset.k)};
$('tel').onclick=()=>{if(fase!='libre')return;son.toca();vale();if(msgs.length){const m=msgs.shift();objetivo();return leeMsg(m)}if(enMesa())return;caso=null;pinPet();pinMovil();mira(1)};
function llegaMsg(k){if(s.nw&&s.nw.linke===0&&(k=='vera'||k=='linke'))return;msgs.push(k);const c=k=='vera'?{n:'Vera, por Linkedón'}:k=='linke'?{n:'Alguien, por Linkedón,'}:k=='azar'?{n:'El grupo'}:typeof CHATS[k]=='function'?{n:'El grupo'}:CHATS[k];tiembla();objetivo();setTimeout(()=>{if(fase=='libre')avisa(`${c.n} te ha escrito. Léelo donde no te vean`)},quieto?0:1200)}
function leeMsg(k){const f=()=>{fase='libre';modo('libre');objetivo();esc.mide()};
 if(k=='vera'){const v=veraHoy();return v?chat({n:'Linkedón · Vera',c:'#2a5f8f',...v},()=>{s.vp=(s.vp||0)+1;f()}):f()}if(k=='linke'){const v=otroLinke();s.lk=(s.lk||0)+1;return chat({c:'#2a5f8f',...v,n:'Linkedón · '+v.n},f)}
 if(k=='azar'){const l=AZAR.map((x,i)=>i).filter(i=>!s.azar.includes(i));const i=l.length?l[Math.random()*l.length|0]:0;s.azar.push(i);return chat(AZAR[i],f)}
 const c=CHATS[k];chat(typeof c=='function'?c():c,f)}
/* hablar con alguien que te llama */
function conversa(c){vale();son.papel(1.3,.12);caso=c;sel={p:null,d:null};prueba=false;seg=0;fase='caso';modo('');esc.habla(c.q);sellos(c.ex?'Me quedo':c.fav?'Vale, lo hago':'Me pongo',c.ex?'Me voy':c.fav?'Hoy no':'No me toca',c.ex?`+${DINERO.extra} €, 20:30`:'');pinPet();pinMovil();marca();asoma();habla(c.q,c.hola,c.g||(c.q=='Merche'||c.fav?'f':'n'));
 const m=c.ex?items('charla').pop():null;nota(c.pista||(m?`${m[1]}: ${m[3]}`:c.fav?'Un favor: tú decides':c.av&&c.i==2&&s.d==0?'App nueva en el móvil: Cliente':''),'pista');if(!c.ex&&!c.fav)sortea(c)}
function dejalo(){if(fase!='caso'||prueba||caso.ex||document.querySelector('.tapa,.folio'))return false;clearInterval(habT);limpia();caso=null;fase='libre';modo('libre');vale();nota('');objetivo();return true}
function finCaso(c,si){caso=null;vale();nota('');if(c.ex){s.hora=si?Math.max(1230,s.hora+60):s.hora;return aCasa()}
 activos=activos.filter(a=>a!=c);hechas++;if(!c.fav)s.hora+=ritmo;if(si&&c.vd!=null)apuntaF(c,c.vd);else if(si)tareas.push({t:c.pide,m:c.m||45,k:LUGAR[c.pide]||'sitio',q:c.q});if(VAN.includes(c.q))esc.sale(c.q,0);
 fase='libre';modo('libre');esc.libre(1,llega);hud();if(!pl('respiro')||window.__sinEspera)suelta();else if(!espT)espT=pl('respiro');objetivo();esc.mide()}
/* hacer el trabajo: el reloj corre; si tocas, tecleas más rápido */
let curT=0,curP=0;
function curra(k){const t=tareas.find(t=>t.k==k&&libreT(t));if(!t)return false;if(cu.ene<=0){dormido();return true}if(cual(t)){trabaja(t);return true}vale();fase='curro';modo('curra');nota('');curP=0;const m=real(t),h0=s.hora;$('curn').textContent=t.t;$('curm').textContent=dur(m)+(m<t.m?', con energía':m>t.m?', con sueño':'');clearInterval(curT);esc.mide();
 curT=setInterval(()=>{if(document.hidden)return;curP=Math.min(1,curP+(quieto?.5:.013));$('curi').style.width=curP*100+'%';s.hora=h0+m*curP;hud();esc.luz(s.hora);if(Math.random()<.42)son.tecla(.7);
  if(curP>=1){clearInterval(curT);s.hora=Math.round(h0+m);cafe=0;tacha(t);son.pilla();fase='libre';modo('libre');objetivo();avisa('Hecho: '+t.t.toLowerCase(),'');hud()}},50);return true}
const teclea=()=>{if(fase=='curro'){curP=Math.min(1,curP+.045);son.toca();esc.tecleo()}};
$('curro').onpointerdown=teclea;
/* llegar a un sitio */
function llega(k){if(fase!='libre'||fijo)return;if(k=='nada')return vale();if(k=='perro')return alPerro();if(k=='cosa')return alCosa();
 if(k=='wc')return alWc();if(cu.vej>=100&&!(k=='servidor'&&averia())){vale();return noAguanto(k)}if(k=='salida'&&cu.baja)return enBar();
 const av=tareas.find(t=>t.dec&&t.q==k||t.ped==k);if(av){vale();return av.dec?enCara(av):seLoPides(av)}
 const a=activos.find(a=>a.q==k);if(a)return conversa(a);if(adel){const p=porF(adel);adel=0;if(p&&p.k==k&&p.d>nDia())return adelanta(p)}if(curra(k))return;if(adelantables(k).length)return ofrece(k);
 const R=ratos()[k];
 if(R&&!hecho[k]){const r=typeof R=='function'?R():R;carta(k,r.t);const pp=0;return elige(r.op.map(([t,re,e,mk])=>[t,()=>{if(mk)return abreMini({t:mk,q:k,m:0},(ok,m)=>{if(ok){hecho[k]=1;gasta(m.min);efecto(e);carta(k,MINIS[mk].res)}objetivo()});hecho[k]=1;efecto(e);vale();carta(k,re);objetivo()}]))}
 if(k=='cafe')return laCafetera();
 if(k=='salida')return alSalir();
 if(OCIO[k]){const v=hecho['o'+k]?1:0;hecho['o'+k]=1;return carta(k,OCIO[k][v])}
 if(VAN.includes(k)&&!ROL_PUERTA.includes(k))return vale();
 carta({sitio:'Tu mesa',impresora:'La impresora',servidor:'El servidor',wc:'El baño'}[k]||k,hecho[k]?{Toni:'Estoy haciendo como que escribo. ¿Se nota?',Iker:'Shh. Estoy escuchando el color.',Begoña:'Luego hablamos, que estoy al teléfono. Con nadie.',Merche:'¿Tú no tienes nada que hacer?'}[k]:
  {sitio:'No tienes nada pendiente aquí. Disfrútalo: pasa poco.',impresora:'Parpadea. Nadie sabe qué quiere.',servidor:'Zumba. Es buena señal. Si deja de zumbar, corre.',wc:'Aquí no llega la luz de Ramiro. Buen sitio para leer mensajes.',Toni:'Hola. ¿Es ya la hora?',Iker:'Ahora no. Estoy alineando.',Begoña:'¿Me has traído café?',Merche:'Te veo mucho de pie.','Don Ramiro':'La puerta está cerrada. Se oye una siesta.','Sr. Puchades':'Es la recepción. Hay un sofá de Puchades. Es incómodo.'}[k])}
const QUEJA={Toni:'Ayer te esperé. Luego me esperé a mí.',Iker:'Ayer te fuiste sin decir nada. Ni en Comic Sans.',Begoña:'Le dije al cliente que lo tenías. ¿Lo tenías?',Merche:'Ayer saliste a las 18:00 con cosas sin hacer y cara de paz.','Don Ramiro':'¿Lo mío de ayer? No me acuerdo de qué era, pero ¿lo mío?','Sr. Puchades':'Mi nuera y yo nos quedamos mirando la pantalla hasta las diez.'};
function alSalir(){const n=activos.length+pend.filter(p=>!p.fav).length+tareas.length;
 if(s.hora<1080){if(n){carta('El ascensor',`Aún no son las 18:00 y te ${n==1?'queda una cosa':`quedan ${n} cosas`}.`);return elige([['Bajar al bar a por un café',enBar],['Volver',vale]])}carta('El ascensor',`Son las ${hhmm(s.hora|0)}. Si sales ahora, Merche lo apunta.`);return elige([['Fingir hasta las 18:00',()=>{vale();s.hora=1080;hud();esc.luz(1080);pideExtra()}],['Irme ya (−10 €)',()=>{vale();dinero(-10,'des');aCasa()}]])}
 if(n){const T=tareas.filter(t=>!t.fija&&!t.urg),V=T.some(t=>t.vence);if(averia()){carta('El ascensor','La web sigue caída. Ramiro está en la puerta con los brazos en cruz.');return elige([['Volver',vale]])}if(!n||n==1&&tareas.some(t=>t.fija))return pideExtra();carta('El ascensor',T.length?`Te ${T.length==1?'queda una cosa y nadie lo sabe':`quedan ${T.length} cosas y nadie lo sabe`}.`:`Te ${n==1?'queda una cosa':`quedan ${n} cosas`} sin hacer.`);return elige([T.some(t=>!t.vence)?['Avisar desde el planner',()=>{vale();planA=tareas.findIndex(t=>!t.fija&&!t.urg&&!t.vence);pinPlan();abrePlan(true)}]:['Volver',vale],[`Irme sin decir nada (−${n*5+(V?20:0)} €)`,()=>{vale();dinero(-n*5,'des');for(const t of T){if(t.vence){fallaP(t);continue}efecto(t.q in s.am?{am:{[t.q]:-1}}:{});s.quej.push(['charla',t.q,QUEJA[t.q]]);aplaza(t)}activos=[];pend=[];pideExtra()}]])}
 pideExtra()}
function pideExtra(){if(s.hora>=1200||!conC())return aCasa();s.i=99;esc.sale('Don Ramiro',2);hud();conversa({q:'Don Ramiro',ex:1,hola:dia().extra,pide:'Que te quedes un rato',plazo:'Las 20:30',segun:DINERO.extra+' €, y las gracias'})}

/* ───── Ramiro se asoma: un haz de luz barre la oficina ───── */
let vt=0,vi=0,vig='',cazado=0,tapado=false;
function vigila(f,t){vig=f;const v=$('vigia');v.hidden=!f;v.className='v-'+f;v.textContent=t||(f=='aviso'?'Ramiro abre la persiana…':'¡Que no te toque la luz!');esc.persiana(f);$('disi').classList.toggle('ya',!!f&&!tapado)}
function ronda(ms){clearTimeout(vt);if(esc.fuera('Don Ramiro')||s.nw&&s.nw.ramiro=='fuera')return;if(s.nw&&s.nw.ramiro=='ojo')ms*=.55;vt=setTimeout(()=>{if(fase!='chat')return;vigila('aviso');son.persiana();
  vt=setTimeout(()=>{vigila('mira');cazado=0;son.acecho();esc.barre(4200);clearInterval(vi);vi=setInterval(()=>{if(vig!='mira'||cazado||tapado||fase!='chat'||!esc.enHaz())return;cazado=1;caza()},60);
   vt=setTimeout(()=>{clearInterval(vi);vigila('');if(fase=='chat')ronda(5000+Math.random()*4000)},4300)},Math.max(1250,2300-s.sem*250))},ms*Math.max(.5,1-s.sem*.12))}
function caza(){const a=Object.keys(s.am).find(k=>s.am[k]>1);if(a&&s.cub!=nDia()){s.cub=nDia();son.pilla();return vigila('mira',`${a} te cubre: «Está conmigo»`)}son.mal();dinero(-5,'des');hud();$('vigia').className='v-mal';$('vigia').textContent='Te ha visto con el móvil: −5 €';esc.emo('!')}
const finRonda=()=>{clearTimeout(vt);clearInterval(vi);vigila('');esc.barre(0)};
setInterval(()=>{if(typeof fase!='undefined'&&fase=='libre'&&!document.hidden&&Math.random()<.7)esc.vuelta()},7000);
/* ═════════ LA VIDA EN LA OFICINA: chats, Linkedón, descansos y Ramiro vigilando ═════════ */
const efecto=(e={})=>{if(e.din)dinero(e.din);if(e.sale)sobra(e.sale);for(const q in e.am||{})s.am[q]=Math.max(-2,Math.min(3,(s.am[q]||0)+e.am[q]));if(e.fl)s.fl[e.fl]=1;for(const k in e.vera||{})s.vera[k]=e.vera[k];e.f&&e.f();hud()};
// opción: [lo que dices, [[quién, respuesta]…], efecto]
const CHATS={
 regalo:{n:'La oficina (sin Merche)',m:[['Iker','Pronto es el cumple de Merche. ¿Regalo?'],['Begoña','5 € cada uno. Recojo yo'],['Toni','¿Se lo digo a Merche?'],['Iker','No, Toni']],
  op:[['Pongo 5 €',[['Begoña','¡Apuntado! Eres el primero. Y el único']],{din:-5,fl:'regalo'}],['Luego te lo doy',[['Begoña','Eso dijo Ramiro en 2019']]],['Paso de regalos',[['Iker','Qué valiente. Yo también quería decirlo']],{am:{Begoña:-1}}]]},
 critica:{n:'Begoña',m:[['Begoña','Oye, entre tú y yo'],['Begoña','¿Tú aguantas a Iker con lo del azul?']],
  op:[['Es un poco pesado',[['Begoña','JAJAJA'],['Begoña','Esto se queda aquí']],{fl:'critica',am:{Begoña:1}}],['A mí me cae bien',[['Begoña','Ya. Ya. Y a mí, ¿eh? Y a mí']],{am:{Iker:1,Begoña:-1}}],['Estoy trabajando',[['Begoña','Uy, perdone usted, Don Ramiro']]]]},
 taza:{n:'Regalo Merche (SECRETO)',m:[['Begoña','Hay 10 € en total'],['Iker','Propongo una lámpara danesa. 240 €'],['Toni','¿Y una taza?'],['Merche','¿Qué taza?'],['Begoña','¿QUIÉN HA METIDO A MERCHE?']],
  op:[['Es una taza para Ramiro',[['Merche','Ah, qué detalle. Pongo 5 €']],{am:{Merche:1,Begoña:1}}],['Ha sido Toni',[['Toni','Me dijisteis que avisara a todos']],{am:{Toni:-1}}],['Salir del grupo',[['Toni','Te has salido sin querer. Te vuelvo a meter']]]]},
 cumple:()=>s.fl.regalo?{n:'La oficina',m:[['Merche','¡Gracias por la taza! Qué sorpresa'],['Merche','He visto tu firma. He perdido sin querer una multa tuya']],op:[['¡Felicidades!',[['Merche','+10 €. Yo no he sido']],{din:10,am:{Merche:1}}]]}
  :{n:'La oficina',m:[['Merche','¡Gracias por la taza! Qué sorpresa'],['Merche','Es bonito ver quién firma la tarjeta. Y quién no']],op:[['¡Felicidades!',[['Merche','Ya']],{am:{Merche:-1}}],['Mi firma es la que no se ve',[['Iker','Minimalista. Me gusta']],{am:{Iker:1}}]]},
 rumor:{n:'La oficina',m:[['Merche','Me dicen que alguien está haciendo entrevistas'],['Begoña','¿QUIÉN?'],['Toni','¿Qué es una entrevista?']],
  op:[['Ni idea',[['Iker','Qué raro. Has contestado en medio segundo']]],['Será Toni',[['Toni','¿Me voy? ¿Adónde?']],{am:{Toni:-1}}],['Soy yo',[['Begoña','JAJAJA'],['Merche','Muy bueno']],{am:{Begoña:1}}]]}
};
const AZAR=[
 {n:'La oficina',m:[['Merche','Alguien se ha comido mi yogur'],['Merche','Ponía MERCHE en las cuatro caras']],op:[['Fui yo. Te compro otro',[['Merche','Gracias por la sinceridad. Era de ciruela']],{din:-2,am:{Merche:1}}],['Fue Toni',[['Toni','Creía que era la marca']],{am:{Toni:-1}}],['Yo soy de natillas',[['Merche','Lo apunto']]]]},
 {n:'La oficina',m:[['Iker','Estamos a 17 grados'],['Begoña','Estamos a 26'],['Toni','Yo llevo abrigo y bañador']],op:[['Subid la calefacción',[['Iker','Gracias. Ya siento los dedos']],{am:{Iker:1,Begoña:-1}}],['Poned el aire',[['Begoña','Por fin alguien normal']],{am:{Begoña:1,Iker:-1}}],['Que decida Toni',[['Toni','He abierto la ventana. Se ha caído una planta']]]]},
 {n:'La oficina',m:[['Toni','Porra: ¿a qué hora sale hoy Ramiro? 3 €'],['Begoña','A las 12:00'],['Iker','Hoy no ha venido todavía']],op:[['Me apunto',()=>Math.random()<.4?[['Toni','¡Has ganado! 12 €. Bueno, 9, que faltan por pagar']]:[['Toni','Ha ganado Ramiro. No sabíamos que jugaba']],{f:()=>0}],['No juego',[['Toni','Normal. Siempre gana el mismo']]]]},
 {n:'La oficina',m:[['Don Ramiro','Vendo moto. Poco uso. Motivo: rodilla'],['Iker','Creo que no es este grupo'],['Don Ramiro','¿Qué grupo es este?'],['Toni','El de sin usted']],op:[['¡Qué moto más bonita!',[['Don Ramiro','¿Verdad? Tome, 5 € para gasolina']],{din:5}],['Toni, borra eso',[['Toni','He borrado el grupo de la empresa']],{am:{Toni:1}}],['No decir nada',[['Don Ramiro','Veo quién lo ha leído']]]]},
 {n:'Toni',m:[['Toni','Pregunta rápida'],['Toni','¿Es normal que el servidor eche humo?']],op:[['No. Apágalo ya',[['Toni','Vale. Era la tostadora'],['Toni','¿Vuelvo a encender el servidor?']],{am:{Toni:1}}],['Depende del color',[['Toni','Verde'],['Toni','Ya no. Ahora canta']]]]},
 {n:'La oficina',m:[['Begoña','He subido las fotos de la cena'],['Iker','Salgo con cara de código postal'],['Begoña','Y tú con los ojos cerrados. En las 48']],op:[['Estaba pensando',[['Begoña','En las 48']]],['Son buenísimas',[['Begoña','Gracias. He impreso una en tamaño póster']],{am:{Begoña:1}}]]}
];
/* Linkedón: Vera, la cazatalentos. Cada día depende de lo que contestaste antes */
const VERA=[
 ()=>({m:[['Vera','He visto tu perfil 14 veces. Por trabajo'],['Vera','Buscamos a alguien que sepa decir que no. No se lo cuentes a nadie']],op:[['Aceptar contacto',[['Vera','Bien. Te escribiré pronto. Borra esto'],['Vera','No, en serio, no sé borrarlo yo']],{vera:{on:1}}],['Estoy bien aquí',[['Vera','Eso decían todos']]]]}),
 ()=>s.vera.on?{m:[['Vera','Necesito tu currículum. Que no te vean enviarlo']],op:[['Enviar currículum',[['Vera','Recibido. ¿«Nivel medio de croquetas»?'],['Vera','Me gusta']],{vera:{cv:1}}],['Mejor lo dejamos',[['Vera','Guardo tu silla vacía']],{vera:{on:0}}]]}
  :{m:[['Vera','Hola otra vez. Soy la de las 14 visitas'],['Vera','Ya son 31']],op:[['Vale, te escucho',[['Vera','Sabía que hoy era el día'],['Vera','Me apunto tu perfil como currículum']],{vera:{on:1,cv:1}}],['Que no',[['Vera','¡Eso! Esa actitud buscamos'],['Vera','Lástima']]]]},
 ()=>s.vera.cv&&{m:[['Vera','Una prueba pequeña'],['Vera','¿Cuál es vuestro mejor cliente? Te ingreso 20 €. Por curiosidad']],op:[['Muebles Puchades',[['Vera','Muy útil. Gracias'],['Vera','20 € enviados']],{din:20,vera:{soplo:1}}],['Eso no lo puedo contar',[['Vera','Buena respuesta'],['Vera','Esa era la prueba']],{vera:{no:1}}]]},
 ()=>s.vera.soplo?{m:[['Vera','Al final buscamos un perfil más discreto'],['Vera','Por cierto, Puchades muy majo. Ya le hemos llamado']],op:[['…',[['Don Ramiro','Puchades dice que alguien le ha llamado de otra agencia. Esto lo pagamos entre todos: −25 €']],{din:-25,vera:{on:0}}]]}
  :s.vera.no&&{m:[['Vera','Entrevista. Ahora. Escribe como si trabajaras'],['Vera','Primera: ¿cuál es tu mayor defecto?']],op:[['Soy demasiado perfeccionista',[['Vera','Como los otros 40']]],['Abro el móvil en entrevistas',[['Vera','Ja. Punto para ti']],{f:()=>s.vera.ent++}]],
   y:[{m:[['Vera','Segunda: un cliente te pide el logo más grande. ¿Qué haces?']],op:[['Miro si le quedan rondas',[['Vera','Perfecto']],{f:()=>s.vera.ent++}],['Lo hago más grande',[['Vera','Vale. ¿Y la cocina?']]]]},
    {m:[['Vera','Última: ¿dónde te ves en cinco años?']],op:[['Saliendo a mi hora',[['Vera','Nadie lo había dicho tan claro'],['Vera','Te digo algo pronto']],{f:()=>s.vera.ent++}],['En tu puesto',[['Vera','…'],['Vera','Te digo algo pronto']]]]}]},
 ()=>s.vera.ent>1?{m:[['Vera','El puesto es tuyo'],['Vera','Más sueldo, sales a las 17:00 y hay fruta. La fruta es de verdad'],['Vera','Empiezas el lunes. ¿Sí o no?']],op:[['Acepto',[['Vera','Bienvenido. No traigas la taza']],{vera:{si:1}}],['Me quedo donde estoy',[['Vera','Te escribiré en 14 visitas']]]]}
  :s.vera.no&&{m:[['Vera','Hola. Nos guardamos tu perfil para futuras ocasiones'],['Vera','No hay futuras ocasiones. Se dice así']],op:[['Gracias igualmente',[['Vera','Qué educado. Lástima']]]]}
];
/* favores: «hazlo tú y te invito» */
const FAVORES={
 iker:{q:'Iker',hola:'Venga, hazme tú el informe. Y te invito a comer. De táper, pero de mi madre.',pide:'Hacerle el informe',plazo:'Hoy',segun:'Un táper de su madre',n:'45 min de trabajo, pero hoy no pagas la comida.',si:'Son lentejas. Con cariño y con hueso.',no:'Le diré a mi madre que no tenías hambre.',e:{am:{Iker:1},f:()=>s.tuper=1},ne:{am:{Iker:-1}}},
 begona:{q:'Begoña',hola:'Hazlo tú, que se te da mejor, y te invito a unas cañas.',pide:'Hacerle el presupuesto',plazo:'Hoy',segun:'Unas cañas, algún día',n:'45 min de trabajo. Las cañas, ya si eso.',si:'¡Te debo una! Con la de ayer, siete.',no:'Pues nada. Ya se me dará mejor a mí.',e:{am:{Begoña:2}},ne:{am:{Begoña:-1}}},
 toni:{q:'Toni',hola:'¿Me lo haces tú? Te invito a lo que quieras. Hasta 4 €.',pide:'Hacerle lo suyo',plazo:'Hoy',segun:'4 € en monedas',n:'45 min de trabajo y 4 € en monedas de diez.',si:'Eres mi referente. ¿Tú qué haces aquí exactamente?',no:'Vale. Busco un vídeo.',e:{din:4,am:{Toni:2}},ne:{}}
};
/* descansos: con quién puedes hablar cada día */
const RATOS=[
 {Iker:{t:'¿Este gris es gris?',op:[['Lo inspecciono','',{am:{Iker:1}},'gris'],['Sí, es gris','Lo has dicho sin mirar. Se nota.',{am:{Iker:-1}}]]},Begoña:{t:'Si preguntan, he ido a una reunión. Contigo. Aquí.',op:[['Muy productiva','Así me gusta. Te mando el acta.',{am:{Begoña:1}}],['Yo no miento','Uy. Qué mal ambiente de reunión.',{am:{Begoña:-1}}]]}},
 {Iker:()=>s.fl.critica?{t:'Begoña me ha enviado una captura. «Un poco pesado.» ¿Quién será?',op:[['Perdona, Iker','Te perdono. En azul.',{am:{Iker:0}}],['Será otro','Sale tu foto. Y tu nombre. En azul.',{am:{Iker:-1}}]]}:{t:'Me han dicho que me has defendido. Nadie me defiende desde el logo de 2021.',op:[['Para eso estamos','Te he hecho un icono.',{am:{Iker:1}}]]},Toni:{t:'¿Te puedo preguntar una cosa? ¿A qué nos dedicamos?',op:[['Hacemos webs','Ah. Yo creía que muebles.',{am:{Toni:1}}],['Nadie lo sabe','Uf, menos mal. Pensaba que era yo.']]}},
 {Merche:{t:'Entre nosotros: ¿has visto a alguien perdiendo el tiempo?',op:[['A Toni','Gracias. 5 € por colaborar. Es un programa nuevo.',{din:5,am:{Toni:-2}}],['A nadie','Qué compañerismo. Qué sospechoso.',{am:{Toni:1,Merche:-1}}],['A usted, ahora mismo','Yo estoy midiendo el tiempo. No es lo mismo.']]},Toni:{t:'¿Tú crees que me renuevan?',op:[['Seguro que sí','¿Me lo puedes poner por escrito?',{am:{Toni:1}}],['Haz copia de tus cosas','Solo tengo una grapadora. ¿Se puede copiar?']]}},
 {Begoña:{t:'¿Me debes tú una o te la debo yo?',op:[['Me la debes tú','Toma, 5 €. Y no se lo digas a Toni, que le debo doce.',{din:5}],['Estamos en paz','Qué raro suena eso aquí.',{am:{Begoña:1}}]]},Iker:{t:'He puesto tu foto en la web. Te he quitado un poco de cansancio.',op:[['¿Solo un poco?','Había que dejar algo tuyo.',{am:{Iker:1}}],['Pon a Toni','Ya está Toni. Está en todas.']]}},
 {Toni:{t:'¡Me han renovado! Hasta el martes.',op:[['¡Enhorabuena!','Voy a comprar una planta. De las rápidas.',{am:{Toni:1}}]]},Merche:{t:'Ten, el formulario por si alguien se va. Lo reparto al azar. A ti el primero.',op:[['Qué casualidad','Sí. Y viene ya con tu nombre.'],['No me hace falta','Claro. Te lo dejo debajo del teclado.']]}}
];
/* qué pasa después de cada visita: día → { n.º de visita: [sucesos] } */
const TRAS=[{1:['regalo'],2:['rato'],4:['vera']},{0:['critica'],2:['rato'],3:['iker','vera']},{1:['taza'],2:['begona'],3:['rato'],4:['vera']},{0:['cumple'],1:['azar'],2:['rato'],3:['toni','vera']},{1:['rumor'],2:['rato'],3:['azar'],4:['vera']}];
FINES.splice(2,0,[s=>s.vera.si,'Mesa nueva','Lunes, 9:00. Silla buena, fruta de verdad y nadie te conoce. Se acerca alguien con un papel en la mano.',['charla','Tu nuevo compañero','¿Tienes un minuto?']]);

/* ───── chat a pantalla completa, con tecla del jefe ───── */
let chT=0;
const COLOR={Toni:'#b4560f',Iker:'#4a4458',Begoña:'#b02a78',Merche:'#6a48bd','Don Ramiro':'#34406e',Vera:'#2a5f8f'};
function chat(c,fin){fase='chat';nota('');modo('chatea');tapado=false;clearTimeout(chT);const C=$('charlon'),L=$('chl'),F=$('chf');C.hidden=false;$('chn').textContent=c.n;C.style.setProperty('--c',c.c||'#1f6b57');L.innerHTML='';F.innerHTML='';$('hoja').hidden=true;$('disi').textContent='Disimular';esc.mide();
 const di=(q,t)=>{const b=document.createElement('p');if(q=='yo')b.className='yo';else if(L.lastElementChild?.dataset.q!=q){const n=document.createElement('b');n.textContent=q;n.style.color=COLOR[q]||'#1f6b57';b.append(n)}b.dataset.q=q;b.append(t);L.append(b);L.scrollTop=L.scrollHeight;son.pop(q=='yo')};
 const pasa=(m,f)=>{let i=0;const t=()=>{if(fase!='chat')return;if(tapado){chT=setTimeout(t,200);return}if(i<m.length){di(...m[i++]);chT=setTimeout(t,quieto?40:650+m[i-1][1].length*26)}else f()};chT=setTimeout(t,quieto?30:450)};
 const paso=p=>pasa(p.m,()=>{F.innerHTML=p.op.map((o,i)=>`<button class="boton" data-o="${i}">${o[0]}</button>`).join('');L.scrollTop=L.scrollHeight;F.onclick=e=>{const b=e.target.closest('[data-o]');if(!b)return;const o=p.op[b.dataset.o];F.innerHTML='';F.onclick=null;di('yo',o[0]);const r=typeof o[1]=='function'?o[1]():o[1];if(typeof o[1]=='function')efecto({din:r[0][1].includes('ganado! 12')?9:-3});else efecto(o[2]);
   pasa(r,()=>{const sig=(p.y||c.y||[]).shift?.();if(sig)return paso({...sig,y:p.y||c.y});F.innerHTML='<button class="boton b" id="chx">Guardar el móvil</button>';L.scrollTop=L.scrollHeight;$('chx').onclick=()=>{son.toca();clearTimeout(chT);finRonda();C.hidden=true;fase='';fin()}})}});
 paso({...c,y:c.y?[...c.y]:[]});if(aSalvo||!s.sem&&s.d<2)aSalvo=0;else{ronda(s.fl.vig?2500+Math.random()*3000:4500);s.fl.vig=1}}
$('disi').onclick=()=>{tapado=!tapado;$('hoja').hidden=!tapado;$('disi').textContent=tapado?'Volver al chat':'Disimular';$('disi').classList.toggle('ya',!!vig&&!tapado);son.toca()};
$('hoja').innerHTML='<b>Informe_T4_definitivo</b><div>'+Array.from({length:56},(_,i)=>`<i>${i%4?((i*7919)%9000+100).toLocaleString('es-ES'):['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio'][(i/4|0)%7]}</i>`).join('')+'</div>';

/* ═════════ EL CUERPO: café, baño y comida ═════════ */
/* vej: ganas de baño 0-100 · ene: energía 0-100 · caf: cafés de hoy · com: 1 si has comido */
let cu={vej:10,ene:80,ult:540,caf:0,com:0,wc:0,pap:0,baja:0,di:{}},aSalvo=0,bar=0;
const nuevoCuerpo=()=>{cu={vej:10,ene:s.des2?100:s.tarde||s.frio?55:80,ult:540,caf:0,com:0,wc:0,pap:0,baja:0,di:{}};bar=0;aSalvo=0;s.des2=0};
const ene=n=>cu.ene=Math.max(0,Math.min(100,cu.ene+n)),vej=n=>cu.vej=Math.max(0,Math.min(100,cu.vej+n*(n>0&&s.nw&&s.nw.vej||1)));
const fac=()=>cu.ene<25?1.5:cu.ene>80?.75:1,real=t=>t.fija?t.m:Math.round(t.m*fac());
const temblor=()=>cu.caf>2&&Math.random()<.3?2:1;
const comeYa=()=>conC()&&!cu.com&&s.hora>=840&&s.hora<960;
function cuerpo(){$('escena').classList.toggle('sinc',!conC());if(s.mom!='dia'||!conC()){cu.ult=s.hora;return}const d=s.hora-cu.ult;cu.ult=s.hora;const k=[.75,.9,1,1.05,1.1,1.1][s.sem];if(d>0){vej(d/4.8*k);ene(-d/4.4*k)}
 for(const[k,v,m]of[['ge',cu.ene,cu.ene<25],['gw',cu.vej,cu.vej>=70]]){const g=$(k);g.querySelector('b').style.height=Math.round(v)+'%';g.classList.toggle('mal',m);g.setAttribute('aria-label',(k=='ge'?'Energía: ':'Ganas de ir al baño: ')+Math.round(v)+' %')}}
/* cada aviso sale una vez; el del baño se repite después de ir */
function avisaCuerpo(){if(fase!='libre')return;const A=[
  ['w2',cu.vej>=100,'No aguantas más. Hasta que no vayas al baño, no trabajas','ko'],
  ['e0',conC()&&!cu.com&&s.hora>=960,'No has comido. Te suena la barriga en las reuniones','ko',()=>{cu.ene=Math.min(cu.ene,20)}],
  ['c',comeYa(),'Las 14:00. Comer es sagrado: lo pone en tu contrato','pista'],
  ['e1',cu.ene<25,'Se te cierran los ojos. Sin café, todo te cuesta un 50 % más','ko'],
  ['w1',cu.vej>=70,'Tienes ganas de ir al baño','pista']];
 for(const[k,si,t,c,f]of A)if(si&&!cu.di[k]){cu.di[k]=1;if(k=='w2')cu.di.w1=1;f&&f();son.vibra();cuerpo();setTimeout(()=>{if(fase=='libre')avisa(t,c,6000)},quieto?0:80);break}}

/* ───── el baño ───── */
const OCUPA=[['Ocupado. Es Ramiro. Está cerrando un trato de pádel por teléfono.','«¿Del uno al diez, cuánta prisa?» Has dicho once. Sale.'],['Ocupado. Es Toni. Pregunta si la cisterna es «Guardar» o «Guardar como».','Le has dicho que tire de la cadena. Le ha parecido ingenioso.'],['Ocupado. Es Iker. Dice que el azulejo no está alineado.','Le has dado la razón. Sale llorando, pero sale.']];
function alWc(){nota("");if(cu.vej<25){carta('El baño','No tienes ganas, pero aquí no llega la luz de Ramiro.');return elige([[msgs.length?'Leer los mensajes tranquilo':'Esconderme 10 minutos',()=>conMovil(10)],['Salir',vale]])}
 if(cu.atasco){gasta(10);cu.atasco=0;return dentro('Has esperado diez minutos a que bajara el agua. Y la maqueta.')}if(!cu.wc&&Math.random()<.4){cu.wc=1;const o=OCUPA[Math.random()*OCUPA.length|0];carta('El baño',o[0]);return elige([['Esperar (10 min)',()=>{gasta(10);dentro()}],['Aporrear la puerta',()=>{gasta(3);dentro(o[1])}]])}
 dentro()}
function dentro(t='Libre. Por fin.'){carta('El baño',t);elige([['Rápido (5 min)',()=>{gasta(5);alivio()}],[msgs.length?'Con el móvil: leer mensajes':'Con el móvil (15 min)',()=>{gasta(msgs.length?5:15);alivio(1)}]])}
function alivio(mov){cu.vej=0;cu.di.w1=cu.di.w2=0;hud();objetivo();son.cisterna();
 if(!cu.pap&&Math.random()<.3){cu.pap=1;carta('El baño','No hay papel.');return elige([['Escribir a Toni',()=>{gasta(10);efecto({am:{Toni:1}});fuera('Toni ha traído papel. De impresora. Reciclado.')}],['Usar el informe T4',()=>{efecto({din:-5});fuera('Ramiro ha preguntado por el informe. Se lo imprimes otra vez: 5 €.')}],['Esperar un milagro',()=>{gasta(15);fuera('Merche ha pasado un rollo por debajo de la puerta. No ha dicho nada. Nunca lo dirá.')}]])}
 mov?conMovil(0):fuera('Mucho mejor. Ves la vida de otra manera.')}
function fuera(t){vale();carta('El baño',t);hud();objetivo()}
function conMovil(m){vale();if(m)gasta(m);if(msgs.length){aSalvo=1;const k=msgs.shift();objetivo();return leeMsg(k)}ene(12);fuera('Has visto catorce vídeos de gente centrando cosas. Descansa mucho.')}

/* ───── la cafetera y la comida ───── */
function laCafetera(){carta('La cafetera',cu.rota&&!comeYa()?'Tiene un cartel: «No. Firmado: la cafetera».':comeYa()?'Es la hora de comer. Huele a lentejas y a cable.':cu.caf>2?'Otro más y hablas en código.':'El café espabila. Luego pasa factura.');const l=[];
 if(comeYa())l.push(['Comer el táper (30 min)',()=>{vale();son.micro();gasta(30);cu.com=1;ene(45);vej(5);hud();carta('La cocina',s.tuper?'Las lentejas de la madre de Iker. Con hueso. Casi lloras.':'Macarrones de ayer, fríos por el centro. Como deben ser.');objetivo()}]);
 if(!cu.rota)l.push([`Café de máquina (${s.nw&&s.nw.cafe||1} €)`,()=>{vale();cu.caf++;dinero(-(s.nw&&s.nw.cafe||1));son.cafetera();gasta(5);ene(35);vej(9);hud();carta('La cafetera',cu.caf>2?'Te tiemblan las manos. Ojo con los botones.':['Sabe a lápiz. Pero qué velocidad.','Ha salido sopa. Te la has bebido igual.'][cu.caf%2]);objetivo()}]);l.push(['Bajar al bar',()=>{vale();cu.baja=1;carta('La cafetera','La cafetera lo entiende. Ve al ascensor.');objetivo();esc.ir('salida')}]);
 elige(l)}

/* ───── el bar de Paqui ───── */
const CAFES={
 Toni:[{t:'He pedido un café solo, pero me ha dado pena y me he sentado con él.',op:[['Has hecho bien','Le he puesto nombre. Se llama Iván.',{am:{Toni:1}}],['Toni, bebe','Iván sabía a poco.']]},{t:'¿Los becarios tenemos descanso o esto ya es que me he ido?',op:[['Es descanso','¡Qué bien! Llevo desde octubre comiendo de pie.',{am:{Toni:1}}],['Te has ido','Pues se está genial.']]}],
 Iker:[{t:'El logo de este bar no tiene márgenes. No puedo tragar.',op:[['A mí tampoco me baja','Por fin alguien que sufre bien.',{am:{Iker:1}}],['Cierra los ojos','Lo sigo viendo. Más grande.']]},{t:'Me han pedido un logo «que sonría, pero en serio».',op:[['Pon una grapa','Una grapa. Es perfecto. Te odio.',{am:{Iker:1}}],['Di que no','¿Eso se puede? ¿Desde cuándo?',{am:{Iker:1}}]]}],
 Begoña:[{t:'Si alguien pregunta, esto es una comida con un cliente. Tú eres el cliente.',op:[['Quiero el logo más grande','Qué bien lo haces. Pago yo.',{din:2,am:{Begoña:1}}],['Soy programador','Pues hoy has venido de incógnito.']]},{t:'He vendido una web con garantía de por vida. ¿De la vida de quién, no lo he puesto.',op:[['De la web','Uf. Pues entonces, dos semanas.',{am:{Begoña:1}}],['De la mía','Cuídate mucho, entonces.']]}],
 Merche:[{t:'No estoy controlando. Estoy tomando café con una libreta.',op:[['Le invito','Esto no consta. El café, sí.',{din:-2,am:{Merche:1}}],['¿Qué apunta?','«Hace preguntas.»']]},{t:'Un descanso son 20 minutos. Llevas 4 con 30. Vas bien.',op:[['Gracias por el dato','Es un placer. Literalmente, mi único placer.',{am:{Merche:1}}],['¿Y usted?','Yo no descanso. Superviso sentada.']]}],
 'Don Ramiro':[{t:'¡Hombre! ¿Tú no estabas trabajando? Yo sí. Esto es una reunión.',op:[['Pues me reúno','Así me gusta. Iniciativa. Apunta los cafés a la empresa. No, a la tuya.',{din:-3}],['Estoy de descanso','¿Hay descansos? ¿Desde cuándo? ¿Puedo yo?']]}]
};
function enBar(){nota("");cu.baja=0;bar=1;son.ascensor(.8);son.copas(1,.3);const l=[],pide=(p,m,e,v,t,o={})=>()=>{vale();son.vapor(1.4,0,'fx');son.copas(1.2,0);dinero(-p);gasta(m);cu.caf+=o.caf||0;if(o.com)cu.com=1;ene(e);vej(v*.4);hud();carta('Paqui',t,'',1);elige([['Sentarme un rato',compania]])};
 l.push(['Un cortado (2 €)',pide(2,12,55,26,'Aquí tienes. Con galleta. La galleta es de 2019, pero es de marca.',{caf:1})]);
 if(comeYa())l.push(['El menú del día (9 €)',pide(9,40,90,20,'Lentejas o sopa. Es lo mismo: depende de cuándo mires.',{com:1})]);else l.push(['Cortado y tostada (4 €)',pide(4,18,75,28,'Con tomate. Si la quieres con aguacate, hay un sitio para ti. No es este.',{caf:1})]);
 l.push(['Un descafeinado (2 €)',pide(2,10,8,24,'¿Un descafeinado? ¿Estás bien en casa?')]);
 carta('Paqui',cu.caf>1?'¿Otra vez tú? Te voy a poner una placa.':comeYa()?'¿Comes o vienes a mirar?':'¿Lo de siempre?','',1);elige(l)}
function compania(){vale();const q=Math.random()<.18?'Don Ramiro':(l=>l[Math.random()*l.length|0])(Object.keys(CAFES).filter(q=>q!='Don Ramiro'&&esta(q))),l=CAFES[q],r=l[(nDia()+cu.caf)%l.length];carta(q,r.t,'',1);elige(r.op.map(([t,re,e])=>[t,()=>{vale();efecto(e);carta(q,re,'',1);elige([['Volver a la oficina',()=>{bar=0;son.ascensor(.8);vale();avisa('De vuelta. Nadie se ha dado cuenta. Creo.','');objetivo()}]])}]))}
/* se te hace tarde por dentro: no puedes hacer nada hasta ir al baño */
const BAILA={Toni:'¿Estás bailando? ¿Es por mí?',Iker:'Te mueves mucho. Me desalineas.',Begoña:'Uy, qué prisa llevas. Luego me cuentas. O no.',Merche:'Tiene usted una norma para eso. Y una puerta, al fondo.','Don Ramiro':'¿Qué te pasa en las piernas? ¿Juegas al pádel?','Sr. Puchades':'Siéntese. No, mejor no se siente.'};
const noAguanto=k=>{carta(k in BAILA?k:'Tú',BAILA[k]||'Así no puedes hacer nada. Primero, el baño.','',k in BAILA&&activos.some(a=>a.q==k)?1:0);avisa('Al baño: a la derecha, pasado el servidor','ko')};
function dormido(){gasta(30);cu.ene=30;hud();esc.apagon(1);son.ronca();setTimeout(()=>esc.apagon(0),quieto?0:1100);carta('Tu mesa','Te has dormido encima del teclado. 30 minutos. Has escrito cuatro mil eñes.');objetivo()}
$('ge').onclick=()=>{if(fase=='libre'){son.toca();vale();esc.ir('cafe')}};$('gw').onclick=()=>{if(fase=='libre'){son.toca();vale();esc.ir('wc')}};
{const I=(id,f)=>{const P=new Px(12,12);f(P);P.pinta($(id).querySelector('canvas'))};
 I('ge',P=>P.r(1,4,8,7,'#e6dfc4').r(9,5,2,1,'#e6dfc4').r(10,6,1,2,'#e6dfc4').r(9,8,2,1,'#e6dfc4').r(2,4,6,2,'#553a2d').r(3,0,1,3,'#aaa493').r(6,1,1,2,'#aaa493'));
 I('gw',P=>P.r(1,1,8,9,'#e6dfc4').r(3,3,4,4,'#858074').r(4,4,2,2,'#12100f').r(8,4,3,8,'#cfc7ab').r(8,8,3,1,'#858074'));
 const c=$('taza'),P=new Px(22,16);P.r(5,5,11,7,'#e6dfc4').r(13,5,3,7,'#aaa493').r(16,6,3,1,'#cfc7ab').r(18,7,1,3,'#cfc7ab').r(16,9,3,1,'#cfc7ab').r(6,5,9,2,'#553a2d').r(2,13,17,2,'#cfc7ab').r(4,12,13,1,'#aaa493').r(8,0,1,3,'#cfc7ab').r(11,1,1,3,'#cfc7ab');P.pinta(c)}

/* ═════════ EL OFICIO: minijuegos de programar, correo y planner ═════════ */
/* bug: toca la línea mala y elige el arreglo (el primero es el bueno; se barajan) */
const MINIS={
 gris:{tipo:'color',ti:'¿Este gris es gris?',ord:'Iguala tu color al suyo. Si acabas con tres cifras iguales, es gris.',clase:'gris-de-iker',de:'888',a:'789',fin:'#789: más azul que rojo. No es gris.',res:'#789. Lo sabía. Es azul y finge. Gracias.'},
 'Cambiar el color de un botón':{tipo:'color',ord:'Merche quiere un verde que no dé alegría. Es este.',clase:'fichar',de:'5f5',a:'575',fin:'#575. Verde trámite.'},
 'Igualar dos azules':{tipo:'color',ord:'Hay dos azules en la web. Iker solo acepta el suyo.',clase:'enlace',de:'00f',a:'36c',fin:'#36c. Ahora hay un azul menos en el mundo.'},
 'Cambiar todos los azules':{tipo:'color',ord:'El azul más azul. Iker te ha mandado una muestra.',clase:'azul-42',de:'47b',a:'12e',fin:'#12e. No se puede ser más azul sin permiso.'},
 'Arreglar el botón de contacto':{tipo:'bug',ord:'El botón no hace nada. Toca la línea que falla.',cod:['<button id="contacto">','  Escríbenos','</button>','',"const b = $('#contaco')",'b.onclick = abrirFormulario'],mal:4,op:["const b = $('#contacto')","const b = $('#toni')","const b = $('#contaco!!')"],fin:'Faltaba una «t». La tiene Toni.'},
 'Corregir el teléfono':{tipo:'bug',ord:'Sale el teléfono de una pizzería. ¿Dónde?',cod:["const tienda = 'Muebles Puchades'",'const abierto = true','const tel = pizzeria.telefono','','pintar(tienda, tel)'],mal:2,op:['const tel = puchades.telefono','const tel = pizzeria.movil',"const tel = 'cuatro quesos'"],fin:'Arreglado. La pizzería pregunta si ha hecho algo mal.'},
 'Cambiar la foto de portada':{tipo:'bug',ord:'La portada sigue en 2020. Toca la línea que falla.',cod:['<header>','  <h1>Somos gente cercana</h1>','  <img src="equipo_2020.jpg"','       alt="El equipo">','</header>'],mal:2,op:['  <img src="equipo_2026.jpg"','  <img src="equipo_2020_v2.jpg"','  <img src="ramiro_con_pelo.psd"'],fin:'Ya no salís con mascarilla. Alguno ha perdido.'},
 'Arreglar el formulario':{tipo:'bug',ord:'Los mensajes de los clientes le llegan a Toni.',cod:['form.onsubmit = () => {','  const msg = form.leer()',"  enviar(msg, 'toni')","  decir('¡Gracias!')",'}'],mal:2,op:["  enviar(msg, 'puchades')","  enviar(msg, 'todos')",'  enviar(toni)'],fin:'Toni ya no vende sofás. Llevaba dos.'},
 'Quitar una coma':{tipo:'bug',ord:'Sobra una coma. Iker la oye por las noches.',cod:['<h1>Hacemos webs</h1>','<p>Rápidas, bonitas','y baratas.</p>','<p>Elige, dos.</p>','<a href="/contacto">Hola</a>'],mal:3,op:['<p>Elige dos.</p>','<p>Elige; dos.</p>','<p>Elige, tres.</p>'],fin:'Coma eliminada. Se ha hecho el silencio.'},
 'Quitar mi cara de la web':{tipo:'bug',ord:'Toni ocupa toda la portada. Toca la línea que falla.',cod:['.portada {','  height: 100vh;','  background: url(toni.jpg);','  background-size: cover;','}'],mal:2,op:['  background: url(oficina.jpg);','  background: url(toni_serio.jpg);','  background: toni;'],fin:'Toni ha vuelto a su tamaño natural.'},
 'Cambiar mi contraseña':{tipo:'bug',ord:'Pone bien la clave y le dice que no es él.',cod:['const clave = leerClave()','','if (clave != guardada) {','  entrar()','} else {',"  decir('Usted no es usted')",'}'],mal:2,op:['if (clave == guardada) {',"if (clave != 'sofá1') {",'if (true) {'],fin:'Era al revés. Entraban todos menos él.'},
 'Arreglar un «Comrpar»':{tipo:'bug',ord:'Una errata en el botón más importante de la web.',cod:['<article>','  <h2>Sofá Ramón</h2>','  <span>499 €</span>','  <button>Comrpar</button>','</article>'],mal:3,op:['  <button>Comprar</button>','  <button>Compra r</button>','  <button>Comparar</button>'],fin:'Nadie había comprado desde mayo. Ahora se entiende.'},
 'Quitar un «undefined»':{tipo:'bug',ord:'La web saluda así: «Hola, undefined».',cod:["const usuario = { nombre: 'Olga' }",'','titulo.textContent =',"  'Hola, ' + usuario.nombr"],mal:3,op:["  'Hola, ' + usuario.nombre","  'Hola, ' + undefined","  'Hola, quien seas'"],fin:'Olga ya no se llama undefined. Le había cogido cariño.'},
 'Arreglar el saludo':{tipo:'bug',ord:'La web da las buenas noches a las nueve de la mañana.',cod:['const hora = ahora()',"let saludo = 'Buenos días'",'','if (hora > 2) {',"  saludo = 'Buenas noches'",'}'],mal:3,op:['if (hora > 20) {','if (hora < 2) {','if (hora = 20) {'],fin:'Le faltaba un cero. Como a tu nómina.'},
 'Quitar un precio negativo':{tipo:'bug',ord:'Un sofá cuesta −40 €. Han venido catorce personas.',cod:['const coste = 300','const margen = 340','','const precio = coste - margen','','pintar(precio)'],mal:3,op:['const precio = coste + margen','const precio = -coste','const precio = margen - margen'],fin:'Ahora cuesta 640 €. Se han ido las catorce.'},
 'Quitar la nieve de la web':{tipo:'bug',ord:'Nieva tanto que no se lee el menú.',cod:['const invierno = true','','if (invierno) {','  nevar({ copos: 900000 })','}'],mal:3,op:['  nevar({ copos: 90 })','  nevar({ copos: 900001 })','  quitar(menu)'],fin:'Nevada ligera. Merche ha guardado la pala.'},
 'Arreglar lo que arregló Toni':{tipo:'bug',ord:'Toni lo hizo ayer por ti. Funciona al revés.',cod:["const abierto = 'no'",'',"if (abierto = 'sí') {","  decir('¡Pase!')",'}'],mal:2,op:["if (abierto == 'sí') {","if (abierto = 'no') {","if (toni == 'sí') {"],fin:'Un igual de menos. Estuvo abierto toda la noche.'},
 'Mover un botón 2 píxeles':{tipo:'px',ord:'Cuadra el botón con la marca de Iker.',de:[4,5],a:[6,4],txt:'Hola',fin:'Dos a la derecha… y uno arriba. No se atrevía a decírtelo.'},
 'Mover un logo 1 píxel':{tipo:'px',ord:'Iker lo ha medido con una regla. En la pantalla.',de:[9,2],a:[8,3],txt:'Logo',fin:'Encajado. Ha dejado marca de la regla.'},
 'Centrar un div':{tipo:'flex',ord:'El reto de toda una generación. Llévalo al centro.',n:1,ops:[['flex-start','center','flex-end'],['flex-start','center','flex-end']],de:['flex-start','flex-end'],a:['center','center'],fin:'Centrado. Hay gente que se jubila sin verlo.'},
 'Repartir tres botones':{tipo:'flex',ord:'Tres botones: repartidos a lo ancho y pegados abajo.',n:3,ops:[['flex-start','center','space-between'],['flex-start','center','flex-end']],de:['center','center'],a:['space-between','flex-end'],fin:'Repartidos. Begoña pide un cuarto.'},
 'Levantar la web':{tipo:'consola',ord:'Entra, mira el error, haz sitio y reinicia.',pas:[['ssh puchades','Conectado. Hace calor aquí dentro.'],['ver errores','ERROR: disco lleno (90 GB de fotos de sofás)'],['borrar fotos_repetidas','Liberados 88 GB. Había un solo sofá.'],['reiniciar web','En marcha. Han entrado 3 personas. Es la nuera.']],tr:[['borrar todo','¿Todo, todo? Casi.']],fin:'La web respira. Puchades también.'},
 'Recuperar la base de datos':{tipo:'consola',ord:'Busca la copia, para la web, restaura y arranca.',pas:[['listar copias','copia.sql · copia_buena.sql · copia_buena_DE_VERDAD.sql'],['parar web','Web parada. Nadie lo ha notado.'],['restaurar copia_buena_DE_VERDAD','Recuperados 4.812 clientes y un tal Toni.'],['arrancar web','En marcha. Aquí no ha pasado nada.']],tr:[['borrar base_de_datos','Eso ya lo probó Toni.']],fin:'Recuperada. El amigo de Toni ya puede salir del baño.'},
 'Publicar la web de Puchades':{tipo:'consola',ord:'Baja los cambios, instala, prueba, construye y publica.',pas:[['git pull','Al día. Último cambio: «arreglo», de Toni.'],['npm install','1.204 paquetes. Uno es una croqueta.'],['npm test','12 pruebas bien. 1 ha preferido no contestar.'],['npm run build','Web construida en 4 s.'],['publicar','Publicada. Cierra los ojos y refresca.']],tr:[['publicar --sin-probar','Así empezó lo de marzo.']],fin:'¡Publicada! Toni aplaude.'},
 'Limpiar el servidor':{tipo:'consola',ord:'Mira qué ocupa, guarda una copia y borra lo viejo.',pas:[['ver espacio','Ocupado: 99 %. El 1 % tiene miedo.'],['copiar todo','Copia hecha, por si Ramiro.'],['borrar videos_de_pádel','Liberados 60 GB y la rodilla de Ramiro.']],tr:[['desenchufar','Eso hizo Toni con la nevera.']],fin:'Limpio. Se oye hasta el eco.'},
 'Vaciar el correo':{tipo:'bandeja',ord:'Tira la basura y quédate solo lo que te toca a ti.'}
};
const BASURA=[['Premios','Su jamón le echa de menos'],['Merche','Encuesta sobre las encuestas'],['Todos','RE: RE: RE: ¿quién es Marta?'],['Premios','Ha ganado otro jamón. Corra'],['Don Ramiro','Vendo moto (bajo el precio)'],['Outluk','Ha recibido usted un correo'],['Todos','Por favor, dejad de responder a todos'],['Todos','RE: Por favor, dejad de responder a todos'],['Begoña','Fotos de la cena, parte 9'],['LinkeDón','14 personas no han visto tu perfil'],['Toni','Prueba'],['Toni','Prueba 2 (esta sí)'],['Iker','Una tipografía que me ha hecho llorar'],['Pádel','Su pista le espera, Sr. Ramiro']];
/* correos con trabajo: [hora, quién, trabajo, minutos, asunto] */
const CORREOS=[
 [[690,'Iker','Centrar un div',25,'He visto un div descentrado. Estoy en el baño'],[1000,'Merche','Cambiar el color de un botón',20,'El botón de fichar da alegría. Que no la dé'],[1035,'Begoña','Arreglar un «Comrpar»',20,'En la web pone «Comrpar». ¿Es francés?']],
 [[665,'Begoña','Repartir tres botones',20,'Los tres botones están muy juntos. Se miran'],[900,'Olga','Quitar un «undefined»',20,'La web me llama undefined']],
 [[645,'Toni','Arreglar el saludo',20,'La web me ha dado las buenas noches. ¿Me voy?'],[870,'Iker','Igualar dos azules',20,'Hay dos azules. Solo puede quedar uno']],
 [[630,'Nuria','Quitar un precio negativo',25,'Un sofá a −40 €. Hay cola'],[865,'Toni','Limpiar el servidor',25,'El servidor dice que no le cabe nada más']],
 [[645,'Iker','Mover un logo 1 píxel',20,'He traído la regla'],[840,'Merche','Quitar la nieve de la web',20,'En la web nieva demasiado. He resbalado']]
];
/* «hoy no llego»: [mañana, era verdad lo de Outluk, era mentira, «casi está», en persona, segunda vez] */
const LUEGO={
 Toni:['Tranqui. Así practico lo de esperar','Ah, ¿por eso no me escribe nadie?','A mí me va. Me han llegado dos jamones','¡Genial! Ya se lo he dicho al cliente','¿Has venido hasta aquí para decirme que no? Qué detalle.','Eso dijiste ayer. He hecho la cuenta con los dedos'],
 Iker:['Vale. Esta noche lo miraré con los ojos cerrados','Outluk se cae porque es feo','Outluk me funciona. Feo, pero funciona','Ay. ¿«Casi» cuántos píxeles son?','Gracias por decírmelo a la cara. Tienes buena luz ahí.','Otra vez mañana. Mañana es un color que no existe'],
 Begoña:['Pues le digo al cliente que estás malo. ¿Tienes tos?','¡Por fin una excusa buena! Me la quedo','Cariño, te acabo de mandar un correo y te ha llegado','¡Eres un sol! Ya lo he vendido','Mira, el primero que me lo dice de pie. Mañana, entonces.','Ayer ya te puse malo. Hoy tendré que operarte'],
 Merche:['Lo apunto: «gestiona mal el tiempo, pero avisa»','Consta la incidencia. Constamos todos','Tengo el informe de Outluk delante. Dice que mientes','Perfecto. «Casi» lo pongo como «sí»','Ha venido, ha avisado y no ha llorado. Un siete.','Segundo aplazamiento. Al tercero te toca taza'],
 'Don Ramiro':['¿Mañana? Mañana tengo pádel. Bueno, pasado','Outluk, siempre Outluk. ¿Quién es ese señor?','Pues a mí me ha llegado lo de la moto','Así me gusta. ¿Casi qué, por cierto?','Pase, pase. ¿No llega? Yo tampoco. Mañana, hombre.','¿Otra vez? Voy a tener que mirarlo. Mañana'],
 'Sr. Puchades':['¿Mañana? Mi nuera decía que hoy','A mí también se me cae. Le doy un golpe','Mi nuera dice que eso va perfecto','¡Qué alegría! Se lo digo a mi nuera','Al menos da la cara. Siéntese en el sofá. No, en ese no.','Ayer era mañana. Hoy es mañana. Me estoy liando']
};
const HAZLO={Toni:'¡Hecho! Bueno, hecho… Mañana échale un ojo.',Iker:'Hecho. También he cambiado la letra de todo.',Begoña:'Hecho. Se lo he pasado a otro. No preguntes.',Merche:'Hecho. Te lo descuento del café: 5 €.'};
const aQ=q=>q=='Agente Robles'?'al agente Robles':q=='Sr. Puchades'?'al Sr. Puchades':q=='Sra. Quiroga'?'a la Sra. Quiroga':'a '+q;
const baraja=l=>l.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const hx=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;');

/* ───── la pantalla de tu ordenador ───── */
let mi=null;
const dime=(t,c='')=>{const e=$('mid');e.textContent=t;e.className=c;if(c){void e.offsetWidth;e.classList.add('sube')}};
const falla=(t,n=5)=>{if(!mi.t.pr){if(s.sem>1)n*=2;if(mi.ojo)n*=2}mi.mal++;mi.min+=n;son.mal();dime(mi.t.pr?t:`${t} +${n} min`,'ko')};
function gana(t){if(mi.ok)return;quitaInter();mi.ok=1;aprende(mi.K);const D=mi.d;$('mih').querySelector('p').textContent='';if(D.exp)$('mic').insertAdjacentHTML('beforeend',`<div class="exp">${marcaLen(D.len)}<p>${hx(D.exp)}</p></div>`);son.pilla();dime(t,'ok');$('mic').classList.add('listo');$('mif').innerHTML=mi.t.pr?'<button class="boton" id="miot">Otro</button><button class="boton b" id="mivu">Cambiar de lenguaje</button>':'<button class="boton" id="miok">Hecho</button>';if(enPc())$('mif').querySelector('button').focus();$('mini').scrollTop=9999}
function abreMini(t,fin){vale();nota('');fase='mini';modo('mini');const K=MINIS[t.t]?t.t:cual(t),d=MINIS[K];mi={t,d,K,fin,mal:0,min:0,ok:0};$('mini').hidden=false;$('mic').className='t-'+d.tipo;
 $('mih').innerHTML=`${t.q?`<canvas data-q="${t.q}"></canvas>`:'<canvas data-i="correo"></canvas>'}<div><h2>${d.ti||t.t}${d.len?marcaLen(d.len):''}</h2><p>${d.ord}</p></div>`;dibIcos();dime(t.pr?'Prueba. Aquí fallar es gratis.':t.m&&!t.fija?'Sin fallos, 10 minutos menos.':'');$('mif').innerHTML=(d.pis?`<button class="boton b" id="mipi">Pista${t.pr?'':' (5 min)'}</button>`:'')+(t.pr?'<button class="boton b" id="miot">Saltar</button>':'<button class="boton b" id="midej">Dejarlo para luego</button>');$('mic').innerHTML='';TIPOS[d.tipo](d,$('mic'));$('mini').scrollTop=0;quitaInter();quizaMolesta()}
function cierraMini(ok){quitaInter();const m=mi;mi=null;$('mini').hidden=true;fase='libre';modo('libre');son.toca();if(!ok&&m.min)gasta(m.min);m.fin(ok,m);esc.mide()}
$('mif').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id=='mipi'){b.disabled=true;if(!mi.t.pr)mi.min+=5;son.toca();return dime(mi.d.pis,'pis')}if(b.id=='miot'){son.toca();return otro()}if(b.id=='mivu'){son.toca();if(fase=='practica'){$('mini').hidden=true;fase='intro';return inicio()}mi=null;return practica()}cierraMini(b.id=='miok')};
const rueda=(i,n,v)=>`<div><button data-r="${i}" data-s="1" aria-label="Más ${n}">+</button><b>${v}</b><button data-r="${i}" data-s="-1" aria-label="Menos ${n}">−</button><small>${n}</small></div>`;
const TIPOS={
 color(d,E){const v=[...d.de].map(c=>parseInt(c,16)),a=[...d.a].map(c=>parseInt(c,16)),N=['Rojo','Verde','Azul'],h=()=>v.map(x=>x.toString(16)).join('');
  E.innerHTML=`<div class="mues"><i style="background:#${d.a}"><span>El suyo</span></i><i id="mtuyo"><span>El tuyo</span></i></div><pre>.${d.clase} {\n  background: <b id="mhex"></b>;\n}</pre><div class="ruedas">${N.map((n,i)=>rueda(i,n,0)).join('')}</div><div class="dos"><button class="boton b" id="mins">Inspeccionar</button><button class="boton" id="mcom">Comprobar</button></div>`;
  const P=()=>{$('mtuyo').style.background='#'+h();$('mhex').textContent='#'+h();E.querySelectorAll('.ruedas b').forEach((b,i)=>b.textContent=v[i].toString(16))};P();
  E.onclick=e=>{const b=e.target.closest('button');if(!b||mi.ok)return;if(b.dataset.r){const i=+b.dataset.r;v[i]=Math.max(0,Math.min(15,v[i]+ +b.dataset.s*temblor()));son.toca();const p=E.querySelectorAll('.ruedas small')[i];p.textContent=N[i];p.className='';return P()}
   if(b.id=='mins'){b.disabled=true;mi.min+=10;son.toca();return dime(`rgb(${a.map(x=>x*17).join(', ')}). Divide entre 17: ${a[0]*17} ÷ 17 = ${a[0]}${a.some(x=>x>9)?'. Y del 10 al 15 son letras: de la «a» a la «f».':'.'}`,'pis')}
   const ok=v.every((x,i)=>x==a[i]);E.querySelectorAll('.ruedas small').forEach((p,i)=>{p.textContent=v[i]==a[i]?'Clavado':v[i]<a[i]?'Falta':'Sobra';p.className=v[i]==a[i]?'ok':'ko'});ok?gana(d.fin):falla('No es ese.')}},
 bug(d,E){const L=()=>d.cod.map((l,i)=>`<button data-l="${i}"><em>${i+1}</em><code>${hx(l)||' '}</code></button>`).join('');E.innerHTML=`<div class="edi">${L()}</div><div class="arr"></div>`;let ya=0;
  E.onclick=e=>{const b=e.target.closest('button');if(!b||mi.ok)return;
   if(b.dataset.l){if(ya||!d.cod[b.dataset.l])return;if(+b.dataset.l!=d.mal){b.classList.add('bien');return falla('Esa línea está bien.')}ya=1;b.classList.add('mal');son.ojo();dime('¡Esa es! ¿Qué pones en su lugar?','pis');E.querySelector('.arr').innerHTML=baraja(d.op.map((o,i)=>[o,i])).map(([o,i])=>`<button data-f="${i}"><code>${hx(o.trim())}</code></button>`).join('');return}
   if(b.dataset.f=='0'){const l=E.querySelector('.mal');l.className='arre';l.querySelector('code').textContent=d.op[0];E.querySelector('.arr').innerHTML='';gana(d.fin)}else{b.disabled=true;falla('Eso lo rompe más.')}}},
 px(d,E){const v=[...d.de],N=['left','top'];E.innerHTML=`<div class="lona"><i class="guia" style="left:${d.a[0]*5}%;top:${d.a[1]*10}%"></i><i class="caja">${d.txt}</i></div><pre>.boton {\n  left: <b></b>;\n  top: <b></b>;\n}</pre><div class="ruedas">${N.map((n,i)=>rueda(i,n,0)).join('')}</div>`;
  const P=()=>{const c=E.querySelector('.caja');c.style.left=v[0]*5+'%';c.style.top=v[1]*10+'%';E.querySelectorAll('pre b').forEach((b,i)=>b.textContent=v[i]+'px');E.querySelectorAll('.ruedas b').forEach((b,i)=>b.textContent=v[i])};P();
  E.onclick=e=>{const b=e.target.closest('[data-r]');if(!b||mi.ok)return;const i=+b.dataset.r;v[i]=Math.max(0,Math.min(i?7:14,v[i]+ +b.dataset.s*temblor()));son.toca();P();if(v[0]==d.a[0]&&v[1]==d.a[1])gana(d.fin)}},
 flex(d,E){const v=[...d.de],C=['justify-content','align-items'],cajas=c=>Array.from({length:d.n},()=>`<i class="${c}"></i>`).join('');E.innerHTML=`<div class="lona"><div class="fl" style="justify-content:${d.a[0]};align-items:${d.a[1]}">${cajas('guia')}</div><div class="fl" id="mfl">${cajas('caja')}</div></div><pre>.caja {\n  display: flex;\n  justify-content: <b></b>;\n  align-items: <b></b>;\n}</pre>${C.map((c,i)=>`<p class="prop">${c}</p><div class="tres">${d.ops[i].map(o=>`<button data-i="${i}" data-v="${o}">${o}</button>`).join('')}</div>`).join('')}`;
  const P=()=>{const f=$('mfl').style;f.justifyContent=v[0];f.alignItems=v[1];E.querySelectorAll('pre b').forEach((b,i)=>b.textContent=v[i]);E.querySelectorAll('.tres button').forEach(b=>b.setAttribute('aria-pressed',v[b.dataset.i]==b.dataset.v))};P();
  E.onclick=e=>{const b=e.target.closest('[data-v]');if(!b||mi.ok)return;v[b.dataset.i]=b.dataset.v;son.toca();P();if(v[0]==d.a[0]&&v[1]==d.a[1])gana(d.fin)}},
 consola(d,E){let k=0;E.innerHTML=`<div class="ter"><p>Servidor de la empresa. No apoyar el café.</p></div><div class="ord">${baraja([...d.pas,...d.tr]).map(([c])=>`<button data-c="${c}"><code>${c}</code></button>`).join('')}</div>`;const T=E.querySelector('.ter'),pon=(a,b,c='')=>{T.insertAdjacentHTML('beforeend',`<p class="or">$ ${a}</p><p class="${c}">${b}</p>`);T.scrollTop=T.scrollHeight};
  E.onclick=e=>{const b=e.target.closest('[data-c]');if(!b||mi.ok||b.disabled)return;const c=b.dataset.c,tr=d.tr.find(x=>x[0]==c);if(tr){b.disabled=true;pon(c,tr[1],'ko');return falla('Por los pelos.',10)}
   if(d.pas[k][0]!=c){pon(c,'Todavía no. Falta un paso antes.','ko');return falla('Ese no tocaba.')}b.disabled=true;pon(...d.pas[k]);son.escribe(6);dime('');if(++k==d.pas.length)gana(d.fin)}},
 bandeja(d,E){const mios=s.guar.map(c=>({q:c.q,a:c.a,c})),l=baraja([...mios,...baraja(BASURA).slice(0,10-Math.min(6,mios.length)).map(([q,a])=>({q,a}))]),tot=1000*Math.max(1,s.mil);let i=0;mi.que=[];mi.per=[];
  E.innerHTML=`<p class="mil"><b></b><span>sin leer</span></p><div class="carta"></div><div class="dos"><button class="boton b" data-b="0">A la basura</button><button class="boton" data-b="1">Es para mí</button></div><button class="todo">Seleccionar todo y borrar</button>`;
  const P=()=>{E.querySelector('.mil b').textContent=Math.round(tot*(1-i/l.length)).toLocaleString('es-ES',{useGrouping:true});const c=l[i],h=E.querySelector('.carta');if(!c){h.innerHTML='<p>Bandeja vacía. Guarda silencio. Escucha.</p>';E.querySelectorAll('button').forEach(b=>b.disabled=true);const n=mi.que.length,p=mi.per.length;return gana(p?`Has borrado a ${[...new Set(mi.per.map(c=>c.q))].join(' y a ')}. Se lo va a tomar mal.`:n?`Cero correos. Y ${n==1?'una cosa nueva':n+' cosas nuevas'} en el planner.`:'Cero correos. Disfrútalo: dura un minuto.')}
   h.innerHTML=`<b>${c.q}</b><p>${c.a}</p>`;h.classList.remove('entra');void h.offsetWidth;h.classList.add('entra')};P();
  const tira=c=>{if(c.c)mi.per.push(c.c)};
  E.onclick=e=>{const b=e.target.closest('button');if(!b||mi.ok)return;if(b.className=='todo'){while(i<l.length)tira(l[i++]);son.papel(2);son.papel(2,.15);return P()}const c=l[i++];if(b.dataset.b=='1'){if(c.c){mi.que.push(c.c);son.toca();dime('Apuntado en el planner.','ok')}else falla('Era basura.')}else{tira(c);son.papel(1.6);dime('')}P()}}
};

/* ───── tareas: hacerlas, apuntarlas, aplazarlas ───── */
let hechasL=[],cor=new Set,planA=-1,avi18=0;
const libreT=t=>!t.dec&&!t.ped;
function trabaja(t){const pa=real(t);abreMini(t,(ok,m)=>{if(!ok){objetivo();return}
  gasta(Math.round(Math.max(5,pa-(m.mal||t.fija?0:10)+m.min)));if(!t.fija)cafe=0;tacha(t);
  if(t.fija){for(const c of m.que)mete(c);for(const c of m.per)efecto(c.q in s.am?{din:-5,am:{[c.q]:-1}}:{din:-5});s.guar=[];s.mil=0;avisa(m.per.length?`Correo a cero. ${m.per.length*5} € menos: borraste trabajo.`:'Correo a cero. Nadie te va a creer.',m.per.length?'ko':'')}
  else if(!t.pid)avisa('Hecho: '+t.t.toLowerCase()+(m.mal?'':'. A la primera'),'');objetivo();hud()})}
const tacha=t=>{if(t.pid)avanza(t);if(t.arco)arcoHecho(t);tareas=tareas.filter(x=>x!=t);hechasL.push(t);if(t.urg){urgente();if(!averP){dinero(10,'pri');setTimeout(()=>avisa('Web arriba sin perder un euro: +10 €',''),60)}else setTimeout(()=>avisa(`Web arriba. Se han perdido ${averP} €`,'ko'),60);efecto({am:{Fermín:1}})}if(!t.fija)setTimeout(()=>{if(s.mom=='dia')hito()},quieto?0:1600)};
const mete=c=>tareas.push({t:c.t,m:c.m,k:LUGAR[c.t]||'sitio',q:c.q});
function correoEntra(){if(fase!='libre'||s.hora>=1080)return;hoyC.forEach(([h,q,t,m,a],i)=>{if(cor.has(i)||s.hora<h||s.nw&&s.nw.correo&&s.hora<s.nw.correo)return;cor.add(i);const c={q,t,m,a};if(caida)s.hoyg.push(c);else{mete(c);son.correo();setTimeout(()=>{if(fase=='libre')avisa(`Correo de ${q}: «${a}»`)},quieto?0:60)}})}
/* al fichar la salida: lo que no entró en el correo se queda para mañana */
function cierraDia(){for(const t of tareas.filter(t=>t.vence))fallaP(t);if(caida)hoyC.forEach(([h,q,t,m,a],i)=>{if(!cor.has(i)){cor.add(i);s.hoyg.push({q,t,m,a})}});const f=tareas.some(t=>t.fija);s.mil=(f?s.mil:0)+(caida?1:0);s.guar=[...(f?s.guar:[]),...s.hoyg];s.hoyg=[];tareas=tareas.filter(t=>!t.fija)}
const aplaza=(t,x={})=>{tareas=tareas.filter(y=>y!=t);s.lis.push({t:t.t,m:t.m,k:t.k,q:t.q,r:t.r,apl:(t.apl||0)+1,...x})};
const pesa=q=>q in s.am?{am:{[q]:-1}}:{din:-5};
function porGuasap(t){const R=LUEGO[t.q],f=()=>{fase='libre';modo('libre');objetivo();avisa('Para mañana: '+t.t.toLowerCase());esc.mide()};
 chat({n:'Guasap · '+t.q,c:'#1f6b57',m:t.apl?[[t.q,'¿Cómo va lo mío? Lo de ayer']]:[[t.q,'¿Cómo va lo mío?']],op:[
  ['No me ha dado tiempo. Mañana',[[t.q,t.apl?R[5]:R[0]]],{...(t.apl?pesa(t.q):{}),f:()=>aplaza(t)}],
  ['Es que se ha caído Outluk',[[t.q,caida?R[1]:R[2]]],{...(caida?{}:pesa(t.q)),f:()=>aplaza(t)}],
  ['Ya casi está',[[t.q,R[3]]],{f:()=>aplaza(t,{men:1})}]]},f)}
function enCara(t){carta(t.q,(t.apl?LUEGO[t.q][5]+'.':LUEGO[t.q][4]),'',1);aplaza(t);gasta(10);efecto(t.q in s.am&&!t.apl?{am:{[t.q]:1}}:{});objetivo();avisa('Avisado en persona. Para mañana.','')}
function seLoPides(t){const q=t.ped;carta(q,HAZLO[q],'',1);tacha(t);efecto({am:{[q]:-1},...(q=='Merche'?{din:-5}:{})});if(q=='Toni')s.lis.push({t:'Arreglar lo que arregló Toni',m:20,k:'sitio',q:'Toni'});objetivo();avisa(`${q} lo hace por ti. Ya no te debe nada.`,'')}
const amigo=t=>Object.keys(s.am).filter(q=>s.am[q]>0&&q!=t.q&&q!='Merche'||q=='Merche'&&s.am[q]>0&&q!=t.q).sort((a,b)=>s.am[b]-s.am[a])[0];

/* ───── el planner ───── */
const balance=()=>{const a=tareas.filter(libreT),f=a.reduce((n,t)=>n+real(t),0)-Math.max(0,1080-s.hora);return!a.length?['','Nada pendiente. Busca a quien tenga un «!»']:f>0?['ko',`No te da tiempo: faltan ${dur(Math.round(f))}`]:['',`Te da tiempo: sobran ${dur(Math.round(-f))}`]};
function pinPlan(){const[c,b]=balance();$('plan').innerHTML=`<h2><span>Planner</span><small>${dia().n}, hasta las 18:00</small></h2><ul>${tareas.map((t,i)=>`<li><button class="ir" data-ir="${i}"><i></i><span>${t.t}${t.fija?` (${(1000*Math.max(1,s.mil)).toLocaleString('es-ES',{useGrouping:true})})`:''}<small>${t.dec?`Ve a decírselo ${aQ(t.q)}`:t.ped?`Ve a pedírselo ${aQ(t.ped)}`:`${t.q?t.q+', ':''}${DONDE[t.k]}, ${dur(real(t)).replace(/ /g,'\u00a0')}`}</small></span></button>${t.fija||t.urg||t.vence||!libreT(t)?'':`<button class="nol" data-nol="${i}" aria-expanded="${planA==i}">No llego</button>`}${planA==i?(a=>`<div class="sal"><button data-gu="${i}">Escribirle por Guasap</button>${VAN.includes(t.q)&&!esc.fuera(t.q)?'':`<button data-de="${i}">Ir a decírselo</button>`}${a?`<button data-pe="${i}">Pedírselo ${aQ(a)}, que te debe una</button>`:'<p>Nadie te debe un favor todavía.</p>'}</div>`)(amigo(t)):''}</li>`).join('')}</ul>${listaF()?`<h3>Con fecha: hazlos cuando puedas</h3><ul>${listaF()}</ul>`:''}<ul>${hechasL.map(t=>`<li class="he"><i></i><span>${t.t}</span></li>`).join('')}</ul><p id="bal" class="${c}">${b}</p><button class="cuad" data-cua="1">Cuaderno: ${APR.length} de ${conLen.length} cosas aprendidas</button><button id="planx">Cerrar el planner</button>`;$('npl').textContent=tareas.length;$('npl').hidden=!tareas.length;$('npl').className=c}
const refBal=()=>{const[c,b]=balance(),e=$('bal');if(e){e.className=c;e.textContent=b}$('npl').className=c;if(s.hora>=1080&&!avi18&&tareas.some(libreT)){avi18=1;avisa('Son las 18:00. Lo que no hagas, avísalo desde el planner','ko',8000)}};
const abrePlan=v=>{document.body.classList.toggle('planea',v);esc.mide()};
$('bpl').onclick=()=>{if(fase!='libre')return;son.toca();vale();planA=-1;pinPlan();abrePlan(!document.body.classList.contains('planea'))};
$('plan').onclick=e=>{const b=e.target.closest('button');if(!b||fase!='libre')return;const D=b.dataset;son.toca();if(D.cua){abrePlan(false);app='cuaderno';pinMovil();return mira(1)}if(D.pg){const p=porF(D.pg);if(!p)return;vale();adel=p.id;planA=-1;abrePlan(false);return esc.ir(p.k)}if(b.id=='planx')return abrePlan(false);
 if(D.nol){planA=planA==D.nol?-1:+D.nol;return pinPlan()}const t=tareas[D.ir??D.gu??D.de??D.pe];if(!t)return;
 if(D.ir){vale();tareas=[t,...tareas.filter(x=>x!=t)];planA=-1;abrePlan(false);objetivo();return esc.ir(t.dec?t.q:t.ped||t.k)}
 planA=-1;vale();abrePlan(false);if(D.gu)return porGuasap(t);if(D.de)t.dec=1;else t.ped=amigo(t);objetivo();esc.ir(t.dec?t.q:t.ped)};

/* ═════════ GENTE NUEVA: visitas, charlas y lo que dice cada uno ═════════ */
const VAN='Manolo,Lucas,Gertru,Agente Robles,Don Eusebio,Valeria,Abril,Rafa,Don Ramiro,Sr. Puchades,Amparo,Dani,Doña Encarna,Kevin,Sra. Quiroga';
Object.assign(ROL,{Nuria:'contabilidad',Fermín:'sistemas',Olga:'redes sociales',Borja:'consultor',Salva:'recepción',Remedios:'limpieza',Amparo:'la nuera de Puchades',Dani:'mensajero'});
Object.assign(TONO,{Nuria:380,Fermín:95,Olga:470,Borja:240,Salva:140,Remedios:340,Amparo:390,Dani:290});
/* visitas que se cuelan entre las de siempre: pos = después de cuántas */
const VISITAS=[
 [{pos:2,q:'Borja',g:'f',hola:'Cuéntame qué haces. Luego se lo cuento yo a Ramiro y le cobro 900 €.',pide:'Explicar tu trabajo',plazo:'Hoy',segun:'Soy consultor',m:60,pr:['pide-puesto','segun-puesto','pide-hace','segun-hace'],pilla:'Ah, que lo pone en tu contrato. Esto lo facturo igual.',si:'¡Brutal! Ahora repítelo en inglés.',no:'Anoto: «el programador es un silo».'}],
 [{pos:1,q:'Olga',ok:1,hola:'He puesto un banner de Navidad y no sale. ¿Está tímido?',pide:'Sacar el banner de Navidad',plazo:'Hoy',segun:'Ticket 302',m:30,si:'¡Ay, qué bonito! Le pongo cuatro corazones.',no:'Pues subo una foto del banner. En mi cuaderno.'},
  {pos:4,q:'Nuria',hola:'Me falta un céntimo. Como es por ordenador, te toca a ti.',pide:'Buscar un céntimo',plazo:'Antes de fin de año',segun:'Mi calculadora',m:60,pr:['segun-n1','pide-n1','pide-hace','pide-puesto','segun-puesto','segun-hace'],pilla:'Sin ticket. Bien visto. Entonces lo busco yo, como en 2014.',si:'Empieza por marzo. De 2019.',no:'Un céntimo, hijo. Así empiezan las guerras.'}],
 [{pos:1,q:'Dani',hola:'Traigo folios para la oficina. ¿Me ayudas? Son trescientos kilos.',pide:'Descargar un palé de folios',plazo:'Ya, que estoy en doble fila',segun:'Pone «Oficina»',m:60,pr:['pide-puesto','segun-puesto','pide-hace','segun-hace','pide-n1','segun-n1'],pilla:'Programador. Ya decía yo que esos brazos…',si:'¡Crack! Lo tuyo es la espalda.',no:'Pues los dejo en el ascensor. Y que suba quien pueda.'},
  {pos:3,q:'Amparo',ok:1,hola:'Soy la nuera. Sí, existo. El logo está enorme. ¿Puedes dejarlo como estaba?',pide:'Dejar el logo como estaba',plazo:'Hoy',segun:'Ticket 316',m:30,si:'Gracias. A mi suegro le diré que es más grande.',no:'Pues esta noche cenamos otra vez hablando del logo.'}],
 [{pos:1,q:'Fermín',ok:1,hola:'El servidor lleva sin actualizarse desde que yo tenía pelo corto. Es hoy.',pide:'Actualizar el servidor',plazo:'Hoy',segun:'Ticket 325',m:40,si:'Le has gustado. Ha hecho «bip».',no:'Él te oye, ¿sabes?'},
  {pos:3,q:'Salva',hola:'Hazme una web para mi grupo. Tocamos pasodoble heavy. Somos dos.',pide:'La web del grupo de Salva',plazo:'Antes del bolo',segun:'Te guardo los paquetes',m:90,pr:['segun-n1','pide-n1'],pilla:'¿Ticket? En la puerta los pido yo, los tickets.',si:'¡Grande! Te pongo en la lista. Eres la lista.',no:'Vale. Pero tu paquete se queda donde está.'}],
 [{pos:1,q:'Borja',hola:'Aquí está mi informe. 80 páginas. Conclusión: hay que preguntarle al programador.',pide:'Leer el informe de Borja',plazo:'Hoy, a las 14:30',segun:'Ha costado 900 €',m:60,pr:['plazo-comida','pide-comida','segun-n1','pide-n1','pide-hace'],pilla:'¿Comes? ¿Todos los días? Eso es una ineficiencia.',si:'La página 40 eres tú. En un gráfico.',no:'Lo entiendo. Ramiro tampoco ha pasado del índice.'},
  {pos:3,q:'Olga',ok:1,g:'s',hola:'He publicado mi lista de la compra en la web de la empresa. Tiene 400 me gusta.',pide:'Quitar mi lista de la compra',plazo:'Ya',segun:'Ticket 334',m:30,si:'Gracias. Una pena: los yogures estaban funcionando.',no:'Pues compro lo que pone. Ya es público.'}]
];
APPS.tickets.l.push(['t302','302','Banner de Navidad que no sale','Abierto',1,0],['t316','316','Dejar el logo como estaba','Abierto',2,0],['t325','325','Actualizar el servidor','Abierto',3,0],['t334','334','Lista de la compra en la portada','Abierto',4,0]);
Object.assign(LUGAR,{'Actualizar el servidor':'servidor'});
Object.assign(RATOS[0],{Remedios:{t:'Cuidado, que está mojado. El suelo, no tú. Tú estás verde.',op:[['Soy nuevo en esto','Todos. Pero tú saludas. Anda, pasa por la esquina.',{am:{Remedios:1}}],['Llevo dos años','Pues se te ha quedado la cara del primer día.']]},Salva:{t:'Aquí no entra nadie sin que yo lo sepa. ¿Tú quién eras?',op:[['El programador','Ah, el de la impresora.',{am:{Salva:1}}],['Trabajo aquí','Eso dicen todos los que trabajan aquí.']]}});
Object.assign(RATOS[1],{Fermín:{t:'Shh. Escucha. El tercer ventilador está en si bemol.',op:[['Es bonito','Nadie había bajado a decirme eso. Bueno, aquí no se baja. Ya me entiendes.',{am:{Fermín:1}}],['¿Estás bien?','Yo sí. El cuarto ventilador, no.']]}});
Object.assign(RATOS[2],{Olga:{t:'¿Me haces una foto trabajando? Pero que parezca que me pillas.',op:[['Click','Salgo trabajando de verdad. No me reconocen ni en casa.',{am:{Olga:1}}],['Trabaja y te pillo','Uy, no. Eso se nota.']]},Nuria:{t:'¿Este ticket de 3 € es tuyo? Pone «croquetas, varias».',op:[['Sí, es mío','Honrado. Toma, te lo devuelvo.',{din:3,am:{Nuria:1}}],['Es de Ramiro','Todos son de Ramiro. Los tengo en una caja. Bueno, en cinco.',{am:{Nuria:1}}]]}});
Object.assign(RATOS[3],{Remedios:{t:'Te han dejado un papel en la mesa. No lo he leído. Dice que vayas a ver a Vera.',op:[['Gracias, Remedios','Yo no he visto nada. Tú suerte, hijo.',{am:{Remedios:1}}],['¿Qué Vera?','Eso. Muy bien. Así me gusta.',{am:{Remedios:1}}]]},Borja:{t:'¿Tienes un momento para alinear sinergias?',op:[['No sé qué es eso','Yo tampoco. Pero no lo digas en alto, que se cae el sector.'],['Ya están alineadas','¡Qué rápido! Voy a facturarlo.']]}});
Object.assign(RATOS[4],{Salva:{t:'Hoy salís todos a las tres, ¿no? Es viernes.',op:[['Ojalá','Yo a las tres miro para otro lado. Te lo dejo ahí.',{am:{Salva:1}}],['A las seis','Madre mía. ¿Y eso quién lo vigila?']]},Nuria:{t:'¡He encontrado el céntimo! Estaba en mi zapato.',op:[['¡Enhorabuena!','Cinco años buscándolo. Ahora no sé qué hacer con mi vida.',{am:{Nuria:1}}],['¿Seguro que es ese?','…No me hagas esto.']]},Fermín:{t:'Me jubilo en tres años. ¿Le pondrás música al servidor?',op:[['Todos los días','Le gusta el jazz. Pero di que es heavy.',{am:{Fermín:1}}],['¿Le gusta algo?','Le gusto yo.']]}});
/* sin nada que contar: primera vez y después */
const OCIO={Nuria:['Tres mil doscientos ocho, tres mil doscientos nueve… ¿Qué querías? Uno, dos…','No me hables, que voy por el nueve.'],Fermín:['…','… …'],Olga:['Estoy creando comunidad. Somos seis.','Ahora cinco.'],Borja:['No pares por mí. Estoy observando tu flujo.','Me ha gustado cómo has venido andando. Muy ágil.'],Salva:['Todo en orden. Ha pasado una paloma, pero venía con prisa.','Sigue en orden.'],Remedios:['¿Ves esa mancha? Es de 2016. La respeto.','Levanta los pies.']};
Object.assign(LUEGO,{
 Nuria:['Mañana. Lo apunto en el debe','Outluk me debe a mí cuatro facturas','Me acabas de confirmar una reunión por Outluk','«Casi» no es un número','Has venido en persona. Eso ya no se hace. Mañana, hijo.','Van dos días. Cobro intereses'],
 Fermín:['El servidor esperará. Yo también. Llevamos años','Lo apagué yo. Necesitaba dormir','No se ha caído. Lo tengo aquí en las rodillas','Bip','Has venido hasta aquí. Siéntate. No, ahí no, que quema. Mañana.','El servidor no se fía'],
 Olga:['Nada, lo cuento como «próximamente»','¡Ay, es tendencia! #SeCayóOutluk','Pues me acaba de llegar una oferta de yogures','¡Voy haciendo una cuenta atrás!','¡Has venido! ¿Te puedo grabar diciendo que no?','He subido «próximamente» dos veces'],
 Borja:['Perfecto: gestión de expectativas','Eso es un cuello de botella. Lo facturo','Los datos dicen otra cosa. Los datos soy yo','Me encanta esa energía. Cero resultados, mucha energía','Cara a cara. Muy humano. Lo meto en una diapositiva.','Dos aplazamientos: ya es una metodología'],
 Salva:['Sin problema. Yo de aquí no me muevo','Por aquí no ha pasado. Lo habría visto','Outluk ha entrado a las 9:02. Lo tengo apuntado','¡Olé!','Pasa, pasa. Digo, no pasa nada. Mañana.','Dos días. Se te está acabando el pase'],
 Amparo:['Mañana, pero mañana. Hoy ya invento yo algo','Te creo. A mi suegro también se le cae, pero de las manos','Te he escrito hace un minuto y me ha salido «leído»','¿Casi? Vivo con alguien que dice «casi»','Gracias por dar la cara. No estoy acostumbrada.','Segunda vez. Como le pase esto a mi suegro, no cenamos'],
 Dani:['Tranqui, yo también llego mañana','A mí se me cayó una lavadora. Eso sí que es','Colega, que tengo tu acuse de recibo','Igual que mis paquetes: «en reparto»','¡Anda! Uno que avisa. Yo dejo un papelito y corro.','Intento de entrega número dos']});
Object.assign(HAZLO,{Nuria:'Hecho. Cuadra. Todo cuadra. No me lo toques.',Fermín:'Ya estaba hecho. Lo hice en 2019, por si acaso.',Olga:'¡Hecho! Y lo he grabado. Ya tiene 12 visitas.',Remedios:'Hecho. Y te he ordenado el código. Lo tenías perdido.',Salva:'Hecho. He preguntado quién era y ha funcionado solo.'});
Object.assign(QUEJA,{Nuria:'Ayer faltabas tú y un céntimo.',Fermín:'El servidor preguntó por ti.',Olga:'He hecho una encuesta: el 80 % cree que pasaste de mí.',Borja:'Ayer no cerraste el bucle. He cerrado yo la puerta.',Salva:'Te vi salir. No dije nada. Pero te vi.',Amparo:'Ayer te esperé. Mi suegro me leyó el catálogo. Entero.',Dani:'No estabas. Te dejo un papelito.'});
Object.assign(BAILA,{Nuria:'Uno, dos, uno, dos… ¿Estás contando con los pies?',Fermín:'Los servidores no hacen eso.',Olga:'¡Ese baile! ¿Lo repites, que lo grabo?',Borja:'Noto urgencia. Muy buena actitud.',Salva:'Corre. Yo te cubro.',Remedios:'Está limpio. Corre, antes de que entre Toni.',Amparo:'Ve, ve. Yo tengo hijos y suegro.',Dani:'Te entiendo, hermano. Yo llevo una furgoneta sin baño.'});
Object.assign(CAFES,{
 Nuria:[{t:'El cortado ha subido 10 céntimos. Lo he notado en las rodillas.',op:[['Hoy invito yo','Guárdame el ticket. Siempre el ticket.',{din:-2,am:{Nuria:1}}],['Es la vida','Es el 5,2 %.']]}],
 Fermín:[{t:'Hacía seis años que no salía. ¿El sol siempre ha sido tan alto?',op:[['Ponte a la sombra','Gracias. Eres buen puerto.',{am:{Fermín:1}}],['Es una farola','Ah. Mejor.']]}],
 Remedios:[{t:'Merche cuenta los minutos. Yo cuento quién entra con Ramiro en el despacho. Nadie. Duerme.',op:[['¿Duerme?','Con antifaz. Tiene patitos.',{am:{Remedios:1}}],['No he oído nada','Muy bien. Llegarás lejos. O te dejarán tranquilo, que es mejor.',{am:{Remedios:1}}]]}],
 Salva:[{t:'He dejado a una planta vigilando la puerta.',op:[['¿Y si entra alguien?','La planta lleva gorra.',{am:{Salva:1}}],['Bien pensado','Es mejor que el anterior.']]}]
});
AZAR.push(
 {n:'La oficina',m:[['Olga','¿Hacemos un vídeo todos bailando?'],['Nuria','¿Con qué presupuesto?'],['Fermín','No']],op:[['Yo bailo',[['Olga','¡TÚ! Te pongo delante'],['Iker','Yo hago como que no os conozco']],{am:{Olga:1}}],['Que baile Ramiro',[['Don Ramiro','¿Qué hay que bailar?'],['Olga','Nada, nada']]]]},
 {n:'La oficina',m:[['Salva','Hay un coche mal aparcado en la puerta'],['Salva','Es gris'],['Iker','¿Gris o azul?']],op:[['Será de Ramiro',[['Don Ramiro','Es que no cabía de otra forma']]],['Que conteste Iker',[['Iker','Es #789'],['Salva','Lo busco por la matrícula, gracias']],{am:{Iker:1}}]]},
 {n:'La oficina',m:[['Nuria','Alguien ha pasado un ticket de 14 € en croquetas'],['Merche','Investigación abierta'],['Toni','¿Se pueden pasar las croquetas?']],op:[['Eran para un cliente',[['Nuria','¿Qué cliente?'],['Sr. Puchades','Buenísimas']],{am:{Nuria:-1}}],['Fue Toni',[['Toni','Fui yo'],['Nuria','Gracias, Toni. Te quedan 14 €']],{am:{Nuria:1,Toni:-1}}]]},
 {n:'Remedios',m:[['Remedios','Hijo, te has dejado el ordenador encendido'],['Remedios','Te he guardado lo que tenías abierto. Había 43 pestañas']],op:[['¡Gracias!',[['Remedios','De nada. La de recetas de Croqueta me la he apuntado']],{am:{Remedios:1}}],['¿Has cerrado alguna?',[['Remedios','La de «cómo dejar el trabajo». Por si pasaba alguien']],{am:{Remedios:1}}]]}
);
Object.assign(COLOR,{Nuria:'#5f5a4c',Fermín:'#2e2a2c',Olga:'#a8406a',Borja:'#2b5a7a',Salva:'#2b3a6c',Remedios:'#2f6146',Amparo:'#1f5a4a',Dani:'#a8542e'});
Object.assign(MINIS,{
 'Sacar el banner de Navidad':{tipo:'bug',ord:'El banner existe, pero está detrás de todo.',cod:['.banner {','  background: url(reno.png);','  width: 100%;','  z-index: -1;','}'],mal:3,op:['  z-index: 10;','  z-index: -99;','  z-index: porfa;'],fin:'Ha salido. El reno saluda y tapa el menú. Poquito.'},
 'Dejar el logo como estaba':{tipo:'bug',ord:'Siete rondas de cambios después, el logo no cabe.',cod:['.logo {','  width: 740%;','  margin: 0 auto;','  display: block;','}'],mal:1,op:['  width: 100%;','  width: 741%;','  width: cocina;'],fin:'Se vuelve a ver la web. Había una web debajo.'},
 'Quitar mi lista de la compra':{tipo:'bug',ord:'Se publica lo que no es. Toca la línea que falla.',cod:["const oferta = 'Sofás al 20 %'","const lista = 'yogures, pilas, pan'",'','portada.vaciar()','portada.publicar(lista)'],mal:4,op:['portada.publicar(oferta)','portada.publicar(yogures)','portada.publicar(oferta + lista)'],fin:'Fuera la lista. Alguien pregunta por los yogures.'},
 'Actualizar el servidor':{tipo:'consola',ord:'Saluda, haz copia, actualiza y reinicia. En ese orden.',pas:[['decir hola','Bip.'],['hacer copia','Copia guardada en el corazón de Fermín.'],['actualizar','Versión 2 a versión 14. Se ha saltado las vergüenzas.'],['reiniciar','Bip bip. Está contento.']],tr:[['reiniciar --a-lo-bruto','Fermín ha soltado un grito desde su sitio.']],fin:'Actualizado. Fermín se ha secado una lágrima con un cable.'}
});

/* ═════════ RETOS: un poco de cada lenguaje. No hace falta saber: se aprende fallando ═════════ */
/* [trabajo, lenguaje, tipo, quién, asunto del correo, qué hay que hacer, código, línea mala, opciones (la 1.ª es la buena), chiste, lo que aprendes, pista]
   hueco: rellena ___ · sale: qué aparece en pantalla · bug: toca la línea mala */
const LEN={HTML:'#c96248',CSS:'#547085',JavaScript:'#c9a648',TypeScript:'#3f6c9a',React:'#4f93a8',Vue:'#4f7a52','Three.js':'#8a6b7c',SQL:'#a8542e',PHP:'#6f679a',PrestaShop:'#8a3f5c','Adobe Campaign':'#a23732','After Effects':'#6a4d8a',Java:'#9c5a3a',Kotlin:'#8460a0',Swift:'#c2703a',Python:'#4a7a94',Git:'#b5502e',Bash:'#5f6b52',JSON:'#75705f',Regex:'#7a6a3a',Shaders:'#5c465a','Node.js':'#5a8a4a','Email HTML':'#86704a'};
const BANCO=[
['Poner texto a una foto','HTML','hueco','Olga','Una señora dice que la foto no le habla','Hay gente que no ve la foto. Que alguien se la lea.',['<img src="sofa.jpg"','     ___="Sofá rojo de tres plazas">'],0,['alt','foto','nombre'],'Ahora la foto habla. Y no se calla.','alt es el texto que describe una imagen. Lo leen los lectores de pantalla y Google.','Es corto y viene de «texto alternativo».'],
['Que salga el teclado de números','HTML','hueco','Begoña','Para poner el teléfono sale la eñe','Al tocar esta casilla, el móvil debe enseñar los números.',['<input type="___"','       name="telefono">'],0,['tel','telefono','numeros'],'Ya nadie pone «seis» con letras.','type="tel" abre el teclado numérico en el móvil. También existen email, date o url.','El valor está en inglés y abreviado.'],
['Unir una etiqueta con su casilla','HTML','bug','Olga','Toco «Tu correo» y no pasa nada','La etiqueta y la casilla no se conocen. Toca la que no encaja.',['<label for="correo">','  Tu correo','</label>','<input id="email" type="email">'],3,['<input id="correo" type="email">','<input id="email" type="correo">','<input for="correo" type="email">'],'Se han presentado. Van a ser muy felices.','El for de la etiqueta tiene que ser igual que el id de la casilla. Así, al tocar el texto se activa el campo.','Compara for con id.'],
['Que la tarjeta no se salga','CSS','hueco','Iker','Hay una caja que se sale y la veo al cerrar los ojos','La caja mide 100 % y encima suma el relleno. Que lo cuente dentro.',['.tarjeta {','  width: 100%;','  padding: 20px;','  box-sizing: ___;','}'],0,['border-box','content-box','caja-fuerte'],'Cabe. Iker ha vuelto a parpadear.','Con box-sizing: border-box, el ancho incluye el relleno y el borde.','Hay que contar hasta el borde.'],
['Hacer la web para móvil','CSS','hueco','Merche','En mi móvil el menú ocupa tres pantallas','Esconde el menú solo en pantallas de hasta 600 píxeles.',['@media (___: 600px) {','  .menu { display: none; }','}'],0,['max-width','min-width','movil'],'En el móvil ya no hay menú. Nadie sabe ir a ningún sitio.','@media aplica estilos según la pantalla. max-width: 600px significa «hasta 600 de ancho».','«Hasta» es un máximo.'],
['Poner tres columnas iguales','CSS','hueco','Begoña','Los sofás están en fila india','Tres columnas del mismo ancho.',['.sofas {','  display: grid;','  grid-template-columns: repeat(3, ___);','}'],0,['1fr','33','tres'],'Tres columnas. Iker ha aplaudido con un dedo.','fr es una fracción del espacio libre. Tres de 1fr se reparten el ancho por igual.','Una fracción para cada una.'],
['Quedarse con los sofás baratos','JavaScript','hueco','Begoña','Quiero ver solo los sofás que se venden','De toda la lista, deja solo los de menos de 500 €.',['const baratos = sofas.___(','  s => s.precio < 500',')'],0,['filter','map','barato'],'Queda uno. Es el de la recepción.','filter crea una lista solo con los elementos que cumplen la condición. map, en cambio, los transforma todos.','Piensa en un colador.'],
['Sumar un carrito','JavaScript','sale','Nuria','La web dice que 2 y 2 son 22','¿Qué sale por pantalla?',["const a = '2'",'const b = 2','console.log(a + b)'],0,["22",'4','dos y dos'],'Nuria se ha tenido que sentar.','Si uno de los dos es texto, + no suma: pega. Para sumar hay que convertir antes, por ejemplo con Number(a).','Fíjate en las comillas.'],
['Esperar a los datos','JavaScript','bug','Fermín','La web pide los datos y no espera. Como la juventud','fetch tarda. Hay una línea que no espera.',['async function cargar() {',"  const r = fetch('/sofas')",'  const sofas = await r.json()','  pintar(sofas)','}'],1,["  const r = await fetch('/sofas')","  const r = fetch('/sofas', rapido)","  const r = wait('/sofas')"],'Ahora espera. Más que tú en el ascensor.','fetch devuelve una promesa. Con await el código espera a que llegue la respuesta.','Mira qué palabra tiene la línea de abajo.'],
['Comparar de verdad','JavaScript','sale','Fermín','El servidor dice que nada y cero son lo mismo','¿Qué sale por pantalla?',["console.log(0 == '', 0 === '')"],0,['true false','false false','cero patatero'],'Filosofía pura. Se llama lunes.','== convierte los tipos antes de comparar. === exige que también sean del mismo tipo. Usa siempre ===.','Uno es más tiquismiquis que el otro.'],
['Decir que es un número','TypeScript','hueco','Nuria','Alguien ha puesto «barato» en el precio','n es un precio. Dile a TypeScript qué tipo es.',['function precio(n: ___): string {',"  return n.toFixed(2) + ' €'",'}'],0,['number','string','euros'],'Ya nadie puede vender un sofá por «barato».','En TypeScript se escribe el tipo después de los dos puntos. Si alguien pasa otra cosa, avisa antes de publicar.','Número, en inglés.'],
['Completar una ficha','TypeScript','bug','Iker','Hay un sofá sin nombre. Me da pena','La ficha exige un dato que falta. Toca la línea incompleta.',['interface Sofa {','  nombre: string','  color?: string','}',"const s: Sofa = { color: 'rojo' }"],4,["const s: Sofa = { nombre: 'Ramón' }","const s: Sofa = { tono: 'rojo' }",'const s: Sofa = {}'],'Se llama Ramón. Iker ya duerme.','La interrogación marca lo opcional: color? puede faltar, nombre no.','¿Qué campo no lleva «?»?'],
['Que el contador cuente','React','bug','Olga','El contador de visitas no cuenta. Literalmente','El botón no actualiza el número. Toca la línea que falla.',['const [n, setN] = useState(0)','','<button onClick={() => n++}>','  {n} visitas','</button>'],2,['<button onClick={() => setN(n + 1)}>','<button onClick={() => n + 1}>','<button onClick={contar}>'],'Ya cuenta. Son doce, y once son Olga.','En React el estado solo se cambia con su función, aquí setN. Si no, la pantalla no se entera.','useState te da dos cosas. Usa la segunda.'],
['Dar nombre a cada fila','React','hueco','Fermín','La consola grita en amarillo','React necesita distinguir cada sofá de la lista.',['{sofas.map(s =>','  <Sofa ___={s.id} {...s} />',')}'],0,['key','id','clave'],'La consola se ha callado. Da más miedo.','Cada elemento de una lista lleva una key única, para que React sepa cuál ha cambiado.','Llave, en inglés.'],
['Cargar una sola vez','React','hueco','Nuria','Me llegan 4.000 facturas por minuto','Que se cargue al abrir la página, y ya está.',['useEffect(() => {','  cargarFacturas()','}, ___)'],0,['[]','{}','unaVez'],'Una factura. Nuria la ha enmarcado.','El segundo dato de useEffect dice cuándo repetir. Una lista vacía significa solo al principio.','Una lista sin nada dentro.'],
['Que escriba y se vea','Vue','hueco','Merche','Escribo mi nombre y sigue poniendo «Hola,»','Une la casilla con el nombre para que cambien a la vez.',['<input ___="nombre">','','<p>Hola, {{ nombre }}</p>'],0,['v-model','v-if','v-nombre'],'«Hola, MERCHE RR. HH.» Lo ha escrito entero.','v-model une una casilla con un dato en los dos sentidos: si cambia uno, cambia el otro.','Es el «modelo» de los datos.'],
['Que el sofá 3D se vea','Three.js','bug','Sr. Puchades','En la web 3D veo el sofá por dentro','La cámara está metida en el sofá. Sácala.',['const escena = new THREE.Scene()','escena.add(sofa)','','camara.position.z = 0','renderer.render(escena, camara)'],3,['camara.position.z = 5','camara.position.z = sofa','camara.position.z = 0.0'],'Se ve entero. Por dentro tenía dos euros.','Todo nace en el centro, en el 0. Para ver algo hay que alejar la cámara, normalmente en el eje z.','Da unos pasos atrás.'],
['Que el sofá gire','Three.js','hueco','Begoña','¿Puede girar como los pollos, pero de pie?','Que gire como una peonza.',['function animar() {','  sofa.rotation.___ += 0.01','  renderer.render(escena, camara)','}'],0,['y','x','vueltas'],'Gira. El Sr. Puchades se ha mareado y ha comprado dos.','El eje y es el vertical. Girar sobre él es dar vueltas como una peonza; sobre x sería dar una voltereta.','Es el eje que va de arriba abajo.'],
['Encender la luz en 3D','Three.js','hueco','Iker','El sofá es negro. Negro por dentro','El material necesita luz y no hay ninguna.',['const m = new THREE.MeshStandardMaterial()','',"escena.add(new THREE.___('white', 2))"],0,['AmbientLight','BlackLight','Bombilla'],'Se hizo la luz. Iker la ve un poco cálida.','MeshStandardMaterial reacciona a la luz: sin ella sale negro. AmbientLight ilumina todo por igual.','Luz de ambiente.'],
['Buscar clientes por ciudad','SQL','hueco','Begoña','Dame los clientes de Castellón. Solo esos, que los otros no pagan','De toda la tabla, solo los de Castellón.',['SELECT nombre','FROM clientes',"___ ciudad = 'Castellón';"],0,['WHERE','IF','DONDE'],'Son nueve. Dos son Begoña.','SELECT dice qué columnas, FROM de qué tabla y WHERE con qué condición.','«Donde», pero en inglés.'],
['Ordenar los gastos','SQL','hueco','Nuria','Los gastos, de mayor a menor. Con pañuelos','Del más caro al más barato.',['SELECT concepto, euros','FROM gastos','ORDER BY euros ___;'],0,['DESC','ASC','CARO'],'Primero: croquetas. Nuria respira hondo.','ORDER BY ordena. DESC va de mayor a menor y ASC, que es lo normal, de menor a mayor.','Los números descienden.'],
['No borrar a todo el mundo','SQL','bug','Fermín','He visto una consulta que da miedo','Quieren borrar al cliente 12. Solo al 12. Toca el peligro.',['-- borrar al cliente 12','DELETE FROM clientes;'],1,['DELETE FROM clientes WHERE id = 12;','DELETE * FROM clientes;','DELETE FROM clientes (12);'],'Has salvado a 4.811 personas. El 12 no opina.','DELETE sin WHERE vacía la tabla entera. Truco: haz antes un SELECT con el mismo WHERE.','Le falta decir a quién.'],
['Contar pedidos por cliente','SQL','hueco','Nuria','¿Cuántos pedidos ha hecho cada uno? Sin excusas','Un total por cada cliente.',['SELECT cliente, COUNT(*)','FROM pedidos','___ cliente;'],0,['GROUP BY','ORDER BY','JUNTAR'],'Gana la nuera, con 41. Devueltos, 40.','GROUP BY junta las filas iguales, y COUNT(*) cuenta cuántas hay en cada grupo.','Agrupar por…'],
['Crear una variable en PHP','PHP','hueco','Don Ramiro','Mi sobrino hizo esto en 2009 y ahora falla','Falta el símbolo que llevan todas las variables de PHP.',["___nombre = 'Ramiro';",'echo "Hola, $nombre";'],0,['$','let ','@'],'«Hola, Ramiro». Lo ha imprimido.','En PHP todas las variables empiezan por $. Y cada línea acaba en punto y coma.','El símbolo que más le gusta a Ramiro.'],
['Pegar textos en PHP','PHP','bug','Nuria','El total sale mal. Y me mira','Quieren pegar un texto y un número. Toca la línea que falla.',['$total = 499;','',"echo 'Total: ' + $total;"],2,["echo 'Total: ' . $total;","echo 'Total: ' & $total;","echo 'Total: ' y $total;"],'Total: 499. Nuria dice que falta un céntimo.','En PHP los textos se unen con un punto. El + es solo para sumar números.','Es un símbolo pequeñísimo.'],
['Cerrar un bucle en PrestaShop','PrestaShop','hueco','Begoña','La tienda enseña un producto y se calla','La plantilla repite los productos, pero no sabe dónde parar.',['{foreach $products as $product}','  <h3>{$product.name}</h3>','{___}'],0,['/foreach','endforeach','fin'],'Salen los 300 productos. Begoña llora de alegría.','Las plantillas de PrestaShop usan Smarty: lo que se abre con {foreach} se cierra con {/foreach}.','Se cierra como en HTML, con una barra.'],
['Saludar por el nombre','Adobe Campaign','hueco','Olga','El boletín dice «Hola, nombre»','Que cada cliente vea su nombre en el correo.',['Hola, <%= recipient.___ %>:','','Hoy tienes un 20 % en sofás.'],0,['firstName','nombre','first name'],'«Hola, Toni». Toni cree que es magia.','<%= %> escribe un dato en el envío. recipient es la persona que lo recibe y firstName, su nombre de pila.','Primer nombre, en inglés y junto.'],
['Correo en dos idiomas','Adobe Campaign','bug','Merche','El correo se queda a medias en valenciano','La condición se abre y no se cierra bien. Toca la línea.',["<% if (recipient.language == 'es') { %>",'  Buenos días','<% } else { %>','  Bon dia','<% { %>'],4,['<% } %>','<% end %>','<% fin %>'],'Buenos días y bon dia. Y los dos en lunes.','Es JavaScript dentro del correo: cada llave que se abre hay que cerrarla con <% } %>.','Cuenta cuántas llaves se abren.'],
['Poner «ver en el navegador»','Adobe Campaign','hueco','Olga','Los de siempre no ven el correo','Mete el bloque con el enlace a la versión web.',["<%@ include ___='MirrorPage' %>"],0,['view','page','espejo'],'Ya lo ven en el navegador. Ahora se quejan del navegador.','<%@ include view=… %> inserta un bloque ya hecho. MirrorPage es el enlace a la versión web del correo.','«Vista», en inglés.'],
['Tabla que no es una tabla','Email HTML','hueco','Merche','Mi lector dice «tabla, tabla, tabla, celda»','La tabla solo coloca cosas. Díselo a los lectores de pantalla.',['<table ___="presentation">','  <tr><td>Oferta</td></tr>','</table>'],0,['role','alt','tipo'],'El lector ya dice «Oferta». Y Merche, «por fin».','En los correos se maqueta con tablas. role="presentation" avisa de que son decoración, no datos.','¿Qué papel hace la tabla?'],
['Que tiemble un título','After Effects','hueco','Olga','Quiero que el título tiemble como yo los lunes','Una expresión: 5 temblores por segundo, de 30 píxeles.',['// posición del título','___(5, 30)'],0,['wiggle','shake','temblar'],'Tiembla. Ramiro ha pensado que era un terremoto.','wiggle(frecuencia, cantidad) mueve algo al azar: cuántas veces por segundo y cuánto.','En inglés, menearse.'],
['Comparar dos palabras','Java','bug','Salva','La puerta no me acepta la clave buena','La clave es correcta y dice que no. Toca la línea que falla.',['String clave = "pasodoble";','String leida = leer();','if (clave == leida) {','  abrir();','}'],2,['if (clave.equals(leida)) {','if (clave = leida) {','if (clave === leida) {'],'Salva ha entrado. Ya estaba dentro.','En Java, == mira si son el mismo objeto. Para comparar el texto se usa .equals().','Se parece a «igual», en inglés.'],
['Guardar un número en Java','Java','hueco','Fermín','Esto lo escribí en 2004. Trátalo con cariño','total es un número entero. Dilo.',['___ total = 5;','total = total + 1;','System.out.println(total);'],0,['int','let','num'],'Sale 6. Fermín se ha emocionado.','En Java hay que decir el tipo de cada variable: int es un número entero.','Es «entero» en inglés, abreviado.'],
['Algo que no cambia','Kotlin','hueco','Begoña','La app le cambia el nombre al perro','El nombre no debe poder cambiar nunca.',['___ perro = "Croqueta"','println("Hola, $perro")'],0,['val','var','fijo'],'Croqueta para siempre.','En Kotlin, val es un valor que no cambia y var, uno que sí.','De «valor».'],
['Que no explote si no hay nada','Kotlin','hueco','Amparo','La app de mi suegro se cierra sola. Él también','El nombre puede estar vacío (null). Que no se rompa.',['val nombre: String? = leer()','val letras = nombre___.length'],0,['?','!','null'],'La app aguanta. El suegro, regular.','?. solo sigue si hay algo. Si es null, devuelve null en vez de cerrar la app.','Pregunta antes de mirar.'],
['Decir qué recibe','Swift','hueco','Dani','En el iPhone no sale mi nombre, colega','La función recibe un texto. ¿De qué tipo es?',['func saludar(nombre: ___) {','  print("Hola, \\(nombre)")','}'],0,['String','string','Texto'],'«Hola, Dani». Se ha hecho una captura.','En Swift los tipos empiezan por mayúscula: String, Int, Bool.','Ojo con la mayúscula.'],
['Repetir tres veces','Python','hueco','Toni','Quiero decirlo tres veces y me canso','Tiene que escribir 0, 1 y 2.',['for i in range(___):','    print(i)'],0,['3','2','0-2'],'0, 1 y 2. Toni pregunta dónde está el 3.','range(3) da tres números empezando por el 0: 0, 1 y 2. El último no entra.','Cuenta cuántos son.'],
['Sacar el primero de la lista','Python','sale','Toni','Pido el 1 y me da el 2. ¿Me odia?','¿Qué sale por pantalla?',["cola = ['Toni', 'Iker', 'Nuria']",'print(cola[1])'],0,['Iker','Toni','Nuria'],'Toni es el cero. Se lo ha tomado bien.','Las listas empiezan a contar en 0: cola[0] es Toni y cola[1], Iker.','En programación se empieza a contar antes.'],
['Crear una rama en Git','Git','hueco','Fermín','No toques la buena. Haz una copia','Crea una rama nueva y muévete a ella.',['git switch ___ portada-nueva'],0,['-c','-n','--porfa'],'Ya tienes tu rama. Toni se ha subido a un árbol.','Una rama es una copia para probar sin romper nada. git switch -c la crea y te mueve a ella.','De «crear».'],
['Guardar los cambios en Git','Git','consola','Fermín','Si no está en Git, no ha pasado','Mira qué hay, añádelo, ponle un mensaje y súbelo.',[['git status','3 archivos cambiados. Uno, sin querer.'],['git add .','Añadidos. El punto significa «todo».'],["git commit -m 'arreglo'",'Guardado. Es el arreglo número 214.'],['git push','Subido. Ya lo puede romper otro.']],[['git push --force','Fermín ha sentido un escalofrío.']],0,'Guardado y subido.','El orden de siempre: status para mirar, add para elegir, commit para guardar y push para subir.','Mirar, elegir, guardar, subir.'],
['Dar permiso a un archivo','Bash','hueco','Fermín','publicar.sh está triste. No le dejan ejecutarse','Que el archivo se pueda ejecutar.',['chmod ___ publicar.sh','./publicar.sh'],0,['+x','+run','--porfavor'],'Se ejecuta. Se le ve contento.','chmod cambia los permisos. +x añade el de ejecutar.','La letra que se oye en «ejecutar», en inglés: execute.'],
['Escribir un JSON decente','JSON','bug','Borja','Me piden «un yeison». ¿Quién es?','El archivo no se puede leer. Toca la línea que falla.',['{','  "nombre": "Sofá Ramón",',"  'precio': 499,",'  "color": "rojo"','}'],2,['  "precio": 499,','  precio: 499,',"  'precio' = 499,"],'Borja lo ha metido en una diapositiva.','En JSON los nombres van siempre entre comillas dobles, y no se admite una coma al final.','Compara las comillas.'],
['Comprobar un código postal','Regex','hueco','Dani','Me han mandado a la calle «depende»','Solo valen cinco cifras seguidas.',['const cp = /^\\d{___}$/',"cp.test('12540')  // true"],0,['5','0-5','cp'],'Se acabó la calle «depende». Era bonita.','\\d es una cifra y {5} significa «cinco veces». ^ y $ marcan el principio y el final.','¿Cuántas cifras tiene?'],
['Pintar de rojo en la gráfica','Shaders','hueco','Iker','El rojo de la gráfica no es rojo. Es naranja con miedo','El color es rojo, verde y azul. Aquí no se cuenta hasta 255.',['void main() {','  gl_FragColor = vec4(___, 1.0);','}'],0,['1.0, 0.0, 0.0','255, 0, 0','rojo'],'Rojo. Iker dice que es #f00 y sonríe.','En los shaders cada color va de 0 a 1, no de 0 a 255. El cuarto número es la opacidad.','El máximo es 1.'],
['Enseñar los sofás a la web','Node.js','hueco','Fermín','La web pide los sofás y nadie le contesta','Cuando alguien pida /sofas, se los das.',["app.___('/sofas', (req, res) => {",'  res.json(sofas)','})'],0,['get','give','dame'],'Ya contesta. Con educación.','app.get responde cuando alguien pide una dirección. Para recibir datos está app.post.','Es la petición más normal de internet.']
];
const RETOS=BANCO.map(([t,len,tipo,q,as,ord,cod,mal,op,fin,exp,pis])=>{if(tipo=='consola')[mal,op,fin,exp,pis]=[0,[],op===0?fin:op,fin,exp];return{t,len,tipo,q,as,ord,cod,mal,op,fin,exp,pis}});
{const g=BANCO.find(x=>x[2]=='consola'),r=RETOS.find(x=>x.tipo=='consola');r.pas=g[6];r.tr=g[7];[,,,,,,,,,r.fin,r.exp,r.pis]=g;r.fin=g[9];r.exp=g[10];r.pis=g[11]}
for(const r of RETOS)MINIS[r.t]=r;
/* lo que se aprende en los que ya estaban */
const LECC={gris:['CSS','Un color es rojo, verde y azul. Con tres cifras iguales, como #888, sale un gris.'],'Cambiar el color de un botón':['CSS','#575 son tres cifras de 0 a f: cuánto rojo, cuánto verde y cuánto azul.'],'Igualar dos azules':['CSS','#36c es la forma corta de #3366cc: cada cifra se repite.'],'Cambiar todos los azules':['CSS','La f es el máximo (15). Cuanto más alta la última cifra, más azul.'],'Arreglar el botón de contacto':['JavaScript',"$('#contacto') busca el elemento con ese id. Si no coincide letra por letra, no encuentra nada."],'Corregir el teléfono':['JavaScript','Con el punto se entra en un objeto: puchades.telefono es el teléfono de Puchades.'],'Cambiar la foto de portada':['HTML','src es la dirección de la imagen. Si cambia el archivo, cambia la foto.'],'Arreglar el formulario':['JavaScript','Una función recibe datos entre paréntesis, y el orden importa: qué y a quién.'],'Quitar una coma':['HTML','<p> es un párrafo. Lo que hay entre <p> y </p> es lo que se lee.'],'Quitar mi cara de la web':['CSS','background pone una imagen de fondo, y cover hace que lo tape todo.'],'Cambiar mi contraseña':['JavaScript','!= significa «distinto de» y ==, «igual a». Una exclamación lo cambia todo.'],'Arreglar un «Comrpar»':['HTML','El texto de un botón va entre <button> y </button>.'],'Quitar un «undefined»':['JavaScript','undefined aparece cuando pides algo que no existe, casi siempre por una errata.'],'Arreglar el saludo':['JavaScript','if hace algo solo si se cumple la condición entre paréntesis.'],'Quitar un precio negativo':['JavaScript','const guarda un valor. Aquí, el precio es lo que cuesta más lo que ganas.'],'Quitar la nieve de la web':['JavaScript','Entre llaves se pasan opciones con nombre: { copos: 90 }.'],'Arreglar lo que arregló Toni':['JavaScript','Un solo = guarda un valor. Para comparar hacen falta dos, o mejor tres.'],'Mover un botón 2 píxeles':['CSS','left y top separan un elemento de la izquierda y de arriba.'],'Mover un logo 1 píxel':['CSS','Cuanto más alto es top, más abajo está el elemento.'],'Centrar un div':['CSS','Con display: flex, justify-content centra a lo ancho y align-items, a lo alto.'],'Repartir tres botones':['CSS','space-between pega el primero y el último a los bordes y reparte el resto.'],'Levantar la web':['Bash','ssh te conecta a otro ordenador. Lo primero, siempre, es leer el error.'],'Recuperar la base de datos':['Bash','Antes de tocar nada, se para la web y se busca la última copia buena.'],'Publicar la web de Puchades':['Git','git pull baja lo último. Instalar, probar y construir van antes de publicar.'],'Limpiar el servidor':['Bash','Copia primero, borra después. Nunca al revés.'],'Sacar el banner de Navidad':['CSS','z-index decide quién va delante. Un número más alto tapa a uno más bajo.'],'Dejar el logo como estaba':['CSS','width: 100% es el ancho de la caja que lo contiene. Con 740 %, se sale siete veces.'],'Quitar mi lista de la compra':['JavaScript','publicar(x) publica lo que le pases. Las variables sirven para no equivocarse… o para esto.'],'Actualizar el servidor':['Bash','Antes de actualizar, siempre una copia.']};
for(const k in LECC)if(MINIS[k])[MINIS[k].len,MINIS[k].exp]=LECC[k];
/* recados que no traían código: ahora sí */
const RECADO={'Arreglar la impresora':'Dar permiso a un archivo','Ronda de cambios número 7':'Que la tarjeta no se salga','Ronda de cambios número 8':'Poner tres columnas iguales','Una app para Puchades':'Algo que no cambia','La web de mi hermana':'Pegar textos en PHP','Una tienda para Puchades':'Cerrar un bucle en PrestaShop','Publicar la oferta de sofás':'Saludar por el nombre','Publicar nuestra web nueva':'Guardar los cambios en Git','Presentación de 40 páginas':'Que el sofá gire','La web del grupo de Salva':'Esperar a los datos','Buscar un céntimo':'Ordenar los gastos','Hacerle el informe':'Contar pedidos por cliente','Hacerle el presupuesto':'Sumar un carrito','Hacerle lo suyo':'Repetir tres veces','Organizar el amigo invisible':'Sacar el primero de la lista','Encuesta de felicidad':'Que el contador cuente'};
const cual=t=>MINIS[t.r||t.t]?t.r||t.t:RECADO[t.t];

/* cuaderno: se guarda aparte de la partida */
const CUA='tienes-un-minuto-cuaderno';let APR=[];try{APR=(JSON.parse(localStorage.getItem(CUA))||[]).filter(k=>MINIS[k])}catch(e){}
const aprende=k=>{if(!MINIS[k]?.exp||APR.includes(k))return;APR.push(k);try{localStorage.setItem(CUA,JSON.stringify(APR))}catch(e){}};
const conLen=Object.keys(MINIS).filter(k=>MINIS[k].exp);
const marcaLen=l=>`<em class="len" style="background:${LEN[l]||'#615e57'}">${l}</em>`;
VISTA.cuaderno=()=>`<div class="cua"><p class="tot"><b>${APR.length}</b> de ${conLen.length} cosas aprendidas</p>${APR.length?[...APR].reverse().map(k=>`<article>${marcaLen(MINIS[k].len)}<b>${MINIS[k].ti||k}</b><p>${hx(MINIS[k].exp)}</p></article>`).join(''):'<p class="na">Aquí se apunta lo que vas aprendiendo. De momento, ilusión.</p>'}</div>`;
ICO.cuaderno=P=>{P.r(1,1,17,17,'#4f7a52');P.r(5,3,10,13,'#fff').r(5,3,2,13,'#cfc7ab').r(8,6,5,1,'#4f7a52').r(8,8,4,1,'#aaa493').r(8,10,5,1,'#aaa493').r(8,12,3,1,'#aaa493')};

/* correos del día: los fijos y dos retos que no hayas hecho */
let hoyC=[];
function sacaCorreos(){const n=pl('correos'),F=s.sem<2?(s.sem?CORREOS[s.d].slice(PLAN.correos[0][s.d]):CORREOS[s.d].slice(0,n)):[],l=retosDe([...DC.map(c=>c.pide),...F.map(c=>c[2])]),H=baraja([620,680,735,790,825,880,930,975]);hoyC=[...F.slice(0,n)];while(hoyC.length<n&&l.length){const r=l.shift();hoyC.push([H.pop(),r.q,r.t,20,r.as])}hoyC.sort((a,b)=>a[0]-b[0])}

/* ───── tipos nuevos de reto ───── */
const opsR=(d,E,bien)=>{E.insertAdjacentHTML('beforeend',`<div class="chips">${baraja(d.op.map((o,i)=>[o,i])).map(([o,i])=>`<button data-f="${i}"><code>${hx(o)}</code></button>`).join('')}</div>`);E.onclick=e=>{const b=e.target.closest('[data-f]');if(!b||mi.ok||b.disabled)return;if(b.dataset.f!='0'){b.disabled=true;return falla('No es esa.')}E.querySelector('.chips').remove();bien();gana(d.fin)}};
TIPOS.hueco=(d,E)=>{E.innerHTML=`<pre class="hue">${d.cod.map(l=>hx(l).replace('___','<b class="hu">&nbsp;?&nbsp;</b>')).join('\n')}</pre>`;opsR(d,E,()=>{const h=E.querySelector('.hu');h.textContent=d.op[0];h.className='hu ok'})};
TIPOS.sale=(d,E)=>{E.innerHTML=`<pre>${d.cod.map(hx).join('\n')}</pre><pre class="sal"><em>&gt;</em> <b class="hu">?</b></pre>`;opsR(d,E,()=>{const h=E.querySelector('.hu');h.textContent=d.op[0];h.className='hu ok'})};

/* ───── practicar sin reloj, desde la portada ───── */
let prac=null;
function practica(){fase='practica';modo('mini');prac=null;$('mini').hidden=false;$('mini').scrollTop=0;$('mic').className='t-prac';$('mic').onclick=null;
 $('mih').innerHTML='<canvas data-i="cuaderno"></canvas><div><h2>Practicar código</h2><p>Sin reloj y sin Ramiro. Elige por dónde empiezas.</p></div>';dibIcos();dime(`Llevas ${APR.length} de ${conLen.length}.`);
 const g={};for(const k of conLen)(g[MINIS[k].len]||=[]).push(k);
 $('mic').innerHTML=`<div class="lens"><button data-len="*"><b>Mezcla</b><small>de todo</small></button>${Object.keys(LEN).filter(l=>g[l]).map(l=>`<button data-len="${l}" style="border-color:${LEN[l]}"><b>${l}</b><small>${g[l].filter(k=>APR.includes(k)).length} de ${g[l].length}</small></button>`).join('')}</div>`;
 $('mic').onclick=e=>{const b=e.target.closest('[data-len]');if(!b||fase!='practica')return;despierta();son.toca();const l=b.dataset.len,t=l=='*'?conLen:g[l];prac=[...baraja(t.filter(k=>!APR.includes(k))),...baraja(t.filter(k=>APR.includes(k)))];otro()};
 $('mif').innerHTML='<button class="boton b" id="mivu">Volver</button>'}
function otro(){const k=prac.shift();if(!k)return practica();abreMini({t:k,q:MINIS[k].q,m:0,pr:1},()=>0)}

/* ═════════ EL MES: cuatro semanas que van de menos a más ═════════ */
/* cada fila es una semana; cada número, un día. Si algo se hace cuesta arriba, se cambia aquí */
const PLAN={
 visitas:[[4,4,5,5,6],[5,6,6,6,7],[6,6,6,7,7],[7,7,7,7,7]], // cuánta gente te pide algo
 aLaVez:[[1,1,2,2,2],[2,2,2,2,2],[2,3,3,3,3],[3,3,3,3,3]],  // cuántos te llaman a la vez
 respiro:[[10,8,7,6,5],[5,5,4,4,4],[3,3,2,2,2],[0,0,0,0,0]], // segundos hasta el siguiente
 correos:[[0,1,1,2,2],[2,2,2,2,2],[2,3,3,3,3],[3,3,3,3,4]],
 sucesos:[[0,0,0,1,1],[1,1,1,1,1],[1,2,2,2,2],[2,2,2,3,3]],  // máximo de líos al azar
 favores:[[0,0,1,0,1],[0,1,0,1,0],[1,0,1,0,1],[1,1,1,1,1]],
 minutos:[[190,230,260,280,290],[300,300,300,310,310],[315,315,315,320,320],[330,330,330,330,330]]
};
/* las facturas suben cada semana */
const SUBE={alquiler:[0,0,5,5],comida:[0,0,3,5],calefaccion:[0,2,2,5]};
const pl=k=>PLAN[k][s.sem][s.d],conC=()=>s.sem>0||s.d>0,nDia=()=>s.sem*5+s.d;
const NIV={HTML:1,CSS:1,JavaScript:1,'Email HTML':1,Git:2,SQL:2,PHP:2,Python:2,JSON:2,'Adobe Campaign':2,PrestaShop:2,Bash:2,React:3,Vue:3,TypeScript:3,Java:3,Kotlin:3,Swift:3,'Three.js':3,'Node.js':3,'After Effects':3,Regex:4,Shaders:4};
const nivel=()=>Math.min(6,s.sem+1+(s.sem==0&&s.d>2?1:0));
/* primera semana: pocos y elegidos. Los que faltan llegan en la segunda. Número: caso de ese día · letra v: visita nueva */
const SEM1=[[0,1,3],[1,2,4],[0,1,3,'v0'],[1,2,3,4],[0,1,2,'v1',4]],SEM2=[[2,4,5,'v0'],[0,3,'v0','v1'],[2,4,'v1'],[0,'v0','v1'],[3,'v0']];
const NOVEDAD=[
 [['charla','Merche','Semana tranquila, dicen. Habla con quien te llame. Si dudas, en el móvil tienes tu contrato.'],['charla','Merche','Novedad: desde hoy medimos los cafés y las visitas al baño. Con cariño.'],['charla','Merche','Novedad: Ramiro ha estrenado persiana. Cuidado cuando mires el móvil.'],['correo','Outluk','Novedad: desde hoy me actualizo solo. Suerte.'],['charla','Toni','Es viernes. ¿Los viernes no pasa nada, no?']],
 [['charla','Merche','Segunda semana. La primera era de prueba. No de ellos: tuya.'],['charla','Nuria','Desde hoy se imprime por las dos caras. Las dos las pago yo.'],['charla','Salva','Hoy entra más gente de la que sale. Yo lo dejo dicho.'],['charla','Lola','Esta noche cenamos todos. A las 19:00. Mi madre ya está aquí. Desde el martes.'],['charla','Merche','Hoy es Navidad. Es festivo para todos menos para quien esté leyendo esto.']],
 [['charla','Toni','¡Os suben el sueldo! Inocente. Lo que sube es el alquiler. Eso es verdad.'],['charla','Merche','Ojo con los tickets: alguien enseña el número de otro. Lee lo que pone.'],['charla','Borja','Fase 3 de mi plan: que todo pase a la vez.'],['charla','Vega','papá hoi ai ubas. no yeges tarde'],['charla','Don Ramiro','Feliz año. Propósito: trabajar menos. Tú no.']],
 [['charla','Merche','Última semana del mes. Dicen que quien la pasa entera ya no siente nada.'],['charla','Vega','e pedido un papá k yege pronto. i un poni'],['charla','Merche','Hoy son los Reyes. Ramiro ha pedido la web nueva.'],['charla','Nuria','Cierre de mes. Si me oís contar en alto, no me habléis.'],['charla','Salva','Último viernes. La planta y yo estamos contigo.']]
];
const GASTOS=[0,[0,['Turrón del blando',8],['Regalos de Navidad',20],['Cena de Nochebuena',18],0],[0,['Recibo del agua',15],0,['Uvas y cotillón',10],0],[0,['Regalos de Reyes',25],['Roscón',8],['Material escolar',15],0]];
const EN_CASA={
 Lola:{bien:['Has llegado con luz. Me he asustado, pensaba que era un comercial.','Croquetas. Las tuyas, las que no salen en las facturas.','Siéntate. Hoy no hablamos del logo.','¿Ves? El mundo no se ha acabado a las seis.'],mal:['Te he guardado la cena. Y la conversación.','Vega ha preguntado si vives en el ordenador.','He visto el final de la serie sin ti. Mueren todos.','La luz de la escalera te conoce mejor que yo.']},
 Vega:{bien:['¡Papá! He perdido un diente y lo he encontrado yo sola.','Te he hecho un dibujo. Eres el que no tiene cara de cansado.','¿Jugamos a las oficinas? Tú eres Ramiro y te duermes.','¡Has venido! ¿Te han echado?'],mal:['Te he esperado despierta hasta las nueve y siete.','En el cole he dicho que trabajas de noche. Como los búhos.','Te he leído yo el cuento. A tu silla.','Mañana tengo una cosa. Bueno, ya fue hoy.']},
 Croqueta:{bien:['Guau. (Traducción: cuarenta vueltas al sofá y una al vecino.)','Guau, guau. (Traducción: llevo aquí desde las nueve mirando la puerta.)','Guau. (Traducción: te he traído tu zapato. El otro, mañana.)'],mal:['Guau. (Traducción: he hablado con el cojín. Ya no está.)','… (Traducción: …)','Guau. (Traducción: me ha sacado el vecino. Huele a pez.)']}};
const EXTRAS=['¿Te quedas un ratito? Es poner unas cosas en fila. Y luego quitarlas.','Necesito a alguien de confianza hasta las 20:30. Y solo quedas tú.','¿Tienes prisa? Es que yo no, y me siento solo.','Esta noche cerramos el presupuesto. Bueno, lo abrimos.','Quédate y te cuento mi idea. Es larga, pero la explico despacio.','¿Te vas? ¿Ya? Si aún se ve el sol por un lado.'];
/* lo que dice cada uno cuando aceptas o cuando dices que no */
const SINO={Toni:[['¡Gracias! Voy a apuntar cómo se hace. ¿Me dejas un boli?','Eres mi héroe. Después de mi madre.'],['Vale. Me quedo aquí un rato, por si cambias de idea.','Se lo diré al cliente con voz de buena noticia.']],Iker:[['Gracias. Hoy podré mirar por la ventana.','Lo has entendido. Casi nadie lo entiende.'],['Da igual. Cerraré los ojos al pasar.','Vale. Que conste que sufro en Helvética.']],Begoña:[['¡Eres un sol! Se lo digo al cliente, que ya lo sabía.','Sabía que podía prometerlo.'],['Pues ya está vendido. Tú verás.','Le diré que es una función.']],Merche:[['Consta. En verde.','Estupendo. Le pongo una carita en la ficha.'],['Consta. En rojo.','Lo apunto como «carácter».']],'Don Ramiro':[['Así me gusta. ¿Qué era lo que te había pedido?','¡Muy bien! Te mereces una palmada. Toma.'],['En mis tiempos se decía que sí y luego no se hacía.','Bueno. Se lo digo a otro. ¿Quién más hay?']],'Sr. Puchades':[['¡Ole! Le guardo a usted un puf.','Se lo digo a mi nuera, que no se lo va a creer.'],['Mi nuera ya me lo había dicho.','Pues me siento aquí hasta que sea que sí.']],Nuria:[['Gracias, hijo. Uno menos. Quedan 412.','Cuadra. Qué bonito es cuando cuadra.'],['Lo pongo en «pendiente de cobro».','Ni que te lo pidiera con intereses.']],Fermín:[['Bien.','El servidor te ha mirado bonito.'],['Ya.','Se lo digo yo. Con tacto.']],Olga:[['¡Icónico! Te menciono.','¡Sííí! Le pongo tres corazones y un fuego.'],['Vale, pero esto lo cuento en un directo.','Pues lo subo roto. Queda cercano.']],Borja:[['¡Brutal! Eso es actitud. Te paso la factura.','Me llevo el aprendizaje.'],['Respeto tu «no». Lo convierto en un gráfico.','Interesante resistencia. La anoto.']],Salva:[['¡Grande! Te abro yo la puerta toda la semana.','Olé. Hoy nadie te pide el carné.'],['Vale. Pero hoy el torno va a ir lento.','Sin rencor. Con memoria.']],Amparo:[['Gracias. Da gusto hablar con alguien que termina las frases.','Perfecto. Se lo explico yo a mi suegro, con dibujos.'],['Lo entiendo. Yo tampoco querría.','Vale. Voy a decirle que sí, pero con otra cara.']],Dani:[['¡Crack! Te dejo el paquete bueno.','Eres el mejor de la ruta. Y llevo 80 portales.'],['Nada, me voy, que me multan.','Te dejo un papelito de «ausente».']]};
/* lo que dice el que te intentaba colar algo, según la trampa */
const PILLADO={prisa:['Ah. Que el ticket pone otro día. Es que yo vivo muy deprisa.','Bueno, era por si colaba. Para su día está bien.','Vale, no es hoy. Pero yo lo sentía como hoy.'],casi:['Ah, que ese ticket pide otra cosa. Se parecían de lejos.','Es del mismo lenguaje. Yo creía que iban por colores.','Uy. He mirado el número y no el dibujo.'],hecho:['¿Ya está hecho? Pues qué rápido sois.','Ah. Igual lo hiciste tú. Ayer. Gracias.','Es que me gustó tanto que lo quería otra vez.'],denegado:['«Denegado» es una palabra muy fría.','Pensé que era una sugerencia.','Alguien lo denegó. ¿Yo? ¿Cuándo?'],sin:['El ticket… lo tengo en la cabeza.','¿Aún seguimos con lo de los tickets?','Te lo hago ahora mismo. Luego. Algún día.'],otro:['¿Ese ticket no es el mío? Se parecen todos.','He cogido el primero que he visto.','Bueno, es un ticket. Tiene número.'],comida:['¿La comida? ¿Otra vez? Si ya comiste ayer.','Puedes comer mientras. Con la otra mano.'],horario:['¿A las 18:00 os vais? ¿Todos? ¿Adónde?','Pensaba que era orientativo.']};
const EXCUSA=['Lo hablamos en el pasillo','Es un momentito de nada','Me lo dijo Ramiro. Creo','Confía en mí','Lo soñé, pero muy claro','Siempre se ha hecho así'],SENUELO=['Cambiar la bombilla del pasillo','Una silla que no chirríe','Quitar la foto de la cena','Un perchero para Iker','Ventana que no abre','Ventana que no cierra','Más croquetas (2)','Saber quién es Marta'];
/* marrones con nombre y apellidos */
const N1P=['segun-n1','pide-n1'],YO=['pide-puesto','pide-hace'];
const MARRONES=[
 {q:'Don Ramiro',hola:'Mi portátil hace ruido. Como de mar.',pide:'Arreglar el portátil de Ramiro',plazo:'Hoy',segun:'Eres «el informático»',m:60,pr:[...YO,...N1P,'segun-puesto','segun-hace','pide-nohace'],pilla:'No era mar. Es que lo tenía en el baño.',si:'Y si puedes, que suene más a playa.',no:'Con lo relajante que era.'},
 {q:'Merche',hola:'El wifi va lento en mi mesa. Solo en la mía. Lo noto personal.',pide:'Arreglar el wifi',plazo:'Esta mañana',segun:'El contrato, o casi',m:75,pr:['pide-nohace','segun-nohace','pide-puesto',...N1P],pilla:'Uy, lo pone. Lo escribí yo. Qué bien escribo.',si:'Sube a la mesa. Dicen que arriba hay más.',no:'Pues seguiré cargando. Como persona.'},
 {q:'Begoña',hola:'Puchades quiere una app que huela a madera. He dicho que es fácil.',pide:'Una app que huela',plazo:'El lunes',segun:'Se lo prometí',m:120,pr:['pide-noapp','pide-incluye','segun-noapp',...N1P],pilla:'¿No pagó app? Entonces le mando un ambientador.',si:'Pino o roble, lo que te venga mejor.',no:'Ya he encargado las virutas.'},
 {q:'Salva',hola:'Mi cuñado ha bloqueado el móvil. Está abajo. Llorando.',pide:'Desbloquear un móvil',plazo:'Antes de que suba',segun:'Es familia',m:45,pr:['pide-nohace','segun-nohace',...YO,...N1P],pilla:'Lo pone tal cual. «El móvil de un cuñado». Qué previsores.',si:'La clave es su cumple. No se acuerda de cuándo es.',no:'Le digo que respire y que pruebe con 1234.'},
 {q:'Olga',hola:'Necesito que bailes en un vídeo. Son solo seis horas.',pide:'Bailar para las redes',plazo:'Hoy, con luz',segun:'Es tendencia',m:120,pr:[...YO,...N1P,'segun-puesto'],pilla:'«Programador web.» ¿Y no puedes programar un baile?',si:'¡Sííí! Vas de reno.',no:'Pues bailo yo y te etiqueto.'},
 {q:'Borja',hola:'Rellena este cuestionario sobre por qué no tienes tiempo. Dura dos horas.',pide:'Cuestionario de eficiencia',plazo:'Hoy',segun:'Está en mi metodología',m:120,pr:[...YO,...N1P],pilla:'Te acabas de ahorrar dos horas. Esto lo pongo como éxito mío.',si:'¡Genial! La pregunta 1 es si te gustan las preguntas.',no:'Lo relleno yo por ti. Te ha salido que eres lento.'},
 {q:'Nuria',hola:'Ordéname estos recibos. Por fecha no: por olor.',pide:'Ordenar recibos',plazo:'Cierre de mes',segun:'Tú tienes buena nariz',m:60,pr:[...YO,...N1P],pilla:'Sin ticket no hay ticket. Tiene gracia. A su manera.',si:'Los de pescado, al fondo.',no:'Pues los huelo yo. Como siempre.'},
 {q:'Sr. Puchades',hola:'El logo, un pelín más. Cuando lo vea desde Castellón, lo dejamos.',pide:'Ronda de cambios número 9',plazo:'Hoy',segun:'Es el último, de verdad',m:90,pr:['pide-rondas','segun-rondas',...N1P],pilla:'Dos rondas. ¿Y si las juntamos y contamos desde cero?',si:'¡Ole! Ya casi se ve desde Nules.',no:'Pues acercaré Castellón.'},
 {q:'Dani',hola:'¿Me vigilas la furgoneta cinco minutos? Está en marcha. Y cuesta abajo.',pide:'Vigilar la furgoneta',plazo:'¡YA!',segun:'Eres majo',m:45,pr:[...YO,...N1P],pilla:'Vale, vale. Voy corriendo. Literalmente.',si:'¡Crack! Si se mueve, tú también.',no:'Ya baja sola. Es muy lista.'},
 {q:'Toni',hola:'Me han dicho que tú firmas mis vacaciones. Son mañana.',pide:'Firmar las vacaciones de Toni',plazo:'Hoy',segun:'Me lo ha dicho Iker',m:30,pr:[...YO,...N1P],pilla:'Ah. Entonces ¿quién me las firmó el año pasado?',si:'¡Gracias, jefe! Digo, tú.',no:'Pues ya tengo el bañador puesto.'},
 {q:'Merche',g:'f',hola:'Foto de equipo. A las 14:15, que hay una luz preciosa.',pide:'Foto de equipo',plazo:'Hoy, a las 14:15',segun:'Sonreír es voluntario',m:45,pr:['plazo-comida','pide-comida'],pilla:'Pues la hacemos masticando. Más natural.',si:'Detrás de Ramiro, que tapa la mancha.',no:'Te recorto de la del año pasado.'},
 {q:'Don Ramiro',g:'f',hola:'Cena de empresa a las 19:30. Es voluntaria. Paso lista.',pide:'Cena de empresa voluntaria',plazo:'Hoy, a las 19:30',segun:'Invito yo. Cada uno lo suyo',m:120,pr:['plazo-horario','pide-horario'],pilla:'«Ni 18:01.» Pues te guardo una aceituna.',si:'¡Fenomenal! Trae silla.',no:'Más croquetas para mí.'},
 {q:'Amparo',hola:'Mi suegro me manda a pedirte algo que no toca. Dime que no, por favor.',pide:'Una tienda solo de cojines',plazo:'Para ayer',segun:'Mi suegro insiste',m:120,pr:['pide-noapp','pide-incluye',...N1P],pilla:'Gracias. ¿Me lo puedes dar por escrito? Es para la nevera.',si:'No. ¿En serio? Con lo fácil que te lo he puesto.',no:'Así me gusta. Te debo un café.'},
 {q:'Fermín',hola:'El servidor no duerme. Léele algo.',pide:'Leerle un cuento al servidor',plazo:'Esta tarde',segun:'A ti te escucha',m:45,pr:[...YO,...N1P],pilla:'Ya. Le leeré yo el manual. Otra vez.',si:'Le gustan los de dragones.',no:'Se ha enterado.'}];
const DEL_DIA={2:{q:'Merche',hola:'Reunión de seguimiento de la reunión sobre reuniones. Traed sillas.',pide:'Reunión de seguimiento',plazo:'Hoy, a las 10:00',segun:'Está convocada',m:60,pr:['pide-n2','plazo-n2','segun-n2'],pilla:'Es miércoles. Me he hecho una norma a mí misma y funciona.',si:'¡Bien! El primer punto es cuándo acabamos.',no:'La haré sola. Suelen ir mejor.'},3:{q:'Begoña',hola:'Publícalo a las cinco, que a esa hora la gente compra sofás.',pide:'Publicar la oferta de sofás',plazo:'Hoy, a las 17:00',segun:'Lo dice la radio',m:75,pr:['plazo-n3','pide-n3'],pilla:'¿A las tres se cierra? Esto es un pueblo.',si:'¡Publicado! Ya hay un señor en la puerta.',no:'Pues que se sienten en el suelo.'},4:{q:'Don Ramiro',g:'f',hola:'Publica esto y nos vamos. Un viernes a las cinco. ¿Qué puede pasar?',pide:'Publicar nuestra web nueva',plazo:'Hoy',segun:'Es pequeñito',m:120,pr:['pide-n4','plazo-n4'],pilla:'Norma 4. Sí. Todavía huele a humo del otro día.',si:'¿Ves? Nada. ¿Por qué suena esa alarma?',no:'Se ha perdido la emoción.'}};
/* Linkedón: además de Vera */
const LINKE=[
 {n:'Kevin, cazador de talento',m:[['Kevin','¡Hola, NOMBRE! He visto tu perfil y me ha impresionado tu experiencia en CAMPO'],['Kevin','¿Hablamos?']],op:[['Claro, KEVIN',[['Kevin','¡Genial, NOMBRE!'],['Kevin','Este mensaje es automático. Kevin también']]],['Me llamo de otra forma',[['Kevin','Entendido, OTRA FORMA']]]]},
 {n:'Oferta para ti',m:[['Talento Ya','Buscamos programador júnior con 12 años de experiencia'],['Talento Ya','Salario: muy buen ambiente']],op:[['¿Y en euros?',[['Talento Ya','Hay futbolín']]],['No, gracias',[['Talento Ya','¿Y si te decimos que la fruta es gratis los martes?']]]]},
 {n:'Toni te ha validado',m:[['Linkedón','Toni ha confirmado que sabes «JavaScript», «Excel» y «Abrazos»']],op:[['Validar a Toni',[['Linkedón','Has validado a Toni en «Ganas»'],['Toni','¡¡LO HE VISTO!!']],{am:{Toni:1}}],['Dejarlo estar',[['Toni','¿Te ha llegado lo de los abrazos?']]]]},
 {n:'Borja ha publicado',m:[['Borja','Hoy un programador me ha dicho que no. He llorado. He crecido. Os leo'],['Linkedón','412 personas aplauden']],op:[['Aplaudir',[['Borja','Gracias por sumar. Te cito en el siguiente']]],['Comentar «era yo»',[['Borja','Eso lo hace aún más potente'],['Begoña','JAJAJA']],{am:{Begoña:1}}]]},
 {n:'Ramiro quiere conectar',m:[['Don Ramiro','Hola. Soy Ramiro, tu jefe. No sé si te acuerdas'],['Don Ramiro','¿Aquí se puede vender una moto?']],op:[['Aceptar',[['Don Ramiro','Ya somos contactos. Veo que estás «abierto a ofertas». Igual que yo con la moto']]],['Ignorar',[['Don Ramiro','Veo que lo has visto']],{din:-2}]]},
 {n:'Encuesta: empleo soñado',m:[['Linkedón','Completa tu perfil: describe tu empleo soñado en tres palabras']],op:[['Salir a las seis',[['Linkedón','Eso son cuatro palabras'],['Linkedón','Pero te entendemos']]],['El que tengo',[['Linkedón','¿Está Ramiro detrás? Parpadea dos veces']]]]}
];
/* charlas de pasillo para las semanas siguientes */
const PASILLO=[
 {q:'Toni',t:'He puesto una contraseña tan segura que ya no entro.',op:[['¿La apuntaste?','Sí. En un archivo. Dentro.'],['Te la cambio','¡Ponme «contraseña»! Con ñ, que despista.',{am:{Toni:1}}]]},
 {q:'Toni',t:'¿Qué diferencia hay entre «junior» y «becario»?',op:[['El sueldo','¿Hay sueldo?'],['Ninguna','Entonces llevo toda la vida siendo junior.',{am:{Toni:1}}]]},
 {q:'Iker',t:'He soñado con una web sin márgenes. Me he despertado gritando.',op:[['Ya pasó','Gracias. ¿Me dejas 16 píxeles de espacio?',{am:{Iker:1}}],['Era Merche con su hoja de cálculo','No digas eso ni en broma.']]},
 {q:'Iker',t:'¿Comic Sans es delito o falta?',op:[['Delito','Lo sabía. Voy a llamar.',{am:{Iker:1}}],['Es simpática','No puedo seguir hablando contigo hoy.',{am:{Iker:-1}}]]},
 {q:'Begoña',t:'He dicho a un cliente que somos cuarenta. Si viene, muévete mucho.',op:[['Cuenta conmigo','Tú haz de seis. Los del fondo.',{am:{Begoña:1}}],['¿Y si cuenta?','Que cuente a Salva. Parece tres.']]},
 {q:'Begoña',t:'¿Qué le digo a uno que quiere la web gratis?',op:[['Que no','No tengo esa palabra en el teclado.'],['Que la pague en sofás','¡Ya hay dos en recepción!',{din:3,am:{Begoña:1}}]]},
 {q:'Merche',t:'Está usted saliendo a su hora. ¿Le pasa algo en casa?',op:[['Que tengo casa','Curioso. Lo miraré.'],['Cumplo el horario','Eso es justo lo que me preocupa.',{am:{Merche:1}}]]},
 {q:'Merche',t:'Voy a poner un buzón de sugerencias. Sin ranura.',op:[['Muy seguro','Gracias. Es usted el primero que lo entiende.',{am:{Merche:1}}],['¿Y cómo se mete?','Con buena voluntad.']]},
 {q:'Nuria',t:'Si divides tu sueldo entre los minutos, cada café te cuesta 1,40.',op:[['No me lo digas','Y cada suspiro, 12 céntimos. Llevas tres.'],['Compensa','Uy, uno que sabe de inversiones.',{am:{Nuria:1}}]]},
 {q:'Fermín',t:'Hoy ha venido alguien a verme. Era la planta. Me la han cambiado de sitio.',op:[['Yo también he venido','Sí. Tú hablas más. No pasa nada.',{am:{Fermín:1}}],['¿Qué te ha dicho?','Que necesita luz. Como todos.']]},
 {q:'Olga',t:'¿«Link en bio» lo entiende la gente mayor? Ramiro ha ido a la biología.',op:[['Déjale ahí','Lleva dos horas. Está feliz.',{am:{Olga:1}}],['Dile que es un enlace','Me ha preguntado con quién.']]},
 {q:'Salva',t:'He apuntado todas tus salidas. La del martes, preciosa.',op:[['Gracias, Salva','Con la mochila puesta desde las 17:40. Un clásico.',{am:{Salva:1}}],['¿Por qué lo apuntas?','Aquí no pasa nada más, hombre.']]},
 {q:'Remedios',t:'En la papelera de Ramiro hay tres borradores de tu ascenso. Los tres, con café.',op:[['¿De verdad?','El cuarto lo he puesto a secar.',{am:{Remedios:1}}],['Mejor no saberlo','Sabio. Levanta los pies.']]},
 {q:'Remedios',t:'Come algo, hijo, que se te transparenta el jersey.',op:[['Ahora voy','Toma. Una mandarina. No se lo digas a Nuria, que la factura.',{f:()=>ene(15),am:{Remedios:1}}],['Es el estilo','Sí. Estilo radiografía.']]},
 {q:'Borja',t:'He puesto nombre a lo que haces cuando miras al infinito: «pausa activa».',op:[['Pues la hago mucho','¡Eres un referente! Te meto en el informe.'],['Estaba pensando','Eso es más caro.']]}
];
/* lo que se oye en el móvil a partir de la segunda semana */
const RUIDO={correo:[['Premios','Su jamón ha encontrado otra familia','#d99334'],['Merche','Norma 12: las normas se numeran','#7d55c7'],['Don Ramiro','RE: RV: ¿quién ha movido mi silla?','#34406e'],['Todos','Se vende gato. No, se regala. No, se busca','#5f5a4c'],['Nuria','Falta un recibo de 0,40 €. Sé quién eres','#8a6a2c'],['Olga','¡Ya somos 7 seguidores!','#a8406a'],['Pádel','Su pista le espera desde ayer','#4f7a52'],['Outluk','Este es un correo para probar el correo','#3f74c9']],
 charla:[['Mamá','¿Abrigo llevas?','#d8409a'],['Lola','Compra pan. Y no, el de la oficina no cuenta','#b5651d'],['Toni','¿Alguien sabe cómo se apaga un altavoz?','#c8641c'],['Iker','He visto una coma en la calle','#4a4458'],['Mamá','Te he visto en la web. Sales delgado','#d8409a'],['Lola','Croqueta ha aprendido a abrir la nevera','#b5651d'],['Begoña','El que se haya llevado mi boli de la suerte, que venda él','#b02a78'],['Lola','¿Hoy llegas a cenar?','#b5651d'],['Salva','Hay un señor en la puerta que pregunta por Marta','#2b3a6c']]};

/* ───── el día de hoy ───── */
let HOY={k:-1},TKS=[],DC=[],espT=0;
const uno=l=>l[Math.random()*l.length|0];
const lunesDe=(x=new Date())=>{const d=new Date(x.getFullYear(),x.getMonth(),x.getDate());d.setDate(d.getDate()-(d.getDay()+6)%7);return[d.getFullYear(),d.getMonth(),d.getDate()]},fechaDe=(g,n)=>{const l=g.lun||lunesDe();return new Date(l[0],l[1],l[2]+n)};
function montaHoy(){if(!s.lun)s.lun=lunesDe();const k=nDia(),f=fechaDe(s,7*s.sem+s.d),n=['Lunes','Martes','Miércoles','Jueves','Viernes'][s.d],M=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'],de=['Vega','Lola','Croqueta'][k%3],C=EN_CASA[de];
 const fe=`${f.getDate()} de ${M[f.getMonth()]}. Semana ${s.sem+1}${s.d?'':`: ${NIVEL[s.sem][0].toLowerCase()}`}`;if(!s.sem)return{...DIAS[s.d],k,f:fe,buenos:[NOVEDAD[0][s.d],DIAS[s.d].buenos[0]]};
 return{k,n,f:fe,de,gasto:GASTOS[s.sem][s.d]||null,buenos:[NOVEDAD[s.sem][s.d]],extra:uno(EXTRAS),casa:{bien:[de,uno(C.bien),'f'],mal:[de=='Croqueta'?'Croqueta':de,uno(C.mal),de=='Lola'?'e':'s']},correo:baraja(RUIDO.correo).slice(0,3).map(([q,t,c],i)=>['rc'+k+i,q,8+i+':'+(12+i*17),t,c]),charla:baraja(RUIDO.charla).slice(0,4).map(([q,t,c],i)=>['rh'+k+i,q,8+i*2+':'+(14+i*9),t,c])}}
const dia=()=>HOY.k==nDia()?HOY:(HOY=montaHoy());
/* una petición inventada a partir de un reto: con su ticket, bueno o con trampa */
let nTk=400;
function fabrica(r,mala){const n=++nTk+(Math.random()*3|0),k='g'+n,S=SINO[r.q]||SINO.Toni;nTk=n;const queda=4-s.d,vd=nDia()+1+(Math.random()*Math.min(2,queda)|0);const c={q:r.q,hola:r.as+(/[.?!…]$/.test(r.as)?'':'.'),pide:r.t,plazo:uno(['Hoy','Cuanto antes','Esta tarde','Cuando puedas']),segun:'Ticket '+n,len:r.len,m:25+(Math.random()*4|0)*5,si:uno(S[0]),no:uno(S[1])};
 if(!mala&&queda>0&&Math.random()<.3){c.plazo=vd==nDia()+1?'Mañana':'El '+DL[vd%5];TKS.push([k,''+n,r.t,'Abierto']);return{...c,ok:1,vd}}if(!mala){TKS.push([k,''+n,r.t,'Abierto']);return{...c,ok:1}}
 const t=uno(s.sem<2?['hecho','denegado','sin',...(queda>0?['prisa']:[])]:['hecho','denegado','sin','otro','otro','comida','horario',...(s.sem>2?['casi','casi','casi']:[]),...(queda>0?['prisa','prisa']:[])]);c.pilla=uno(PILLADO[t]);c.m+=20;
 if(t=='hecho'||t=='denegado'){TKS.push([k,''+n,r.t,t=='hecho'?'Hecho':'Denegado']);c.pr=['segun-'+k,'pide-'+k]}
 if(t=='prisa'){c.plazo=uno(['Hoy','Ya mismo','Hace un rato']);c.luego=vd;TKS.push([k,''+n,r.t,'Para el '+DL[vd%5]]);c.pr=['segun-'+k,'plazo-'+k,'pide-'+k]}
 if(t=='sin'){c.segun=uno(EXCUSA);c.pr=[...N1P]}
 if(t=='casi'){const o=uno(RETOS.filter(x=>x.len==r.len&&x.t!=r.t));TKS.push([k,''+n,o?o.t:uno(SENUELO),'Abierto']);c.pr=['segun-'+k,'pide-'+k]}
 if(t=='otro'){TKS.push([k,''+n,uno(SENUELO),'Abierto']);c.pr=['segun-'+k,'pide-'+k]}
 if(t=='comida'){TKS.push([k,''+n,r.t,'Abierto']);c.plazo=uno(['Hoy, a las 14:15','Hoy, a las 14:30']);c.pr=['plazo-comida','pide-comida']}
 if(t=='horario'){TKS.push([k,''+n,r.t,'Abierto']);c.plazo=uno(['Hoy, a las 18:30','Hoy, a las 19:00']);c.pr=['plazo-horario','pide-horario']}
 return c}
const retosDe=(x=[])=>{const v=new Set([...x,...s.lis.map(t=>t.t),...s.guar.map(t=>t.t)]),a=RETOS.filter(r=>(r.nv||NIV[r.len])<=nivel()&&esta(r.q)&&!v.has(r.t)),n=baraja(a.filter(r=>!APR.includes(r.t))).sort((x,y)=>s.sem>2?(y.nv||0)-(x.nv||0)+Math.random()*3-1.5:0);return[...n,...baraja(a.filter(r=>APR.includes(r.t)))]};
function casosHoy(){TKS=[];nTk=400+nDia()*30;const W=s.sem<2?(s.sem?SEM2:SEM1)[s.d].map(x=>typeof x=='string'?VISITAS[s.d][+x[1]]:{...DIAS[s.d].casos[x],i:s.sem?null:x}):[],l=W.map(c=>({...c,pista:s.sem?'':c.pista,av:s.sem?null:c.av}));
 if(!s.sem&&s.d==3)l[0].fijo='outluk';let f=pl('visitas')-l.length;if(f>0){const g=[];if(s.sem>1&&DEL_DIA[s.d])g.push(DEL_DIA[s.d]);
  const usa=s.mar||(s.mar=[]),M=baraja(MARRONES.map((m,i)=>i).filter(i=>!usa.includes(i)&&esta(MARRONES[i].q)&&!l.some(c=>c.q==MARRONES[i].q)&&(s.sem||PUEDE(MARRONES[i])))).sort((a,b)=>NUEVA.includes(MARRONES[b].q)-NUEVA.includes(MARRONES[a].q)+Math.random()*2-1).slice(0,f>6?3:f>3?2:1);for(const i of M){usa.push(i);g.push(MARRONES[i])}if(MARRONES.every((m,i)=>usa.includes(i)||!esta(m.q)))s.mar=[];
  const R=retosDe(),malas=Math.max(0,Math.round(pl('visitas')*(.48-pl('normas')*.1))-l.filter(c=>!c.ok).length-g.length);let k=0;while(g.length<f&&R.length)g.push(fabrica(R.shift(),k++<malas));l.push(...g)}
 if(s.sem)for(const t of baraja(SENUELO).slice(0,2))TKS.push(['z'+(++nTk),''+nTk,t,'Abierto']);
 const r=s.sem?baraja(l):l;if(pl('favores')){const v=uno(Object.values(FAVORES));r.splice(1+(Math.random()*(r.length-1)|0),0,{...v,fav:1})}return r.map(c=>({...c,tras:[]}))}
/* a quién encuentras con ganas de hablar */
let RH={k:-1};
function ratos(){if(!s.sem)return RATOS[s.d];if(RH.k==nDia())return RH.r;const r={},L=baraja([...PASILLO,...Object.entries(CAFES).filter(([q])=>q!='Don Ramiro').flatMap(([q,l])=>l.map(x=>({q,...x})))].filter(x=>esta(x.q)&&!(s.rv||[]).includes(x.t)));for(const x of L){if(Object.keys(r).length>2)break;if(!r[x.q]){r[x.q]=x;(s.rv||=[]).push(x.t)}}RH={k:nDia(),r};return r}

/* ───── mensajes según lo que vas haciendo ───── */
const HITOS=[[2,'regalo'],[4,'vera'],[6,'critica'],[8,'taza'],[10,'vera'],[12,'cumple'],[14,'linke'],[16,'azar'],[18,'vera'],[20,'rumor'],[22,'linke'],[25,'azar'],[28,'vera'],[31,'linke'],[34,'azar'],[37,'linke'],[40,'vera']];
/* ═════════ HISTORIAS DE CASA: tu hermano Rubén y PetaCoin, y la entrevista fantasma ═════════ */
Object.assign(TRAJE,{'Rubén':['#2b3a4c','#35475a','#547085','#45423f']});Object.assign(PELO3,{'Rubén':['#3a2a24','#553a2d','#77523a']});if(!GENTE['Rubén']&&GENTE.Kiko)GENTE['Rubén']={...GENTE.Kiko};Object.assign(ROL,{'Rubén':'tu hermano'});
const AR=()=>s.ar||(s.ar={});
/* lo que te escriben en horas de trabajo: [semana, día, hora, clave] */
const ARCO_MSG=[[0,1,600,'rub1'],[1,0,660,'ent1'],[1,2,630,'ent2']];
function arcos(){if(fase!='libre')return;const a=AR();
 for(const[w,d,h,k]of ARCO_MSG)if(s.sem==w&&s.d==d&&s.hora>=h&&!a['m'+k]){a['m'+k]=1;llegaMsg(k);return}
 if(s.sem==1&&s.d==1&&a.en=='si'&&s.hora>=705&&!a.ent1t){a.ent1t=1;tareas.push({t:'La entrevista, escondido en la impresora',m:30,k:'impresora',arco:'ent1'});objetivo();avisa('Son casi las 12:00: la entrevista. Escóndete en el cuarto de la impresora','pista',6000)}
 if(s.sem==1&&s.d==3&&a.en=='ceo'&&s.hora>=690&&!a.ent2t){a.ent2t=1;tareas.push({t:'Entrevista con el CEO, en la impresora',m:20,k:'impresora',arco:'ent2'});objetivo();avisa('Entrevista con el CEO. A la impresora, que ahí no mira nadie','pista',6000)}}
/* al terminar una tarea de las historias */
function arcoHecho(t){const a=AR();
 if(t.arco=='peta'){a.ruv=1;const v=Math.random()<.6;if(v)a.merche=1;setTimeout(()=>{avisa('La web de PetaCoin tiene un contador de «quedan 3 plazas» que vuelve a 3 cada vez que recargas'+(v?'. Merche ha pasado por detrás':''),'ko',7000);llegaMsg('rub2')},quieto?0:900)}
 if(t.arco=='ent1'){a.en='fantasma';setTimeout(()=>avisa('30 minutos mirando tu propia cara en una sala vacía. No se ha conectado nadie. Manolo te ha visto hablar solo','ko',7500),quieto?0:900)}
 if(t.arco=='ent2'){a.en='visto';setTimeout(()=>llegaMsg('ent3'),quieto?0:900)}}
Object.assign(CHATS,{
 rub1:{n:'Rubén (tu hermano)',c:'#8a5c3a',m:[['Rubén','¿Lo has pensado? PetaCoin. Es un perro con gafas'],['Rubén','Sube un 300 %. Hay que entrar HOY. Quedan 3 plazas'],['Rubén','50 €. El jueves, por mi cumple, te los devuelvo en un yate']],
  op:[['Déjame mirarlo',[['Rubén','Míralo en el ordenador del curro, que va más rápido']],{f:()=>{AR().ru='mira';tareas.push({t:'Investigar PetaCoin (que no te vean)',m:20,k:'sitio',arco:'peta'});objetivo()}}],
   ['Vale, te los presto',[['Rubén','¡ERES EL MEJOR HERMANO!'],['Rubén','No se lo digas a Lola']],{f:()=>{AR().ru='presta'}}],
   ['Ni de broma',[['Rubén','Vale. Cuando sea rico no te invito al yate'],['Rubén','Es un yate pequeño. Tipo colchoneta']],{f:()=>{AR().ru='no'}}]]},
 rub2:{n:'Rubén (tu hermano)',c:'#8a5c3a',m:[['Rubén','¿Qué? ¿Lo has mirado? ¿A que es una pasada?']],
  op:[['Es una estafa, Rubén',[['Rubén','Eso dicen los que no entran'],['Rubén','Bueno. Vale. ¿Me lo explicas el domingo?']],{f:()=>{AR().ru='no';AR().avisa=1}}],
   ['Te los presto igual',[['Rubén','Sabía que eras de los míos'],['Rubén','El perro te manda saludos']],{f:()=>{AR().ru='presta'}}]]},
 ent1:{n:'Linkedón · Talento Ya',c:'#2a5f8f',m:[['Talento Ya','¡Enhorabuena! Has pasado el primer filtro'],['Talento Ya','Entrevista mañana a las 12:00 por videollamada'],['Talento Ya','Cámara encendida. Sin ruido de fondo. Sin jefe de fondo']],
  op:[['Allí estaré',[['Talento Ya','Perfecto. Te esperamos. Probablemente']],{f:()=>{AR().en='si'}}],['A las 12:00 trabajo',[['Talento Ya','Eso no es motivo'],['Talento Ya','Te borramos con cariño']],{f:()=>{AR().en='no'}}]]},
 ent2:{n:'Linkedón · Kevin',c:'#2a5f8f',get m(){return AR().en=='fantasma'?[['Kevin','Hola, NOMBRE. Perdona lo de ayer'],['Kevin','La entrevista era con otro candidato que se llama como tú'],['Kevin','Y era en marzo'],['Kevin','¿Repetimos el jueves? Esta vez con el CEO en persona']]:[['Kevin','Hola, NOMBRE. Nos han hablado muy bien de ti'],['Kevin','¿Una entrevista el jueves con nuestro CEO?']]},
  op:[['Venga, el jueves',[['Kevin','¡Genial! Se conectará. Esta vez sí. Creo']],{f:()=>{AR().en='ceo'}}],['No, gracias',[['Kevin','Lo apunto en tu ficha: «No, gracias». Queda bien']],{f:()=>{AR().en='fin'}}]]},
 ent3:{n:'Videollamada · PetaCoin Labs',c:'#c09a3e',get m(){return[['CEO','Buenas. Bienvenido a PetaCoin Labs'],['CEO','…'],['Rubén','¡ANDA! ¡Si eres tú!'],['Rubén','Soy el CEO. Llevo americana. Abajo no, pero arriba sí'],...(AR().pago?[['Rubén','Con tus 50 € ya somos dos en la empresa: yo y el perro']]:[['Rubén','Tranquilo, que ya no pido dinero. Ahora pido currículums']]),['Rubén','El puesto es «Director de todo». Se cobra en PetaCoins']]},
  op:[['Acepto (es broma)',[['Rubén','Apuntado. Empiezas cuando quieras. Yo, el lunes, en el súper']],{f:()=>{AR().en='broma'}}],['Te cuelgo, Rubén',[['Rubén','Vale. Pero dale «me gusta» a la empresa en Linkedón']],{f:()=>{AR().en='fin'}}]]}
});
/* por la mañana: lo que te llega de casa */
function cartasArco(){const a=AR(),l=[];
 if(s.sem==0&&s.d==1)l.push(['charla','Rubén','El jueves cumplo 30. No quiero regalo: quiero que me prestes 50 € para PetaCoin. Va a petar. Lo pone en el nombre.']);
 if(s.sem==0&&s.d==2&&a.merche)l.push(['charla','Merche','He visto tu historial: «PetaCoin cómo hacerse rico». Te he apuntado a un curso de ciberseguridad. Es el viernes a las 18:00.']);
 if(s.sem==0&&s.d==3)l.push(['charla','Rubén','Hoy cumplo 30. Si me felicitas en el grupo, que sea con un cohete.']);
 if(s.sem==0&&s.d==4)l.push(a.pago?['charla','Rubén','PetaCoin ha petado. En el mal sentido. Te devuelvo los 50 € en PetaCoins: son 4 millones y valen 3 céntimos.']:['charla','Rubén',a.ruv||a.avisa?'Tenías razón. PetaCoin ha petado. ¿Me invitas a comer el domingo? Llevo pan.':'PetaCoin ha petado. Menos mal que no me hiciste caso. Bueno, que no me diste el dinero.']);
 if(s.sem==1&&s.d==2&&a.en=='fantasma')l.push(['charla','Lola','¿Qué tal la entrevista de ayer? ¿Que no se conectaron? Ni yo te hago eso.']);
 if(s.sem==1&&s.d==4&&a.en=='broma')l.push(['charla','Lola','Me ha llamado tu madre: que Rubén dice que trabajas para él. Explícamelo esta noche. Despacio.']);
 return l}
/* por la noche: lo que piden en casa además de las facturas */
function arcoCasa(){const a=AR(),f=[];
 if(s.sem==0&&s.d==1&&a.ru=='presta')f.push(['peta','Préstamo a Rubén (PetaCoin)',50]);
 if(s.sem==0&&s.d==3)f.push(['ruben','Regalo de cumple para Rubén',10]);
 if(s.sem==1&&s.d==1&&a.en=='fantasma')f.push(['pizza','Pizza para olvidar la entrevista',12]);
 return f}
const ARCO_SI={peta:'Si no: Rubén no entra en PetaCoin. Lola, contenta',ruben:'Si no: Rubén lo cuenta en la comida familiar',pizza:'Si no: cenas tus penas'};
const ARCO_QUIEN={peta:'Rubén',ruben:'Rubén',pizza:'Tú'};
function arcoDuerme(no){const a=AR(),si=k=>fact.some(f=>f[0]==k&&f[3]);
 if(si('peta')){a.pago=1;muda('Lola',-1);s.ayer.push(['charla','Lola','¿50 € a tu hermano para un perro con gafas? Esta noche duerme Croqueta en tu lado.'])}else if(no('peta'))s.ayer.push(['charla','Rubén','Lo entiendo. Bueno, no. Pero vale.']);
 if(s.sem==0&&s.d==1&&a.merche)muda('Lola',-1);
 if(no('ruben'))s.ayer.push(['charla','Mamá','Rubén dice que no le has regalado nada. Que eres el hermano tacaño. Que lo ha dicho él, no yo.']);
 if(si('ruben'))s.ayer.push(['charla','Rubén','¡Gracias por el regalo! Lo he invertido. Es broma. O no.']);
 if(si('pizza'))muda('Lola',1)}
/* ═════════ EL MINUTO: el periódico de cada mañana. La noticia gorda cambia tu día ═════════ */
const NOTI=[ // clave, titular, entradilla, lo que te toca hoy, efecto
 ['outluk','Una IA hackea Outluk y contesta los correos sola','Ha respondido «Visto» a 3.000 clientes. La empresa dice que es una función nueva.','Los correos de hoy llegan todos juntos a las 12:00.',{correo:720}],
 ['frio','Ola de frío: el termómetro de la oficina marca «sí»','Los pingüinos del zoo piden mantas. Los de la planta 3, también.','La calefacción de esta noche cuesta 8 € más.',{calef:8}],
 ['aceite','El aceite sube un 40 %. Los churros ya cotizan en bolsa','Un hombre paga una hipoteca con una garrafa de cinco litros.','La comida de esta noche cuesta 6 € más.',{comida:6}],
 ['huelga','La cafetera de la oficina, en huelga indefinida','Exige convenio, descafeinado y que dejen de darle golpes.','Hoy no hay café de máquina.',{rota:1}],
 ['capsulas','Escasez mundial de cápsulas: el café se paga en cuotas','Los expertos recomiendan despertarse por la fuerza de voluntad.','El café de máquina cuesta hoy 2 €.',{cafe:2}],
 ['atasco','Un patinete eléctrico colapsa la M-30 por ir a 20','El conductor pidió perdón a cada coche. Uno por uno.','Llegas a las 9:20. Esos 20 minutos no vuelven.',{tarde:20}],
 ['congreso','Don Ramiro, ponente en un congreso de liderazgo en Benidorm','Su charla: «Delegar: cómo hacer que otro lo haga».','Hoy Ramiro no vigila. Mira el móvil tranquilo.',{ramiro:'fuera'}],
 ['estudio','Estudio: el 87 % de los jefes vigila más cuando hay estudios','El 13 % restante no ha contestado. Estaba vigilando.','Hoy Ramiro baja la persiana más a menudo.',{ramiro:'ojo'}],
 ['agua','El Canal cambia las tuberías: el agua «sabe a más»','Los vecinos van al baño el doble. Las comunidades de vecinos, el triple.','Hoy te entran ganas de baño el doble de rápido.',{vej:2}],
 ['hacienda','Hacienda devuelve 5 € a todo el país por error','Pide que no se comente. Ya se ha comentado.','Te han ingresado 5 €.',{din:5}],
 ['zbe','Nueva zona de bajas emisiones: multan hasta a los que suspiran','La primera multa, a un señor que bostezaba en un semáforo.','Te ha llegado una multa: −5 €.',{din:-5}],
 ['oms','La OMS recomienda dormir 8 horas. Nadie sabe de dónde sacarlas','Un estudio propone dormir en las reuniones. Ya se hacía.','Empiezas con poca energía.',{ene:-20}],
 ['luna','Luna llena: el país duerme como un bebé','Los bebés, en cambio, no han pegado ojo.','Empiezas con energía de sobra.',{ene:20}],
 ['linkedon','Linkedón se cae seis horas y 40 millones de personas descubren su trabajo','Un usuario ha terminado una tarea. Está bien.','Hoy no te escribe nadie por Linkedón.',{linke:0}]];
const BREVES=['Toni, de la planta 3, descubre el Ctrl+Z. Ya lo ha probado en el microondas','Detenido un hombre por usar Comic Sans en un contrato','Un estudio confirma que «¿Tienes un minuto?» dura de media 47 minutos','Cierra el último fax del país. Lo ha comunicado por fax','Una startup levanta 3 millones para vender aire de oficina embotellado','Récord: una reunión que podía haber sido un correo dura seis horas','Se busca grapadora. Responde a «la buena». Pregunten por Iker','Merche, de RR. HH., nominada a «Persona que más lee historiales»','Ciencia: el ordenador va más rápido si lo miras mal','Bolsa: suben los pósits; las reuniones, también','Hallan una contraseña segura en una oficina de Albacete. Era «Contraseña2»','Linkedón premia a un hombre que lleva 400 posts sobre su divorcio','La UE prohíbe empezar un correo con «según el correo anterior»','Un programador acaba una tarea a la primera. Los expertos piden calma','Una IA pide teletrabajar. Se lo han denegado','Récord mundial de pestañas abiertas: 4.812. El dueño no recuerda la primera','Una impresora imprime a la primera. La han llevado a un museo','El 100 % de los «cinco minutos» del jefe dura una hora, según el INE','Un becario pide un aumento. Le dan una planta','Los informáticos de España exigen que se diga «no» sin dar explicaciones'];
const ANUNCIOS=['SE VENDE silla ergonómica, poco usada. El dueño trabaja de pie desde 2019.','SE BUSCA compañero para compartir táper. Lentejas los martes. Sin preguntas.','CLASES de cómo decir «no me toca» sin que se note. 10 € la hora.','PERDIDO cargador de portátil. Era de Toni. Sigue siendo de Toni.','OFERTA: curso de Excel avanzado. Incluye fórmula para no ir a reuniones.'];
const TIEMPO=['Nublado fuera, fluorescente dentro','Sol en la calle. En la oficina, persiana','Lluvia. Traed paraguas y paciencia','Frío seco. La calefacción, de adorno'];
let NW={};
function rnd2(n){let t=(s.sal||1)+n*2654435761;t=Math.imul(t^t>>>15,1|t);t^=t+Math.imul(t^t>>>7,61|t);return((t^t>>>14)>>>0)/4294967296}
function hoyNoticia(){if(!s.sal)s.sal=1+(Math.random()*1e9|0);const n=s.sem*5+s.d;let tema;
 if(n==0)tema=['lunes','Empieza la semana laboral. Los expertos recomiendan resignación','Un 40 % de los españoles ha dicho «buf» antes de las 8:00.','Hoy no pasa nada raro. Disfrútalo, que dura poco.',{}];
 else{const orden=NOTI.map((x,i)=>[rnd2(i+1),i]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);tema=NOTI[orden[(n-1)%NOTI.length]]}
 const b=BREVES.map((x,i)=>[rnd2(n*31+i),x]).sort((a,c)=>a[0]-c[0]).slice(0,2).map(x=>x[1]);
 if(s.sem==0&&s.d==4)b[0]='PetaCoin se desploma. Un perro con gafas, investigado por la CNMV';
 if(s.sem==1&&s.d==1)b[0]='Estudio: el 60 % de los entrevistadores por videollamada no existe';
 NW={k:tema[0],t:tema[1],e:tema[2],hoy:tema[3],f:tema[4],b,an:ANUNCIOS[(n+(s.sal%5))%ANUNCIOS.length],ti:TIEMPO[(n*7+s.sal)%TIEMPO.length]};s.nw=NW.f;
 const f=NW.f;if(f.din)dinero(f.din,'otros');if(f.ene)ene(f.ene);if(f.tarde)s.hora+=f.tarde;if(f.rota)cu.rota=1}
function diario(cb){const D=document.createElement('div');D.id='diario';D.setAttribute('role','dialog');D.setAttribute('aria-label','El periódico de hoy');
 D.innerHTML=`<article class="papel"><header><span>Nº ${s.sem*5+s.d+1}</span><h1>EL MINUTO</h1><span>${dia().n}, ${dia().f} · 1 €</span></header><p class="lema">El diario que se lee en el baño</p>
 <h2>${NW.t}</h2><div class="cuerpo"><div class="foto" data-k="${NW.k}" aria-hidden="true"><i></i></div><p>${NW.e}</p></div>
 <aside class="tuyo"><b>En tu oficina, hoy</b>${NW.hoy}</aside>
 <div class="breves">${NW.b.map(x=>`<p>${x}</p>`).join('')}</div><footer><p class="tiempo"><b>El tiempo:</b> ${NW.ti}</p><p class="anuncio">${NW.an}</p></footer></article><button class="boton" id="sig">Al trabajo</button>`;
 document.body.append(D);son.papel&&son.papel(1.4);const b=D.querySelector('#sig');b.focus();b.onclick=()=>{D.classList.add('fuera');setTimeout(()=>D.remove(),quieto?0:260);cb()}}
/* la pantalla de carga se va cuando todo está listo (y como mínimo se ve un momento) */
{const C=$('carga');if(C){const fin=()=>setTimeout(()=>{const i=C.querySelector('i');i.style.animation='none';i.style.width='100%';C.querySelector('.frases').innerHTML='<span style="opacity:1;animation:none">¡Dentro!</span>';setTimeout(()=>{C.classList.add('va');setTimeout(()=>C.remove(),500)},matchMedia('(prefers-reduced-motion: reduce)').matches?0:420)},Math.max(0,1600-performance.now()));document.readyState=='complete'?fin():addEventListener('load',fin)}}
/* ═════════ CÓMO SE JUEGA: cinco páginas para quien no ha programado nunca ═════════ */
const GUIA=[
 ['Eres el programador de la oficina','Todo el mundo te para con un <b>«¿Tienes un minuto?»</b>. Nunca es un minuto.<br>Tu objetivo: hacer <b>tu</b> trabajo, no comerte el de los demás y llegar a casa con dinero para tu familia. Aguanta <b>seis semanas</b>.',
  `<div class="g-bocata">¿Tienes un minuto?</div><div class="g-reloj"><i></i></div>`],
 ['Antes de decir que sí, comprueba','Cuando alguien te pide algo, su <b>ticket</b> sale en la pantalla: quién lo pide, qué quiere, para cuándo y <b>según quién</b>.<br>Compáralo con las <b>normas</b> (la hoja de la mesa y el móvil). En el móvil también tienes los <b>tickets</b> y los <b>correos</b>: mira si lo que te dicen es verdad.',
  `<div class="g-ticket"><b>Begoña · ventas</b><p><span>Pide</span>Una demo para el cliente</p><p class="mal"><span>Según</span>Nadie. No hay correo</p></div>`],
 ['ESC: no me toca · INTRO: me pongo','Si algo no cuadra (no es tu trabajo, no hay ticket ni correo, es tu hora de comer…), pulsa <b>ESC</b>.<br>Si todo cuadra, pulsa <b>INTRO</b> y te lo apuntas. Equivocarte cuesta dinero, broncas o un cliente enfadado. Puedes pulsar las teclas o hacer clic en ellas.',
  `<div class="g-teclas"><span class="no">ESC<small>No me toca</small></span><span class="si">INTRO<small>Me pongo</small></span></div>`],
 ['Hacer el trabajo, sin saber programar','Lo que aceptas va a tu lista. Ve a tu mesa (o al servidor, o a la impresora) y resuélvelo: son <b>retos cortos</b>, como tocar la línea que falla, rellenar un hueco u ordenar piezas.<br>No hace falta saber nada: te dicen qué hay que conseguir y, si fallas, por qué. Hay <b>pistas</b> (cuestan 5 minutos) y un modo <b>Practicar</b> sin reloj.',
  `<div class="g-codigo"><p>&lt;header&gt;</p><p>&nbsp;&nbsp;&lt;h1&gt;Hola&lt;/h1&gt;</p><p class="mal">&nbsp;&nbsp;&lt;img src="foto_2020.jpg"&gt;</p><p>&lt;/header&gt;</p><em>Toca la línea que falla</em></div>`],
 ['Tu día, de 9:00 a 18:00','Por la mañana lee <b>el periódico</b>: lo que pasa en el mundo cambia tu día. Ficha, atiende a la gente y acaba lo tuyo antes de las 18:00.<br>Tómate un café, ve al baño y que <b>Ramiro</b> no te pille con el móvil. Por la noche decides <b>en qué gastas</b>: casa, comida y familia.',
  `<div class="g-mandos"><p><kbd>WASD</kbd> o clic: andar</p><p><kbd>Mayús</kbd> o doble clic: correr</p><p><kbd>E</kbd>: hablar o usar</p><p><kbd>Intro</kbd>: ir al siguiente recado</p><small>En el móvil: la palanca y el botón Usar</small></div>`]];
const GUIA_K='tienes-un-minuto-guia';
function guia(fin){document.getElementById('guia')?.remove();let i=0;const G=document.createElement('div');G.id='guia';G.setAttribute('role','dialog');G.setAttribute('aria-modal','true');G.setAttribute('aria-label','Cómo se juega');
 const pinta=()=>{const[t,p,d]=GUIA[i];G.innerHTML=`<div class="g-hoja"><header><span>Cómo se juega</span><button class="g-x" aria-label="Cerrar">Saltar</button></header><div class="g-dibujo" aria-hidden="true">${d}</div><h2>${t}</h2><p>${p}</p>
  <nav><button class="boton b g-ant" ${i?'':'disabled'}>Atrás</button><div class="g-pts">${GUIA.map((_,k)=>`<i class="${k==i?'on':''}"></i>`).join('')}</div><button class="boton g-sig">${i<GUIA.length-1?'Siguiente':fin?'¡A trabajar!':'Entendido'}</button></nav></div>`;
  G.querySelector('.g-sig').focus()};
 const cierra=()=>{try{localStorage.setItem(GUIA_K,'1')}catch(e){}removeEventListener('keydown',tec,true);G.remove();son.toca();fin&&fin()};
 const tec=e=>{if(e.key=='ArrowRight'||e.key=='Enter'){e.preventDefault();e.stopPropagation();i<GUIA.length-1?(i++,son.papel&&son.papel(.6),pinta()):cierra()}else if(e.key=='ArrowLeft'&&i){e.preventDefault();e.stopPropagation();i--;pinta()}else if(e.key=='Escape'){e.preventDefault();e.stopPropagation();cierra()}};
 G.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('button');if(!b)return;if(b.classList.contains('g-x'))return cierra();if(b.classList.contains('g-ant')&&i){i--;son.toca();return pinta()}if(b.classList.contains('g-sig')){if(i<GUIA.length-1){i++;son.papel&&son.papel(.6);return pinta()}cierra()}});
 addEventListener('keydown',tec,true);document.body.append(G);pinta()}
const guiaVista=()=>{try{return localStorage.getItem(GUIA_K)}catch(e){return 1}};
function hito(){s.hechos=(s.hechos||0)+1;const h=HITOS[s.hi||0];if(h&&s.hechos>=h[0]){s.hi=(s.hi||0)+1;return llegaMsg(h[1])}if(!h&&s.hechos%4==0)llegaMsg(s.hechos%8?'azar':'linke')}
const veraHoy=()=>{while((s.vp||0)<5){const v=VERA[s.vp||0]();if(v)return v;s.vp=(s.vp||0)+1}return null};
const otroLinke=()=>LINKE[(s.lk||0)%LINKE.length];

/* ───── fin de semana ───── */
function finde(){fase='finde';modo('grande');nota('');esc.casa(1);esc.luz(720,1);hud();pared('Fin de semana',`Semana ${s.sem}: superada`);carta(['La primera ha caído','Vas cogiendo el ritmo','Media montaña','Esto ya es serio','Queda una'][s.sem-1],`Llevas ${s.hechos||0} trabajos hechos, ${s.pilla} marrones esquivados y ${s.cola} colados. ¿Qué haces el sábado?`);
 const fin=(t,f)=>()=>{f();hud();opc=[];document.body.classList.remove('opta');carta('Sábado',t);accion(['lunes',s.sem==ULT?'A por la última':'A por la semana '+(s.sem+1)])};
 elige([['Parque con todos',fin('Croqueta ha hecho amigos. Vega, un hoyo. Lola ha cerrado los ojos al sol diez minutos enteros.',()=>{for(const q in s.fam)muda(q,1)})],['Una chapuza (+30 €)',fin('Has arreglado la web de un primo de Salva. Te ha pagado en billetes doblados muy pequeños.',()=>{dinero(30);muda('Lola',-1);muda('Vega',-1)})],['Dormir',fin('Doce horas. El lunes empiezas con toda la energía. Lola también ha dormido, del gusto.',()=>{s.des2=1;muda('Lola',1)})]])}

/* ═════════ LA MESA (ordenador), LA PALANCA Y EL BOTÓN (móvil) ═════════ */
/* tablas de madera */
{const c=document.createElement('canvas');c.width=240;c.height=96;const x=c.getContext('2d'),r=(a,b,w,h,k)=>{x.fillStyle=k;x.fillRect(a,b,w,h)},R=(a,b)=>a+Math.random()*(b-a)|0;for(let y=0;y<96;y+=24){r(0,y,240,24,['#70492f','#774e32','#6b452c','#734a30'][y/24]);r(0,y,240,1,'#85593a');r(0,y+23,240,1,'#4f3220');for(let i=0;i<9;i++)r(R(0,200),y+R(3,20),R(14,40),1,i%2?'#633f28':'#7f5638');const u=R(20,220);r(u,y+1,1,22,'#4f3220');r(u+1,y+1,1,22,'#85593a')}document.documentElement.style.setProperty('--tabla',`url(${c.toDataURL()})`)}
/* trastos que se pueden mover */
const trastos=[['t1','left:5%;top:20%',26,24,4,P=>{for(let y=0;y<20;y++){const a=y<2||y>17?3:y<4||y>15?1:0;P.r(2+a,2+y,18-2*a,1,'#e6dfc4')}P.r(19,8,5,2,'#e6dfc4').r(22,10,2,4,'#e6dfc4').r(19,14,5,2,'#b9b299');for(let y=0;y<14;y++){const a=y<2||y>11?3:y<4||y>9?1:0;P.r(5+a,5+y,12-2*a,1,y<3?'#3a2418':'#4f3220')}P.r(8,8,3,1,'#8a5c3a')}],
 ['t2','right:6%;top:16%',34,28,4,P=>{P.r(0,0,34,28,'#3d281c').r(1,1,32,26,'#a8683f').r(3,3,28,22,'#86a0a5').r(3,18,28,7,'#4f7a52');P.r(7,10,5,9,'#8e302c').r(8,6,4,4,'#d9a37a').r(8,5,4,2,'#3a2418').r(14,13,4,6,'#c9a648').r(14,10,4,3,'#d9a37a').r(13,9,6,2,'#5a3420').r(21,15,7,4,'#b98a52').r(27,12,4,4,'#b98a52').r(29,13,1,1,'#12100f').r(20,13,2,3,'#b98a52')}],
 ['t3','left:9%;bottom:12%',38,10,4,P=>{P.r(4,3,28,4,'#eabf4e').r(4,3,28,1,'#ffd873').r(0,4,4,2,'#e6dfc4').r(0,4,1,2,'#12100f').r(32,3,3,4,'#aaa493').r(35,3,3,4,'#c96248')}]].map(([k,e,w,h,z,f])=>{const P=new Px(w,h),c=document.createElement('canvas');c.width=w;c.height=h;f(P);P.pinta(c);c.className='trasto '+k;c.style.cssText=`${e};width:${w*z}px;height:${h*z}px`;c.setAttribute('aria-hidden','true');$('mesa').append(c);return c});
/* coger y soltar cosas de la mesa; un sello soltado sobre el papel, sella */
let agarre=null,noClic=0;const movido={c:new Map,l:new Map},sitioDe=()=>movido[document.body.className==''?'c':'l'],ponEn=(e,x,y)=>{sitioDe().set(e,[x,y]);e.style.translate=x||y?`${x}px ${y}px`:''};
$('mesa').addEventListener('pointerdown',e=>{noClic=0;if(!enMesa()||e.button||!['caso','libre','intro','manana','finde'].includes(fase))return;const b=e.target.closest('#bno,#bsi,#pet,#movil,#plan,.trasto');if(!b||b.disabled||e.pointerType=='touch'&&e.target.closest('.cont,#plan'))return;const r=b.getBoundingClientRect(),[x,y]=sitioDe().get(b)||[0,0];agarre={b,x0:e.clientX,y0:e.clientY,x,y,r,id:e.pointerId,si:0}});
addEventListener('pointermove',e=>{const a=agarre;if(!a||e.pointerId!=a.id)return;let dx=e.clientX-a.x0,dy=e.clientY-a.y0;if(!a.si){if(Math.hypot(dx,dy)<6)return;a.si=1;noClic=1;a.b.classList.add('cogido');son.papel(1.2)}
 const m=$('mesa').getBoundingClientRect(),r=a.r;dx=Math.max(m.left+70-r.right,Math.min(m.right-70-r.left,dx));dy=Math.max(m.top-30-r.top,Math.min(m.bottom-56-r.top,dy));ponEn(a.b,a.x+dx,a.y+dy)});
const suelto=e=>{const a=agarre;if(!a||e.pointerId!=a.id)return;agarre=null;if(!a.si)return;a.b.classList.remove('cogido');son.papel();nota1(120,.06,{t:'triangle',v:.2,f2:70});if(!a.b.matches('#bno,#bsi'))return;
 ponEn(a.b,0,0);const p=$('pet').getBoundingClientRect();if(fase=='caso'&&e.type=='pointerup'&&e.clientX>p.left&&e.clientX<p.right&&e.clientY>p.top-10&&e.clientY<p.bottom+10){selEn=[(e.clientX-p.left)/p.width,(e.clientY-p.top)/p.height].map((v,i)=>Math.max(i?.2:.3,Math.min(i?.8:.7,v))*100);sella(a.b.id=='bsi')}};
addEventListener('pointerup',suelto);addEventListener('pointercancel',suelto);
$('mesa').addEventListener('click',e=>{if(noClic){noClic=0;e.stopPropagation();e.preventDefault()}},true);
let selEn=null,anchoV=innerWidth;addEventListener('resize',()=>{if(innerWidth==anchoV)return;anchoV=innerWidth;movido.c.clear();movido.l.clear();recoloca()});
$('mesa').addEventListener('dragstart',e=>e.preventDefault());
/* qué tienes al lado y qué hace el botón */
const VERBO={cosa:['Coger','Algo en el suelo'],sitio:['Mirar','Tu mesa'],servidor:['Mirar','El servidor'],impresora:['Mirar','La impresora'],cafe:['Café','La cafetera'],wc:['Entrar','El baño'],salida:['Salir','El ascensor']};
let lado='';
function alLado(k){lado=k;pinUsa()}
function pinUsa(){const abierta=fase=='libre'&&!$('dial').hidden&&!opc.length,u=$('usa'),v=abierta?'Vale':lado?tareas.some(t=>t.k==lado&&libreT(t))?'Trabajar':(VERBO[lado]||['Hablar'])[0]:'Usar';if(u.lastElementChild.textContent!=v)u.lastElementChild.textContent=v;u.classList.toggle('no',!abierta&&!lado);const c=$('cerca'),h=!lado||abierta;if(c.hidden!=h)c.hidden=h;if(!h&&c.dataset.k!=lado){c.dataset.k=lado;c.lastElementChild.textContent=VERBO[lado]?VERBO[lado][1]:lado=='Don Ramiro'&&!esc.fuera(lado)?'Don Ramiro (puerta)':lado=='Sr. Puchades'&&!esc.fuera(lado)?'La recepción':lado}}
function usa(){if(salta)return salta();if(fase!='libre'||opc.length)return;if(!$('dial').hidden){son.toca();return vale()}if(!lado)return;son.toca();navigator.vibrate?.(12);esc.ir(lado)}
$('usa').onpointerdown=e=>{e.preventDefault();usa()};$('usa').onclick=e=>{if(!e.detail)usa()};
{const disco=(P,cx,cy,r,c)=>{for(let y=-r;y<r;y++){const a=Math.round(Math.sqrt(r*r-(y+.5)*(y+.5)));P.r(cx-a,cy+y,2*a,1,c)}},pon=(c,w,f)=>{c.width=c.height=w;const P=new Px(w,w);f(P);P.pinta(c)},[b,p]=$('pal').querySelectorAll('canvas');
 pon(b,40,P=>{disco(P,20,20,20,'#2a1d1a');disco(P,20,20,18,'#4c2f1e');disco(P,20,21,16,'#3a2418');for(const i of[0,1,2]){P.r(20-i-1,5+i,2*i+2,1,'#c08a58').r(20-i-1,35-i,2*i+2,1,'#c08a58').r(5+i,20-i-1,1,2*i+2,'#c08a58').r(35-i,20-i-1,1,2*i+2,'#c08a58')}});
 pon(p,20,P=>{disco(P,10,10,10,'#12100f');disco(P,10,10,9,'#8e302c');disco(P,10,9,8,'#bd3f36');P.r(6,4,5,1,'#e28a76').r(5,5,3,1,'#e28a76')});
 pon($('usa').querySelector('canvas'),32,P=>{disco(P,16,17,15,'#2a1d1a');disco(P,16,17,14,'#8a6a2c');disco(P,16,15,14,'#eabf4e');P.r(9,4,8,1,'#ffe9ae').r(7,5,4,1,'#ffe9ae');
  for(const[x,y,w,h]of[[14,7,2,9],[16,12,2,3],[18,13,2,3],[20,14,1,3],[11,15,3,2],[12,17,2,2],[13,15,8,5],[14,20,6,3]])P.r(x,y,w,h,'#1f1c1d')})}
{const b=$('pal'),k=$('pomo');let id=null;const va=e=>{const r=b.getBoundingClientRect(),R=r.width*.34;let x=(e.clientX-r.left-r.width/2)/R,y=(e.clientY-r.top-r.height/2)/R;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}k.style.translate=`${x*R}px ${y*R}px`;l<.22?esc.palanca(0,0):esc.palanca(x,y)};
 const fin=e=>{if(e&&e.pointerId!=id)return;id=null;b.classList.remove('on');k.style.translate='';esc.palanca(0,0)};
 b.onpointerdown=e=>{e.preventDefault();id=e.pointerId;try{b.setPointerCapture(id)}catch(_){}b.classList.add('on');va(e)};b.onpointermove=e=>{if(e.pointerId==id)va(e)};b.onpointerup=b.onpointercancel=b.onlostpointercapture=fin}
$('leer').onclick=e=>{e.stopPropagation();$('tel').onclick()};
addEventListener('keydown',e=>{if(e.repeat||e.metaKey||e.ctrlKey||e.altKey)return;const k=e.key.toLowerCase(),n=+k-1;if(opc.length&&n>=0&&n<opc.length&&(fase=='libre'||fase=='finde')){son.toca();return opc[n][1]()}if(k=='e'||(k=='enter'||k==' ')&&!document.activeElement?.closest('button')&&fase=='libre'){if(k==' ')e.preventDefault();usa()}});
addEventListener('blur',()=>esc.palanca(0,0,1));
let firmaM='';function refMovil(){if(!enMesa())return;const f=Object.keys(APPS).map(k=>toca(k)?items(k).length:0).join()+cor.size+caida+app;if(f!=firmaM&&!document.querySelector('.tapa')){firmaM=f;pinMovil(0)}}
/* ═════════ RETOS DE LAS SEMANAS DIFÍCILES ═════════ */
/* [nivel, trabajo, lenguaje, tipo, quién, asunto, qué hacer, código, datos, chiste, lo que aprendes, pista]
   orden: las líneas van ya bien puestas y el juego las baraja · dos: datos = [[línea, buena, mala, mala], …] · bug: datos = [línea, buena, mala, mala] · hueco y sale: datos = [buena, mala, mala] · consola: código = pasos, datos = trampas */
const BANCO2=[
[1,'Que el botón se entere del ratón','CSS','hueco','Iker','El botón no reacciona. Como yo los lunes','Que cambie de color al pasar por encima.',['.boton:___ {','  background: gold;','}'],['hover','over','encima'],'Ahora brilla cuando lo miran. A Iker le pasa igual.',':hover aplica estilos mientras el ratón está encima. En móvil no hay ratón, así que no escondas ahí nada importante.','En inglés, planear por encima.'],
[2,'Que el menú no se vaya','CSS','hueco','Olga','Bajo y el menú me abandona','Que el menú se quede pegado arriba al bajar.',['.menu {','  position: ___;','  top: 0;','}'],['sticky','top','quieto'],'Se queda. Es más fiel que el becario.','position: sticky deja el elemento en su sitio hasta que llega al borde, y ahí se pega.','Pegajoso, en inglés.'],
[2,'Centrar con una sola línea','CSS','hueco','Iker','Existe una forma corta. No duermo','Centra lo de dentro, a lo ancho y a lo alto.',['.caja {','  display: grid;','  place-items: ___;','}'],['center','middle','medio'],'Una línea. Iker ha aplaudido con los dos dedos.','Con display: grid, place-items: center centra en los dos ejes a la vez.','Es la palabra de siempre.'],
[2,'Contar hasta seis','JavaScript','sale','Pilar','Un señor pregunta cuánto suma esto','¿Qué sale por pantalla?',['let n = 0','for (let i = 1; i <= 3; i++) {','  n += i','}','console.log(n)'],['6','3','123'],'Seis. El señor había dicho seis. Lleva razón y lo sabe.','El bucle da tres vueltas: i vale 1, 2 y 3. n += i va sumando: 1, 3 y 6.','Haz las tres vueltas con los dedos.'],
[2,'Montar una página desde cero','HTML','orden','Doña Encarna','Quiero una página. Vacía, para empezar','Pon las líneas en su orden.',['<!DOCTYPE html>','<html lang="es">','  <head><title>Flores</title></head>','  <body><h1>Claveles</h1></body>','</html>'],0,'Está vacía, pero con mucha ilusión.','Primero se dice que es HTML. Dentro va head, con los datos de la página, y luego body, con lo que se ve.','Lo que no se ve va antes que lo que se ve.'],
[3,'Enlace que abre sin peligro','HTML','hueco','Fermín','Hay un enlace con la puerta abierta','Se abre en otra pestaña. Que esa pestaña no pueda tocar la nuestra.',['<a href="https://proveedor.es"','   target="_blank"','   rel="___">Ver</a>'],['noopener','nofollow','seguro'],'Cerrado. Fermín ha dejado de mirar la puerta.','rel="noopener" impide que la página nueva controle la tuya. Los navegadores de hoy ya lo hacen, pero conviene ponerlo.','«Sin abridor», en inglés y junto.'],
[3,'Que el formulario no recargue','JavaScript','hueco','Pilar','Le dan a «Enviar» y la página se borra. Y lloran','Frena lo que hace el navegador por su cuenta.',['form.onsubmit = e => {','  e.___()','  enviar(form)','}'],['preventDefault','stop','noRecargar'],'Ya no se borra. Pilar ha recibido una llamada de las buenas.','Al enviar un formulario el navegador recarga la página. e.preventDefault() lo evita y tú decides qué hacer.','Prevenir lo que viene por defecto.'],
[3,'Coger el último de la cola','JavaScript','hueco','Kiko','¿Quién es el último? Soy yo, ¿no?','Saca el último de la lista sin contar cuántos hay.',["const cola = ['Toni', 'Iker', 'Kiko']",'const ultimo = cola.___(-1)'],['at','last','fin'],'Es Kiko. Ya lo sabía. Le ha hecho ilusión salir.','at(-1) da el último elemento, at(-2) el penúltimo, y así.','Es muy corta. «En», en inglés.'],
[3,'Que no se rompa sin dirección','JavaScript','hueco','Dani','Un cliente sin dirección me ha tirado la app','Si no hay dirección, que no explote.',['const ciudad = cliente.direccion___.ciudad'],['?','!','&'],'Sin dirección y sin error. Dani tampoco llega, pero contento.','?. mira si existe antes de entrar. Si no, devuelve undefined en vez de romper la página.','Pregunta antes de entrar.'],
[3,'Juntar dos listas','JavaScript','hueco','Begoña','Junta mis clientes y los que me invento','Una lista nueva con todos los de las dos.',['const reales = [1, 2]','const soñados = [3, 4, 5]','const todos = [___reales, ...soñados]'],['...','+','&&'],'Cinco clientes. Dos pagan.','Los tres puntos sacan los elementos de una lista y los ponen sueltos dentro de otra.','Mira cómo está puesta la segunda.'],
[3,'Pedir los sofás y pintarlos','JavaScript','orden','Sr. Puchades','La web pinta los sofás antes de tenerlos','Ordena: pedir, abrir y pintar.',['async function cargar() {',"  const r = await fetch('/sofas')",'  const sofas = await r.json()','  pintar(sofas)','}'],0,'Primero llegan y luego se pintan. Como los de verdad.','fetch pide, json() abre la respuesta y solo entonces hay datos que pintar.','No puedes pintar lo que no ha llegado.'],
[3,'Subir un solo precio','SQL','bug','Nuria','Todos los sofás cuestan 499. Todos','Querían cambiar solo el sofá 7. Toca el peligro.',['-- el sofá 7 pasa a 499 €','UPDATE sofas SET precio = 499;'],[1,'UPDATE sofas SET precio = 499 WHERE id = 7;','UPDATE sofa7 SET precio = 499;','UPDATE sofas SET precio = 7;'],'Solo el 7. Nuria se ha vuelto a poner las gafas.','UPDATE sin WHERE cambia todas las filas. Escribe el WHERE antes que nada.','¿Cuál de todos?'],
[3,'Un componente con contador','React','orden','Ramirito','Quiero un botón que cuente. Contar es el futuro','Pon el componente en orden.',['function Contador() {','  const [n, setN] = useState(0)','  return (','    <button onClick={() => setN(n + 1)}>{n}</button>','  )','}'],0,'Cuenta. Ramirito lo ha llamado «plataforma».','Un componente es una función: primero el estado y al final un return con lo que se pinta.','Antes de enseñar, hay que tener.'],
[3,'Avisar si no queda nada','Vue','hueco','Sr. Puchades','Pone «No quedan sofás» y tengo cuarenta','Que el aviso salga solo si la lista está vacía.',['<p ___="sofas.length === 0">','  No quedan sofás','</p>'],['v-if','v-for','v-model'],'Solo sale cuando es verdad. Puchades echa de menos el susto.','v-if pinta el elemento solo si se cumple la condición. v-for lo repite y v-model une una casilla con un dato.','«Si», en inglés.'],
[3,'Que Outluk respete el ancho','Email HTML','hueco','Olga','El boletín mide como el pasillo','Outluk no hace caso al CSS. Díselo en la propia tabla.',['<table role="presentation"','       ___="600">'],['width','max','ancho'],'600 píxeles. Outluk ha obedecido. Que conste la fecha.','Algunos programas de correo ignoran max-width. El atributo width de la tabla lo entienden todos.','Ancho, en inglés.'],
[3,'Leer un archivo línea a línea','Python','orden','Kiko','Tengo una lista de precios en un txt. Es larga','Abre, recorre y escribe.',["with open('precios.txt') as f:",'    for linea in f:','        print(linea.strip())'],0,'300 precios. Kiko los ha leído en voz alta.','with abre el archivo y lo cierra solo al acabar. El espacio de la izquierda dice qué va dentro de qué.','Fíjate en cuánto entra cada línea.'],
[4,'Dos listas que son la misma','JavaScript','sale','Marta','Copié la lista del almacén y cambió la buena','¿Qué sale por pantalla?',['const a = [1, 2]','const b = a','b.push(3)','console.log(a.length)'],['3','2','undefined'],'Tres. Marta tiene dos almacenes que son uno.','b = a no copia la lista: son dos nombres para la misma. Para copiarla, const b = [...a].','¿Cuántas listas hay de verdad?'],
[4,'Un carrito con dos fallos','JavaScript','dos','Nuria','El total siempre es el último sofá. Y luego peta','Hay DOS líneas mal. Encuéntralas.',['let total = 0','for (const p of carrito) {','  total = p.precio','}',"console.log('Total: ' + totl)"],[[2,'  total += p.precio','  total == p.precio','  p.precio = total'],[4,"console.log('Total: ' + total)","console.log('Total: ' - total)","console.log(totl)"]],'Suma todo. Nuria preferiría que no.','= cambia el valor y += le suma. Y un nombre mal escrito es una variable que no existe.','Una suma mal y otra está mal escrita.'],
[4,'Una tarjeta con dos fallos','CSS','dos','Iker','Esta tarjeta está mal de dos maneras distintas','Hay DOS líneas mal. Encuéntralas.',['.tarjeta {','  display: flex','  gap: 16px;','  backgroud: white;','}'],[[1,'  display: flex;','  display = flex;','  display; flex:'],[3,'  background: white;','  back-ground: white;','  fondo: white;']],'Dos heridas cerradas. Iker ha vuelto a comer.','Si falta un punto y coma, el navegador se salta también la línea de abajo. Y una propiedad mal escrita se ignora sin avisar.','Un signo y una letra.'],
[4,'Quién manda en el color','CSS','sale','Iker','¿Rojo o azul? Contesta rápido','¿De qué color sale el título?',['#titulo { color: red; }','.titulo { color: blue; }','','<h1 id="titulo" class="titulo">Hola</h1>'],['rojo','azul','morado'],'Rojo. Iker quería azul. Iker siempre quiere azul.','Un id (#) pesa más que una clase (.), aunque la clase venga después.','No gana el último: gana el que más pesa.'],
[4,'Juntar clientes con pedidos','SQL','hueco','Begoña','¿Quién ha comprado qué? Con nombres','Une las dos tablas por el número de cliente.',['SELECT c.nombre, p.total','FROM clientes c','___ pedidos p ON p.cliente_id = c.id;'],['JOIN','UNION','JUNTO'],'Ahora se sabe quién compra. Es la nuera.','JOIN une filas de dos tablas que comparten un dato. ON dice cuál.','Unir, en inglés. Cuatro letras.'],
[4,'Una consulta de arriba abajo','SQL','orden','Sra. Quiroga','Clientes de más de 1.000 €. En orden. Todo en orden','Coloca las partes de la consulta.',['SELECT cliente, SUM(total)','FROM pedidos','WHERE anio = 2026','GROUP BY cliente','HAVING SUM(total) > 1000;'],0,'En orden. Quiroga casi sonríe. Casi.','El orden es fijo: SELECT, FROM, WHERE, GROUP BY, HAVING. WHERE filtra filas y HAVING, grupos.','Primero se filtran filas y luego se agrupan.'],
[4,'Que no te cuelen código','PHP','hueco','Fermín','Alguien se llama <script>. No es su nombre','Se escribe lo que llega de fuera. Que no se pueda ejecutar.',["$nombre = $_GET['nombre'];","echo 'Hola, ' . ___($nombre);"],['htmlspecialchars','strtoupper','limpiar'],'El señor <script> ya solo es un señor raro.','Nunca pintes tal cual lo que escribe otra persona. htmlspecialchars convierte < y > en texto inofensivo.','Caracteres especiales de HTML, en inglés y junto.'],
[4,'Traducir el botón de comprar','PrestaShop','hueco','Doña Encarna','«Add to cart», dice. ¿A qué carta?','El texto ya está. Falta decir dónde buscar la traducción.',["{l s='Add to cart'","   ___='Shop.Theme.Actions'}"],['d','t','idioma'],'«Añadir al carrito». Encarna pregunta de qué carrito.','{l s=… d=…} traduce un texto. d es el dominio: el cajón donde PrestaShop guarda esa traducción.','Una letra: la de «dominio».'],
[4,'Saludar solo si hay nombre','Adobe Campaign','hueco','Olga','A uno le ha llegado «Hola, :»','Si el nombre está vacío, que no lo escriba.',["Hola<% if (recipient.firstName ___ '') { %>,",'<%= recipient.firstName %><% } %>:'],['!=','=','<>'],'«Hola:». Seco, pero sin errores.','Dentro del correo se puede poner condiciones. != significa «distinto de»: solo escribe el nombre si hay algo.','Distinto de nada.'],
[4,'Montar un envío entero','Adobe Campaign','orden','Merche','Mándalo a los de agro. Una vez a cada uno, por favor','Coloca las actividades del workflow.',['Inicio','Consulta: clientes de agro','Deduplicación: por correo','Entrega por correo electrónico','Fin'],0,'Una vez a cada uno. El récord eran once.','En un workflow primero eliges a quién, luego quitas los repetidos y al final envías. Y antes, siempre, un proof.','Quita los repetidos antes de enviar.'],
[4,'Uno o el otro','TypeScript','hueco','Marta','Un pedido está «abierto», «hecho» o «verde». ¿Verde?','Que solo valgan esas dos palabras.',["type Estado = 'abierto' ___ 'hecho'","const e: Estado = 'hecho'"],['|','&','o'],'Se acabó el verde. Era de Toni.','La barra | une opciones: el valor puede ser una cosa o la otra, y nada más.','Es una barra de pie.'],
[4,'Que el precio se calcule solo','Vue','hueco','Nuria','Cambio el precio y el IVA sigue pensando','El total depende del precio. Que se entere.',['const precio = ref(100)','const total = ___(() => precio.value * 1.21)'],['computed','ref','calcula'],'Se calcula solo. Nuria lo comprueba a mano, por si acaso.','computed crea un dato que se vuelve a calcular cuando cambia lo que usa por dentro.','Calculado, en inglés.'],
[4,'Poner un sofá en escena','Three.js','orden','Sr. Puchades','Quiero mi sofá en tres de esas','De la forma a la pantalla.',['const forma = new THREE.BoxGeometry(2, 1, 1)','const sofa = new THREE.Mesh(forma, material)','escena.add(sofa)','renderer.render(escena, camara)'],0,'Es una caja. Puchades dice que es el modelo Ramón.','Una malla (Mesh) junta forma y material. Se añade a la escena y, al final, se pinta.','Primero la forma y lo último, pintar.'],
[4,'Buscar a quien no está','Python','sale','Kiko','Pregunto por Paco y no da error. ¿Está?','¿Qué sale por pantalla?',["precios = {'Ramón': 499}","print(precios.get('Paco', 0))"],['0','None','499'],'Cero. Paco es gratis.','get busca una clave y, si no está, devuelve lo que pongas detrás. Con precios[\'Paco\'] habría fallado.','Mira el segundo dato.'],
[4,'Arreglar un choque en Git','Git','consola','Kiko','Toni y yo hemos tocado la misma línea. Con cariño','Baja lo último, arregla el choque y súbelo.',[['git pull','CONFLICTO en portada.html. Toni y Kiko, la misma línea.'],['abrir portada.html','Te quedas con la buena. No era ninguna de las dos.'],['git add portada.html','Choque marcado como resuelto.'],["git commit -m 'paz'",'Guardado. Se han dado la mano.'],['git push','Subido. Ya pueden volver a pelearse.']],[['git push --force','Has borrado a Toni. El trabajo, digo.']],'Paz firmada. Durará hasta las cuatro.','Un conflicto es que dos personas cambian la misma línea. Se edita el archivo, se añade, se guarda y se sube.','Primero ver el choque.'],
[4,'Ver los errores en directo','Bash','hueco','Fermín','Quiero ver los errores según nacen','Que enseñe el final del archivo y siga mirando.',['tail ___ errores.log'],['-f','-x','--ya'],'Salen en directo. Fermín ha traído palomitas.','tail enseña el final de un archivo. Con -f se queda esperando y pinta lo nuevo que llega.','De «seguir»: follow.'],
[4,'Dividir sofás en Java','Java','sale','Fermín','7 sofás entre 2 casas. Java opina','¿Qué sale por pantalla?',['int sofas = 7;','int casas = 2;','System.out.println(sofas / casas);'],['3','3.5','4'],'Tres. Medio sofá se lo ha quedado Java.','Si divides dos enteros (int), Java da un entero y tira los decimales. Para verlos hace falta double.','Los int no saben de medias.'],
[4,'Una ficha en una línea','Kotlin','hueco','Amparo','Mi suegro quiere fichas de todo. De mí también','Una clase que solo guarda datos.',['data ___ Sofa(','  val nombre: String,','  val precio: Int',')'],['class','ficha','object'],'Una línea. El suegro quería cuarenta páginas.','data class crea una clase para guardar datos y te regala las comparaciones y las copias.','La palabra de siempre para una clase.'],
[4,'Abrir solo si hay algo','Swift','hueco','Dani','El paquete puede venir vacío. Pasa mucho','Si hay nombre, sácalo y escríbelo.',['if ___ nombre = leer() {','  print(nombre)','}'],['let','val','hay'],'Si hay, sale. Si no, Dani deja un papelito.','if let abre un valor opcional: si hay algo lo guarda en nombre y entra. Si es nil, se lo salta.','Así se crean las constantes en Swift.'],
[4,'Un JSON con dos fallos','JSON','dos','Kevin','Le paso mi currículum, NOMBRE. No abre','Hay DOS líneas mal. Encuéntralas.',['{','  "nombre": "Kevin"','  "ofertas": 4000,','  "contratados": ninguno','}'],[[1,'  "nombre": "Kevin",','  nombre: "Kevin",',"  'nombre': 'Kevin',"],[3,'  "contratados": "ninguno"','  "contratados": ninguno,','  contratados: "ninguno"']],'Se abre. Era mejor cerrado.','En JSON hay una coma entre cada dato y los textos van siempre entre comillas dobles.','Falta una coma y faltan comillas.'],
[4,'Que el título vaya y vuelva','After Effects','hueco','Olga','Que se mueva siempre, pero sin que yo haga nada','Repite los fotogramas, ida y vuelta, sin parar.',['// posición del título',"___('pingpong')"],['loopOut','repeat','otravez'],'Va y viene. Ramiro lleva veinte minutos mirándolo.','loopOut repite la animación desde el último fotograma clave. Con pingpong va y vuelve.','Bucle hacia fuera.'],
[5,'Esperar a que acaben de escribir','JavaScript','orden','Pilar','Busca con cada letra. El servidor jadea','Que busque solo cuando lleven un rato sin teclear.',['let espera','buscador.oninput = () => {','  clearTimeout(espera)','  espera = setTimeout(buscar, 300)','}'],0,'Una búsqueda en vez de doce. El servidor ha suspirado.','Se llama debounce: con cada letra se anula la espera anterior y empieza otra. Solo busca cuando hay una pausa.','Antes de esperar de nuevo, olvida la espera vieja.'],
[5,'Los que nunca han comprado','SQL','hueco','Begoña','¿Quién no ha comprado nada? Para quererlos más','Se unen todos los clientes. Quédate con los que no tienen pedido.',['SELECT c.nombre FROM clientes c','LEFT JOIN pedidos p ON p.cliente_id = c.id','WHERE p.id ___;'],['IS NULL','= NULL','= 0'],'Son 4.790. Begoña va a necesitar más amor.','LEFT JOIN deja los clientes aunque no tengan pedido, con NULL. Y NULL no se compara con =, sino con IS NULL.','Nada no es igual a nada.'],
[5,'Una consulta sin agujeros','PHP','bug','Sra. Quiroga','Cualquiera puede borrar la tienda. Lo he probado','El dato de fuera se pega dentro de la consulta. Toca la línea.',["$id = $_GET['id'];",'$q = $pdo->prepare("SELECT * FROM sofas','  WHERE id = $id");','$q->execute([$id]);'],[2,'  WHERE id = ?");',"  WHERE id = '$id'\");",'  WHERE id == $id");'],'Tapado. Quiroga ha tachado una línea. Quedan 211.','Si pegas lo que llega de fuera, pueden colarte otra orden: es una inyección SQL. Con ? el dato va aparte y no se ejecuta.','La última línea ya manda el dato por separado.'],
[5,'Enganchar un módulo','PrestaShop','hueco','Doña Encarna','Quiero un clavel en el pie de la tienda','Al instalarse, el módulo se apunta al pie de página.',['public function install() {','  return parent::install()',"    && $this->___('displayFooter');",'}'],['registerHook','addHook','enganchar'],'Hay un clavel en el pie. Huele a 2009.','Los hooks son los huecos donde un módulo puede pintar algo. Se apunta a ellos al instalarse, con registerHook.','Registrar un gancho, en inglés y junto.'],
[5,'Añadir sin tocar la lista','React','bug','Ramirito','Añado ideas y no salen. Y son buenísimas','La lista cambia, pero la pantalla no se entera.',['const [ideas, setIdeas] = useState([])','','function anadir(x) {','  ideas.push(x)','}'],[3,'  setIdeas([...ideas, x])','  setIdeas(ideas.push(x))','  ideas = [...ideas, x]'],'Ya salen. Qué pena.','React solo repinta si le das una lista nueva con su función. push cambia la vieja sin avisar.','Lista nueva y su función.'],
[5,'Que gire igual en todos lados','Three.js','hueco','Ramirito','En mi ordenador caro el sofá gira más rápido','Que gire según el tiempo que ha pasado, no según el ordenador.',['const reloj = new THREE.Clock()','function animar() {','  sofa.rotation.y += reloj.___()','}'],['getDelta','getTime','tictac'],'Gira igual para ricos y para pobres.','getDelta da los segundos desde la última vuelta. Así, un ordenador rápido pinta más veces, pero no va más deprisa.','Delta es la diferencia.'],
[5,'Un servidor en cuatro líneas','Node.js','orden','Fermín','Hazme uno pequeño. Para llevarlo a casa','De cero a servidor.',["const express = require('express')",'const app = express()',"app.get('/', (req, res) => res.send('Hola'))",'app.listen(3000)'],0,'Dice «Hola». Fermín le ha contestado.','Se carga la librería, se crea la aplicación, se dice qué contesta y se pone a escuchar en un puerto.','Escuchar es lo último.'],
[5,'¿Esto es un correo?','Regex','sale','Kevin','toni@casa. ¿Le escribo?','¿Qué sale por pantalla?',['const re = /^\\S+@\\S+\\.\\S+$/',"console.log(re.test('toni@casa'))"],['false','true','toni'],'No cuela. Toni vive en una casa sin punto.','\\S+ es «una o más letras sin espacios» y \\. es un punto de verdad. A «casa» le falta el punto.','Busca el punto.'],
[5,'Una luz que respira','Shaders','hueco','Iker','Que el color suba y baje. Como mi ánimo','Que el valor suba y baje con el tiempo, entre 0 y 1.',['uniform float uTiempo;','','float brillo = ___(uTiempo) * 0.5 + 0.5;'],['sin','wave','sube'],'Respira. Iker respira a la vez.','sin va de −1 a 1 sin parar. Multiplicado por 0.5 y sumando 0.5 va de 0 a 1.','La función de las olas, la de mates.']
];
for(const[nv,t,len,tipo,q,as,ord,cod,x,fin,exp,pis]of BANCO2){const r={nv,t,len,tipo,q,as,ord,cod,fin,exp,pis,mal:0,op:[]};if(tipo=='consola'){r.pas=cod;r.tr=x;r.cod=[]}else if(tipo=='bug')[r.mal,...r.op]=x;else if(tipo=='dos'){r.err=x;delete r.op}else if(tipo=='orden')delete r.op;else r.op=x;RETOS.push(r);MINIS[t]=r;conLen.push(t)}
/* averías: hay que correr al servidor */
const AVERIA={
 'La web se ha caído':{tipo:'consola',len:'Bash',ord:'Mira el error, busca lo que se ha parado y arráncalo.',pas:[['ssh web','Dentro. Huele a tostada.'],['ver errores','Error 502: la puerta pregunta por Node. Node no contesta.'],['ver procesos','nginx: despierto. Node: dormido desde las 11:04.'],['arrancar node','Node ha abierto un ojo. Y el otro.'],['probar web','200 OK. Entra gente. Uno pregunta por baños.']],tr:[['apagar y encender todo','Ahora hay dos cosas apagadas.']],fin:'¡Arriba! Nadie te dará las gracias. Es buena señal.',exp:'Un error 502 quiere decir que la puerta de entrada funciona, pero lo de detrás no responde. Busca qué se ha parado.'},
 'Ha caducado el certificado':{tipo:'consola',len:'Bash',ord:'El navegador dice que no somos de fiar. Renueva el certificado.',pas:[['abrir web','«Su conexión no es privada.» La de Ramiro, menos.'],['mirar certificado','Caducó anoche a las 00:00. Como los yogures.'],['renovar certificado','Renovado por 90 días. Apúntalo en algún sitio.'],['recargar nginx','Nginx ya enseña el papel nuevo.']],tr:[['decir que pinchen igual','Dos han pinchado. Uno era Toni.']],fin:'Candado verde. Puchades lo ha imprimido.',exp:'El https necesita un certificado, y caduca. Se renueva y se recarga el servidor para que use el nuevo.'},
 'Nos visitan 40.000 robots':{tipo:'consola',len:'Bash',ord:'Alguien llena la web de visitas falsas. Encuéntralo y ciérrale.',pas:[['ver visitas','40.000 por segundo. Todas al sofá Ramón.'],['contar visitas por ip','Una sola ip hace el 98 %. Las otras son la nuera.'],['bloquear ip','Bloqueada. Se oye un «jo» muy lejos.'],['probar web','200 OK. Vuelve a ir lenta, como siempre.']],tr:[['bloquear a todos','Récord: cero visitas. Deshecho.']],fin:'Robots fuera. Ramiro quería venderles algo.',exp:'Si una sola dirección (ip) hace casi todas las visitas, se bloquea esa. Mira antes de cerrar: puedes echar a los clientes.'}
};
Object.assign(MINIS,AVERIA);for(const k in AVERIA){LUGAR[k]='servidor';conLen.push(k)}
/* ordenar líneas */
TIPOS.orden=(d,E)=>{let pon=[],l=baraja(d.cod.map((t,i)=>[t,i]));while(l.every(([,i],k)=>i==k))l=baraja(l);
 E.innerHTML='<div class="edi ordE"></div><div class="chips ordP"></div><button class="boton" id="mord">Comprobar</button>';const A=E.querySelector('.ordE'),B=E.querySelector('.ordP'),C=$('mord');
 const P=(ko=[])=>{A.innerHTML=d.cod.map((_,k)=>pon[k]==null?`<p class="hue2"><em>${k+1}</em></p>`:`<button data-q="${k}" class="${ko.includes(k)?'mal':''}"><em>${k+1}</em><code>${hx(d.cod[pon[k]])}</code></button>`).join('');B.innerHTML=l.filter(([,i])=>!pon.includes(i)).map(([t,i])=>`<button data-p="${i}"><code>${hx(t.trim())}</code></button>`).join('');C.hidden=pon.length<d.cod.length};P();
 E.onclick=e=>{const b=e.target.closest('button');if(!b||mi.ok)return;if(b.dataset.p){pon.push(+b.dataset.p);son.toca();return P()}if(b.dataset.q){pon.splice(+b.dataset.q,1);son.toca();return P()}
  const ko=pon.map((i,k)=>d.cod[i]==d.cod[k]?-1:k).filter(k=>k>=0);if(!ko.length){C.remove();B.remove();A.querySelectorAll('button').forEach(b=>b.className='arre');return gana(d.fin)}
  P(ko);falla(ko.length==d.cod.length?'Ni una en su sitio.':`${ko.length} fuera de sitio. Toca una para quitarla.`)}};
/* dos fallos a la vez */
TIPOS.dos=(d,E)=>{const bien=new Set;let cur=null;E.innerHTML=`<div class="edi">${d.cod.map((l,i)=>`<button data-l="${i}"><em>${i+1}</em><code>${hx(l)||' '}</code></button>`).join('')}</div><div class="arr"></div>`;const A=E.querySelector('.arr');
 E.onclick=e=>{const b=e.target.closest('button');if(!b||mi.ok)return;if(b.dataset.l){const i=+b.dataset.l;if(cur||!d.cod[i]||bien.has(i))return;cur=d.err.find(x=>x[0]==i);if(!cur){b.classList.add('bien');return falla('Esa línea está bien.')}b.classList.add('mal');son.ojo();dime('¡Esa es una! ¿Qué pones?','pis');A.innerHTML=baraja(cur.slice(1).map((o,k)=>[o,k])).map(([o,k])=>`<button data-f="${k}"><code>${hx(o.trim())}</code></button>`).join('');return}
  if(b.dataset.f!='0'){b.disabled=true;return falla('Eso lo rompe más.')}const l=E.querySelector('.mal');l.className='arre';l.querySelector('code').textContent=cur[1];bien.add(cur[0]);cur=null;A.innerHTML='';if(bien.size==d.err.length)gana(d.fin);else{son.toca();dime('Una menos. Queda otra.','ok')}}};
/* lo que ya te sabes, se escribe a mano */
const aMano=d=>APR.includes(mi.K)&&(mi.t.pr||s.sem>3)&&/^[A-Za-z-]{2,16}$/.test(d.op[0]);
{const f=TIPOS.hueco;TIPOS.hueco=(d,E)=>{if(!aMano(d))return f(d,E);E.innerHTML=`<pre class="hue">${d.cod.map(l=>hx(l).replace('___','<b class="hu">&nbsp;?&nbsp;</b>')).join('\n')}</pre><form class="mano"><label for="mma">Esta ya te la sabes. Escríbela:</label><input id="mma" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="20"><button class="boton">Probar</button></form>`;E.onclick=null;const I=$('mma');if(enPc())I.focus();
 E.querySelector('form').onsubmit=e=>{e.preventDefault();if(mi.ok)return;const v=I.value.trim();if(!v)return;const ig=d.len=='SQL'?v.toUpperCase()==d.op[0].toUpperCase():v==d.op[0];if(!ig){I.select();return falla(v.toLowerCase()==d.op[0].toLowerCase()?'Casi: mira las mayúsculas.':`«${v}» no es. Empieza por «${d.op[0][0]}».`)}I.blur();E.querySelector('form').remove();const h=E.querySelector('.hu');h.textContent=d.op[0];h.className='hu ok';gana(d.fin)}}}
try{APR=(JSON.parse(localStorage.getItem(CUA))||[]).filter(k=>MINIS[k])}catch(e){}
/* ═════════ MÁS GENTE: llegan según avanzan las semanas ═════════ */
const DESDE={Pilar:1,'Doña Encarna':1,Kiko:2,Ramirito:2,Marta:3,Kevin:3,'Sra. Quiroga':4},esta=q=>(DESDE[q]||0)<=s.sem;
Object.assign(ROL,{Pilar:'atención al cliente',Kiko:'el becario de Toni',Ramirito:'el hijo del jefe',Marta:'almacén (existe)','Doña Encarna':'la floristería',Kevin:'cazador de talento','Sra. Quiroga':'auditora',Mamá:'tu madre'});
Object.assign(TONO,{Pilar:370,Kiko:500,Ramirito:200,Marta:320,'Doña Encarna':400,Kevin:260,'Sra. Quiroga':300,Mamá:350});
Object.assign(COLOR,{Pilar:'#35607a',Kiko:'#a23732',Ramirito:'#2b3a6c',Marta:'#6d2328','Doña Encarna':'#a8406a',Kevin:'#2a5f8f','Sra. Quiroga':'#3a3636',Mamá:'#8a3f7a'});
Object.assign(OCIO,{Pilar:['Sí, señor. No, señor. ¿Ha probado a enchufarlo?','Le paso con un compañero. Soy yo, con otra voz.'],Kiko:['Toni me ha dicho que te observe. Parpadeas poco.','Ya parpadeas más.'],Ramirito:['Estoy en modo avión. Yo, no el móvil.','Sigo volando.'],Marta:['Seis años aquí. Hoy es el primer día que me da el sol.','¿Esto es el sol o un fluorescente?']});
Object.assign(SINO,{Pilar:[['Gracias. Se lo digo a los nueve que tengo en espera.','Ay, qué alivio. Te paso uno. Es broma. ¿O no?'],['Entonces, ¿qué le digo? ¿Que respire?','Vale. Le pongo la musiquita.']],Kiko:[['¡Hala! ¿Y esto lo haces sin mirar un vídeo?','Se lo digo a Toni. Él me lo explica mal.'],['Vale. Pregunto a Toni. Reza.','Normal. Yo a mí tampoco me lo haría.']],Ramirito:[['Brutal. Lo cuento en mi charla. Sin decir tu nombre.','Eso es sinergia. Creo.'],['Se lo digo a papá.','No estás preparado para el futuro. Es el jueves.']],Marta:[['Gracias. En el almacén no teníamos ni ventana.','Qué rápido. Allí abajo contesto yo misma.'],['Me vuelvo al almacén. Allí no te dicen que no. Ni que sí.','Vale. Seis años esperando. ¿Qué es uno más?']],'Doña Encarna':[['¡Ay, qué apañado! Te guardo un clavel.','Esto, con un lacito, perfecto.'],['Pues se me mustia la web, hijo.','Vale. Pero las margaritas se han enterado.']],Kevin:[['¡Genial, NOMBRE!','Encajas en todo lo que busco. No sé qué busco.'],['Respeto tu decisión, NOMBRE. Te escribo en una hora.','Lo apunto como «muy interesado».']],'Sra. Quiroga':[['Conforme. Es la primera vez que escribo esa palabra.','Correcto. Qué raro me siento.'],['Se anota. En mayúsculas.','Entiendo. Página 212.']]});
Object.assign(LUEGO,{
 Pilar:['Mañana. Se lo digo al señor. Va a querer hablar contigo','A mí se me ha caído el alma, hijo. Y sigo','Pues me acabas de contestar un correo','«Casi» es lo que digo yo a todos. Ya sé qué significa','Has venido a decírmelo. Nadie viene. Llaman.','Dos días. El señor ya se sabe la musiquita'],
 Kiko:['Vale. ¿Mañana es por la mañana?','Toni dice que Outluk se cae hacia arriba','Pues me ha llegado tu foto de la cena','¡Casi! Me encanta casi','Has venido en persona. Voy a contarlo en mi casa.','¿Esto es normal o ya puedo enfadarme?'],
 Ramirito:['El futuro no puede esperar a mañana. Bueno, hasta las diez','Eso con inteligencia artificial no pasa','He mandado un correo hace un minuto. Muy largo','Casi es el nuevo sí','Cara a cara. Qué retro. Me gusta.','Papá dice que a la tercera te suba el sueldo. ¿O era bajar?'],
 Marta:['Mañana. Sé esperar. Es lo que mejor hago','¿Outluk llega al almacén? Qué bonito','Lo tengo abierto. Pone «312 correos: quién es Marta»','Casi. Como mi fiesta de bienvenida','Gracias por venir. Seis años y eres el segundo.','Otro día más. Como en casa'],
 'Doña Encarna':['Mañana, pero temprano, que luego abro','A mí se me cayó un ramo y no dije nada','Pues me han llegado tus felicitaciones de Navidad. Dos','¡Ay, qué bien! Ya lo he puesto en el escaparate','Ven, siéntate. Huele esto. Mañana, pues.','Dos días, hijo. Un tulipán dura más'],
 Kevin:['¡Perfecto, NOMBRE! Mañana te ofrezco lo mismo','¿Buscas trabajo en Outluk? Tengo algo','He visto que lo has leído. A las 10:02. Desde el baño','«Casi» es justo el perfil','¡Qué iniciativa! ¿Has pensado en venderte?','Segundo intento. Yo voy por el 41'],
 'Sra. Quiroga':['Mañana. Lo apunto hoy','Causa: Outluk. Solución: ninguna. Conforme','Falso. Tengo el registro delante. Y el de ayer','Defina «casi»','Comparece usted en persona. Eso sube nota.','Reincidente. Con buena letra']});
Object.assign(HAZLO,{Pilar:'Hecho. Le he dicho al código que se calme y se ha calmado.',Kiko:'¡Hecho! Lo ha hecho Toni. Bueno, lo ha hecho un vídeo.',Marta:'Hecho. En el almacén aprendes de todo. No hay nadie más.'});
Object.assign(QUEJA,{Pilar:'Ayer te llamaron catorce. Les dije que eras un contestador.',Kiko:'Ayer no supe si podía irme. He dormido aquí.',Ramirito:'Ayer tuve que tener una idea yo solo.',Marta:'Ayer te esperé. No pasa nada. Es mi especialidad.','Doña Encarna':'Ayer no viniste. Las margaritas preguntaron.',Kevin:'Ayer no contestaste. Te he ofrecido tu propio puesto.','Sra. Quiroga':'Ayer salió usted con asuntos pendientes. Hay foto.'});
Object.assign(BAILA,{Pilar:'Le pongo la musiquita mientras vas.',Kiko:'¿Es un baile de empresa? ¿Me lo aprendo?',Ramirito:'Noto movimiento. Me gusta. Muy ágil.',Marta:'El del almacén está libre. Siempre. No hay luz.','Doña Encarna':'Corre, hijo, que no eres una regadera.',Kevin:'¡Esa energía la busca una empresa en Murcia!','Sra. Quiroga':'Tiene usted cuatro minutos. Los cuento.'});
Object.assign(CAFES,{
 Pilar:[{t:'En el bar contesto igual. «Paqui, dígame.» Y Paqui me dice.',op:[['Desconecta un poco','Pulse uno para desconectar.',{am:{Pilar:1}}],['¿Te llaman aquí?','Esa tostada lleva sonando un rato.']]}],
 Kiko:[{t:'¿El café se paga o es de prácticas?',op:[['Te invito','¡Mi primera nómina!',{din:-2,am:{Kiko:1}}],['Se paga','Ah. Entonces agua. Mirada.']]}],
 Marta:[{t:'Qué de gente. En el almacén hablo con una caja. Es buena, pero escucha poco.',op:[['Habla conmigo','¿Seguro? Llevo seis años guardando temas.',{am:{Marta:1}}],['¿Cómo se llama la caja?','Frágil. Lo pone.',{am:{Marta:1}}]]}]});
/* marrones nuevos */
MARRONES.push(
 {q:'Pilar',hola:'Un señor dice que su pantalla está negra. Está apagada. No quiere creerme. Díselo tú.',pide:'Convencer a un señor',plazo:'Ya, que está en espera',segun:'Tienes voz de saber',m:45,pr:[...YO,...N1P],pilla:'Programador. Pues programa una voz que diga «enchúfelo».',si:'Se llama Ramón. Como el sofá.',no:'Le pongo la musiquita. Otra vez.'},
 {q:'Pilar',hola:'Atiende tú el teléfono, que me toca respirar.',pide:'Atender el teléfono',plazo:'Hoy, a las 14:30',segun:'Es solo una hora',m:60,pr:['plazo-comida','pide-comida',...YO,...N1P],pilla:'Es tu comida, sí. La mía fue en noviembre.',si:'Si lloran, llora. Les gusta.',no:'Pues respiro mientras hablo. Ya tengo práctica.'},
 {q:'Doña Encarna',hola:'Quiero una tienda como la de los sofás, pero con flores y sin sofás.',pide:'Una tienda para la floristería',plazo:'Antes de San Valentín',segun:'Me lo dijo Begoña en la peluquería',m:120,pr:[...N1P],pilla:'¿Un ticket? ¿De qué compra, hijo?',si:'¡Y que huela!',no:'Pues le compro los sofás al otro.'},
 {q:'Doña Encarna',hola:'Los claveles de la web se ven mustios. ¿Me los riegas?',pide:'Regar las flores de la web',plazo:'Todos los días',segun:'Son muy delicados',m:45,pr:[...YO,...N1P],pilla:'Programador, ya. Mi sobrino también, y riega.',si:'Poca agua, que se te moja el teclado.',no:'Les pondré una canción.'},
 {q:'Kiko',hola:'Soy el becario de Toni. Tú le haces las cosas a él. Entonces, a mí también, ¿no?',pide:'Lo de Toni, pero de Kiko',plazo:'Hoy',segun:'Cadena de mando',m:60,pr:[...YO,...N1P],pilla:'Pone «programador». No pone «padre».',si:'¡Gracias, abuelo! Digo, jefe.',no:'Vale. Busco yo un becario.'},
 {q:'Kiko',hola:'Se me ha quedado la bufanda en la impresora. Sigue imprimiendo. Yo también.',pide:'Sacar a Kiko de la impresora',plazo:'¡YA!',segun:'Toni dice que tires',m:45,pr:['pide-nohace','segun-nohace',...YO,...N1P],pilla:'«Impresoras no.» Vale. ¿Y bufandas?',si:'Tira cuando salga la página 3.',no:'Aviso a Merche. Que traiga tijeras.'},
 {q:'Ramirito',hola:'Mete inteligencia artificial en la web. Donde quepa.',pide:'Meter inteligencia artificial',plazo:'Ayer',segun:'Lo vi en un vídeo',m:120,pr:[...N1P],pilla:'¿Ticket? Pregúntale a la inteligencia artificial.',si:'Que hable como yo, pero con más frases.',no:'Se lo digo a papá. Cuando se despierte.'},
 {q:'Ramirito',hola:'Vende la moto de papá en internet. Sin que se entere papá. Ni la moto.',pide:'Vender una moto',plazo:'Esta tarde',segun:'Soy director de Innovación',m:60,pr:[...YO,...N1P],pilla:'Cierto. Eso es más de ventas. O de la policía.',si:'Pon «poco uso». Es verdad: se cayó el primer día.',no:'Pues me la llevo puesta.'},
 {q:'Ramirito',g:'f',hola:'Tormenta de ideas. A las 14:20. Trae paraguas, jajaja.',pide:'Tormenta de ideas',plazo:'Hoy, a las 14:20',segun:'Habrá pizarra',m:60,pr:['plazo-comida','pide-comida'],pilla:'¿Coméis todos a la vez? Qué poco ágil.',si:'¡Brutal! La primera idea es hacer otra.',no:'Pues llovizna. Yo solo.'},
 {q:'Marta',hola:'Hay 312 correos que preguntan quién soy. ¿Los contestas tú? A mí me da corte.',pide:'Explicar quién es Marta',plazo:'Hoy',segun:'Todos lo quieren saber',m:60,pr:[...YO,...N1P],pilla:'Tienes razón. Contesto yo: «Soy Marta».',si:'Diles que soy alta.',no:'Seguiré siendo un misterio. Tiene su gracia.'},
 {q:'Marta',hola:'Baja a contar cajas conmigo. Son once mil. Voy por la seis.',pide:'Contar once mil cajas',plazo:'Antes de la auditoría',segun:'Entre dos se tarda la mitad',m:120,pr:[...YO,...N1P],pilla:'Programador. ¿Y no puedes programar que haya menos?',si:'Siete. Ocho. ¿Ves? Ya vamos mejor.',no:'Siete. No pasa nada. Ocho.'},
 {q:'Kevin',g:'f',hola:'¡Hola, NOMBRE! ¿Me rellenas 40 páginas para un puesto que ya está dado?',pide:'Formulario de 40 páginas',plazo:'Hoy',segun:'Encajas muchísimo',m:120,pr:[...YO,...N1P],pilla:'¡Qué bien lees, NOMBRE! Eso también lo buscamos.',si:'¡Genial! La página 1 es tu nombre. Igual que las otras 39.',no:'Te apunto como «lo está pensando».'},
 {q:'Kevin',g:'f',hola:'Entrevista rápida esta tarde. Dura lo que dure.',pide:'Entrevista sin compromiso',plazo:'Hoy, a las 18:30',segun:'Hay café',m:60,pr:['plazo-horario','pide-horario',...N1P],pilla:'¿Sales a las seis? ¿Y lo dices así, en voz alta?',si:'¡Brillante! Trae tres referencias y un abuelo.',no:'Te guardo la silla, NOMBRE.'},
 {q:'Sra. Quiroga',hola:'Firme aquí. Dice que las 40 horas extra fueron por gusto.',pide:'Firmar horas «voluntarias»',plazo:'Antes de las 19:00',segun:'Lo ha redactado Ramiro',m:60,pr:['plazo-horario','pide-horario',...N1P],pilla:'«Ni 18:01.» Muy bien. Era una prueba. Ramiro no la pasó.',si:'¿Firma usted todo lo que le ponen delante? Interesante.',no:'¿Sin motivo? Anotado.'},
 {q:'Sra. Quiroga',hola:'Necesito un inventario de grapas. Por tamaño y por carácter.',pide:'Inventario de grapas',plazo:'Hoy',segun:'Anexo 14, punto 9',m:60,pr:[...YO,...N1P],pilla:'Correcto: no es su puesto. Siguiente trampa.',si:'Hay una torcida. Empiece por ella.',no:'Constará que no quiso a las grapas.'});
PASILLO.push(
 {q:'Pilar',t:'¿Sabes qué es lo primero que pregunto? «¿Está enchufado?» ¿Sabes qué es lo último? Lo mismo.',op:[['¿Y funciona?','El 80 % de las veces. El otro 20 no tiene luz.',{am:{Pilar:1}}],['Yo también lo pregunto','Compañero del alma.',{am:{Pilar:1}}]]},
 {q:'Pilar',t:'Llevo el casco puesto desde 2018. Creo que ya es pelo.',op:[['Te queda bien','Gracias. En rojo no lo había.',{am:{Pilar:1}}],['¿Puedes oírme?','Le oigo, señor. ¿En qué puedo ayudarle?']]},
 {q:'Kiko',t:'Toni me ha dicho que si guardo el archivo dos veces, pesa el doble.',op:[['No hagas caso a Toni','¿En nada? Es que me ha enseñado a fichar.',{am:{Kiko:1}}],['Y si lo guardas tres…','¡Se cae el suelo! Lo sabía.']]},
 {q:'Kiko',t:'¿Cuánto tiempo hay que ser becario?',op:[['Pregúntale a Toni','Se ha puesto a llorar.',{am:{Kiko:1}}],['Hasta que llegue otro','¿Y si el otro soy yo?']]},
 {q:'Ramirito',t:'He despedido a la planta. Por falta de iniciativa.',op:[['Vuelve a contratarla','Vale, pero con menos agua.'],['¿Qué hacía?','Oxígeno. Nada innovador.']]},
 {q:'Ramirito',t:'Papá me ha dado un departamento. Es una silla y un póster.',op:[['Es un comienzo','Y una silla con ruedas. Ya me entiendes: movilidad.'],['¿Y qué innováis?','De momento, la silla.']]},
 {q:'Marta',t:'¿Este ruido es la gente?',op:[['Sí. Te acostumbras','Es bonito. Parece que todos tienen razón.',{am:{Marta:1}}],['Es Toni','Ah. Entonces no es normal.']]},
 {q:'Marta',t:'He encontrado una puerta detrás de la impresora. Al otro lado estaba yo.',op:[['¿Cuánto llevabas ahí?','Cinco directores de RR. HH.',{am:{Marta:1}}],['Bienvenida','Gracias. Voy a apuntarlo en mi calendario de 2020.',{am:{Marta:1}}]]},
 {q:'Merche',t:'Estoy midiendo lo que se tarda en medir.',op:[['¿Y cuánto es?','No lo sé. Aún estoy midiendo.'],['Muy necesario','Eso digo yo. Cuatro horas llevo.',{am:{Merche:1}}]]},
 {q:'Iker',t:'Ramirito me ha pedido un logo «con mucho wifi».',op:[['Pon rayitas','He puesto tres. Quiere cinco. Para que llegue más lejos.',{am:{Iker:1}}],['No lo hagas','Ya lo he hecho. No me mires.']]},
 {q:'Salva',t:'Ha venido una señora de negro. No ha fichado. Ha fichado ella a la puerta.',op:[['Es la auditora','Pues ha escrito «puerta: sospechosa».',{am:{Salva:1}}],['Corre','Yo no corro. Yo vigilo rápido.']]},
 {q:'Fermín',t:'El servidor ha aprendido a suspirar.',op:[['¿Es grave?','Es lunes. Aunque no sea lunes.',{am:{Fermín:1}}],['Yo también','Pues tenéis que hablar.',{am:{Fermín:1}}]]});
AZAR.push(
 {n:'La oficina',m:[['Merche','Se ha perdido una grapadora'],['Toni','Tengo dos'],['Merche','Toni, se ha perdido UNA']],op:[['Que aparezca y ya',[['Merche','Ha aparecido. En la planta'],['Toni','Le estaba haciendo un favor']]],['La tengo yo',[['Merche','Gracias por mentir bien']],{am:{Toni:1,Merche:1}}]]},
 {n:'Atención al cliente',m:[['Pilar','¿Alguien sabe decir «reinicie» en ruso?'],['Pilar','Da igual. Era de Cuenca']],op:[['¿Y ha reiniciado?',[['Pilar','El ordenador no. Él sí. Está mucho mejor']],{am:{Pilar:1}}],['Cuelga, Pilar',[['Pilar','No sé colgar. Nunca me han enseñado']]]]},
 {n:'La oficina',m:[['Olga','Nos han dejado una reseña de una estrella'],['Olga','«Vine a por un sofá y salí con una web»']],op:[['Contesta con cariño',[['Olga','He puesto un corazón y un sofá'],['Sr. Puchades','¿Ese sofá es mío?']],{am:{Olga:1}}],['Es verdad',[['Begoña','Pues yo lo veo como una venta']],{am:{Begoña:1}}]]},
 {n:'La oficina',m:[['Don Ramiro','He olvidado mi contraseña'],['Don Ramiro','Era «ramiro». ¿O «Ramiro»?'],['Fermín','Gracias. Ya la sabemos 14']],op:[['Cámbiela ya',[['Don Ramiro','Hecho. «ramiro2». No se lo digáis a nadie']],{am:{Fermín:1}}],['Ponga una larga',[['Don Ramiro','«ramiroramiroramiro». Me he cansado']]]]});
LINKE.push(
 {n:'Reto de los lunes',m:[['Linkedón','Comparte cómo un fracaso te hizo mejor persona'],['Borja','Una vez me quedé sin café. Hoy lidero a 400']],op:[['Publicar «fallé un punto y coma»',[['Linkedón','Se ha hecho viral'],['Iker','He llorado']],{am:{Iker:1}}],['No publicar',[['Linkedón','Tu silencio tiene 3 visitas']]]]},
 {n:'Oferta urgente',m:[['Talento Ya','Buscamos estrella del rock de la programación'],['Talento Ya','Imprescindible: guitarra']],op:[['Toco la flauta',[['Talento Ya','Te llamamos para el puesto de flauta']]],['¿Cuánto pagáis?',[['Talento Ya','En aplausos. Son brutos, no netos']]]]},
 {n:'Merche ha visto tu perfil',m:[['Linkedón','Merche ha visto tu perfil 9 veces'],['Merche','Ha sido sin querer. Las nueve']],op:[['Estoy muy a gusto aquí',[['Merche','Lo pongo en tu ficha. Con comillas']],{am:{Merche:1}}],['¿Busca algo?',[['Merche','Tu motivación. No aparece']]]]},
 {n:'Ramirito ha empezado un cargo',m:[['Linkedón','Felicita a Ramirito por su cargo: «Visionario»'],['Don Ramiro','Es mi hijo. No ve tres en un burro']],op:[['Felicitar',[['Ramirito','Gracias, equipo. Esto lo he visto venir']]],['Visionario yo',[['Linkedón','Cargo añadido'],['Merche','Cargo quitado']]]]});

/* ═════════ LAS SEIS SEMANAS ═════════ */
const NIVEL=[['El periodo de prueba','Aprende quién te pide y qué te toca.'],['Ya te conocen','Merche publica una norma nueva cada día.'],['Todos a la vez','La gente se cansa de esperar. Y hay becario del becario.'],['Se cae la web','Averías en mitad de todo. Aparece Marta.'],['La auditoría','Dos normas al día. Lo que ya sabes, se escribe a mano.'],['El lanzamiento','Todo lo anterior, junto y con prisa.']],ULT=NIVEL.length-1;
const P2=(k,...f)=>PLAN[k].splice(1,9,...f);
P2('visitas',[6,6,6,7,7],[7,7,7,7,8],[7,8,8,8,9],[8,9,9,9,10],[9,10,10,10,11]);
P2('aLaVez',[2,2,2,2,3],[3,3,3,3,3],[3,3,4,4,4],[4,4,4,4,4],[4,4,5,5,5]);
P2('respiro',[5,4,4,3,3],[2,2,1,1,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]);
P2('correos',[2,2,2,2,3],[3,3,3,3,4],[3,4,4,4,4],[4,4,4,5,5],[4,5,5,5,5]);
P2('sucesos',[1,1,1,2,2],[2,2,2,2,2],[2,2,3,3,3],[3,3,3,3,3],[3,3,4,4,4]);
P2('favores',[0,1,0,1,0],[1,0,1,0,1],[1,1,1,1,1],[1,1,1,1,1],[1,1,1,1,1]);
P2('minutos',[300,310,320,330,340],[345,350,355,360,365],[370,375,380,385,390],[395,400,405,410,415],[415,420,425,430,430]);
Object.assign(PLAN,{
 normas:[[0,0,0,0,0],[0,1,1,1,1],[1,1,1,1,1],[1,1,1,1,1],[2,2,2,2,2],[2,2,2,2,2]], // normas de un solo día
 lios:[[2,2,2,2,3],[3,3,3,3,3],[3,3,3,3,4],[3,4,4,4,4],[4,4,4,4,4],[4,4,5,5,5]],   // cosas que pasan mientras andas
 averias:[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,1,0],[1,1,1,1,1],[1,0,1,1,1],[1,1,1,1,1]], // la web se cae
 inter:[[0,0,0,0,0],[.15,.15,.2,.2,.25],[.3,.3,.35,.35,.35],[.4,.4,.45,.45,.45],[.5,.5,.5,.5,.5],[.55,.55,.6,.6,.6]], // te molestan mientras programas
 paciencia:[[0,0,0,0,0],[0,0,0,0,0],[75,70,65,65,60],[60,60,55,55,55],[55,50,50,50,50],[50,48,45,45,42]] // segundos que aguantan antes de venir ellos
});
Object.assign(SUBE,{alquiler:[0,3,7,9,13,15],comida:[0,2,5,6,8,10],calefaccion:[0,2,4,6,6,7]});
NOVEDAD[1][0]=['charla','Merche','Segunda semana. Ya te conocen. Desde mañana habrá una norma nueva cada día. Salen en tu contrato.'];
NOVEDAD[2][0]=['charla','Toni','¡Tengo becario! Se llama Kiko. Ojo, que ahora la gente se cansa de esperar y viene a buscarte.'];
NOVEDAD[3]=[['correo','Fermín','Esta semana el servidor está sensible. Si se cae la web, corre: cada diez segundos cuesta dinero.'],['charla','Vega','e pedido un papá k yege pronto. i un poni'],['charla','Merche','Hoy son los Reyes. Ramiro ha pedido la web nueva.'],['charla','Marta','Hola a todos. Soy Marta.'],['charla','Salva','Viernes. Ha preguntado por ti una señora de negro. Viene el lunes.']];
NOVEDAD.push([['correo','Sra. Quiroga','Auditoría. Esta semana hay dos normas al día. Y lo que ya sepa, lo escribirá usted a mano. Sin opciones.'],['charla','Ramirito','He hecho un curso de auditoría. Duraba un anuncio.'],['charla','Merche','Quiroga ha preguntado cuántas horas hacemos. He tosido.'],['charla','Marta','La auditora ha bajado al almacén. Ha subido llorando. De emoción: está ordenado.'],['charla','Don Ramiro','Hemos aprobado. No sé qué, pero hemos aprobado. El viernes que viene lanzamos la web nueva.']],
 [['charla','Don Ramiro','Semana de lanzamiento. Todo el mundo tiene que estar tranquilo. ¡TRANQUILO!'],['correo','Outluk','Novedad: ahora me cierro yo solo cuando noto tensión.'],['charla','Begoña','He invitado a trescientas personas al lanzamiento. Cabemos nueve.'],['charla','Lola','Mañana acabas. Vega ha hecho una pancarta. Pone «papá». Está muy bien escrito.'],['charla','Merche','Hoy se lanza. Si llegas a las seis, has ganado. No sé el qué.']]);
GASTOS.push([['Rebajas: calcetines para todos',15],0,['Excursión de Vega',12],0,['Veterinario: se comió los calcetines',20]],[0,['Recibo de la luz',18],0,['Pancarta y purpurina',8],['Cena para celebrarlo',15]]);

/* ═════════ LA NORMA DEL DÍA ═════════ */
let NORMA=[];const nT=c=>+(/Ticket (\d+)/.exec(c.segun)||[])[1]||0,pal=t=>t.split(/\s+/).length;
const PILLA_H=['¿Eso es de hoy? Ayer se podía.','Nadie me avisó. Bueno, sí. No lo leí.','¿Una norma por día? ¿Y cuándo las leéis?','Vale. Vuelvo mañana, que habrá otra.','Con lo bien que iba yo. Qué manera de legislar.','La he leído en el ascensor. Pensé que era un chiste.'];
const normasDe=l=>{const R=[['Hoy solo se atienden tickets pares',c=>nT(c)%2==1],['Hoy solo se atienden tickets impares',c=>nT(c)&&nT(c)%2==0],['Hoy no existe el plazo «Cuanto antes»',c=>c.plazo=='Cuanto antes'],['Hoy no se acepta nada «para hoy»',c=>c.plazo=='Hoy'],['Hoy no se hace nada con plazo «Cuando puedas»',c=>c.plazo=='Cuando puedas'],['Hoy, nada que empiece por «Que»',c=>/^Que /.test(c.pide)]];
 for(const n of new Set(l.map(c=>c.len).filter(Boolean)))R.push([`Hoy no se toca nada de ${n}`,c=>c.len==n]);for(const q of new Set(l.map(c=>c.q)))if(q!='Don Ramiro')R.push([`Hoy no se le hace nada ${aQ(q)}`,c=>c.q==q]);
 if(s.sem>2)R.push(['Hoy, peticiones de cuatro palabras como mucho',c=>pal(c.pide)>4],['Hoy no se toca ningún ticket acabado en 1, 2 o 3',c=>nT(c)&&[1,2,3].includes(nT(c)%10)]);return R};
function ponNormas(l){NORMA=[];for(let n=0;n<pl('normas');n++){const bu=l.filter(c=>c.ok&&!c.fav),max=Math.max(1,Math.floor(bu.length/(n?3:2.4))),R=baraja(normasDe(l).filter(([t,f])=>!NORMA.some(x=>x.t==t)&&!(s.nv||[]).includes(t)&&(k=>k>0&&k<=max)(bu.filter(f).length)));if(!R.length)break;const[t,f]=R[0],id='hoy'+n;NORMA.push({id,t});(s.nv||=[]).push(t);if(s.nv.length>9)s.nv.shift();
  l=l.map(c=>{if(c.fav||!f(c))return c;const pr=['pide-'+id,'plazo-'+id,'segun-'+id];return c.ok?{...c,ok:0,m:(c.m||30)+20,pr,pilla:uno(PILLA_H)}:{...c,pr:[...c.pr,...pr]}})}return l}
let HC={k:-1};const casosDe=()=>HC.k==nDia()?HC.l:(HC={k:nDia(),l:ponNormas(casosHoy())}).l;
const avisoNorma=()=>NORMA.length?[['contrato','Merche',NORMA.length>1?`Normas de hoy. Una: ${mi1(NORMA[0].t)}. Dos: ${mi1(NORMA[1].t)}.`:`Norma de hoy: ${mi1(NORMA[0].t)}. Está en tu contrato.`]]:[],mi1=t=>t[0].toLowerCase()+t.slice(1);

/* ═════════ SE CANSAN DE ESPERAR ═════════ */
const HARTO=['Como no vienes, he venido yo.','Llevo aquí un rato. Con cara de rato.','¿Me has visto? Te he hecho señas.','Me he cansado de esperar. Y de la silla.','He contado hasta cien. Dos veces.'];
function espera(){if(!pl('paciencia')||window.__sinEspera||fijo||opc.length||!$('dial').hidden)return;for(const a of activos){if(a.fav)continue;a.pac??=pl('paciencia')+(Math.random()*25|0);a.pac--;if(a.pac==12){avisa(`${a.q} se está cansando de esperar`,'ko');son.ejem(1.2)}if(a.pac<=0){for(const b of activos)b.pac=Math.max(b.pac||0,22);a.pac=Math.round(pl('paciencia')*1.4);gasta(5);esc.alto();if(!a.harto){a.harto=1;a.hola=uno(HARTO)+' '+a.hola}conversa(a);return}}}

/* ═════════ SE CAE LA WEB ═════════ */
let averT=0,averP=0;const DUENO=['Puchades','la floristería','la empresa','la hermana de Ramiro'],averia=()=>tareas.find(t=>t.urg);
function caeWeb(){if(averia())return;const t=uno(Object.keys(AVERIA).filter(k=>k!=s.uav));s.uav=t;averP=0;tareas.unshift({t,m:20,k:'servidor',q:'Fermín',urg:1});son.caeweb();$('escena').classList.add('alarma');setTimeout(()=>$('escena').classList.remove('alarma'),2600);objetivo();urgente();avisa(`¡Avería en la web de ${uno(DUENO)}! Corre al servidor`,'ko',7000)}
function urgente(){const a=averia(),u=$('urg');u.hidden=!a;if(a)u.textContent=averP?`Web caída: −${averP} €`:'¡Web caída!'}
function pierde(){const a=averia();if(!a)return;if(++averT%10==0&&averP<20){averP+=2;dinero(-2,'des')}urgente()}

/* ═════════ TE MOLESTAN MIENTRAS PROGRAMAS ═════════ */
let inT=0;const quitaInter=()=>{clearTimeout(inT);zumbaMosca(null);document.querySelectorAll('.inter').forEach(x=>x.remove());$('mic').classList.remove('torcido');if(mi)mi.ojo=0};
const INTER={
 outluk(){let n=0;const L=['¿Quiere valorar Outluk?','¿Seguro que no?','¿Y si se lo preguntamos mañana?'],p=()=>pon(`<div class="vent"><b>Outluk</b><p>${L[n]}</p><div class="dos"><button class="boton b" data-no>No</button><button class="boton" data-si>Más tarde</button></div></div>`,e=>{if(!e.dataset)return;son.toca();if('no'in e.dataset&&++n<L.length)return p();quitaInter()});p()},
 persona(){const[q,a,b]=uno([['Toni','¿Estás ocupado?','Vale. ¿Y ahora?'],['Begoña','Solo una cosita. No te levantes.','Ya está. Era saber si estabas.'],['Iker','¿Ese monitor está recto?','No lo está. Pero gracias.'],['Don Ramiro','¿Qué haces? ¿Eso es trabajar?','Parece difícil. Siga, siga.'],...(esta('Kiko')?[['Kiko','¿Puedo mirar? No respiro.','Ya he mirado. Da miedo.']]:[]),...(esta('Ramirito')?[['Ramirito','¿Y si fuera con la voz?','Déjalo. Es 2030.']]:[])]);
  pon(`<div class="vent"><canvas data-q="${q}"></canvas><b>${q}</b><p>${a}</p><div class="dos"><button class="boton b" data-no>Ahora no</button><button class="boton" data-si>Dime (5 min)</button></div></div>`,e=>{son.toca();if('si'in e.dataset){mi.min+=5;efecto(q in s.am?{am:{[q]:1}}:{});quitaInter();return dime(`${q}: «${b}» +5 min`,'pis')}quitaInter()});dibIcos()},
 cable(){pon('<div class="negro"><p>Alguien ha pisado el cable.</p></div>',()=>0);son.apaga();inT=setTimeout(()=>{quitaInter();if(mi)dime('Ya ha vuelto. Nadie sabe nada del cable.','pis')},quieto?300:2600)},
 ramiro(){mi.ojo=1;son.acecho();pon('<div class="ojos"><p>Ramiro mira por encima de tu hombro. Si fallas ahora, cuesta el doble.</p></div>',()=>0);inT=setTimeout(quitaInter,9000)},
 mosca(){const b=pon('<button class="mosca" aria-label="Espantar la mosca"><canvas></canvas></button>',()=>{son.zas();quitaInter();dime('Mosca fuera. Eso sí que es depurar.','ok')}),m=b.firstElementChild,P=new Px(13,10),c=m.firstElementChild;P.r(1,0,4,4,'#cfc7ab').r(8,0,4,4,'#aaa493').r(4,2,5,7,'#858074').r(5,3,3,5,'#615e57').r(5,1,3,2,'#c96248').r(3,5,1,3,'#858074').r(9,5,1,3,'#858074');c.width=13;c.height=10;P.pinta(c);let n=0;const t=()=>{if(!m.isConnected)return;{const x=12+Math.random()*70;m.style.left=x+'%';zumbaMosca(x)}m.style.top=24+Math.random()*48+'%';if(n++<22)inT=setTimeout(t,quieto?1800:900);else quitaInter()};t()},
 torcido(){son.silla(2.5);$('mic').classList.add('torcido');dime('Iker ha apoyado el codo en tu monitor.','pis');inT=setTimeout(quitaInter,8000)}
};
function pon(h,f){clearTimeout(inT);zumbaMosca(null);document.querySelectorAll('.inter').forEach(x=>x.remove());const d=document.createElement('div');d.className='inter';d.innerHTML=h;d.onclick=e=>{const b=e.target.closest('button');if(b){e.stopPropagation();f(b)}};$('mini').append(d);return d}
function molesta(k){if(!mi||mi.ok||mi.t.pr)return;INTER[k||uno(Object.keys(INTER))]()}
function quizaMolesta(){clearTimeout(inT);if(!mi||mi.t.pr||mi.t.fija||Math.random()>=pl('inter'))return;const m=mi;inT=setTimeout(()=>{if(mi==m)molesta()},1800+Math.random()*4500)}

/* ═════════ COSAS QUE PASAN PORQUE SÍ ═════════ */
let fijo=0,lioT=0,lioN=0,perroT=0;
const ha=(q,t,o={})=>{fijo=0;vale();efecto(o);if(o.min)gasta(o.min);if(o.en)ene(o.en);hud();carta(q,t,o.nota||'',1);objetivo()};
const LIOS={
 mama:{d:1,q:'Mamá',t:'Pasaba por aquí. Vivo a dos horas. Te he traído lentejas.',op:[['¡Mamá, aquí no!','Ya me voy, ya me voy. Ponte recto. Y come.',{min:5,en:20}],['Comer con ella (25 min)','Se ha sentado en tu silla. Ha hablado con Ramiro. Ramiro se ha puesto recto.',{min:25,en:60,f:()=>cu.com=1}]]},
 perro:{d:1,q:'Salva',t:'Hay un perro en la oficina. No ha fichado.',op:[['¿Un perro? ¿Con collar rojo?','Ese. Está por ahí, oliendo a Merche. Búscalo antes de que lo vea ella.',{f:()=>sueltaPerro()}]]},
 toni:{d:2,si:()=>hechasL.some(t=>!t.fija&&!t.urg),q:'Toni',t:'He mejorado lo que hiciste antes. Ya no funciona.',op:[['Lo arreglo yo','Gracias. No he tocado nada más. Creo.',{f:()=>rehaz(15)}],['Arréglalo tú','Vale. ¿Con qué mano?',{am:{Toni:-1},f:()=>Math.random()<.5&&rehaz(30)}]]},
 reunion:{d:1,q:'Merche',t:'Reunión sorpresa. Tema: por qué no llegamos a todo.',op:()=>[['Ir (30 min)','Conclusión: hace falta otra reunión para saberlo.',{min:30,am:{Merche:1}}],s.d==2?['Es miércoles. Norma 2','Me he pillado a mí misma. Qué orgullo.',{din:5,am:{Merche:1}}]:['Tengo otra reunión',()=>Math.random()<.5?['¿Cuál? Bueno, da igual. Hay tantas.',{}]:['Llevo yo la agenda. No hay ninguna. −10 €.',{din:-10}]]]},
 cafetera:{d:1,q:'Nuria',t:'La cafetera ha dimitido. Echa humo por donde no debe.',op:[['Pues hoy, al bar','Guárdame el ticket.',{f:()=>cu.rota=1}],['Arreglarla (15 min)','Le has soplado. Funciona. Nadie aplaude, pero todos beben.',{min:15,am:{Nuria:1}}]]},
 bano:{d:2,q:'Remedios',t:'Alguien ha atascado el baño con una maqueta. Pone «Iker».',op:[['Aguantaré','Eso dicen todos. Luego bailan.',{f:()=>cu.atasco=1}],['Desatascarlo (20 min)','Era un catálogo entero. Huele a héroe.',{min:20,am:{Remedios:1,Iker:1}}]]},
 inspeccion:{d:4,q:'Sra. Quiroga',t:'Entre nosotros: ¿cuántas horas hace usted al día?',op:[['Las del contrato','Es el primero que sabe dónde está su contrato.',{din:10,am:{Merche:1}}],['Las que dice Ramiro','Multa para él. Un detalle para usted.',{din:20,am:{Merche:-1}}]]},
 ducha:{d:2,q:'Ramirito',t:'He tenido una idea en la ducha. Dura lo que la ducha.',op:[['Escucharla (15 min)','Era una aplicación que te avisa si tienes sed. Toma, 10 €. Soy tu inversor.',{min:15,din:10}],['Que la apunte','¿Escribir? ¿Con la mano? Papá tenía razón contigo.',{}]]},
 enganyo:{d:1,q:'Outluk',t:'«Su contraseña caduca hoy. Escríbala aquí: outluk-de-verdad.biz»',op:[['Escribirla','Era un engaño. Alguien compra jamones en tu nombre. −10 € y 10 minutos.',{din:-10,min:10,nota:'Ninguna empresa seria te pide la contraseña por correo. Mira siempre la dirección.'}],['Avisar a Fermín','Bien visto. Siete ya habían picado. Ramiro, dos veces.',{din:5,am:{Fermín:1},nota:'Si dudas de un correo, no pinches: avisa a quien lleve los sistemas.'}],['Borrarlo','Borrado. Toni lo ha recuperado y ha picado.',{}]]},
 venta:{d:1,q:'Begoña',t:'He prometido una web para dentro de dos horas. ¿Somos capaces?',op:[['Sí (te da 15 €)','¡Lo sabía! Ya había cobrado.',{din:15,am:{Begoña:1},f:()=>{const r=retosDe(tareas.map(t=>t.t))[0];r&&mete({t:r.t,m:30,q:'Begoña'})}}],['No','Le digo que dos semanas. Es lo mismo, pero con calma.',{am:{Begoña:-1}}]]},
 microondas:{d:2,q:'Kiko',t:'He metido un táper de metal en el microondas. Hay luz dentro. Es preciosa.',op:[['¡Desenchúfalo!','Salvados. El táper, no. Era de Merche.',{min:5,am:{Kiko:1}}],['Salir todos (15 min)','Quince minutos al sol. Marta ha llorado. Fermín se ha quemado.',{min:15,en:20}]]},
 cesta:{d:1,h:1,q:'Merche',t:'Sorteo de la cesta de Navidad. La papeleta, 2 €.',op:[['Comprar una',()=>Math.random()<.35?['¡Te ha tocado! Un jamón, por fin. Vendes la mitad: +25 €.',{din:23}]:['Te ha tocado el turrón duro. De 2019. Es un arma.',{din:-2}]],['No juego','Ha ganado Ramiro. Organizaba él.',{}]]},
 nieve:{d:3,q:'Salva',t:'Está nevando. El autobús ha dicho que hoy no.',op:[['Volveré andando','Media hora más. Abrígate. Llegarás a casa más tarde.',{f:()=>cu.nieve=30}],['¿Me llevas tú? (5 €)','Sube. Pongo pasodoble heavy. Son cinco euros de gasolina y diez de paciencia.',{din:-5,am:{Salva:1}}]]},
 marta:{d:3,uni:1,q:'Marta',t:'Hola. Soy Marta. ¿Por qué grita todo el mundo?',op:[['¿LA Marta?','La misma. Llevo seis años en el almacén. La puerta está detrás de la impresora.',{am:{Marta:1}}],['Encantado','Eres el primero que lo dice. Los demás me han tocado.',{am:{Marta:2}}]]},
 kevin:{d:3,q:'Kevin',t:'¡Hola, NOMBRE! 15 € por una charla de 20 minutos sobre tu futuro.',op:[['Vale (20 min)','Tu futuro es muy bueno. No he dicho cuál.',{din:15,min:20}],['Ahora no','¡Genial, NOMBRE! Nos vemos ayer.',{}]]},
 clavel:{d:1,q:'Doña Encarna',t:'Te traigo un clavel por lo bonita que está quedando mi web.',op:[['Aún no la he empezado','Pues ya huele bien.',{en:10}],['Gracias','Póntelo en el ojal. O en el teclado, que da alegría.',{en:15}]]},
 examen:{d:2,q:'Borja',t:'Examen sorpresa de competencias. Una pregunta. 10 € si aciertas a la primera.',op:[['Venga','',{ex:1}],['Estoy ocupado','Eso es justo lo que mide el examen.',{}]]},
 telefono:{d:1,q:'Pilar',t:'Cógeme el teléfono un segundo. Es un señor. Solo quiere que le digan que sí.',op:[['Cogerlo (10 min)','Quería la hora. Y luego, la del día siguiente.',{min:10,am:{Pilar:2}}],['No puedo','Lo entiendo. Yo tampoco podía.',{am:{Pilar:-1}}]]},
 silla:{d:2,q:'Iker',t:'He cambiado tu silla. La otra hacía ruido visual.',op:[['Devuélvemela','Está en el contenedor. Te he bajado una caja.',{en:-10}],['Es bonita','Es preciosa. No es para sentarse.',{en:-15,am:{Iker:2}}]]},
 subida:{d:4,q:'Don Ramiro',t:'He pensado en subirte el sueldo. Luego he pensado en otra cosa.',op:[['Piense otra vez',()=>Math.random()<.4?['Tienes razón. Toma, 20 €. Y no se lo digas a nadie. Ni a mí.',{din:20}]:['Ya está. He pensado en la moto.',{}]],['¿En qué otra cosa?','En la moto.',{}]]},
 foto:{d:4,q:'Olga',t:'Directo en tres, dos… Saluda. Nos ven once personas.',op:[['Saludar','Doce. Se ha unido tu madre. Dice que te peines.',{am:{Olga:1}}],['Esconderme','Ha quedado muy misterioso. Trece.',{am:{Olga:1},min:5}]]}
};
const rehaz=m=>{const l=hechasL.filter(t=>!t.fija&&!t.urg);if(!l.length)return;const t=l[l.length-1];hechasL=hechasL.filter(x=>x!=t);tareas.push({...t,m,k:t.k||'sitio'})};
const liosHoy=()=>Object.keys(LIOS).filter(k=>{const L=LIOS[k];return s.sem>=L.d-(s.sem==0&&L.d==1?1:0)&&(L.h==null||s.sem<=L.h)&&esta(L.q)&&!(s.li||[]).includes(k)&&(!L.si||L.si())});
function lio(k){if(fase!='libre'||fijo||opc.length||!$('dial').hidden)return false;k=k||(liosHoy().includes('marta')?'marta':uno(liosHoy()));if(!k)return false;const L=LIOS[k];(s.li||=[]).push(k);if(s.li.length>Object.keys(LIOS).length-18)s.li=s.li.filter(x=>LIOS[x]?.uni||s.li.indexOf(x)>3);fijo=1;esc.alto();son.vibra();abrePlan(false);L.ini?.();carta(L.q,L.t,'',1);
 elige((typeof L.op=='function'?L.op():L.op).map(([t,re,o])=>[t,()=>{if(o?.ex){fijo=0;vale();const r=retosDe()[0];return abreMini({t:r.t,q:L.q,m:0},(ok,m)=>{if(m.min)gasta(m.min);if(ok&&!m.mal)dinero(10);{const E=o.ex[0]?o.ex:['¡A la primera! Toma, 10 €. Los facturo a 90.','Has acertado a la segunda. Lo pongo como «resiliencia».','Dejarlo también es una respuesta. Mala.'];carta(L.q,ok?m.mal?E[1]:E[0]:E[2],'',1)};objetivo()})}let x=o||{};if(typeof re=='function')[re,x]=re();ha(L.q,re,x)}]));return true}
/* Croqueta, en la oficina */
const RINCON=[[-8.2,3],[3.6,3.1],[9.2,3.1],[-12.6,3.1],[17.6,2.9],[24.4,2.6]];
function sueltaPerro(){peT=.5;const p=uno(RINCON);esc.perro(...p);perroT=quieto?9e9:55;objetivo()}
function alPerro(){fijo=1;carta('Croqueta','Guau. (Traducción: he venido en autobús.)','',1);elige([['Esconderlo en tu mesa',()=>{guardaPerro();if(Math.random()<.35)return ha('Merche','¿Desde cuándo ladra tu cajonera? Son 5 €.',{din:-5,f:()=>muda('Croqueta',1)});ha('Croqueta','Guau. (Traducción: se está muy bien debajo de ti.)',{en:15,f:()=>{muda('Croqueta',1);muda('Vega',1)}})}],['Que venga Lola (10 min)',()=>{guardaPerro();ha('Lola','¿Cómo ha llegado hasta ahí? Son cuatro paradas.',{min:10})}]])}
const guardaPerro=()=>{perroT=0;esc.perro(null);objetivo()};
function tictac(){if(window.__sinEspera)return;pierde();if(cosaT>0&&fase=='libre'&&--cosaT==0){tiraCosa();cosaT=--cosaN>0?45+Math.random()*40|0:0}if(perroT&&--perroT==0&&fase=='libre'){guardaPerro();avisa('Merche ha encontrado a Croqueta. Tiene su propia multa: −10 €','ko',6000);dinero(-10,'des')}
 if(fase!='libre'||fijo)return;espera();if(fase!='libre')return;if(lioT>0&&--lioT==0){if(lioN>0){if(lio())lioN--;else{lioT=4;return}}lioT=lioN>0?28+Math.random()*25|0:0}
 if(HAV>0&&s.hora>HAV&&$('dial').hidden&&!opc.length){HAV=0;caeWeb()}}
const ROL_PUERTA=['Don Ramiro','Sr. Puchades'];let HAV=0;function preparaLios(){fijo=0;cosaK='';esc.cosa?.(null);cosaN=1+(Math.random()*2.2|0);cosaT=9+Math.random()*16|0;adel=0;lioN=pl('lios');lioT=lioN?14+Math.random()*16|0:0;HAV=pl('averias')?600+Math.random()*330|0:0;averP=averT=0;perroT=0;hoyE=hoyP=0;esc.perro?.(null);urgente()}
/* nada de escaquearse con una pregunta delante */
for(const t of['pointerdown','click'])document.addEventListener(t,e=>{if(fijo&&fase=='libre'&&!e.target.closest('#accion,#son,#movil .dock')){e.stopPropagation();if(t=='click')e.preventDefault()}},true);

/* ═════════ MÁS SUSTOS EN PLENA VISITA ═════════ */
Object.assign(SUCESOS,{
 wifi(){tapa('<b class="gr">Sin wifi</b><p>Fermín ha dicho «ya». No ha dicho cuándo.</p>','negra');son.mal();nota('No hay wifi. Decide de memoria o espera.','ko');luego(()=>{if(document.querySelector('.tapa.negra')){destapa();nota('Ha vuelto el wifi. Estaba en el bar.','pista')}},9000)},
 traductor(){const f=[...$('pet').querySelectorAll('.l>span')].map(e=>[e,e.innerHTML]);for(const[e]of f)e.textContent=[...e.textContent].reverse().join('');nota('Merche ha activado el traductor. Al revés.','ko');luego(()=>{for(const[e,h]of f)if(e.isConnected)e.innerHTML=h;nota('Traductor apagado.','pista')},9000)},
 paloma(){$('pet').classList.add('vuela');son.paloma();nota('Ha entrado una paloma. Se ha llevado el papel.','ko');luego(()=>{$('pet').classList.remove('vuela');nota('Lo ha devuelto. Con una firma muy rara.','pista')},6500)}
});
/* ═════════ ERRORES Y RACHAS ═════════ */
let hoyE=0,hoyP=0;
/* desde la segunda semana, Merche solo paga las cuatro primeras primas del día */
const prima=()=>s.sem<1||++hoyP<=4;
function cuentaError(ko,c){if(c.fav||c.ex)return'';if(!ko){s.racha=(s.racha||0)+1;if(s.racha%5==0){dinero(5,'pri');return` ${s.racha} seguidas sin fallar: +5 €.`}return''}s.racha=0;if(s.sem<1)return'';hoyE++;const x=s.sem>1?Math.min(15,5*(hoyE-2)):hoyE>3?5:0;if(x<=0)return'';dinero(-x,'des');return` ${hoyE}.º error de hoy: Merche te quita ${x} €.`}

/* ═════════ ELEGIR SEMANA ═════════ */
const KNV='tienes-un-minuto-nivel',tope=()=>{try{return Math.min(ULT,+localStorage.getItem(KNV)||0)}catch(e){return 0}},subeNivel=()=>{try{if(s.sem>tope())localStorage.setItem(KNV,s.sem)}catch(e){}};
function niveles(){const t=Math.max(tope(),lee()?.sem||0);modo('grande');$('dial').hidden=true;pared('Semanas',t<ULT?`Vas por la ${t+1} de ${ULT+1}`:'Las tienes todas');$('accion').className='nivs';$('accion').innerHTML=NIVEL.map(([n,d],i)=>`<button class="boton ${i==t?'':'b'}" data-nv="${i}" ${i>t?'disabled':''}><b>${i+1}. ${n}</b><small>${i>t?'Termina la anterior':d}</small></button>`).join('')+'<button class="boton b" id="nvu">Volver</button>';esc.mide()}
$('accion').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.id=='niv'){e.stopPropagation();son.toca();return niveles()}if(b.id=='nvu'){e.stopPropagation();son.toca();$('accion').className='';return inicio()}if(b.dataset.nv!=null){e.stopPropagation();despierta();$('accion').className='';olvida();s=limpio();s.on=1;s.sem=+b.dataset.nv;s.din+=s.sem*10;visto=new Set;HC.k=-1;HOY.k=-1;amanece()}});
addEventListener('keydown',e=>esc.tecla(e.key,1));addEventListener('keyup',e=>esc.tecla(e.key,0));
/* tamaño de letra del sistema (Android agranda el texto): los rótulos se compensan, el texto de leer crece un poco */
function letra(){const e=document.createElement('span');e.style.cssText='position:absolute;visibility:hidden;white-space:pre;font:100px monospace';e.textContent='MMMMMMMMMM';document.body.append(e);const g=document.createElement('canvas').getContext('2d');g.font='100px monospace';const z=Math.max(1,Math.min(2,e.getBoundingClientRect().width/g.measureText(e.textContent).width||1));e.remove();document.documentElement.style.setProperty('--z',z.toFixed(3));document.documentElement.style.setProperty('--zb',Math.max(1,z/1.1).toFixed(3))}
/* ═════════ OCHO PERSONAS MÁS: pueden aparecer desde el primer día ═════════ */
const NUEVA=['Manolo','Lucas','Gertru','Agente Robles','Don Eusebio','Valeria','Abril','Rafa'];
Object.assign(DESDE,{Pilar:0,'Doña Encarna':0,Ramirito:1,Kevin:1});
Object.assign(ROL,{Manolo:'técnico de la impresora',Lucas:'el hijo de Nuria, 9 años',Gertru:'la vecina de abajo','Agente Robles':'policía municipal','Don Eusebio':'fundó esto en 1961',Valeria:'dos millones de seguidores',Abril:'la nueva',Rafa:'vende seguros'});
Object.assign(TONO,{Manolo:170,Lucas:600,Gertru:440,'Agente Robles':180,'Don Eusebio':200,Valeria:410,Abril:360,Rafa:250});
Object.assign(COLOR,{Manolo:'#35475a',Lucas:'#4f7a52',Gertru:'#a8406a','Agente Robles':'#2b3a6c','Don Eusebio':'#553a2d',Valeria:'#2c6a48',Abril:'#8a6a2c',Rafa:'#6b5122'});
Object.assign(SINO,{Manolo:[['Gracias. Esto lo apunto en 2019.','Bien. Pásame la llave del doce.'],['Pues otro año será.','Nada. Vuelvo a mirarla fijamente.']],Lucas:[['¡Gracias! Se lo digo a mi madre para que te deje en paz.','Bien. No está mal para un mayor.'],['Vale. Lo hago yo en el recreo.','Se lo pido a internet.']],Gertru:[['Así me gusta. Bajito.','Muy bien. Y las sillas, en brazos.'],['Pues doy con la escoba.','Lo hablaré con el administrador. Soy yo.']],'Agente Robles':[['Circule. Digo, gracias.','Queda usted felicitado por escrito.'],['Anoto su negativa y su camisa.','Circule.']],'Don Eusebio':[['En 1961 esto se hacía con un martillo. Gracias, hijo.','Tú sí que sabes. ¿Cómo te llamabas?'],['En 1961 nadie decía que no. No había teléfono.','Ya me esperaba otra cosa. Desde 1961.']],Valeria:[['¡Te amo! Bueno, te sigo.','Te subo a historias. Dura un día, como todo.'],['Vale, pero esto te lo lloro en directo.','Mis seguidores están tristes. Los dos millones.']],Abril:[['¡Gracias! ¿Aquí se dan las gracias? Por si acaso.','Apuntado. Tú eres de los buenos.'],['Claro, claro. Perdón. Me voy a mi sitio. ¿Cuál es?','Vale. ¿A quién se llora aquí?']],Rafa:[['¡Trato hecho! Ya eres casi familia.','Esto con seguro sería perfecto.'],['Eso dijo mi último cliente. Que en paz descanse. De mí.','Te dejo una tarjeta. Y otra. Y otra.']]});
Object.assign(LUEGO,{
 Manolo:['Mañana. La impresora no se va a mover','¿Outluk? Yo arreglo cosas que se tocan','Pues me ha llegado tu correo impreso','«Casi» es lo que pongo yo en las facturas','Has venido. Sujeta esto, ya que estás.','Dos días. Yo llevo siete años, no te juzgo'],
 Lucas:['Mañana tengo cole. Pero vale','Outluk es de viejos','Estabas conectado. Te vi','Casi no es. Lo dice mi profe','Los mayores siempre decís mañana.','Otra vez. Se lo digo a mi madre'],
 Gertru:['Mañana, pero no antes de las diez','A mí no me hables de caídas','Pues te oigo teclear','Casi. Como cuando casi llamo a la policía','Bajas tú a decírmelo. Qué educado.','Dos días. Saco la escoba'],
 'Agente Robles':['Mañana. Queda notificado','¿Tiene testigos de esa caída?','Consta que estaba usted en línea a las 10:02','Casi es una infracción leve','Se entrega usted solo. Eso ayuda.','Reincidente. Sople aquí'],
 'Don Eusebio':['Mañana. Yo ya no tengo prisa','En mis tiempos el correo venía en burro y llegaba','Me ha llegado uno tuyo. Lo he enmarcado','Casi. Como los botijos','Has venido a decírmelo. Como en 1961.','Dos días. Hijo, que tengo noventa y cuatro años'],
 Valeria:['¡Mañana! Lo cuento como si fuera un plan','A mí se me cayó la cuenta un minuto. Vi la luz','Cielo, te he visto conectado','«Casi.» Me lo tatúo','En persona. Qué intenso. ¿Te grabo?','Dos días son ocho historias. Tú verás'],
 Abril:['Mañana, claro. ¿Puedo enfadarme ya o hay que esperar?','A mí me han dicho que eso pasa los días que acaban en «s»','Es que te he visto contestar a Iker','¡Casi! Qué bien. ¿Verdad?','Gracias por venir. Nadie me había buscado.','Empiezo a entender esta empresa'],
 Rafa:['Mañana. Si seguimos todos aquí','Eso lo cubre la póliza de caídas','He visto tu correo de las 10:02. Precioso','«Casi» no lo cubre nadie','En persona. Aprovecho: ¿tienes seguro?','Dos días. Con seguro, sería uno']});
Object.assign(QUEJA,{Manolo:'Ayer te esperé al lado de la impresora. Nos hemos hecho amigos.',Lucas:'Ayer no viniste. Lo hice yo. Está mejor.',Gertru:'Ayer no dijiste ni pío. Pero la silla, sí.','Agente Robles':'Ayer se ausentó usted sin avisar. Consta.','Don Eusebio':'Ayer te esperé. Luego se me olvidó qué esperaba.',Valeria:'Ayer me dejaste en visto. A mí y a dos millones.',Abril:'Ayer no supe si podía preguntar. Y hoy tampoco.',Rafa:'Ayer te fuiste sin seguro y sin decir adiós.'});
Object.assign(BAILA,{Manolo:'Eso es una junta. Se te sale.',Lucas:'Mi madre me lleva antes de salir de casa.',Gertru:'¿Y ese zapateo? ¡Que vivo debajo!','Agente Robles':'Tiene prioridad. Le abro paso.','Don Eusebio':'Corre, hijo. Yo a tu edad ya no llegaba.',Valeria:'Ese baile lo va a petar.',Abril:'¿Es un ritual? ¿Me lo tengo que aprender?',Rafa:'Para eso no tengo seguro. Corre.'});
MARRONES.push(
 {q:'Manolo',hola:'Sujétame la impresora mientras le hablo. Solo obedece entre dos.',pide:'Sujetar la impresora',plazo:'Un momentito',segun:'Pone «informático»',m:45,pr:['pide-nohace',...YO,...N1P],pilla:'«Impresoras no.» Ojalá mi contrato dijera eso.',si:'Si muerde, no tires.',no:'Pues la ato.'},
 {q:'Manolo',hola:'Me falta una pieza. La hacen en Alemania. ¿Vas tú?',pide:'Ir a Alemania a por una pieza',plazo:'Hoy, si hay vuelo',segun:'Tú tienes mochila',m:120,pr:[...YO,...N1P],pilla:'Programador. Pues prográmame la pieza.',si:'Es redonda. Allí sabrán cuál.',no:'Le pongo un chicle. Como siempre.'},
 {q:'Lucas',hola:'¿Me haces los deberes? Son fracciones. Tú cobras por pensar.',pide:'Los deberes de Lucas',plazo:'Antes del recreo',segun:'Mi madre te paga',m:30,pr:[...YO,...N1P],pilla:'«Programar y mover cosas 2 píxeles.» Pues mueve el 3 arriba y el 4 abajo.',si:'Pon una mal, que no se note.',no:'Vale. Le pongo a todo un medio.'},
 {q:'Lucas',hola:'Quiero un videojuego donde mi madre sea el monstruo final.',pide:'Un videojuego para Lucas',plazo:'Para mi cumple',segun:'Soy un niño',m:120,pr:[...N1P,...YO],pilla:'¿Qué es un ticket? ¿Como en la feria?',si:'Que dé miedo, pero que luego haga croquetas.',no:'Pues lo hago yo. Ya casi lo tengo.'},
 {q:'Gertru',hola:'Quiero que la web no se oiga. Desde abajo se oye todo.',pide:'Una web más silenciosa',plazo:'Antes de mi siesta',segun:'Lo dicen mis paredes',m:60,pr:[...N1P],pilla:'¿Un ticket? Yo tengo una escoba.',si:'Y sin colores chillones.',no:'Pues subo a vivir aquí.'},
 {q:'Gertru',g:'f',hola:'Junta de vecinos. Hoy, a las 20:00. Hay que votar tu silla.',pide:'Junta de vecinos',plazo:'Hoy, a las 20:00',segun:'Es obligatorio',m:90,pr:['plazo-horario','pide-horario'],pilla:'¿A las seis ya no estás? ¿Y quién arrastra las sillas?',si:'Trae una que no cruja.',no:'Pues votamos sin ti. Pierde tu silla.'},
 {q:'Agente Robles',hola:'Mueva la furgoneta de abajo. Me da igual de quién sea.',pide:'Mover una furgoneta',plazo:'Inmediatamente',segun:'La autoridad',m:45,pr:[...YO,...N1P],pilla:'Programador web. No pone conductor. Disculpe, ciudadano.',si:'Las llaves están puestas. El conductor, también.',no:'Multa para la furgoneta, entonces.'},
 {q:'Don Eusebio',hola:'Hijo, pásame la empresa a limpio. Está en estas tarjetas perforadas.',pide:'Pasar 1961 a limpio',plazo:'Antes de que me muera',segun:'Soy el fundador',m:120,pr:[...N1P],pilla:'¿Tickets? Eso lo inventé yo. Para el ropero.',si:'Empieza por la caja de los botijos.',no:'Bueno. Hemos llegado hasta aquí sin limpiar.'},
 {q:'Don Eusebio',hola:'Enséñame a mandar un beso por el móvil. A mi mujer. Está en la habitación de al lado.',pide:'Clase de móvil a Don Eusebio',plazo:'Hoy',segun:'Es por amor',m:45,pr:['pide-nohace',...YO,...N1P],pilla:'«Ni el móvil de un cuñado.» ¿Y el de un enamorado?',si:'Dale ahí. No, ahí no. Ay, se lo he mandado al fontanero.',no:'Pues voy andando. Son tres metros.'},
 {q:'Valeria',hola:'Necesito una web para ayer. Te pago con una mención.',pide:'La web de Valeria',plazo:'Ayer',segun:'Dos millones de personas',m:120,pr:[...N1P],pilla:'¿Un ticket? ¿Eso es otra red social?',si:'¡Genial! Que se vea mi cara y poco más.',no:'Te bloqueo con cariño.'},
 {q:'Valeria',hola:'Grábame bajando del ascensor. Cuarenta veces. Como si fuera la primera.',pide:'Grabar a Valeria',plazo:'Con esta luz',segun:'Olga dice que sí',m:60,pr:[...YO,...N1P],pilla:'«Programador.» ¿Y no tienes un filtro de cámara?',si:'Otra vez. Con más sorpresa.',no:'Se lo pido a Salva. Tiene porte.'},
 {q:'Abril',hola:'Me han dicho que te pida «el martillo de puntos y comas». ¿Dónde está?',pide:'El martillo de puntos y comas',plazo:'Ya, me esperan',segun:'Me lo ha dicho Toni',m:30,pr:[...YO,...N1P],pilla:'No existe, ¿verdad? Es mi quinta novatada. Hoy.',si:'¿Lo tienes? ¿De verdad existe?',no:'Vale. Vuelvo y les digo que está en uso.'},
 {q:'Rafa',hola:'Firma este seguro de vida. Beneficiario: yo. Es lo normal.',pide:'Firmar un seguro de vida',plazo:'Hoy, por si acaso',segun:'Lo tiene todo el mundo',m:45,pr:[...YO,...N1P],pilla:'Lees. Qué mala costumbre para mi negocio.',si:'Ahora no cruces sin mirar.',no:'Tú mismo. Cuidado con esa lámpara.'});
const PUEDE=m=>(m.pr||[]).some(x=>{const k=x.slice(x.indexOf('-')+1);return Object.keys(APPS).some(a=>toca(a)&&items(a).some(l=>l[0]==k))});

/* ═════════ SUCESOS DE SOBRA: unos tienen consecuencias otro día ═════════ */
const fl=(k,v=1)=>()=>{s.fl[k]=v};
Object.assign(LIOS,{
 manolo:{d:1,q:'Manolo',t:'Vengo a arreglar la impresora. Desde 2019.',op:[['Echarle una mano (10 min)','Sujeta aquí. No, aquí. Ya está. Ahora imprime solo los martes.',{min:10,am:{Nuria:1}}],['Siga, siga','Llevo siete años siguiendo.']]},
 manolo2:{d:1,q:'Manolo',t:'Apaga y enciende la impresora mientras yo la miro a los ojos.',op:[['Hacerlo (5 min)','Perfecto. Son 90 €. A ti no: a Ramiro. Cinco, para ti.',{min:5,din:5}],['¿Dónde tiene los ojos?','Ahí. Y ahí. No la mires mucho.']]},
 lucas:{d:1,q:'Lucas',t:'Mi madre trabaja aquí. Yo programo mejor que tú. ¿Nos jugamos 10 €?',op:[['Venga','',{ex:['¡Halaaa! Toma, 10 €. Son de mi comunión.','Has fallado uno. Yo a los seis ya no fallaba.','¿Te rindes? Se lo digo a mi madre.']}],['Seguro que sí','Eso dice mi madre cuando no me escucha.']]},
 dino:{d:1,q:'Lucas',t:'He puesto un dinosaurio en la web. Se come el logo.',op:[['Quitarlo (10 min)','Jo. Era herbívoro.',{min:10,am:{Nuria:1}}],['Dejarlo',()=>Math.random()<.5?['Puchades ha llamado. Quiere tres. Ha mandado 10 €.',{din:10}]:['Puchades ha llamado. Su logo ya no está. −10 €.',{din:-10}]]]},
 gertru:{d:1,q:'Gertru',t:'Soy la de abajo. Alguien teclea muy fuerte. Eres tú.',op:[['Teclearé flojito','Así me gusta. Te he oído decirlo fuerte.'],['Esto es una oficina','Y lo mío es un cuadro de luces.',{f:fl('luz')}]]},
 luz:{d:1,q:'Gertru',si:()=>s.fl.luz,ini:()=>{son.apaga();esc.apagon(1)},t:'Uy. Se ha ido la luz. En toda la planta. Qué cosas.',op:[['Pedirle perdón (5 min)','Perdonado. Dale al botón de arriba.',{min:5,f:()=>{s.fl.luz=0;esc.apagon(0);son.enciende()}}],['Trabajar a oscuras (20 min)','Ha vuelto sola. Has escrito la mitad en la mesa.',{min:20,f:()=>{s.fl.luz=0;esc.apagon(0);son.enciende()}}]]},
 paquete:{d:1,q:'Gertru',t:'Han dejado en mi casa un paquete vuestro. Lo he abierto. Eran gomas.',op:[['Gracias, Gertru','De nada. Me he quedado el lazo.',{am:{Salva:1}}],['¡Era privado!','Las gomas no tienen secretos, guapo.']]},
 robles:{d:1,q:'Agente Robles',t:'Hay una furgoneta en doble fila. Con un señor dormido dentro.',op:[['Es la de Dani','Pues Dani ya tiene lectura para esta noche.',{f:fl('multa')}],['No me suena','Usted a mí tampoco. Lo anoto.']]},
 multa:{d:1,q:'Dani',si:()=>s.fl.multa,t:'Me han puesto 90 €. Alguien ha dicho mi nombre.',op:[['He sido yo (−10 €)','Gracias por decirlo. Con diez estamos en paz.',{din:-10,f:fl('multa',0)}],['Habrá sido Toni','Toni me ha dado 5 € y un abrazo. Por si acaso.',{am:{Toni:-1},f:fl('multa',0)}]]},
 gato:{d:1,q:'Agente Robles',t:'¿Este bolso es suyo? Lleva un gato dentro.',op:[['No es mío','El gato tampoco dice nada. A objetos perdidos.'],['Sí, es mío','El gato no le reconoce. Cinco euros por mentir a la autoridad.',{din:-5}]]},
 botijos:{d:1,q:'Don Eusebio',t:'Fundé esta empresa en 1961. Vendíamos botijos.',op:[['¿Y qué pasó? (10 min)','Que llegó la informática. Toma, para un botijo.',{min:10,din:10}],['Qué interesante','No mientas, hijo. Ramiro pone la misma cara.']]},
 despacho:{d:1,q:'Don Eusebio',t:'¿Quién es ese señor que duerme en mi despacho?',op:[['Ramiro, el jefe','¿Jefe? Yo lo contraté para regar la planta.',{en:10}],['No lo sé','Yo tampoco. Y le pago el sueldo.']]},
 burro:{d:1,q:'Don Eusebio',t:'He traído mi ordenador de 1974. Pesa como un burro. ¿Dónde lo enchufo?',op:[['Ayudarle (15 min)','Funciona. Ya es más rápido que el de Toni. Toma, 5 €.',{min:15,din:5,am:{Fermín:1}}],['No hay enchufes','En 1961 tampoco.']]},
 wifi:{d:1,q:'Valeria',t:'Tengo dos millones de seguidores. ¿Me pasas la clave del wifi?',op:[['Dársela','Ya está. La tienen dos millones de personas. Hoy todo va lento: 15 minutos.',{min:15,nota:'La clave del wifi de una empresa no se comparte: para las visitas se crea una red aparte.'}],['Pregúntale a Fermín','¿El de la barba? Qué auténtico.',{am:{Fermín:1}}]]},
 visible:{d:1,q:'Valeria',t:'Te pago con visibilidad.',op:[['Prefiero euros','¿Euros? Qué antiguo. Toma, cinco.',{din:5}],['¿Cuánta?','Muchísima. Se te va a ver desde Castellón.',{am:{Olga:1}}]]},
 abril:{d:1,uni:1,q:'Abril',t:'Hola, soy nueva. ¿Esto siempre es así?',op:[['Te enseño esto (15 min)','Gracias. Te debo una. Aquí se apuntan, ¿no?',{min:15,f:fl('abril')}],['Hoy es de los buenos','Vale. Voy a llamar a mi madre.']]},
 favor:{d:1,q:'Abril',si:()=>s.fl.abril&&tareas.some(t=>libreT(t)&&!t.fija&&!t.urg),t:'Te debía una. ¿Te quito algo de encima?',op:[['Sí, por favor','Hecho. Y te he ordenado las carpetas. De los nervios.',{f:()=>{s.fl.abril=0;const t=tareas.find(t=>libreT(t)&&!t.fija&&!t.urg);t&&tacha(t)}}],['Guárdatela','Vale. No caduca. Creo.']]},
 lloro:{d:1,q:'Abril',t:'He llorado en el baño. Había cola.',op:[['Te invito a un café (2 €)','Gracias. Es mi mejor día aquí. Llevo dos.',{din:-2,en:10}],['Se pasa','¿El llanto o el trabajo?']]},
 seguro:{d:1,q:'Rafa',si:()=>!s.fl.seguro,t:'Seguro contra cafés en el teclado. 5 €. Ayer hubo dos casos.',op:[['Contratarlo (5 €)','Firma aquí, aquí y en tu conciencia.',{din:-5,f:fl('seguro')}],['No, gracias','Eso dijo el de la teja.']]},
 teclado:{d:1,q:'Toni',t:'Se me ha caído el café. En tu teclado. Estaba rico.',op:()=>s.fl.seguro?[['¡Tengo seguro!','Rafa dice que es «un acto de Toni». Al final paga: +20 €.',{din:20,f:fl('seguro',0)}]]:[['Secarlo (15 min)','Ahora la eñe huele a avellana.',{min:15}],['Coger el de Iker (5 min)','Iker lo ha notado. Por el tacto. Y por el alma.',{min:5,am:{Iker:-1}}]]},
 tostadora:{d:1,q:'Rafa',t:'Con este otro seguro, si te mueres, te toca una tostadora.',op:[['¿Y si no me muero?','Entonces pagas. Es la parte mala.'],['¿De cuántos vatios?','¡Un cliente! Toma un boli. Véndelo por 5 €.',{din:5}]]},
 ascensor:{d:1,q:'Salva',t:'Se ha parado el ascensor. Dentro va Borja. Está motivando a los botones.',op:[['Sacarlo (10 min)','Dice que ha sido un viaje interior. De medio piso.',{min:10,am:{Salva:1}}],['Que siga','Ha salido solo. Ha cobrado la sesión.']]},
 bote:{d:1,q:'Begoña',t:'Hoy cumple años alguien. Pon 3 €.',op:[['Ponerlos','Gracias. ¿De quién es? Ah, ni idea.',{din:-3,am:{Begoña:1}}],['¿De quién?','Tuyo no. Creo.',{am:{Begoña:-1}}]]},
 pared:{d:1,q:'Iker',t:'He pintado la pared de blanco.',op:[['Ya era blanca','Era blanco roto. Ya está arreglado.',{am:{Iker:1}}],['Qué bonita','No la toques. Lleva secándose desde 2021.']]},
 sitios:{d:1,q:'Merche',t:'Hoy se elige sitio al azar. Te ha tocado encima de la impresora.',op:[['Vale (10 min)','No ha funcionado. Vuelva a su sitio. Ya está todo medido.',{min:10,am:{Merche:1}}],['Me quedo aquí','Consta como arraigo. −5 €.',{din:-5}]]},
 alfombra:{d:1,q:'Remedios',t:'Había 20 € debajo de la alfombra de Ramiro. ¿Son tuyos?',op:[['No son míos','Qué honrado. Diez para ti y diez para lejía.',{din:10,am:{Remedios:1}}],['Sí, míos','Llevaban una dedicatoria. Toma cinco y no lo hagas más.',{din:5,am:{Remedios:-1}}]]},
 susto:{d:1,q:'Fermín',t:'He soñado que se caía todo. No se ha caído. Estoy peor.',op:[['Respira','Hacía años.',{am:{Fermín:1}}],['Mirar los registros (10 min)','Había algo raro. Eras tú, mirando. Buen ojo: 5 €.',{min:10,din:5}]]},
 paella:{d:1,q:'Paqui',t:'Os subo paella. Ha sobrado. Nadie pregunta de cuándo.',op:[['Un plato (10 min)','De hoy. Hace una semana.',{min:10,en:45}],['No, gracias','Más para Salva. Salva no conoce el miedo.',{am:{Salva:1}}]]},
 todos:{d:1,q:'Nuria',t:'Alguien ha respondido a todos. Van por ciento cuarenta «yo también».',op:[['Responder «parad»','Ciento cuarenta y uno.',{min:5}],['Silenciarlo','El más listo de la empresa. Hoy.',{en:10}]]},
 megusta:{d:1,q:'Olga',t:'La foto del equipo tiene tres me gusta. Dos son míos.',op:[['Darle uno','¡Cuatro! Abro el cava.',{am:{Olga:1}}],['¿Y el tercero?','De Ramiro. Cree que es el botón de ayuda.']]}
});

/* ═════════ COSAS EN EL SUELO ═════════ */
const COSAS={
 moneda:{p:P=>P.r(4,10,6,6,'#8a6a2c').r(3,9,6,6,'#c09a3e').r(4,10,2,4,'#d8bd78'),f:()=>{dinero(2);avisa('Dos euros en el suelo. Día redondo.','')}},
 cruasan:{p:P=>P.r(2,11,4,4,'#a8542e').r(5,8,6,5,'#c96248').r(10,11,4,4,'#a8542e').r(6,9,2,2,'#d8bd78').r(9,9,1,3,'#8a5c3a'),f:()=>{ene(20);avisa('Un cruasán entero. No preguntas. Más energía.','')}},
 paraguas:{p:P=>P.r(2,9,12,3,'#a23732').r(4,7,8,2,'#c96248').r(7,12,2,5,N1).r(7,16,4,1,N1),f:()=>{efecto({am:{Salva:1}});avisa('El paraguas de Salva. Te debe una.','')}},
 papel:{p:P=>P.r(3,8,9,8,'#e6dfc4').r(4,10,6,1,'#858074').r(4,12,7,1,'#858074').r(4,14,4,1,'#a23732'),f:()=>carta('Un papel en el suelo',uno(['«Comprar leche. Despedir a alguien. Comprar pan.» Es la letra de Ramiro.','«Contraseña del servidor: servidor1». Te lo comes.','«Si lees esto, te toca regar la planta.» No hay firma. Hay tierra.','Es tu evaluación. Pone «bien». Está tachado. Pone «bueno».','«Querido diario: hoy Iker me ha mirado el margen.» No sigues.']))},
 pincho:{p:P=>P.r(3,11,8,4,'#35475a').r(11,12,3,2,'#aaa493').r(4,12,3,1,'#86a0a5'),f:()=>{carta('Una memoria USB','En el suelo. Pone «NÓMINAS». Qué casualidad.');elige([['Enchufarla',()=>{vale();Math.random()<.65?(gasta(20),carta('Tu mesa','Era un virus con forma de nómina. 20 minutos limpiando.','Una memoria encontrada en el suelo no se enchufa nunca. Es un truco muy usado para colarse en empresas.')):(dinero(5),carta('Tu mesa','Eran fotos de la boda de Nuria. Te da 5 € por no mirar.'));objetivo()}],['Dársela a Fermín',()=>{vale();efecto({am:{Fermín:1},din:5});carta('Fermín','Bien. Esto era un cebo. Toma, cinco euros.','Lo correcto: no enchufarla y llevársela a quien cuida los sistemas.',1);objetivo()}]])}}
};
let cosaT=0,cosaK='',cosaN=0;
const HUECO=[[-8.1,3.1],[-3.4,3.2],[3.4,3.2],[8.2,3.2],[-11.2,3.2],[16.4,3.2],[23.8,3],[4.2,.5],[-6.4,.4]];
function tiraCosa(k){cosaK=k||uno(Object.keys(COSAS));const[x,z]=uno(HUECO);esc.cosa(x,z,COSAS[cosaK].p);son.papel(.5)}
function alCosa(){const k=cosaK;if(!COSAS[k])return;cosaK='';esc.cosa(null);son.pop();vale();COSAS[k].f();hud();objetivo()}

/* ═════════ ENCARGOS CON FECHA: los haces cuando quieras, pero antes de su día ═════════ */
const DL=['lunes','martes','miércoles','jueves','viernes'],DC3=['Lun','Mar','Mié','Jue','Vie'],cuando=d=>{const n=d-nDia();return n<=0?'para hoy':n==1?'para mañana':'para el '+DL[d%5]};
/* [quién, encargo, partes, cómo lo pide, si llegas, si no llegas, dónde] */
const PROY=[
 ['Sr. Puchades','El catálogo de sofás',3,'Quiero el catálogo en la web. Son 214 sofás. Todos son beis.','¡Ole! Ya he vendido uno. A mí mismo.','He tenido que enseñar los sofás uno a uno. En persona. Con la furgoneta.'],
 ['Don Ramiro','El discurso de Ramiro',2,'Pon mi discurso en la web. Dura cuarenta minutos. Quítale los silencios.','Precioso. Me he emocionado. He parado de leer en «Buenas tardes».','He tenido que darlo en directo. A la planta.'],
 ['Olga','El sorteo de Olga',2,'He anunciado un sorteo. Falta la página. Y el premio.','¡Funciona! Ha ganado mi prima. Es casualidad.','He sorteado una grapadora. La mía.'],
 ['Nuria','El informe de cierre',2,'Necesito que la web me dé el informe del mes. Con sus céntimos.','Cuadra. Voy a imprimirlo y abrazarlo.','Lo he hecho a mano. Las 300 páginas. Sé dónde aparcas.'],
 ['Merche','El portal del empleado',3,'Un portal donde cada uno vea sus normas. Las suyas. Las personales.','Impecable. La primera norma es usar el portal.','Las he repartido en papel. Con acuse de recibo.'],
 ['Doña Encarna','La web de la floristería',3,'Una web con mis flores. Nada: cuatro fotos, una cesta y que huela.','Ay, qué bonita. Te he guardado un geranio.','He puesto un cartel en la puerta. Se lo ha llevado el viento.'],
 ['Gertru','La página del edificio',2,'Una página para la comunidad. Con un botón de quejas. Grande.','Ya he pulsado el botón. Once veces. Va muy bien.','He subido a quejarme en persona. A todos. Uno a uno.'],
 ['Valeria','La web de Valeria',2,'Mi web sale en directo ese día. Lo saben dos millones de personas.','¡Está divina! Se ha caído tres veces, de gente.','He salido en directo delante de una página en blanco. Dicen que es arte.'],
 ['Don Eusebio','El museo de la empresa',2,'Quiero un museo en internet. Botijos, fotos y mi primera multa.','Hijo, salgo con pelo. Gracias.','No pasa nada. Llevo esperando desde 1961.'],
 ['Agente Robles','Las multas por internet',2,'Que se puedan pagar las multas por la web. A la gente le hace ilusión.','Correcto. Ya hay uno que ha pagado sin tener multa.','He tenido que cobrarlas a mano. Me han llorado encima.'],
 ['Begoña','La demo de Begoña',2,'He dicho que está hecho. Ese día lo enseño. Que esté hecho.','¡Han aplaudido! Les he dicho que lo hice yo. Bueno, «nosotras».','He enseñado un dibujo. Han preguntado si se puede tocar.'],
 ['Fermín','La copia de seguridad',2,'Hay que hacer copia de todo. Ese día cambio un disco. Con los ojos cerrados.','Hecho. Duerme como un bebé.','He cambiado el disco. Ya no hay fotos de la cena. Ni cena.','servidor'],
 ['Lucas','El trabajo de Lucas',2,'Tengo que llevar una web al cole. Mi profe dice que no vale si la hace un mayor.','¡Un diez! La profe quiere conocerte.','He llevado un macarrón pegado. Un cinco.'],
 ['Amparo','Las opiniones de la tienda',2,'Una página de opiniones. Mi suegro las va a escribir todas. Que se note poco.','Gracias. Ya hay una que dice «vuestro mejor sofá, el mío».','Mi suegro las ha leído en voz alta. En la comida.'],
 ['Abril','El primer proyecto de Abril',2,'Me han dado un proyecto. No sé qué es. ¿Lo hacemos juntos?','¡Lo hemos hecho! ¿Aquí se celebra o se sigue?','He dicho que el ordenador se había comido la web. Me han creído.']];
Object.assign(PLAN,{fechas:[[1,0,0,1,0],[1,0,1,0,0],[1,1,0,1,0],[1,1,1,0,0],[1,1,0,1,0],[1,1,1,1,0]]});
let adel=0;
const prog=()=>(s.prog||=[]).sort((a,b)=>a.d-b.d),porF=id=>prog().find(p=>p.id==id),faltan=p=>p.n-p.h;
const parteDe=(p,i,x)=>({t:p.n>1?`${p.t} (${i+1} de ${p.n})`:p.t,r:p.r[i],m:p.m,k:p.k,q:p.q,pid:p.id,...x});
function creaFechas(){if(s.pgd==nDia())return;s.pgd=nDia();s.prog=prog().filter(p=>p.d>=nDia());const R=retosDe(),us=s.pgu||=[];
 for(let i=0;i<pl('fechas')&&s.d<4;i++){if(us.length>PROY.length-3)us.splice(0,6);const j=uno(PROY.map((_,j)=>j).filter(j=>!us.includes(j)&&esta(PROY[j][0])&&(s.sem||PROY[j][2]<3)));us.push(j);const[q,t,n,ini,,,k]=PROY[j],d=nDia()+Math.min(4-s.d,n+(Math.random()*2|0));s.prog.push({id:'p'+nDia()+i,j,q,t,n,h:0,d,k:k||'sitio',m:25,r:R.splice(0,n).map(r=>r.t),c:nDia()})}}
/* lo que cuenta el encargo por la mañana, y el aviso si algo vence */
const cartasF=()=>[...prog().filter(p=>p.j!=null&&p.c==nDia()).map(p=>['correo',p.q,`${PROY[p.j][3]} Lo necesito ${cuando(p.d)}.`,`Encargo con fecha: ${p.n} ratos en ${p.k=='servidor'?'el servidor':'tu mesa'}, cuando quieras. Antes de su día, +15 €. Tarde, −20 €.`]),...prog().filter(p=>p.d==nDia()&&p.c!=nDia()).slice(0,1).map(p=>['correo','Planner',`Hoy vence «${p.t}». Te ${faltan(p)==1?'falta una parte':`faltan ${faltan(p)} partes`}.`]),...prog().filter(p=>p.d==nDia()+1&&p.n>1&&p.h==0&&p.c!=nDia()).slice(0,1).map(p=>['correo','Planner',`Mañana vence «${p.t}» y no has empezado.`])];
const vencen=()=>prog().filter(p=>p.d<=nDia()).flatMap(p=>Array.from({length:faltan(p)},(_,i)=>parteDe(p,p.h+i,{vence:1})));
function avanza(t){const p=porF(t.pid);if(!p)return;p.h++;if(p.h<p.n)return setTimeout(()=>avisa(`${p.t}: ${p.h} de ${p.n}. Lo quieren ${cuando(p.d)}`,''),70);s.prog=prog().filter(x=>x!=p);const pr=p.j==null?5:p.d>nDia()?15:10;dinero(pr,'pri');efecto(p.q in s.am?{am:{[p.q]:1}}:{});setTimeout(()=>{if(fase!='libre')return;fijo=0;p.j==null?avisa(`Entregado a tiempo: +${pr} €`,''):carta(p.q,PROY[p.j][4],`Entregado ${p.d>nDia()?'antes de su día':'en su día'}: +${pr} €`,1)},90)}
function fallaP(t){const p=porF(t.pid);tareas=tareas.filter(x=>x.pid!=t.pid);if(!p)return;s.prog=prog().filter(x=>x!=p);dinero(-20,'des');efecto(p.q in s.am?{am:{[p.q]:-1}}:{});s.quej.push(['correo',p.q,(p.j==null?`«${p.t}» era para ayer. Y ayer ya fue.`:PROY[p.j][5])+' −20 €.'])}
function adelanta(p){adel=0;vale();if(cu.ene<=0)return dormido();trabaja(parteDe(p,p.h))}
const adelantables=k=>prog().filter(p=>p.k==k&&p.d>nDia());
function ofrece(k){const l=adelantables(k).slice(0,2);carta(k=='sitio'?'Tu mesa':'El servidor','Nada urgente. ¿Adelantas algo?');elige([...l.map(p=>[`${p.t}, ${cuando(p.d)} (${p.h} de ${p.n})`,()=>adelanta(p)]),['Ahora no',vale]]);return true}
/* un ticket que pide hoy lo que tiene fecha de otro día */
const apuntaF=(c,d)=>{s.prog=prog();s.prog.push({id:'t'+nDia()+(nTk++),j:null,q:c.q,t:c.pide,n:1,h:0,d,k:LUGAR[c.pide]||'sitio',m:c.m,r:[c.pide],c:nDia()})};
const listaF=()=>prog().filter(p=>p.d>nDia()).map(p=>`<li class="fe ${p.d==nDia()+1?'ya':''}"><button class="ir" data-pg="${p.id}"><em>${DC3[p.d%5]}</em><span>${p.t}<small>${p.q}, ${cuando(p.d)}</small></span><u>${'<b class="on"></b>'.repeat(p.h)}${'<b></b>'.repeat(faltan(p))}</u></button></li>`).join('');

letra();
inicio();
/* para probar desde la consola: añade ?pruebas a la dirección */
if(PRUEBAS)window.__juego={prog:()=>prog(),tiraCosa,PROY,lio,tictac,get perroT(){return perroT},get activos2(){return activos},LIOS,liosHoy,INTER,molesta,AVERIA,caeWeb,get NORMA(){return NORMA},sueltaPerro,niveles,esta,NIVEL,get fijo(){return fijo},get hoyE(){return hoyE},limpio,set s(v){s=v},retosDe,cuentaError,get caso(){return caso},get vig(){return vig},get activos(){return activos},get tareas(){return tareas},get mi(){return mi},get caida(){return caida},RETOS,LEN,practica,get APR(){return APR},get hoyC(){return hoyC},get TKS(){return TKS},get DC(){return DC},PLAN,HITOS,dia,amanece,get cu(){return cu},enBar,alWc,laCafetera,set caida(v){caida=v},MINIS,CORREOS,LUEGO,abreMini,objetivo,pinPlan,get hechasL(){return hechasL},get msgs(){return msgs},get pend(){return pend},llega,leeMsg,esc,RATOS,TRAS,CHATS,AZAR,chat,get s(){return s},get fase(){return fase},DIAS,APPS,retrato,suceso,SUCESOS,limpia};
}
