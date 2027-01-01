export type ExerciseType = 'chat' | 'grammar' | 'listening' | 'toeic_mock' | 'lecture';

// 1. Estructura del Nodo (La lección individual)
export interface LessonNode {
  id: string; // DEBE COINCIDIR EXACTAMENTE con el nombre del archivo JSON en backend
  title: string;
  description: string;
  type: ExerciseType;

  // Gamification & UI
  locked: boolean;
  completed: boolean;
  stars: 0 | 1 | 2 | 3;
  position: 'left' | 'center' | 'right';

  // Prompt de Respaldo para la IA
  aiPrompt: string;
}

// 2. Estructura de la Sección (El Nivel)
export interface LevelSection {
  id: string;
  title: string;
  description: string;
  color: 'emerald' | 'blue' | 'orange' | 'purple';
  lessons: LessonNode[];
}

// --- CURRÍCULUM CON 100 LECCIONES REALES POR NIVEL (300 LECCIONES TOTALES) ---

const TEMAS_A_DATA: string[][] = [
  ["First Impressions", "Presentaciones básicas, saludos, pronombres I/You y verbo To Be.", "basics"],
  ["The Office Desk", "Artículos a/an y objetos elementales de escritorio y estudio.", "articles"],
  ["Daily Routines", "Rutinas diarias y verbos cotidianos en presente simple.", "present simple"],
  ["Telling Time", "Preguntar y decir la hora exacta, medias horas y puntualidad.", "basics"],
  ["Numbers & Prices", "Números clave, precios básicos y expresiones de compra.", "basics"],
  ["Simple Directions", "Ubicación sencilla e indicaciones claras (izquierda, derecha, recto).", "basics"],
  ["Meeting the Team", "Pronombres He/She/We/They y roles básicos de equipo.", "people"],
  ["Food & Drink", "Pedir comida y bebidas con cortesía en cafetería o restaurante.", "restaurant"],
  ["Business Travel Basics", "Vocabulario esencial de boletos, pasaporte, aeropuerto y transporte.", "transport"],
  ["Hotel Check-in", "Registro en recepción de hotel, reservación y habitación.", "milestone"],
  ["Days of the Week", "Selecciona el día o preposición correcta.", "meetings"],
  ["Months & Dates", "Selecciona el mes o preposición correcta.", "deadlines"],
  ["Basic Phone Calls", "Selecciona la frase correcta para teléfono.", "communication"],
  ["Emails: Greetings & Sign-offs", "Selecciona la palabra correcta para el correo.", "writing"],
  ["Describing the Company", "Selecciona la opción correcta.", "adjectives"],
  ["Job Titles", "Selecciona el artículo o la profesión correcta.", "corporate"],
  ["Basic IT Vocabulary", "Selecciona la palabra tecnológica correcta.", "technology"],
  ["Office Actions", "Selecciona el verbo correcto.", "office"],
  ["Present Continuous", "Selecciona el verbo correcto en Present Continuous.", "actions"],
  ["First Milestone Review", "Examen de opción múltiple (Repaso General).", "milestone"],
  ["Transportation to Work", "Selecciona la palabra o preposición correcta.", "commute"],
  ["Weather & Small Talk", "Selecciona la palabra correcta.", "small talk"],
  ["Clothing in the Office", "Selecciona la prenda o verbo correcto.", "dress code"],
  ["Office Furniture", "Selecciona el mueble correcto.", "office"],
  ["Can & Can't: Ability", "Selecciona 'Can' o 'Can't'.", "skills"],
  ["Present Simple: Routines", "Elige el verbo correcto en Present Simple.", "routines"],
  ["Frequency Adverbs", "Elige el adverbio correcto o su posición.", "routines"],
  ["Office Supplies", "Selecciona el artículo de oficina correcto.", "supplies"],
  ["Asking for Help", "Selecciona la palabra correcta para pedir ayuda.", "help"],
  ["Basic Tech Support", "Selecciona la palabra técnica correcta.", "problems"],
  ["There is & There are", "Elige 'There is' o 'There are'.", "existence"],
  ["Prepositions of Place", "Selecciona la preposición correcta.", "locations"],
  ["Company Departments", "Elige el departamento correcto.", "departments"],
  ["Basic Phone Spelling", "Selecciona la palabra correcta para deletrear.", "alphabet"],
  ["Expressing Opinions", "Selecciona la expresión correcta.", "opinions"],
  ["Present Continuous: Actions Happening Now", "Elige la forma correcta del presente continuo.", "now"],
  ["Present Simple vs Continuous", "Elige el tiempo verbal correcto según el contexto.", "tenses"],
  ["Office Equipment & Tech", "Selecciona el equipo correcto.", "equipment"],
  ["Basic Directions in the Building", "Selecciona la dirección o lugar correcto.", "office"],
  ["A1 Milestone 2: Review (21-39)", "Demuestra lo que has aprendido en las últimas 20 lecciones.", "review"],
  ["Telling the Time", "Elige la respuesta correcta para la hora.", "numbers"],
  ["Days & Months", "Selecciona el día o mes correcto.", "months"],
  ["Prepositions of Time", "Elige la preposición de tiempo correcta.", "time"],
  ["Making an Appointment", "Selecciona la frase correcta para agendar.", "appointments"],
  ["Office Dress Code & Colors", "Elige la prenda o el color correcto.", "colors"],
  ["Describing People: Appearance", "Elige la palabra correcta para describir la apariencia.", "appearance"],
  ["Describing People: Personality", "Elige el adjetivo correcto según la descripción.", "people"],
  ["The Human Body & Health", "Elige la palabra de salud o parte del cuerpo correcta.", "vocabulary"],
  ["Food & Drinks at Work", "Elige el alimento o bebida correcta.", "break"],
  ["Ordering Food for a Meeting", "Selecciona la frase correcta para ordenar comida.", "ordering"],
  ["Present Simple: Negative & Questions", "Elige el auxiliar correcto (do/does/don't/doesn't).", "negative"],
  ["Office Furniture & Layout", "Elige la palabra correcta para el mobiliario o espacio.", "furniture"],
  ["Using 'Can' for Ability", "Elige la forma correcta con el modal 'Can'.", "ability"],
  ["Using 'Can' for Permission", "Elige la forma correcta de usar 'can' para permiso.", "permission"],
  ["Prepositions of Movement", "Elige la preposición de movimiento correcta.", "office"],
  ["Imperatives: Giving Instructions", "Elige la forma imperativa correcta.", "instructions"],
  ["Basic Tech Support Phrases", "Elige la palabra correcta para la situación de TI.", "office"],
  ["Workplace Safety", "Elige la palabra correcta sobre seguridad en el trabajo.", "workplace"],
  ["Weather & Small Talk", "Elige la palabra correcta sobre el clima.", "social"],
  ["A1 Milestone 3: Review", "Prueba de opción múltiple general.", "test"],
  ["Have got vs Have", "Elige la forma correcta de 'have got'.", "possession"],
  ["Office Supplies & Stationery", "Elige la palabra correcta para el suministro de oficina.", "supplies"],
  ["Prepositions of Place: In, On, Under, Next to", "Elige la preposición de lugar correcta según el contexto.", "location"],
  ["Giving Directions in the Office", "Elige la indicación correcta.", "office"],
  ["Basic Emails: Greetings and Sign-offs", "Elige la palabra correcta para el correo electrónico.", "business"],
  ["Basic Emails: Purpose of the Email", "Elige la frase correcta para el cuerpo del correo.", "business"],
  ["Action Verbs for Office Work", "Elige el verbo de acción correcto.", "office"],
  ["Countable and Uncountable Nouns", "Elige la forma correcta para sustantivos contables e incontables.", "countable"],
  ["Much vs Many", "Elige entre 'much' o 'many'.", "much vs many"],
  ["Some vs Any", "Elige entre 'some' o 'any'.", "some vs any"],
  ["Demonstrative Adjectives: This, That, These, Those", "Elige el demostrativo correcto (This, That, These, Those).", "office"],
  ["Colleagues and Co-workers", "Elige la palabra correcta para el cargo o rol en la oficina.", "office"],
  ["There is / There are (Affirmative)", "Elige 'There is' o 'There are' según corresponda.", "there are"],
  ["There is / There are (Negative & Questions)", "Elige la forma correcta en negativo o pregunta.", "negatives"],
  ["Making Simple Arrangements", "Elige la frase correcta para organizar reuniones.", "meetings"],
  ["Prepositions of Time: In, On, At", "Elige la preposición de tiempo correcta (in, on, at).", "time"],
  ["Comparative Adjectives (Short Adjectives)", "Elige la forma comparativa correcta.", "adjectives"],
  ["Comparing Office Equipment", "Elige la palabra correcta para comparar objetos en la oficina.", "office equipment"],
  ["Months and Dates", "Elige el mes o la fecha correcta.", "months"],
  ["A1 Milestone 4: Review", "Prueba integradora del cuarto bloque.", "test"],
  ["Can / Can't: Ability", "Elige 'can' o 'can't' según el contexto.", "ability"],
  ["Can / Could: Making Requests", "Elige 'Can you' o 'Could you' según el nivel de formalidad.", "polite"],
  ["Present Continuous: Now and Arrangements", "Elige la forma correcta del Presente Continuo.", "tenses"],
  ["Describing Your Job", "Elige la palabra correcta para describir tu trabajo.", "work"],
  ["Daily Work Routine", "Elige la palabra o frase correcta para describir una rutina laboral.", "work"],
  ["Simple Past: Was / Were", "Elige 'was', 'were', 'wasn't' o 'weren't' según corresponda.", "were"],
  ["Simple Past: Regular Verbs", "Elige la forma correcta del verbo en pasado.", "regular verbs"],
  ["Simple Past: Common Irregular Verbs", "Elige el pasado irregular correcto.", "irregular verbs"],
  ["Talking About a Past Project", "Elige la opción correcta para hablar de un proyecto pasado.", "work"],
  ["A1 Milestone 5: Review", "Prueba integradora del quinto bloque.", "test"],
  ["Will: Simple Future", "Elige la forma correcta con 'will' o 'won't'.", "will"],
  ["Superlative Adjectives", "Elige la forma superlativa correcta.", "adjectives"],
  ["Numbers, Prices and Quantities", "Elige la forma correcta del número, precio o cantidad.", "money"],
  ["Reading Basic Charts and Graphs", "Elige el vocabulario correcto para describir gráficas.", "presentations"],
  ["Ordinal Numbers and Business Dates", "Elige el ordinal correcto o su forma escrita.", "business"],
  ["Business Travel: Transportation", "Elige la palabra de transporte correcta.", "business"],
  ["Hotel Check-in and Business Stay", "Elige la expresión correcta para el hotel.", "business"],
  ["Eating Out: Business Lunch and Dinner", "Elige la expresión correcta para el restaurante.", "travel"],
  ["Small Talk: Weather and Personal Topics", "Elige la respuesta o expresión más apropiada para 'small talk'.", "weather"],
  ["A1 Milestone 6: Review", "Prueba integradora del sexto bloque.", "test"]
];

const TEMAS_A2_DATA: string[][] = [
  [
    "Office Supplies",
    "Inventario y existencias básicas de papelería.",
    "paper"
  ],
  [
    "Calendars & Dates",
    "Días de la semana y meses de negocios.",
    "monday"
  ],
  [
    "Basic Phone Skills",
    "Atender llamadas y tomar notas elementales.",
    "phone"
  ],
  [
    "Weekly Review",
    "Revisión rápida de tareas realizadas.",
    "done"
  ],
  [
    "Personal Strengths",
    "Habilidades básicas de presentación personal.",
    "organized"
  ],
  [
    "The Working Week",
    "Diferenciar entre días laborales y fin de semana.",
    "week"
  ],
  [
    "Making Appointments",
    "Agendar reuniones de uno a uno.",
    "meet"
  ],
  [
    "Client Introductions",
    "Presentar a un colega con un cliente.",
    "intro"
  ],
  [
    "Talking about Weather",
    "Romper el hielo de manera elemental.",
    "weather"
  ],
  [
    "Company Profile",
    "Describir el sector y tamaño básico de la empresa.",
    "company"
  ],
  [
    "IT Support Ticket",
    "Reportar un problema sencillo de software.",
    "ticket"
  ],
  [
    "Office Stationery",
    "Herramientas de escritorio y papelería.",
    "pen"
  ],
  [
    "Lunch Orders",
    "Ordenar alimentos para una reunión de equipo.",
    "lunch"
  ],
  [
    "Visitor Registration",
    "Registrar a un cliente externo en la recepción.",
    "visitor"
  ],
  [
    "Conference Room Booking",
    "Reservar una sala de juntas por correo.",
    "room"
  ],
  [
    "Simple Travel Request",
    "Solicitar la aprobación de viáticos de viaje.",
    "travel"
  ],
  [
    "Taxi Reservation",
    "Pedir transporte local para visitas de negocios.",
    "taxi"
  ],
  [
    "Filing Documents",
    "Organización física y digital de expedientes.",
    "file"
  ],
  [
    "Taking Simple Notes",
    "Anotar puntos clave durante una presentación.",
    "notes"
  ],
  [
    "Using the Printer",
    "Resolver problemas comunes con la copiadora.",
    "printer"
  ],
  [
    "Confirming Attendance",
    "Aceptar o declinar invitaciones de calendario.",
    "calendar"
  ],
  [
    "Laptop Accessories",
    "Pedir mouse, teclado o cargador al área de TI.",
    "charger"
  ],
  [
    "A Warm Welcome",
    "Dar la bienvenida a un consultor internacional.",
    "welcome"
  ],
  [
    "Simple Workplace Rules",
    "Políticas de conducta y puntualidad.",
    "rules"
  ],
  [
    "Describing a Project",
    "Explicar brevemente en qué estás trabajando hoy.",
    "project"
  ],
  [
    "Checking the Inbox",
    "Clasificar correos por orden de prioridad.",
    "email"
  ],
  [
    "Office Key Cards",
    "Solicitar reposición de tu gafete de acceso.",
    "badge"
  ],
  [
    "Coffee and Tea Service",
    "Ofrecer hospitalidad en la sala de espera.",
    "coffee"
  ],
  [
    "Asking for Directions",
    "Encontrar oficinas y departamentos en el edificio.",
    "directions"
  ],
  [
    "Simple Tasks Status",
    "Informar si una tarea está completada o pendiente.",
    "status"
  ],
  [
    "Ordering Lunch",
    "Ordenar comida rápida para comer en la oficina.",
    "order"
  ],
  [
    "The Office Chair",
    "Ajustar la silla de tu cubículo por comodidad.",
    "chair"
  ],
  [
    "A Short Break",
    "Tomar 5 minutos de descanso en medio de una tarea.",
    "break"
  ],
  [
    "My Workspace",
    "Organizar tus papeles y plumas en la mesa.",
    "workspace"
  ],
  [
    "Checking the Time",
    "Asegurar que llegas puntual a tu próxima llamada.",
    "time"
  ],
  [
    "IT Password Reset",
    "Cambiar tu contraseña del correo corporativo.",
    "password"
  ],
  [
    "Sending a Package",
    "Enviar muestras de producto por mensajería.",
    "package"
  ],
  [
    "A Good Morning",
    "Saludar formalmente a tu equipo al entrar.",
    "morning"
  ],
  [
    "Office Air Temperature",
    "Ajustar el aire acondicionado de la sala.",
    "ac"
  ],
  [
    "Leaving Early",
    "Pedir permiso para salir antes por una cita médica.",
    "permission"
  ],
  [
    "Simple Feedback",
    "Dar una sugerencia positiva a un compañero.",
    "feedback"
  ],
  [
    "A New Keyboard",
    "Reportar que tu teclado no escribe bien.",
    "keyboard"
  ],
  [
    "The Water Dispenser",
    "Encontrar el dispensador de agua potable.",
    "water"
  ],
  [
    "Review Milestone A2-Part 1",
    "Repaso general de la primera parte de A2.",
    "review_a2_1"
  ],
  [
    "Receiving a Call",
    "Contestar amablemente una llamada del conmutador.",
    "call"
  ],
  [
    "Ordering Office Paper",
    "Pedir cajas de hojas para la impresora.",
    "paper"
  ],
  [
    "The Meeting Agenda",
    "Escribir los puntos sencillos que trataremos.",
    "agenda"
  ],
  [
    "A Fast Question",
    "Hacer una pregunta rápida en el canal de chat.",
    "chat"
  ],
  [
    "Office Desk Cleanup",
    "Mantener ordenada tu mesa antes de irte.",
    "clean"
  ],
  [
    "The Office Window",
    "Abrir la ventana para refrescar la oficina.",
    "window"
  ],
  [
    "Booking a Taxi",
    "Agendar un taxi para el aeropuerto.",
    "cab"
  ],
  [
    "The Lunch Box",
    "Usar el refrigerador común de la cocina.",
    "fridge"
  ],
  [
    "Taking a Message",
    "Escribir un recado para tu jefe de parte de un cliente.",
    "message"
  ],
  [
    "Finding a Marker",
    "Buscar marcadores para el pizarrón blanco.",
    "marker"
  ],
  [
    "Working late",
    "Avisar que te quedarás una hora extra en la oficina.",
    "late"
  ],
  [
    "A Visitor Card",
    "Dar un pase temporal a un proveedor externo.",
    "pass"
  ],
  [
    "Office Noise",
    "Pedir amablemente bajar el volumen de la música.",
    "noise"
  ],
  [
    "The Lunch Break",
    "Ir a comer al jardín o área de descanso.",
    "lunchbreak"
  ],
  [
    "A Simple Email Draft",
    "Escribir un borrador rápido de correo.",
    "draft"
  ],
  [
    "Confirming the Date",
    "Asegurar que la fecha de la cita es correcta.",
    "date"
  ],
  [
    "The Coffee Mug",
    "Lavar tu taza en el fregadero común.",
    "mug"
  ],
  [
    "Simple Greeting Card",
    "Felicitar a un compañero por su cumpleaños.",
    "card"
  ],
  [
    "Ordering Snacks",
    "Comprar papas o galletas para una junta.",
    "snacks"
  ],
  [
    "IT Screen Issue",
    "Pedir ayuda por una pantalla que parpadea.",
    "screen"
  ],
  [
    "Office Door Lock",
    "Asegurar que la puerta esté bien cerrada.",
    "lock"
  ],
  [
    "The Desktop View",
    "Cambiar el fondo de pantalla de tu computadora.",
    "desktop"
  ],
  [
    "Office Safety Rules",
    "Ubicar los extintores y salidas de emergencia.",
    "safety"
  ],
  [
    "Checking the Calendar",
    "Verificar si hay juntas agendadas hoy.",
    "calendar"
  ],
  [
    "Ordering Tea",
    "Pedir té verde en lugar de café.",
    "tea"
  ],
  [
    "A Short Email Reply",
    "Responder con un 'gracias' rápido a un correo.",
    "thanks"
  ],
  [
    "Finding the Scissors",
    "Pedir prestadas tijeras o cinta adhesiva.",
    "scissors"
  ],
  [
    "The Elevator Button",
    "Subir al quinto piso para la junta.",
    "elevator"
  ],
  [
    "Checking the Weather",
    "Ver si necesitas paraguas al salir.",
    "weather"
  ],
  [
    "A Good Presentation",
    "Felicitar a un compañero por sus diapositivas.",
    "slides"
  ],
  [
    "Simple Calculations",
    "Calcular sumas sencillas de viáticos.",
    "numbers"
  ],
  [
    "A Quick Reminder",
    "Enviar un recordatorio corto por mensaje.",
    "reminder"
  ],
  [
    "The Office Carpet",
    "Cuidar la limpieza de los pasillos.",
    "carpet"
  ],
  [
    "Asking for the Wi-Fi",
    "Pedir la clave de internet para tu teléfono.",
    "wifi"
  ],
  [
    "The Welcome Desk",
    "Registrar tu hora de llegada en la entrada.",
    "lobby"
  ],
  [
    "The Snack Machine",
    "Comprar agua en la máquina expendedora.",
    "vendor"
  ],
  [
    "An Empty Room",
    "Buscar una sala libre para una llamada de 5 minutos.",
    "quiet"
  ],
  [
    "Checking your Tasks",
    "Marcar como completada una tarea en tu lista.",
    "done"
  ],
  [
    "The Desktop Mouse",
    "Reportar que tu mouse inalámbrico no tiene pilas.",
    "mouse"
  ],
  [
    "The Office Kitchen",
    "Usar el horno de microondas para calentar tu comida.",
    "microwave"
  ],
  [
    "Confirming a Appointment",
    "Asegurar que la cita sigue en pie.",
    "appointment"
  ],
  [
    "Saying Goodbye",
    "Despedirse formalmente de tus compañeros al salir.",
    "goodbye"
  ],
  [
    "The Mail Delivery",
    "Firmar de recibido para un paquete de DHL.",
    "mail"
  ],
  [
    "Finding a Pencil",
    "Pedir prestado un lápiz con goma.",
    "pencil"
  ],
  [
    "A Simple Project Plan",
    "Hacer una lista de los pasos del proyecto.",
    "plan"
  ],
  [
    "Arriving Early",
    "La importancia de llegar 5 minutos antes.",
    "punctual"
  ],
  [
    "Office Clothes",
    "Vestir adecuadamente según la política de la empresa.",
    "dress"
  ],
  [
    "Ordering Pizza",
    "Comprar pizza para celebrar el fin de un proyecto.",
    "pizza"
  ],
  [
    "The Air Fan",
    "Prender el ventilador si hace calor.",
    "fan"
  ],
  [
    "A Hot Drink",
    "Preparar chocolate caliente en la cocina.",
    "chocolate"
  ],
  [
    "The Meeting Minutes",
    "Anotar los acuerdos tomados en la junta.",
    "minutes"
  ],
  [
    "Simple Office Decor",
    "Poner una pequeña planta en tu escritorio.",
    "plant"
  ],
  [
    "The Employee Badge",
    "Mostrar tu gafete al policía de seguridad.",
    "badge"
  ],
  [
    "The Office Calculator",
    "Hacer cuentas rápidas en tu escritorio.",
    "calculator"
  ],
  [
    "Review Milestone A2-Part 2",
    "Repaso general de la segunda parte de A2.",
    "review_a2_2"
  ],
  [
    "A2 Graduation Capstone",
    "Evaluación final del nivel A2 y graduación.",
    "graduation_a2"
  ],
  [
    "Handling a Delay",
    "Cómo avisar a un cliente que llegarás 10 minutos tarde.",
    "delay"
  ],
  [
    "Scheduling a Call",
    "Proponer dos opciones de horario para una llamada.",
    "schedule"
  ],
  [
    "Requesting a File",
    "Pedir a un colega que te envíe un documento PDF.",
    "file"
  ],
  [
    "Office Workspace Map",
    "Ubicar los cubículos de los jefes de departamento.",
    "map"
  ],
  [
    "Simple Expense Report",
    "Llenar una plantilla sencilla de gastos de viaje.",
    "expenses"
  ],
  [
    "Using the Headset",
    "Conectar tus audífonos para una llamada virtual.",
    "headset"
  ],
  [
    "The Team Chat Channel",
    "Etiqueta al escribir mensajes grupales.",
    "slack"
  ],
  [
    "Finding the Cafeteria",
    "Preguntar dónde comer fuera del edificio.",
    "restaurant"
  ],
  [
    "Introducing a Guest",
    "Presentar a un proveedor con el recepcionista.",
    "introduce"
  ],
  [
    "A Clear Explanation",
    "Explicar cómo funciona una herramienta sencilla.",
    "explain"
  ],
  [
    "Confirming a Payment",
    "Avisar que ya se realizó una transferencia.",
    "payment"
  ],
  [
    "Describing an Error",
    "Cómo reportar una pantalla azul de error en Windows.",
    "error"
  ],
  [
    "Ordering Business Cards",
    "Pedir la impresión de tus tarjetas de presentación.",
    "cards"
  ],
  [
    "Asking for Feedback",
    "Preguntar a tu supervisor si le gustó tu reporte.",
    "ask"
  ],
  [
    "The Office Fridge Rules",
    "Mantener la limpieza del refrigerador común.",
    "fridge"
  ],
  [
    "Making a Quick Draft",
    "Redactar las ideas principales de una carta.",
    "draft"
  ],
  [
    "The Reception Lobby",
    "Esperar pacientemente a que bajen por ti.",
    "lobby"
  ],
  [
    "A Polite Decline",
    "Rechazar una invitación a cenar de forma cortés.",
    "decline"
  ],
  [
    "The Company Dress Code",
    "Diferencia entre ropa formal y casual de negocios.",
    "outfit"
  ],
  [
    "IT Helpdesk Call",
    "Pedir soporte por teléfono para tu cuenta.",
    "helpdesk"
  ],
  [
    "Office Desk Sharing",
    "Reglas sencillas de escritorios compartidos (hot-desking).",
    "desk"
  ],
  [
    "A Good Collaboration",
    "Agradecer la ayuda en una tarea pesada.",
    "thanks"
  ],
  [
    "Finding the Stairs",
    "Ubicar las escaleras de servicio y emergencia.",
    "stairs"
  ],
  [
    "A Clean Cup",
    "Lavar tu taza de café al terminar tu turno.",
    "clean"
  ],
  [
    "Confirming a Room",
    "Verificar si la sala de juntas está libre.",
    "room"
  ],
  [
    "Saying Hello in Teams",
    "Frases de apertura en chats corporativos.",
    "hello"
  ],
  [
    "The Mail Delivery Status",
    "Rastrear un paquete enviado por mensajería.",
    "tracking"
  ],
  [
    "Asking for a Pencil",
    "Pedir prestada papelería básica en la oficina.",
    "stationery"
  ],
  [
    "Simple Tasks Board",
    "Mover tarjetas de tareas en un tablero Trello.",
    "kanban"
  ],
  [
    "Punctual Meeting Start",
    "Iniciar la junta a la hora exacta acordada.",
    "start"
  ],
  [
    "Ordering Lunch Online",
    "Usar apps de comida para comer con el equipo.",
    "app"
  ],
  [
    "The Office Chair Height",
    "Ajustar la ergonomía de tu silla de trabajo.",
    "seat"
  ],
  [
    "The Desk Organizer",
    "Mantener tus plumas y clips ordenados.",
    "organizer"
  ],
  [
    "A Great Presentation",
    "Felicitaciones de oficina a un orador.",
    "congrats"
  ],
  [
    "A Hot Office Day",
    "Ajustar el termostato del aire acondicionado.",
    "climate"
  ],
  [
    "Leaving the Office Early",
    "Avisar que saldrás temprano por un compromiso.",
    "leave"
  ],
  [
    "The Parking Permit Card",
    "Cómo solicitar la tarjeta de acceso de auto.",
    "parking"
  ],
  [
    "My Office Laptop",
    "Describir el desempaque y encendido de tu laptop.",
    "laptop"
  ],
  [
    "Using the Calculator",
    "Sumar facturas de gastos menores.",
    "accounting"
  ],
  [
    "The Safe Evacuation Plan",
    "Identificar las zonas de seguridad sísmica.",
    "plan"
  ],
  [
    "Review Milestone A2-Part 3",
    "Repaso general de la tercera parte de A2.",
    "review_a2_3"
  ],
  [
    "The Office Microwave",
    "Reglas de limpieza e higiene al calentar comida.",
    "microwave"
  ],
  [
    "A Quick Reminder Email",
    "Enviar un correo corto de seguimiento.",
    "followup"
  ],
  [
    "Office Simple Decoration",
    "Elegir fotos familiares para tu escritorio.",
    "family"
  ],
  [
    "Checking the Calendar Dates",
    "Verificar las semanas del año laboral.",
    "weeks"
  ],
  [
    "Ordering Office Tea",
    "Pedir té de manzanilla o limón en el descanso.",
    "tea"
  ],
  [
    "Finding the Scissors",
    "Buscar herramientas de corte en la papelería.",
    "scissors"
  ],
  [
    "The Office Elevator Floor",
    "Ubicar las oficinas de recursos humanos.",
    "floor"
  ],
  [
    "Checking the Forecast",
    "Ver si lloverá para no mojar tus reportes.",
    "weather"
  ],
  [
    "A Polite Conversation",
    "Romper el hielo de forma cortés en el elevador.",
    "icebreaker"
  ],
  [
    "Simple Math Operations",
    "Calcular el total de una factura con impuestos.",
    "tax"
  ],
  [
    "A Quick Note Draft",
    "Apuntar el número telefónico de un cliente.",
    "number"
  ],
  [
    "The Office Carpet Clean",
    "Reportar si se derrama café en el pasillo.",
    "clean"
  ],
  [
    "Asking for the Wi-Fi Password",
    "Conectar a la red de invitados de la oficina.",
    "wifi"
  ],
  [
    "The Welcome Reception Sign",
    "Leer el letrero de bienvenida a las visitas.",
    "welcome"
  ],
  [
    "The Snack Vending Machine",
    "Comprar unas galletas en la tarde.",
    "snack"
  ],
  [
    "An Empty Meeting Room",
    "Ver si una sala chica está libre para zoom.",
    "room"
  ],
  [
    "Checking Completed Tasks",
    "Marcar como listos tus pendientes semanales.",
    "tasks"
  ],
  [
    "The Desktop Mouse Batteries",
    "Pedir baterías nuevas al área de soporte.",
    "support"
  ],
  [
    "The Office Kitchen Sink",
    "Mantener limpio el fregadero de la cocina.",
    "sink"
  ],
  [
    "Confirming a Time Slot",
    "Preguntar si una hora le queda cómoda al cliente.",
    "timeslot"
  ],
  [
    "Saying Goodbye to the Team",
    "Despedirse amablemente de los colegas.",
    "goodbye"
  ],
  [
    "The Mail Package Received",
    "Confirmar la entrega de un paquete en la oficina.",
    "delivery"
  ],
  [
    "Finding a Black Pen",
    "Pedir un bolígrafo de tinta negra para firmar.",
    "pen"
  ],
  [
    "A Simple Tasks Outline",
    "Hacer un cronograma muy sencillo de actividades.",
    "outline"
  ],
  [
    "Being Punctual in Calls",
    "Importancia de conectarse a tiempo a las llamadas.",
    "calls"
  ],
  [
    "The Office Suit Outfit",
    "Días de vestimenta casual y formal corporativa.",
    "outfit"
  ],
  [
    "Ordering Pizza for Success",
    "Festejar la meta mensual con pizza en la oficina.",
    "pizza"
  ],
  [
    "The Air Fan Settings",
    "Ajustar la velocidad del ventilador de la oficina.",
    "air"
  ],
  [
    "A Warm Hot Chocolate",
    "Preparar chocolate en los días de invierno.",
    "drink"
  ],
  [
    "The Meeting Action Items",
    "Anotar quién hará cada tarea pendiente.",
    "actionable"
  ],
  [
    "A Green Desk Plant",
    "Los beneficios de tener plantas en tu cubículo.",
    "green"
  ],
  [
    "The Secure Access Badge",
    "El uso del gafete de identificación.",
    "badge"
  ],
  [
    "The Office Math Calculator",
    "Hacer cuentas de presupuestos sencillos.",
    "calculator"
  ],
  [
    "Finding the Fire Extinguisher",
    "Ubicar el extintor más cercano de tu mesa.",
    "extinguisher"
  ],
  [
    "A Polite Reminder Note",
    "Dejar una nota recordatoria sobre una junta.",
    "note"
  ],
  [
    "The Office Carpet Cleanliness",
    "La importancia de cuidar las áreas comunes.",
    "decor"
  ],
  [
    "Asking for a Guest Pass",
    "Pedir pase de estacionamiento para tu cliente.",
    "pass"
  ],
  [
    "The Snack Machine Operation",
    "Cómo pagar con tarjeta en la expendedora.",
    "payment"
  ],
  [
    "A Quiet Work Corner",
    "Buscar un rincón libre para concentrarte mejor.",
    "quiet"
  ],
  [
    "Checking your Agenda Items",
    "Revisar los puntos a tratar hoy en tu lista.",
    "list"
  ],
  [
    "The Desktop Screen Flickering",
    "Pedir revisión técnica de tu monitor de oficina.",
    "monitor"
  ],
  [
    "The Kitchen Microwave Clean",
    "Reglas sencillas de higiene con el microondas.",
    "hygiene"
  ],
  [
    "A Quick Call Confirmation",
    "Asegurar que la llamada de 10 minutos sigue en pie.",
    "confirm"
  ],
  [
    "Saying Hello to Co-workers",
    "Frases cordiales para iniciar la jornada laboral.",
    "hello"
  ],
  [
    "The Mail Courier Tracking",
    "Revisar el estatus de un paquete enviado.",
    "courier"
  ],
  [
    "Finding a Red Marker",
    "Pedir un marcador rojo para diagramas.",
    "stationery"
  ],
  [
    "A Simple Tasks Checklist",
    "Hacer una lista de pendientes en tu libreta.",
    "checklist"
  ],
  [
    "Being Early in Virtual Calls",
    "Conectarse un minuto antes a la sala de zoom.",
    "zoom"
  ],
  [
    "The Casual Dress Code",
    "Qué vestir en los viernes de 'Casual Friday'.",
    "casual"
  ],
  [
    "Ordering Lunch Delivery",
    "Coordinar una orden grupal de ensaladas.",
    "delivery"
  ],
  [
    "The Office Seat Cushion",
    "Mejorar la comodidad física de tu silla.",
    "seat"
  ],
  [
    "The Desk Accessories Box",
    "Guardar tus clips y ligas de oficina.",
    "box"
  ],
  [
    "A Great Speech Congrats",
    "Felicitar a un compañero tras su oratoria.",
    "praise"
  ],
  [
    "A Hot Office Climate",
    "Avisar que el aire acondicionado está fallando.",
    "hvac"
  ],
  [
    "Leaving Early for Health",
    "Pedir permiso de salida para ir al dentista.",
    "health"
  ],
  [
    "The Secure Access Gate",
    "Pasar el gafete en los torniquetes de entrada.",
    "gate"
  ],
  [
    "The Office Math Sheet",
    "Sumar cifras de gastos de oficina sencillas.",
    "sheet"
  ],
  [
    "Review Milestone A2-Part 4",
    "Repaso general final de la segunda mitad de A2.",
    "review_a2_4"
  ],
  [
    "A2 Graduation Capstone Elite",
    "Examen de graduación del nivel A2 y paso a B1.",
    "graduation_a2_elite"
  ]
];

const TEMAS_B_DATA: string[][] = [
  [
    "Leading a Team Sync",
    "Cómo estructurar juntas operativas semanales.",
    "moderator"
  ],
  [
    "Negotiation Skills 101",
    "Conceptos básicos para cerrar acuerdos.",
    "offer"
  ],
  [
    "Formal Email Writing",
    "Uso de conectores lógicos profesionales.",
    "formal"
  ],
  [
    "Strategic Scheduling",
    "Negociar horarios de juntas globales.",
    "timezone"
  ],
  [
    "Project Milestones",
    "Definición y seguimiento de entregables.",
    "milestone"
  ],
  [
    "Giving Feedback",
    "Metodologías de feedback constructivo.",
    "feedback"
  ],
  [
    "Describing Data Trends",
    "Comparación de gráficos y estadísticas.",
    "increase"
  ],
  [
    "Handling Client Objections",
    "Fórmulas de diplomacia ejecutiva.",
    "client"
  ],
  [
    "Job Interviews",
    "Responder preguntas de comportamiento laboral.",
    "experience"
  ],
  [
    "Business Trip Logistics",
    "Coordinación avanzada de itinerarios.",
    "flight"
  ],
  [
    "Marketing Strategy",
    "Estudio de las 4Ps del marketing.",
    "strategy"
  ],
  [
    "Budget Planning",
    "Estructuración de presupuestos anuales.",
    "budget"
  ],
  [
    "Tech Support Mastery",
    "Solución guiada de incidentes de IT.",
    "reboot"
  ],
  [
    "Corporate Values",
    "Definición de visión, misión y ética corporativa.",
    "integrity"
  ],
  [
    "Phone Etiquette",
    "Manejar transferencias y llamadas complejas.",
    "transfer"
  ],
  [
    "Apologizing Professionally",
    "Redacción de disculpas formales ante fallos.",
    "apologize"
  ],
  [
    "Conflict Resolution",
    "Herramientas de mediación y empatía corporativa.",
    "conflict"
  ],
  [
    "Strategic Outsourcing",
    "Evaluación de proveedores externos.",
    "vendor"
  ],
  [
    "Product Launch",
    "Estrategia Go-to-Market.",
    "launch"
  ],
  [
    "Supply Chain Basics",
    "Logística y flujo de mercancías.",
    "inventory"
  ],
  [
    "Customer Satisfaction",
    "Métricas NPS y análisis de reseñas.",
    "satisfaction"
  ],
  [
    "Time Management",
    "Priorización de tareas urgentes vs importantes.",
    "prioritize"
  ],
  [
    "Strategic Benchmarking",
    "Comparar rendimientos contra competidores.",
    "benchmark"
  ],
  [
    "Contract Negotiations",
    "Revisión de términos clave en contratos.",
    "contract"
  ],
  [
    "Risk Assessment",
    "Identificar amenazas de operación básicas.",
    "risk"
  ],
  [
    "Equity & Shares",
    "Introducción al financiamiento corporativo.",
    "shares"
  ],
  [
    "Virtual Meetings",
    "Comandos verbales para Zoom/Teams.",
    "mute"
  ],
  [
    "Professional Networking",
    "Discursos de elevador y conexiones en LinkedIn.",
    "networking"
  ],
  [
    "Market Research",
    "Análisis DAFO/SWOT en inglés.",
    "research"
  ],
  [
    "Talent Acquisition",
    "Políticas de reclutamiento y onboarding.",
    "hiring"
  ],
  [
    "Sales Pitch Mastery",
    "Técnicas de venta directa y persuasión.",
    "pitch"
  ],
  [
    "Office Ergonomics",
    "Salud ocupacional y productividad.",
    "posture"
  ],
  [
    "Review Milestone B",
    "Evaluación de competencias gerenciales del Nivel B.",
    "progress"
  ],
  [
    "Project Milestone Sync",
    "Definición y seguimiento de entregables específicos.",
    "schedules"
  ],
  [
    "Constructive Feedback",
    "Metodologías de feedback para el desarrollo del equipo.",
    "constructive"
  ],
  [
    "Data Interpretation",
    "Análisis de gráficos de barras y tendencias.",
    "trends"
  ],
  [
    "Client Objections",
    "Manejo de objeciones comerciales con tacto profesional.",
    "objections"
  ],
  [
    "Executive Scheduling",
    "Negociación de agendas y zonas horarias en juntas.",
    "schedulezone"
  ],
  [
    "Action Items",
    "Asignación clara de tareas pendientes tras una reunión.",
    "actionable"
  ],
  [
    "Status Update",
    "Presentar avances en el desarrollo de un proyecto.",
    "update"
  ],
  [
    "Product Demo",
    "Presentar las características y beneficios de un software.",
    "demonstrate"
  ],
  [
    "Customer Care",
    "Políticas de servicio al cliente y resolución de quejas.",
    "support"
  ],
  [
    "Service Level Agreement",
    "Introducción a los contratos de nivel de servicio SLA.",
    "standards"
  ],
  [
    "Inventory Auditing",
    "Control periódico de stock y materias primas.",
    "stock"
  ],
  [
    "Market Analysis",
    "Estudiar la competencia y demanda de un producto.",
    "market"
  ],
  [
    "Brand Strategy",
    "Desarrollo de identidad y posicionamiento de marca.",
    "branding"
  ],
  [
    "Sales Pipeline",
    "Etapas de conversión de leads en clientes reales.",
    "pipeline"
  ],
  [
    "Lead Generation",
    "Estrategias para atraer clientes potenciales.",
    "prospect"
  ],
  [
    "Operational Efficiency",
    "Reducción de cuellos de botella en la producción.",
    "efficiency"
  ],
  [
    "Capacity Planning",
    "Estimación de recursos y mano de obra necesaria.",
    "capacity"
  ],
  [
    "Corporate Ethics",
    "Políticas internas anticorrupción y de transparencia.",
    "ethical"
  ],
  [
    "Sustainable Office",
    "Iniciativas para reducir la huella de carbono laboral.",
    "green"
  ],
  [
    "Safety Protocols",
    "Normas de seguridad ocupacional en la planta.",
    "safety"
  ],
  [
    "Stress Management",
    "Técnicas de bienestar corporativo y productividad.",
    "wellness"
  ],
  [
    "Creative Brainstorm",
    "Generación colectiva de ideas innovadoras.",
    "ideation"
  ],
  [
    "Task Delegation",
    "Cómo asignar responsabilidades según habilidades.",
    "delegate"
  ],
  [
    "Goal Alignment",
    "Sincronizar metas individuales con las corporativas.",
    "alignment"
  ],
  [
    "Project Budget",
    "Estructurar costos y gastos de una campaña.",
    "costs"
  ],
  [
    "Cost Allocation",
    "Distribución de gastos entre diferentes áreas.",
    "expenses"
  ],
  [
    "Revenue Streams",
    "Identificar las fuentes principales de ingresos.",
    "income"
  ],
  [
    "Pricing Model",
    "Estrategias de precios según la demanda del mercado.",
    "pricing"
  ],
  [
    "Launch Timeline",
    "Cronograma estratégico para un nuevo producto.",
    "timelines"
  ],
  [
    "Outsourcing Risks",
    "Ventajas y riesgos de contratar servicios externos.",
    "outsourcer"
  ],
  [
    "Employee Attrition",
    "Análisis de rotación de personal y retención.",
    "turnover"
  ],
  [
    "Onboarding Guide",
    "Integración efectiva de nuevos talentos al equipo.",
    "onboard"
  ],
  [
    "Skills Matrix",
    "Evaluación de competencias dentro de un departamento.",
    "skills"
  ],
  [
    "Corporate Culture",
    "Valores y hábitos de convivencia en la organización.",
    "culture"
  ],
  [
    "Mentorship Program",
    "Guía y desarrollo de profesionales junior.",
    "mentor"
  ],
  [
    "Conflict Mediation",
    "Resolución diplomática de tensiones internas.",
    "mediation"
  ],
  [
    "Agile Framework",
    "Introducción a la metodología Scrum en proyectos.",
    "scrum"
  ],
  [
    "Sprint Planning",
    "Juntas de planeación de tareas a corto plazo.",
    "sprint"
  ],
  [
    "Daily Standup",
    "Reuniones cortas diarias para actualizar avances.",
    "standup"
  ],
  [
    "Performance Review",
    "Evaluación de KPIs y cumplimiento de objetivos.",
    "appraisal"
  ],
  [
    "Career Pathing",
    "Estructuración de planes de crecimiento interno.",
    "promotion"
  ],
  [
    "Remote Collaboration",
    "Herramientas y etiqueta para el trabajo en casa.",
    "remote"
  ],
  [
    "Virtual Tools",
    "Uso eficiente de plataformas de videoconferencia.",
    "zoom"
  ],
  [
    "Email Netiquette",
    "Reglas no escritas de la correspondencia formal.",
    "etiquette"
  ],
  [
    "Pitch Deck Basics",
    "Estructura de diapositivas para convencer inversores.",
    "deck"
  ],
  [
    "Elevator Speech",
    "Presentación de tu proyecto en menos de un minuto.",
    "concise"
  ],
  [
    "Networking Events",
    "Cómo romper el hielo y construir contactos valiosos.",
    "contacts"
  ],
  [
    "Business Cards",
    "Intercambio de datos e información de contacto.",
    "card"
  ],
  [
    "LinkedIn Branding",
    "Optimización del perfil profesional en redes.",
    "profile"
  ],
  [
    "Survey Analysis",
    "Diseño e interpretación de encuestas de satisfacción.",
    "survey"
  ],
  [
    "NPS Score",
    "Medición de lealtad de clientes mediante Net Promoter Score.",
    "promoter"
  ],
  [
    "Customer Persona",
    "Perfil representativo del cliente ideal.",
    "persona"
  ],
  [
    "User Experience",
    "Introducción al diseño centrado en el usuario.",
    "ux"
  ],
  [
    "Quality Control",
    "Normas básicas de inspección y estándares ISO.",
    "quality"
  ],
  [
    "Risk Mitigation",
    "Estrategias sencillas para evitar pérdidas en proyectos.",
    "mitigate"
  ],
  [
    "Data Backup",
    "Políticas de resguardo de información crítica.",
    "backup"
  ],
  [
    "IT Ticketing",
    "Reportar y dar seguimiento a fallas del sistema.",
    "ticketcode"
  ],
  [
    "Software Update",
    "Programación de mantenimiento informático.",
    "patch"
  ],
  [
    "Server Migration",
    "Traslado seguro de bases de datos locales.",
    "database"
  ],
  [
    "Office Ergonomics Professional",
    "Diseño del espacio para evitar lesiones físicas.",
    "ergonomics"
  ],
  [
    "Facility Management",
    "Mantenimiento y servicios del edificio de oficinas.",
    "maintenance"
  ],
  [
    "Workplace Safety",
    "Prevención de riesgos laborales en el día a día.",
    "prevention"
  ],
  [
    "Travel Expenses",
    "Comprobación y reembolso de viáticos de viaje.",
    "reimbursement"
  ],
  [
    "Itinerary Planning",
    "Coordinación detallada de vuelos y hospedaje.",
    "itinerary"
  ],
  [
    "Conference Booking",
    "Reservación de stands en eventos internacionales.",
    "booth"
  ],
  [
    "Team Integration",
    "Planificación de dinámicas y eventos para fortalecer al equipo.",
    "teambuilding"
  ],
  [
    "Review Milestone B2",
    "Evaluación de competencias operativas y de gestión.",
    "assessment"
  ]
];

const TEMAS_C_DATA: string[][] = [
  [
    "Global Market Analysis",
    "Evaluación macroeconómica y geopolítica de mercados.",
    "macroeconomic"
  ],
  [
    "Crisis Management",
    "Comunicación ante desastres de marca y relaciones públicas.",
    "crisis"
  ],
  [
    "Financial Results Reporting",
    "EBITDA, balances generales y reportes de dividendos.",
    "ebitda"
  ],
  [
    "Mergers & Acquisitions",
    "Fusiones de corporativos y debida diligencia.",
    "merger"
  ],
  [
    "Public Speaking Mastery",
    "Tácticas de retórica y persuasión ante audiencias masivas.",
    "rhetoric"
  ],
  [
    "Nuanced Negotiation",
    "Negociar concesiones difíciles bajo presión.",
    "concession"
  ],
  [
    "Legal Contracts Drafting",
    "Comprensión fina de cláusulas penales e indemnizaciones.",
    "indemnity"
  ],
  [
    "ESG & Corporate Sustainability",
    "Gobernanza corporativa, huella de carbono y RSE.",
    "sustainability"
  ],
  [
    "Corporate Strategy & Pivot",
    "Reestructuración estratégica e innovación abierta.",
    "pivot"
  ],
  [
    "IPO & Exit Strategies",
    "Salir a bolsa o estructurar adquisiciones hostiles.",
    "ipo"
  ],
  [
    "Leadership Philosophy",
    "Modelos de liderazgo exponencial y mentoría.",
    "leadership"
  ],
  [
    "Change Management",
    "Gestionar transiciones organizacionales globales.",
    "transition"
  ],
  [
    "Investor Relations",
    "Cómo dar discursos convincentes ante accionistas VIP.",
    "shareholders"
  ],
  [
    "Corporate Governance",
    "Políticas anticorrupción y cumplimiento normativo.",
    "compliance"
  ],
  [
    "Succession Planning",
    "Elegir líderes sucesores en mesas directivas.",
    "successor"
  ],
  [
    "AI & Tech Disruption",
    "Impacto de IA generativa en la cadena de valor.",
    "technology"
  ],
  [
    "Fintech & Blockchain",
    "Descentralización financiera y criptoactivos en tesorería.",
    "fintech"
  ],
  [
    "Biotech Innovations",
    "Desarrollo farmacéutico y patentes científicas.",
    "patents"
  ],
  [
    "Green Energy Transition",
    "Migrar operaciones corporativas a fuentes limpias.",
    "renewable"
  ],
  [
    "Supply Chain Resilience",
    "Asegurar la cadena logística contra eventos de fuerza mayor.",
    "resilience"
  ],
  [
    "Luxury Brand Management",
    "Mercadotecnia de alta gama y valor percibido.",
    "luxury"
  ],
  [
    "Real Estate Investment",
    "Fideicomisos y portafolios de bienes raíces.",
    "reit"
  ],
  [
    "Venture Capital Pitching",
    "Levantar rondas de inversión Serie A/B.",
    "venture"
  ],
  [
    "Cybersecurity Protocols",
    "Políticas corporativas contra ataques de ransomware.",
    "ransomware"
  ],
  [
    "Strategic Alliances",
    "Crear joint ventures estratégicos.",
    "alliance"
  ],
  [
    "Intellectual Property",
    "Litigios marcarios y registros de derechos de autor.",
    "trademark"
  ],
  [
    "Executive Ghostwriting",
    "Redactar discursos para directores ejecutivos.",
    "ghostwriting"
  ],
  [
    "Diplomatic Communication",
    "Mitigar hostilidades y manejar preguntas incómodas.",
    "diplomatic"
  ],
  [
    "The Power of Silence",
    "Uso estratégico de pausas en alta negociación.",
    "silence"
  ],
  [
    "Diversity & Inclusion Strategy",
    "Políticas corporativas de equidad y pertenencia.",
    "inclusion"
  ],
  [
    "E-commerce Scaling",
    "Logística transfronteriza y marketing automatizado.",
    "ecommerce"
  ],
  [
    "Behavioral Economics",
    "Cómo influyen los sesgos cognitivos en el consumo.",
    "behavioral"
  ],
  [
    "Milestone Capstone C",
    "Evaluación de competencias directivas globales.",
    "capstone"
  ],
  [
    "Corporate Restructuring",
    "Rediseño organizacional para mejorar rentabilidad.",
    "restructuring"
  ],
  [
    "Regulatory Compliance",
    "Normas estrictas de cumplimiento legal y ambiental.",
    "regulatory"
  ],
  [
    "Antitrust Regulations",
    "Leyes de competencia y prevención de monopolios.",
    "antitrust"
  ],
  [
    "Litigation Management",
    "Gestión de disputas legales y demandas marcarias.",
    "litigation"
  ],
  [
    "Patent Protection",
    "Registro de patentes y defensa de propiedad intelectual.",
    "patent"
  ],
  [
    "Trademark Disputes",
    "Resolución de conflictos de marcas registradas.",
    "disputes"
  ],
  [
    "Board of Directors",
    "Dinámica y responsabilidades de la junta directiva.",
    "board"
  ],
  [
    "Shareholder Activism",
    "Relación con accionistas que presionan por cambios.",
    "shareholder"
  ],
  [
    "Executive Compensation",
    "Estructuración de bonos y opciones sobre acciones.",
    "remuneration"
  ],
  [
    "IPO Roadshow",
    "Presentación ante inversionistas previo a salir a bolsa.",
    "roadshow"
  ],
  [
    "Exit Strategy",
    "Vías de salida: adquisiciones, fusiones o liquidación.",
    "exit"
  ],
  [
    "Hostile Takeover",
    "Estrategias de defensa ante compras hostiles de acciones.",
    "takeover"
  ],
  [
    "Venture Capital Rounds",
    "Levantamiento de capital de riesgo Serie A y B.",
    "funding"
  ],
  [
    "Private Equity",
    "Inversión institucional en empresas de alto potencial.",
    "equity"
  ],
  [
    "Due Diligence Audit",
    "Auditoría exhaustiva previa a la adquisición de activos.",
    "diligence"
  ],
  [
    "Merger Synergies",
    "Estimación de ahorros operativos tras una fusión.",
    "synergies"
  ],
  [
    "Strategic Alliance Setup",
    "Acuerdos de cooperación conjunta entre corporativos.",
    "strategicalliance"
  ],
  [
    "Joint Venture Setup",
    "Creación de una nueva entidad compartida.",
    "jointventure"
  ],
  [
    "Cross-Border M&A",
    "Fusiones transfronterizas y barreras regulatorias.",
    "crossborder"
  ],
  [
    "Carbon Footprint",
    "Estrategias para alcanzar la neutralidad de carbono.",
    "decarbonization"
  ],
  [
    "Social Responsibility",
    "Programas de impacto social y filantropía.",
    "philanthropy"
  ],
  [
    "Crisis Communication",
    "Estrategias de relaciones públicas ante escándalos de marca.",
    "pr"
  ],
  [
    "Reputation Management",
    "Medición y protección del valor de la marca.",
    "reputation"
  ],
  [
    "Media Training",
    "Preparación de directivos para interviews de prensa.",
    "pressinterview"
  ],
  [
    "Public Speaking Rhetoric",
    "Tácticas avanzadas de oratoria y persuasión de masas.",
    "oratorical"
  ],
  [
    "Keynote Address",
    "Discursos magistrales en convenciones globales.",
    "keynote"
  ],
  [
    "Fiduciary Duty",
    "Responsabilidad legal y financiera ante los inversores.",
    "fiduciary"
  ],
  [
    "Capital Allocation",
    "Decidir la reinversión de utilidades en la empresa.",
    "capitalallocation"
  ],
  [
    "Treasury Management",
    "Control de liquidez, divisas y flujo de caja global.",
    "treasury"
  ],
  [
    "Hedging Strategies",
    "Uso de derivados para protegerse contra fluctuaciones.",
    "hedging"
  ],
  [
    "Asset Valuation",
    "Modelos matemáticos para calcular el precio de activos.",
    "valuation"
  ],
  [
    "Dividend Policy",
    "Decidir el reparto de utilidades a los accionistas.",
    "dividend"
  ],
  [
    "Debt Restructuring",
    "Negociar nuevos plazos de pago con bancos acreedores.",
    "debt"
  ],
  [
    "Global Supply Chain",
    "Asegurar el abasto internacional contra contingencias.",
    "globalsupply"
  ],
  [
    "Logistics Resilience",
    "Resiliencia ante cuellos de botella en puertos globales.",
    "portresilience"
  ],
  [
    "Outsourcing Strategy",
    "Decisión estratégica de fabricar o externalizar.",
    "offshoring"
  ],
  [
    "Geopolitical Strategy",
    "Adaptar operaciones ante guerras comerciales y aranceles.",
    "geopolitics"
  ],
  [
    "Market Disruption",
    "Innovaciones tecnológicas que cambian las reglas del juego.",
    "disruption"
  ],
  [
    "AI Integration",
    "Automatización y adopción de IA generativa en la empresa.",
    "automation"
  ],
  [
    "Data Privacy Laws",
    "Cumplimiento de regulaciones estrictas como GDPR.",
    "privacy"
  ],
  [
    "Intellectual Capital",
    "Retener talento clave tras reestructuraciones.",
    "intellectual"
  ],
  [
    "Cultural Alignment",
    "Fusionar culturas corporativas de distintos países.",
    "culturalalign"
  ],
  [
    "Brand Valuation",
    "Estimar el valor monetario intangible de una marca.",
    "brandvalue"
  ],
  [
    "High-End Marketing",
    "Estrategias de posicionamiento en mercados de lujo.",
    "premium"
  ],
  [
    "Franchise Scaling",
    "Modelos de expansión a través de franquicias globales.",
    "franchise"
  ],
  [
    "Cross-Border Logistics",
    "Aduanas, aranceles y envíos transfronterizos.",
    "tariffs"
  ],
  [
    "Behavioral Heuristics",
    "Cómo influyen los sesgos cognitivos en el consumo.",
    "heuristics"
  ],
  [
    "Pricing Inelasticity",
    "Estudiar la sensibilidad del precio en el cliente.",
    "elasticity"
  ],
  [
    "Customer Lifetime Value",
    "Optimización del valor a largo plazo de los clientes.",
    "clv"
  ],
  [
    "Acquisition Cost",
    "Métricas del costo de adquisición de clientes (CAC).",
    "acquisition"
  ],
  [
    "Business Intelligence",
    "Uso estratégico de Big Data para toma de decisiones.",
    "analytics"
  ],
  [
    "Digital Transformation",
    "Migrar sistemas tradicionales a arquitecturas cloud.",
    "cloud"
  ],
  [
    "Venture Studio Setup",
    "Creación de incubadoras internas de startups corporativas.",
    "incubator"
  ],
  [
    "Shareholder Value Optimization",
    "Maximización de la rentabilidad a largo plazo para inversores.",
    "profitability"
  ],
  [
    "Corporate Restructuring Strategy",
    "Planificación de escisiones y reorganización corporativa.",
    "divestiture"
  ],
  [
    "Global Expansion Risk",
    "Evaluación de riesgos al ingresar a nuevos mercados soberanos.",
    "sovereign"
  ],
  [
    "Regulatory Arbitrage",
    "Aprovechamiento estratégico de diferencias regulatorias globales.",
    "arbitrage"
  ],
  [
    "Strategic Succession Planning",
    "Planificación sistemática para la transición del liderazgo ejecutivo.",
    "nomination"
  ],
  [
    "Sustainable Debt Financing",
    "Emisión de bonos verdes y financiamiento de proyectos ecológicos.",
    "greenbonds"
  ],
  [
    "High-Stakes Mediation",
    "Mediación diplomática y arbitraje en disputas comerciales.",
    "arbitration"
  ],
  [
    "Venture Capital Exits",
    "Estrategias de salida y liquidación para inversiones de capital.",
    "liquidation"
  ],
  [
    "Enterprise Risk Architecture",
    "Diseño de marcos integrales de gestión de riesgos corporativos.",
    "enterprise"
  ],
  [
    "Cross-Cultural M&A Integration",
    "Integración posterior a la fusión de equipos globales diversos.",
    "multicultural"
  ],
  [
    "Technology Transfer Agreements",
    "Acuerdos de licenciamiento y transferencia de tecnología patentada.",
    "licensing"
  ],
  [
    "Public-Private Partnerships",
    "Estructuración de contratos de concesión con entidades gubernamentales.",
    "partnership"
  ],
  [
    "Ethical Governance Oversight",
    "Supervisión de comités de auditoría y ética en la junta directiva.",
    "oversight"
  ],
  [
    "Milestone Capstone Executive",
    "Evaluación de competencias directivas de alta gerencia.",
    "executive"
  ]
];

// Generar lecciones de forma dinámica con tipado seguro para lecciones
const buildLessons = (prefix: string, rawData: string[][]): LessonNode[] => {
  const lessons: LessonNode[] = [];
  for (let idx = 0; idx < rawData.length; idx++) {
    const rawIndex = idx % rawData.length;
    const item = rawData[rawIndex];
    const num = idx + 1;
    const id = `${prefix}-${num}`;

    // Alternar tipos de ejercicio
    const types: ExerciseType[] = ['lecture', 'grammar', 'chat', 'listening'];
    const type = types[idx % types.length];

    // Posición para diseño en zigzag serpentine
    const positions: ('left' | 'center' | 'right')[] = ['center', 'left', 'center', 'right'];
    const position = positions[idx % positions.length];

    const title = item[0];

    lessons.push({
      id,
      title: title,
      description: item[1],
      type,
      locked: !(prefix === 'a1' && num === 1), // Desbloqueada únicamente a1-1 por defecto
      completed: false,
      stars: 0,
      position,
      aiPrompt: `Roleplay: Discuss the topic of '${title}' using the key terminology related to '${item[2]}'.`
    });
  }
  return lessons;
}

const makeCertNode = (id: string, levelLabel: string): LessonNode => ({
  id,
  title: `Examen de Certificación · ${levelLabel}`,
  description: `Evaluación cronometrada de 20 minutos para obtener el certificado oficial de ${levelLabel}.`,
  type: 'grammar',
  locked: true,
  completed: false,
  stars: 0,
  position: 'center',
  aiPrompt: `Certification Exam (${levelLabel}): Timed 20-minute comprehensive assessment.`,
});

const ALL_EN_A1_LESSONS = buildLessons('a1', TEMAS_A_DATA);

export const CURRICULUM: LevelSection[] = [
  {
    id: 'EN-BASICS',
    title: 'Nivel 0: Primeros Pasos',
    description: 'Empieza desde cero: saludos, pronombres, verbo To Be, números, horas, direcciones y frases diarias.',
    color: 'emerald',
    lessons: [...ALL_EN_A1_LESSONS.slice(0, 10), makeCertNode('a1-cert-basics', 'Primeros Pasos')]
  },
  {
    id: 'A1',
    title: 'Nivel A1: Beginner Foundations',
    description: 'Establece los cimientos indispensables del inglés y sobrevive en entornos de oficina.',
    color: 'emerald',
    lessons: [...ALL_EN_A1_LESSONS.slice(10), makeCertNode('a1-cert', 'Nivel A1')]
  },
  {
    id: 'A2',
    title: 'Nivel A2: Operations & Survival',
    description: 'Domina tareas cotidianas y operativas en inglés de negocios.',
    color: 'emerald',
    lessons: [...buildLessons('a2', TEMAS_A2_DATA), makeCertNode('a2-cert', 'Nivel A2')]
  },
  {
    id: 'B1',
    title: 'Nivel B1: Professional Management',
    description: 'Comunícate con soltura, redacta correos formales y lidera juntas con precisión.',
    color: 'blue',
    lessons: [...buildLessons('b1', TEMAS_B_DATA), makeCertNode('b1-cert', 'Nivel B1')]
  },
  {
    id: 'B2',
    title: 'Nivel B2: Executive Operations',
    description: 'Domina la agilidad operativa, gestión de proyectos y retroalimentación de equipos.',
    color: 'blue',
    lessons: [...buildLessons('b2', TEMAS_B_DATA), makeCertNode('b2-cert', 'Nivel B2')]
  },
  {
    id: 'C1',
    title: 'Nivel C1: Strategic Leadership',
    description: 'Domina negociaciones de alto nivel, fusiones y discursos ante mesas directivas.',
    color: 'orange',
    lessons: [...buildLessons('c1', TEMAS_C_DATA), makeCertNode('c1-cert', 'Nivel C1')]
  },
  {
    id: 'C2',
    title: 'Nivel C2: Global Geopolitics & Strategy',
    description: 'Lidera la toma de decisiones corporativas globales con total naturalidad y retórica fina.',
    color: 'orange',
    lessons: [...buildLessons('c2', TEMAS_C_DATA), makeCertNode('c2-cert', 'Nivel C2')]
  },
  {
    id: 'TOEIC',
    title: 'Certificación: TOEIC® Mastery',
    description: 'Preparación de alto rendimiento para el examen oficial TOEIC® de habilidades ejecutivas.',
    color: 'purple',
    lessons: [...buildLessons('toeic', TEMAS_C_DATA), makeCertNode('toeic-cert', 'TOEIC® Mastery')]
  }
];

// Helper para búsqueda rápida
export function getLessonById(id: string): LessonNode | undefined {
  const cleanId = id.toLowerCase();
  for (const section of CURRICULUM) {
    const lesson = section.lessons.find(l => l.id.toLowerCase() === cleanId);
    if (lesson) return lesson;
  }
  return undefined;
}
