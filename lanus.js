// Orden del cuadernillo de Lanús B1/B2. Los números sueltos vinculan preguntas ya existentes.
const basePBA=preguntas.slice()
const bloques=['Generales','Específicas','Información','Prevención','Reglamentación','Transitorias']
const lanus=[]
function addLanus(p,group,n){
 p.lanus={group,n}
 lanus.push(p)
}
const casosLanus=`
2|¿La experiencia al volante elimina el riesgo de la velocidad?|No, a mayor velocidad queda menos tiempo para reaccionar|Sí, después de cinco años de práctica|Sí, si el camino es conocido|En el mismo segundo recorrés más metros y necesitás más espacio para detenerte. Adaptá la velocidad incluso por debajo del máximo.|50
30
5|¿Podés estacionar en la ochava si no hay ningún cartel?|No, hay que despejar la esquina|Sí, durante la noche|Sí, si veo el cruce desde el auto|La ochava es el recorte de la esquina. Dejarla libre permite ver a quienes se acercan por la otra calle.|49
5|¿En cuál de estos lugares está prohibido dejar el auto?|Tanto sobre la vereda como frente a una rampa peatonal|Solo sobre la vereda|Solo en la rampa|Ambos espacios son necesarios para circular a pie o en silla de ruedas. También deben quedar libres las sendas y los accesos señalizados a garajes en uso.|49
76
5|¿Qué evaluaciones integran el trámite de primera licencia B1 en Lanús?|Evaluaciones de salud, examen teórico y prueba de manejo|Solo control de visión y prueba escrita|Solo práctica y control auditivo|La sede enumera controles clínico, visual y psicotécnico, además de teoría y práctica. El curso no reemplaza esas pruebas.|L
0
1
17
3|¿Cómo puede influir el alcohol incluso si el conductor se siente confiado?|Demora la reacción y puede generar exceso de confianza|Mejora el cálculo de distancias|Afecta solo el equilibrio al caminar|Sentirse capaz de manejar no garantiza reflejos normales. En PBA el límite es cero.|A
43
4|Si el viaje dura apenas dos cuadras, ¿cuándo hay que abrocharse?|Antes de arrancar, también en ciudad|Solo al entrar en una avenida|Al superar los 40 km/h|La obligación no depende de la velocidad ni de la duración del viaje. Una frenada puede ocurrir en la primera esquina.|40
5|¿Puede labrarse un acta en un control urbano por circular sin cinturón?|Sí, es una infracción|Solo en caminos rurales|Solo si hubo un choque|La obligación rige también dentro de la ciudad. Abrocharlo al ver el control no corrige el riesgo que ya se corrió.|77
4|Un auto tiene cinco plazas habilitadas con cinturones y apoyacabezas. ¿Cuántos adultos pueden viajar contando al conductor?|Cinco|Seis si comparten un cinturón atrás|Cuatro en total, aunque haya cinco plazas|Cada persona necesita una plaza propia. La capacidad del auto incluye a quien conduce.|40
5|¿Qué requisito básico figura en la ficha de primera licencia de Lanús?|Saber leer y escribir|Contar con licencia previa de moto|Ser titular del vehículo de la prueba|La ficha municipal lo exige para principiantes. Consultá esa ficha al preparar el trámite.|L
5|Se venció tu licencia y ya tenés turno para renovarla. Sin prórroga vigente, ¿podés manejar?|No, el turno no habilita a circular|Sí, hasta el día del turno|Sí, dentro del municipio emisor|El plazo administrativo para renovar no extiende la habilitación para conducir.|40
3|¿Cuándo se justifica separar brevemente una mano del volante?|Para usar un mando necesario, como la palanca de cambios|Para responder mensajes|Para sostener una bebida|Mantené el control del vehículo y volvé a tomar el volante con ambas manos después de accionar el mando.|39
3|¿Qué uso del brazo fuera de la ventanilla contempla el material de Lanús?|Hacer una señal vial manual ante una falla del indicador|Descansar el codo al circular|Señalar un comercio a un pasajero|La seña advierte una maniobra. Una falla de luces requiere detenerse en un lugar seguro y solucionarla. La seña no reemplaza el equipo obligatorio.|B
4|¿Cómo debés transportar el matafuego del auto?|Fijado en un soporte y al alcance del conductor|Suelto debajo de los pedales|Al fondo del baúl bajo el equipaje|Debe poder retirarse rápido sin soltarse en una frenada ni interferir con los pedales.|R
52
3|Antes de iniciar un sobrepaso permitido por la izquierda, ¿cómo avisás tu intención?|Con el giro izquierdo y la advertencia luminosa correspondiente al vehículo de adelante|Con las balizas durante toda la maniobra|Pegándome al paragolpes del otro auto|Verificá que nadie haya empezado a pasarte. El giro avisa al resto y los destellos previenen al vehículo que vas a superar.|42
15
3|¿Se puede manejar usando auriculares para escuchar música?|No, aunque la música esté baja|Sí, si no hay pasajeros|Sí, salvo en autopistas|Pueden ocultar una sirena o una bocina. La prohibición alcanza a los auriculares durante la conducción.|48
3|¿Cómo se califica conducir en estado de intoxicación por sustancias que afectan el manejo?|Como falta grave|Como falta leve si no hubo daños|Como una conducta permitida con acompañante|La alteración de la atención y la coordinación crea riesgo aunque no se produzca un choque.|77
54
80
57
45
4|De noche en una calle urbana iluminada, ¿qué luces usás para circular normalmente?|Bajas y luces de posición correspondientes|Únicamente las de posición|Altas permanentes|Las de posición ayudan a que te vean pero no iluminan el camino. Usá las bajas y evitá encandilar.|47
3|¿Qué pasa en PBA si te negás a un control de alcoholemia requerido por la autoridad?|La negativa constituye una falta grave|No pasa nada si afirmás que no bebiste|Solo hay falta si llevás bebidas en el auto|Negarte al control tiene consecuencias por sí mismo. No depende de que encuentren alcohol en el vehículo.|A
5|¿Cómo se reconoce a un principiante en sus primeros seis meses en PBA?|Por los distintivos visibles adelante y atrás|Solo por una calcomanía en la puerta|Solo por la licencia al mostrarla en un control|Se exhiben dos letreros verdes con letras blancas, en el parabrisas y en la luneta.|D
42
5|Con B1, ¿puede una camioneta llevar 3.500 kg de mercadería solo porque esa cifra figura en la categoría?|No, hay que respetar el límite de la clase y la capacidad de carga del vehículo|Sí, esa cifra siempre es carga útil|Sí, si la carga entra en la caja|No confundas el peso total del vehículo con los kilos que podés agregarle. Consultá la capacidad admitida por el fabricante.|D
5|Un menor con licencia causa daños al manejar. Vive con ambos padres, que ejercen la responsabilidad parental. ¿Quiénes pueden responder civilmente por él, como regla general?|Ambos padres, sin excluir otras responsabilidades|Solo el pasajero adulto que lo acompañaba|Únicamente quien le prestó las llaves|El artículo 1754 establece responsabilidad solidaria de los padres bajo esas condiciones. La sola firma de una autorización no resuelve todos los casos.|C
31
5|¿Qué tramo debe quedar libre de autos estacionados junto a una parada señalizada de colectivos?|10 metros antes y 10 después|5 metros de cada lado|10 metros en total, repartidos entre ambos lados|Medí desde la parada en las dos direcciones. El colectivo necesita espacio para acercarse al cordón y salir.|49
3|En Lanús, un conductor particular registra 0,2 g/l. ¿Está dentro del límite?|No, supera el límite de cero|Sí, porque es menos de 0,5 g/l|Sí, si ya no es principiante|El cuadernillo conserva un límite anterior. La Ley bonaerense 15.402 exige cero para vehículos con motor.|A
0|Un cartel de no estacionar está a mitad de cuadra, sin flechas, horarios ni otra delimitación. ¿Qué alcance tiene por regla general?|Toda esa cuadra del lado señalizado|Solo los cinco metros siguientes|Ambas veredas de toda la calle|La señal R.8 cubre el costado indicado. Una placa adicional o la delimitación entre discos puede precisar otro tramo.|S
24
5|En una calzada con varias filas de circulación, ¿qué es un carril?|La franja destinada a una fila de vehículos|El espacio de emergencia fuera de la calzada|La separación física entre dos calzadas|Imaginá cada fila de tránsito siguiendo su propia franja. La banquina queda fuera de esos carriles.|M
59
50
4|En un auto particular, ¿puede viajar adelante un chico de ocho años si se abrocha el cinturón?|No, debe viajar atrás con protección adecuada|Sí, si es un viaje corto|Sí, si un adulto viaja detrás|La ley exige que los menores de diez años viajen atrás. Elegí un sistema de retención acorde a su tamaño.|40
4|¿Dónde conviene guardar los triángulos de señalización del auto?|En un lugar seguro y de acceso rápido|Debajo de todo el equipaje|Sueltos junto a los pedales|Al detenerte por una emergencia necesitás señalizar pronto. Evitá tener que descargar el baúl para encontrarlos.|B
4|¿Qué visibilidad deben mantener los vidrios de un vehículo según el material de Lanús?|Desde el interior y desde el exterior, respetando la transparencia reglamentaria|Solo desde adentro|Únicamente a través del parabrisas|La visibilidad no se limita al frente. No coloques elementos que obstruyan la visión ni alteren la transparencia permitida.|30
5|Al estacionar en terreno plano un auto con caja manual, ¿qué indica la reglamentación para el motor y la caja?|Motor apagado y caja en punto muerto|Motor regulando y caja en primera|Motor encendido y caja en punto muerto|Accioná también el freno de estacionamiento. La pregunta se refiere a terreno llano y caja manual. En pendiente hay precauciones adicionales.|R
`.trim().split('\n')
casosLanus.forEach((line,i)=>{
 let p
 if(/^\d+$/.test(line)) p=basePBA[+line]
 else{
  const [t,q,a,b,c,why,ref]=line.split('|')
  p={id:preguntas.length,t:+t,q,options:[a,b,c],why,ref,critical:false}
  preguntas.push(p)
 }
 addLanus(p,i<30?0:1,i<30?i+1:i-29)
})

// Coordenadas centrales de los pictogramas del PDF, páginas 8–14.
const centros=[
 [81,118,204,293,381,470,557,645],
 [79,112,197,286,376,465,553,640],
 [81,92,217,303,388,472,557,645],
 [77,114,207,294,381,470,554,643],
 [73,79,162,296,384,472,558,642],
 [79,112,202,291,381,471,562,650],
 [85,78,177,302,393,486,570,655]
]
function lanusSign(n){
 const page=Math.floor((n-1)/7),row=(n-1)%7
 const [x,...ys]=centros[page]
 const size=n===48?90:80
 const left=(x-28)*2-size,top=(ys[row]-40)*2-size
 return '<svg role="img" aria-label="Señal del cuestionario" viewBox="'+[left,top,size*2,size*2].join(' ')+'" overflow="hidden"><image href="sign-'+String(page+8).padStart(2,'0')+'.png" width="220" height="1320"/></svg>'
}
const senalesLanus=`
Hospital|Alojamiento|Estación de micros|La H blanca identifica atención hospitalaria. No la confundas con un hotel.
Área de recreación|Camping|Reserva de fauna|La mesa al aire libre y los árboles señalan un lugar de descanso. Buscá una carpa si querés acampar.
Restaurante|Taller de automóviles|Alojamiento|Los cubiertos indican un servicio de comidas.
Camping|Hotel|Zona de picnic|La silueta triangular representa una carpa y señala un sitio para acampar.
Servicio postal|Radar de velocidad|Acceso a internet|El sobre cerrado representa el correo.
Gomería|Taller mecánico general|Venta de combustible|El neumático identifica un servicio para las cubiertas.
Terminal de colectivos|Parada de taxis|Estacionamiento para autos|El vehículo alargado con ventanillas identifica el servicio de ómnibus.
Estacionamiento permitido|Estacionamiento prohibido|Solo vehículos oficiales|La E blanca sobre azul indica que podés estacionar. Revisá también los horarios y placas complementarias.
Dirección permitida hacia la izquierda|Prohibición de girar a la izquierda|Fin del sentido único|El cuadernillo identifica esta flecha blanca sobre azul como dirección permitida. No muestra una barra roja de prohibición.
Comienzo de autopista|Fin de autopista|Paso ferroviario|Las dos calzadas y el puente sin tachar anuncian el inicio de una autopista.
Teléfono disponible|Puesto policial|Cafetería|El tubo de teléfono identifica un punto de comunicación.
Servicio de taxi|Terminal de micros|Estación de combustible|La silueta frontal del auto con el pequeño cartel en el techo representa un taxi.
Estación de servicio|Taller de neumáticos|Puesto de peaje|El surtidor con manguera indica dónde cargar combustible.
Calle sin salida|Estacionamiento habilitado|Acceso a autopista|La barra roja cierra el extremo de la calle. No vas a encontrar una salida de paso.
Fin de autopista|Acceso a autopista|Retorno permitido|La diagonal roja sobre el símbolo de autopista marca su final. Revisá los nuevos límites de velocidad.
Inicio de calzada dividida|Fin de la separación central|Serie de curvas|Leé el dibujo de abajo hacia arriba. Aparece un separador físico entre los dos sentidos.
Fin de calzada dividida|Inicio del separador|Acceso a túnel|El separador termina en la dirección de avance. Preparate para tener tránsito opuesto más cerca.
Curva y contracurva cerradas|Rotonda próxima|Tramo recto con cruce|La flecha cambia de dirección dos veces con ángulos muy marcados. Reducí antes de la primera curva.
Lomada|Badén|Barrera ferroviaria|El perfil sube en el centro. Bajá la velocidad antes de la elevación.
Puente levadizo|Puente angosto|Vado|Las dos hojas que se abren sobre el agua identifican un puente móvil. Respetá las barreras y señales de detención.
Viento lateral fuerte|Pavimento deslizante|Desprendimiento de rocas|El árbol inclinado advierte ráfagas. Sujetá firmemente el volante y reducí la velocidad.
Camino sinuoso|Una sola curva|Rotonda|La flecha ondulada avisa que vienen varias curvas seguidas.
Badén|Lomada|Cruce ferroviario|El perfil baja en el centro. Puede acumularse agua en la depresión.
Túnel próximo|Caída de rocas|Calzada con ripio|El arco rodea un auto. Encendé las bajas antes de ingresar y quitate los anteojos de sol si afectan tu visión.
Ensanche de ambos lados|Estrechamiento bilateral|Ensanche solo a la derecha|Las dos líneas se separan hacia arriba. La calzada se vuelve más ancha.
Puente angosto|Puente móvil|Calzada en expansión|El estrechamiento central representa el tablero del puente. Reducí y mantené el carril.
Pendiente en descenso|Subida pronunciada|Puente levadizo|El vehículo apunta hacia abajo. Elegí una marcha que ayude a controlar la velocidad antes de bajar.
Calzada resbaladiza|Camino de curvas|Banquina desnivelada|Las huellas de derrape alertan sobre pérdida de adherencia. Evitá movimientos bruscos.
Cruce peligroso|Primeros auxilios|Dos sentidos de circulación|La cruz negra en amarillo advierte otra vía que atraviesa la tuya. No asigna prioridad.
Empalme lateral derecho|Bifurcación en Y|Giro obligatorio a la derecha|La línea principal sigue recta y recibe una vía por la derecha. Vigilá ese lado.
Prohibido estacionar|Prohibido adelantar|Estacionamiento habilitado|Una sola barra cruza la E. La cruz de dos barras también prohíbe detenerse voluntariamente.
Contramano|Área de estacionamiento|Puesto de control|La franja blanca sobre rojo avisa que estarías entrando en sentido opuesto al tránsito.
Ceder el paso|Prohibición para camiones|Detención obligatoria siempre|El triángulo invertido exige dejar pasar al tránsito con prioridad. Detenete si hace falta.
Mantener la derecha|Prohibido seguir de frente|Prohibido adelantar|La flecha al lado del vehículo indica conservar la derecha. No representa un giro en la esquina.
Prohibido adelantarse|Cambio de carril obligatorio|Riesgo de derrape|Las dos siluetas de autos tachadas impiden la maniobra de sobrepaso.
Prohibido avanzar|Sentido obligatorio de frente|Prohibido doblar a la izquierda|La diagonal cruza una flecha recta. No sigas de frente por esa vía.
Pare|Ceda el paso|Contramano|El octógono rojo se reconoce incluso sin leer las letras. Detenete por completo antes de continuar.
Prohibido cambiar de carril|Desvío obligatorio|Prohibido circular en auto|La flecha que cruza una línea está tachada. Conservá tu carril en el tramo indicado.
Prohibido estacionar y detenerse|Prohibido solamente estacionar|Prohibido avanzar|La cruz roja sobre la E también prohíbe la parada voluntaria para dejar a alguien.
Prohibido el paso de ómnibus|Prohibido el paso de camiones|Prohibido el paso de todo vehículo|El pictograma tachado muestra un vehículo de transporte colectivo de pasajeros.
Puesto de control|Contramano|Fin de prohibición|La barra negra en un círculo blanco con borde rojo exige detenerse. Contramano tiene los colores invertidos y la barra es blanca.
Peatones por la izquierda|Peatones prohibidos|Senda peatonal próxima|La flecha negra indica el lado por el que deben desplazarse los peatones.
Curva peligrosa|Giro obligatorio|Empalme lateral|El triángulo de borde rojo advierte un peligro de especial gravedad. Moderá la velocidad con anticipación.
Prohibido girar en U|Prohibido doblar a la izquierda|Retorno obligatorio|La flecha vuelve sobre sí misma y está tachada. Buscá un retorno habilitado.
Banderillero|Escuela|Senda exclusiva para peatones|La figura sostiene una bandera. Bajá la velocidad y seguí las instrucciones del personal de obra.
Maquinaria pesada en la vía|Prohibido el paso de camiones|Maquinaria agrícola permanente|La máquina con orugas sobre fondo naranja anticipa equipos de obra que pueden ocupar la calzada.
Trabajos en la banquina|Banderillero|Cruce escolar|El operario con una herramienta al hombro advierte trabajos al costado del camino. Dejá margen lateral.
Desvío hacia la izquierda|Prohibido doblar a la izquierda|Fin de obra|La flecha negra sobre naranja guía el recorrido temporal por la obra.
Personal trabajando en la calzada|Prohibido caminar|Paso peatonal|La figura con pala y montón de material indica trabajos en la vía. Reducí y respetá el balizamiento.
`.trim().split('\n')
senalesLanus.forEach((line,i)=>{
 const n=i+1, group=n<=15?2:n<=30?3:n<=44?4:5
 const [a,b,c,why]=line.split('|')
 const p={id:preguntas.length,t:0,q:'¿Qué indica esta señal?',options:[a,b,c],why,ref:'S',critical:false,img:n}
 preguntas.push(p)
 addLanus(p,group,n)
})

// En simulacros evitar dos veces el mismo concepto (alcohol, cinturón, pare, etc.).
function examenLanus(){
 const groups=[[10,36],[11,26],[20,25],[6,82],[7,78]]
 const skip=new Set(groups.map(pair=>shuffle(pair)[0]))
 const available=lanus.filter((p,i)=>!skip.has(i))
 const selected=[16,10,4,4,4,2].flatMap((count,g)=>shuffle(available.filter(p=>p.lanus.group===g)).slice(0,count))
 const ids=shuffle(selected.map(p=>p.id))
 const pool=selected.filter(p=>p.critical||[86,89,95,99,100,102,106,107,110].includes(p.id)||[31,32,33,35,36,37,39].includes(p.img))
 const extra=selected.filter(p=>!pool.includes(p))
 return {ids,eliminatorias:[...shuffle(pool),...shuffle(extra)].slice(0,5).map(p=>p.id),city:city(),deadline:Date.now()+7200000}
}
const guiaAv=[
 ['Seguridad vial','Prevenir un choque empieza antes de arrancar. Ajustá tu posición y los espejos, abrochá los cinturones y buscá peatones o ciclistas alrededor del auto.',[52,57,60,68]],
 ['Normativa general','La Ley 24.449 establece reglas de circulación. En la calle, seguí primero las indicaciones de la autoridad, luego las señales y después las reglas generales.',[18,29,30,38,57,72,73]],
 ['Señalización','Las reglamentarias imponen obligaciones o restricciones. Las preventivas anticipan riesgos. Las informativas orientan o indican servicios. En obras, prestá atención a la señalización temporal.',[0,7,5,9,114,126,157,161]],
 ['Prioridades','En cruces comunes sin señales cedé a la derecha. Verificá excepciones, como salir de tierra a pavimento. Al girar, dejá pasar al peatón que cruza correctamente. En la rotonda, esperá a quienes ya circulan.',[15,16,17,19,20,21]],
 ['Factores de riesgo','En PBA rige alcohol cero. El sueño, las drogas y las distracciones alteran tus reflejos. Con lluvia, hielo o niebla, desacelerá antes y ampliá la distancia.',[43,45,47,49,50,51,54,89,100]],
 ['Manejo defensivo','Mirá más allá del vehículo de adelante. Si ves un colectivo detenido, anticipá que alguien podría cruzar por delante. Dejá espacio para poder frenar.',[39,48,52,53,56]],
 ['Estacionamiento','Evitá obstruir rampas, sendas, hidrantes y garajes. No estaciones en doble fila ni dentro de los 10 metros anteriores o posteriores a una parada de colectivos.',[3,4,76,77,86,87,106,108]],
 ['Preparación del práctico','En un lugar habilitado y con supervisión, ensayá las maniobras de abajo. Son ejercicios sugeridos. Confirmá el circuito y las maniobras exigidas con la sede.',[24,26,69,82,113]],
 ['Infracciones y sanciones','No respetar un semáforo, exceder la máxima o conducir bajo efectos del alcohol puede traer multas e inhabilitación según el caso. Negarse al control de alcoholemia también es falta grave.',[0,10,42,91,99,102]],
 ['Antes de rendir','Leé el enunciado completo. Identificá la vía, las señales y las excepciones. Repasá los errores antes del simulacro y verificá el turno y la documentación del práctico.',[1,15,34,35,43,75]]
]
const extrasAv=`
0|¿Qué tipo de señal es un límite de velocidad máxima?|Reglamentaria|Informativa|Preventiva|Fija una restricción que tenés que cumplir. El número indica el tope del tramo.|S
0|¿A qué familia pertenece el rombo amarillo que anticipa una curva?|Preventiva|Reglamentaria|Informativa|Te avisa de un peligro antes de llegar para que puedas adaptar la marcha.|S
0|¿Qué función tiene el cartel azul que identifica un hospital?|Informar de un servicio|Obligar a detenerse|Anunciar un cruce de trenes|Las señales informativas orientan sobre destinos y servicios. La H blanca identifica un hospital.|S
3|¿Cuál es el propósito de la seguridad vial?|Prevenir siniestros y reducir sus consecuencias para todos|Evitar únicamente daños al auto|Garantizar el menor tiempo de viaje|Las decisiones del conductor también afectan a peatones, ciclistas y pasajeros.|M
5|¿Cuál es la ley nacional de referencia para las reglas generales de tránsito?|24.449|24.240|20.744|Es la Ley Nacional de Tránsito. Al circular también debés atender la normativa provincial y local y las señales de la vía.|N
3|Ves hielo en la calzada. ¿Qué conducta reduce el riesgo?|Disminuir la velocidad con suavidad y dejar más espacio|Frenar de golpe para probar el agarre|Acercarse al de adelante para seguir sus huellas|Con poca adherencia, frenar o girar de golpe puede hacerte perder el control. Si no es seguro continuar, buscá dónde detenerte fuera de la vía.|50
3|Vas a pasar junto a un colectivo parado que te tapa parte de la vereda. ¿Qué conviene anticipar?|Que una persona pueda aparecer por delante del colectivo|Que nadie puede cruzar si no hay semáforo|Que la bocina garantiza que te vieron|Reducí y guardá distancia lateral. La falta de visión es una razón para ganar tiempo de reacción.|39
5|Un lugar libre dejaría bloqueado el acceso a un hidrante. ¿Qué conviene hacer?|Buscar otro lugar y mantenerlo accesible|Estacionar si estoy en el auto|Dejar el teléfono en el parabrisas|Ante una emergencia los bomberos necesitan acceso inmediato. Evitá obstruirlo aunque la parada sea breve.|49
5|Frente a una entrada de garaje señalizada y en uso, ¿podés dejar el auto estacionado?|No, hay que mantener el acceso libre|Sí, si el portón está cerrado|Sí, si dejás las balizas|El portón cerrado no significa que el garaje esté en desuso. Respetá el acceso de vehículos.|49
3|Al iniciar la prueba de manejo, ¿qué preparás antes de mover el auto?|Asiento, espejos y cinturón, y verifico el entorno|Solo la radio y el aire acondicionado|Los espejos después de salir|La posición de manejo te permite usar los mandos y ver el entorno. Comprobá también el punto ciego antes de arrancar.|M
5|¿Cuándo corresponde estacionar en ángulo en una calle urbana?|Cuando la disposición autorizada lo indique|Siempre que el auto sea corto|En cualquier lugar si quedan dos carriles|La regla general es dejar el auto paralelo al cordón. Para estacionar a 45° respetá la demarcación habilitada.|49
5|Con luz roja fija sin giro habilitado, ¿qué corresponde hacer?|Detenerse antes de la línea y esperar la habilitación|Avanzar si no hay peatones|Pasar después de tocar bocina|La falta de tránsito no anula el rojo. Cruzar sin habilitación es una infracción grave.|44
5|¿Qué sanción puede impedirte manejar durante un plazo determinado?|La inhabilitación para conducir|La sola emisión de un turno|La renovación de la cédula|Una inhabilitación impide conducir durante el plazo impuesto. Las consecuencias dependen de la falta y del procedimiento aplicable.|83
`.trim().split('\n')
extrasAv.forEach((line,i)=>{
 const [t,q,a,b,c,why,ref]=line.split('|')
 const p={id:preguntas.length,t:+t,q,options:[a,b,c],why,ref,critical:false}
 preguntas.push(p)
 guiaAv[[2,2,2,0,1,4,5,6,6,7,7,8,8][i]][2].push(p.id)
})
const avellaneda=[...new Set([...basePBA,...guiaAv.flatMap(x=>x[2].map(id=>preguntas[id]))])]
const bank=()=>[basePBA,avellaneda,lanus][db.city]
const manualAv='https://www.mda.gob.ar/wp-content/themes/mda/documentos/manualConductor.pdf'
const webAv='https://www.mda.gob.ar/tramites/licencia-de-conducir/manuales-para-conductores/'
const manualLanus='https://www.lanus.gob.ar/fichas/3574-licencias#page=31'
function manuals(){
 const links=[[refs.M,refs.Q],[['Manual del conductor · PDF',manualAv],['Manuales de Avellaneda',webAv],refs.M],[['Manual de Lanús · Categoría B, pág. 31',manualLanus],['Cuadernillo B en Scribd','https://es.scribd.com/document/449985093/categoria-b-definitivo'],refs.M]][db.city]
 return '<section class="box resources"><b>Manuales · '+city()+'</b>'+links.map(link).join('')+'<span>Necesitás internet para abrirlos. En PBA rige alcohol cero aunque un manual anterior indique otro valor.</span></section>'
}
function studyLink(){
 return db.city?'<div class="box row"><b>'+(db.city===2?'Lanús · 95 preguntas':'Avellaneda · 10 secciones')+'</b>'+btn(db.city===2?'Practicar por bloque':'Abrir guía','studyLocal()','link')+'</div>':''
}
function studyLocal(){
 if(db.city===2){
  show('<h1>Lanús · Categoría B</h1><p>30 generales, 16 específicas y 49 señales. Las preguntas siguen el orden del cuadernillo. Las respuestas se mezclan y se actualizan con la normativa vigente.</p>'+manuals()+'<h2>Practicar por bloque</h2><div class="grid">'+bloques.map((s,g)=>{
   const ps=lanus.filter(p=>p.lanus.group===g)
   return btn('<b>'+s+'</b><span>'+correct(ps)+' de '+ps.length+' acertadas</span>'+meter(correct(ps),ps.length)+'Practicar →','block('+g+')','mode')
  }).join('')+'</div>',1)
 }else{
  const drills=['Arrancar y detenerse sin perder el control','Señalizar y girar en una esquina','Revisar el punto ciego y cambiar de carril','Estacionar en paralelo','Estacionar a 45° en un espacio habilitado']
  show('<h1>Guía de Avellaneda</h1><p>Guía de estudio independiente basada en el temario compartido. Abrí cada sección para leer y practicar.</p>'+manuals()+'<section class="paper guide">'+guiaAv.map(([title,desc,ids],i)=>'<details '+(i===0?'open':'')+'><summary>'+(i+1)+'. '+title+'</summary><p>'+desc+'</p>'+(i===7?drills.map((s,k)=>'<label class="check"><input type="checkbox" onchange="db.checks.av'+k+'=this.checked;save()" '+(db.checks['av'+k]?'checked':'')+'>'+s+'</label>').join(''):'')+btn('Practicar · '+ids.length+' preguntas','block('+i+')')+'</details>').join('')+'</section>',1)
 }
}
function block(i){
 if(db.city===2) start({ids:lanus.filter(p=>p.lanus.group===i).map(p=>p.id)})
 else practice(guiaAv[i][2].map(id=>preguntas[id]))
}
function questionNumber(p){
 if(!p.lanus)return ''
 const {group,n}=p.lanus
 return '<small>LANÚS · '+(group<2?bloques[group]:'Señales')+' Nº '+n+'</small>'
}
