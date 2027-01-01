import { LevelSection, LessonNode, ExerciseType } from './curriculum';

// --- CURRÍCULUM ARTESANAL EN CHINO MANDARÍN (125 LECCIONES PROGRESIVAS A1-C1) ---
interface ZhLessonSeed {
  id: string;
  title: string;
  description: string;
}

const buildLessons = (items: ZhLessonSeed[]): LessonNode[] => {
  const types: ExerciseType[] = ['lecture', 'grammar', 'chat', 'listening'];
  const positions: ('left' | 'center' | 'right')[] = ['center', 'left', 'center', 'right'];
  return items.map((item, idx) => ({
    id: item.id,
    title: item.title,
    description: item.description,
    type: types[idx % types.length],
    locked: item.id !== 'zh-a1-1',
    completed: false,
    stars: 0,
    position: positions[idx % positions.length],
    aiPrompt: `Roleplay: Practice Mandarin Chinese about "${item.title}" (${item.description}).`,
  }));
};

const makeZhCertNode = (id: string, levelLabel: string): LessonNode => ({
  id,
  title: `Examen de Certificación · ${levelLabel}`,
  description: `Evaluación cronometrada de 20 minutos para obtener el certificado oficial de ${levelLabel}.`,
  type: 'grammar',
  locked: true,
  completed: false,
  stars: 0,
  position: 'center',
  aiPrompt: `Mandarin Certification Exam (${levelLabel}): Timed 20-minute comprehensive assessment.`,
});

const ZH_A1_ALL = buildLessons([{"id": "zh-a1-1", "title": "El Pinyin y los Tonos", "description": "Evalúa tu comprensión de la estructura del mandarín."}, {"id": "zh-a1-2", "title": "Saludos y Cortesía", "description": "Elige la respuesta correcta en situaciones de la vida real."}, {"id": "zh-a1-3", "title": "Los Pronombres y el Verbo Ser", "description": "Evalúa tu comprensión de los pronombres y el verbo ser."}, {"id": "zh-a1-4", "title": "Números y la Negación", "description": "Demuestra tu dominio de los números y la negación."}, {"id": "zh-a1-5", "title": "Las Preguntas Mágicas", "description": "Evalúa tu comprensión sobre cómo hacer preguntas en mandarín."}, {"id": "zh-a1-6", "title": "El Verbo Tener y su Enemigo", "description": "Demuestra que entiendes cómo usar y negar el verbo Tener."}, {"id": "zh-a1-7", "title": "¿Qué y Quién?", "description": "Evalúa tu comprensión de la estructura de preguntas abiertas."}, {"id": "zh-a1-8", "title": "El Verbo Querer y las Bebidas", "description": "Demuestra que sabes pedir y rechazar cosas en mandarín."}, {"id": "zh-a1-9", "title": "Lo Mío y Lo Tuyo", "description": "Evalúa tu comprensión sobre cómo expresar posesión."}, {"id": "zh-a1-10", "title": "Ayer, Hoy y Mañana", "description": "Evalúa tu dominio sobre la estructura del tiempo en mandarín."}, {"id": "zh-a1-11", "title": "Ir y Venir", "description": "Evalúa tu comprensión de los verbos de movimiento."}, {"id": "zh-a1-12", "title": "¿A Dónde Vas?", "description": "Evalúa tu conocimiento sobre lugares y direcciones."}, {"id": "zh-a1-13", "title": "La Partícula del Pasado", "description": "Demuestra que entiendes cómo funciona el pasado en mandarín."}, {"id": "zh-a1-14", "title": "Gustar y Amar", "description": "Demuestra que dominas los sentimientos en mandarín."}, {"id": "zh-a1-15", "title": "Conectando Ideas", "description": "Evalúa si sabes conectar las ideas correctamente en mandarín."}, {"id": "zh-a1-16", "title": "La Familia", "description": "Demuestra que conoces a la familia china."}, {"id": "zh-a1-17", "title": "¿De Dónde Eres?", "description": "Demuestra que puedes identificar el origen de las personas."}, {"id": "zh-a1-18", "title": "Saber y Poder", "description": "Evalúa tu comprensión sobre cómo expresar habilidades."}, {"id": "zh-a1-19", "title": "Las Matemáticas del Chino", "description": "Demuestra tus habilidades matemáticas en mandarín."}, {"id": "zh-a1-20", "title": "Yo También", "description": "Evalúa tu uso de los adverbios en mandarín."}, {"id": "zh-a1-21", "title": "Todos Nosotros", "description": "Demuestra tu habilidad para hablar por todos."}, {"id": "zh-a1-22", "title": "El Paso del Tiempo", "description": "Demuestra que dominas la lógica de la edad en chino."}, {"id": "zh-a1-23", "title": "¡Vamos!", "description": "Evalúa tu uso de las sugerencias suaves."}, {"id": "zh-a1-24", "title": "Comer y Beber", "description": "Demuestra que no pasarás hambre en China."}, {"id": "zh-a1-25", "title": "La Gran Prueba Final", "description": "El Examen Final del Nivel A1."}]);

export const CURRICULUM_ZH: LevelSection[] = [
  {
    id: "ZH-BASICS",
    title: "Nivel 0: Primeros Pasos",
    description: "Empieza desde cero: Pinyin, los 4 tonos, saludos, pronombres, verbo ser, números y preguntas.",
    color: "emerald",
    lessons: [...ZH_A1_ALL.slice(0, 10), makeZhCertNode("zh-a1-cert-basics", "Primeros Pasos")],
  },
  {
    id: "ZH-A1",
    title: "Nivel A1: Bases y Tonos",
    description: "Domina el Pinyin, los 4 tonos, saludos, números y las primeras estructuras del mandarín.",
    color: "emerald",
    lessons: [...ZH_A1_ALL.slice(10), makeZhCertNode("zh-a1-cert", "Nivel A1")],
  },
  {
    id: "ZH-A2",
    title: "Nivel A2: Vida Cotidiana y Tiempo",
    description: "Expresa posesión, fechas, horarios, compras y acciones en progreso con soltura.",
    color: "emerald",
    lessons: [...buildLessons([{"id": "zh-a2-26", "title": "Esto es Mío", "description": "Demuestra que sabes a quién le pertenecen las cosas."}, {"id": "zh-a2-27", "title": "El Rey de los Clasificadores", "description": "Demuestra que puedes contar y señalar correctamente en chino."}, {"id": "zh-a2-28", "title": "¿Cuánto Cuesta?", "description": "Evalúa tu capacidad de supervivencia financiera en China."}, {"id": "zh-a2-29", "title": "Adentro y Afuera", "description": "Evalúa tu inteligencia espacial en chino."}, {"id": "zh-a2-30", "title": "Las Estrellas de la Semana", "description": "Demuestra que controlas el tiempo y los números."}, {"id": "zh-a2-31", "title": "Doce Lunas", "description": "Demuestra tu control del tiempo y los meses lunares."}, {"id": "zh-a2-32", "title": "El Gran Embudo del Tiempo", "description": "Viaja en el tiempo y demuestra que puedes leer fechas en chino."}, {"id": "zh-a2-33", "title": "Yo Quiero", "description": "Demuestra que sabes cómo pedir lo que quieres y rechazar lo que no."}, {"id": "zh-a2-34", "title": "El Dos Especial", "description": "Demuestra que sabes cuándo usar Èr y cuándo usar Liǎng."}, {"id": "zh-a2-35", "title": "¿Qué Estás Haciendo?", "description": "Demuestra que puedes hablar en tiempo real."}, {"id": "zh-a2-36", "title": "Los Más Pequeños", "description": "Demuestra que conoces la jerarquía familiar en China."}, {"id": "zh-a2-37", "title": "¿Dónde Estás?", "description": "Demuestra que sabes exactamente dónde estás ubicado."}, {"id": "zh-a2-38", "title": "Explorando la Ciudad", "description": "Muévete por la ciudad sin perderte."}, {"id": "zh-a2-39", "title": "¿Qué Hora Es?", "description": "Demuestra que dominas el tiempo y no llegas tarde."}, {"id": "zh-a2-40", "title": "¿Cuándo y Por Qué?", "description": "Demuestra tu curiosidad infinita haciendo las preguntas correctas."}, {"id": "zh-a2-41", "title": "El Pegamento de Adjetivos", "description": "Demuestra que puedes describir el mundo que te rodea."}, {"id": "zh-a2-42", "title": "Un Mundo a Color", "description": "Demuestra que puedes pintar el mundo con palabras."}, {"id": "zh-a2-43", "title": "De Compras", "description": "Demuestra tus habilidades para ir de compras en China."}, {"id": "zh-a2-44", "title": "Saber Hacer", "description": "Demuestra tus habilidades lingüísticas y culinarias."}, {"id": "zh-a2-45", "title": "Venir e Ir", "description": "Elige el camino correcto y domina el movimiento."}, {"id": "zh-a2-46", "title": "¿Cómo Te Llamas?", "description": "Demuestra que tienes buenos modales y sabes presentarte."}, {"id": "zh-a2-47", "title": "Amigos e Invitaciones", "description": "Demuestra tus modales y tu generosidad."}, {"id": "zh-a2-48", "title": "En Movimiento", "description": "Demuestra que puedes navegar la ciudad con facilidad."}, {"id": "zh-a2-49", "title": "Demasiado Genial", "description": "Demuestra tu pasión y emoción en mandarín."}, {"id": "zh-a2-50", "title": "El Gran Examen A2", "description": "25 preguntas vitales. Puntuación perfecta requerida."}]), makeZhCertNode("zh-a2-cert", "Nivel A2")],
  },
  {
    id: "ZH-B1",
    title: "Nivel B1: Comunicación y Movilidad",
    description: "Navega la ciudad, opina, expresa deberes, rutinas, trayectos y cortesía laboral.",
    color: "blue",
    lessons: [...buildLessons([{"id": "zh-b1-51", "title": "Pensar y Opinar", "description": "Demuestra que puedes expresar lo que pasa por tu cabeza."}, {"id": "zh-b1-52", "title": "A Qué Te Dedicas", "description": "Demuestra que dominas el vocabulario laboral."}, {"id": "zh-b1-53", "title": "Lluvia y Pasado", "description": "Viaja en el tiempo y domina el clima."}, {"id": "zh-b1-54", "title": "Obligaciones y Deberes", "description": "Demuestra que entiendes el peso de las obligaciones."}, {"id": "zh-b1-55", "title": "El Tridente del Poder", "description": "Elige el poder correcto para cada situación."}, {"id": "zh-b1-56", "title": "SOS: Necesito Ayuda", "description": "Asegúrate de saber cómo pedir un salvavidas."}, {"id": "zh-b1-57", "title": "Rutinas y Frecuencia", "description": "Demuestra la frecuencia de tus habilidades en chino."}, {"id": "zh-b1-58", "title": "Navegando la Ciudad", "description": "Encuentra tu camino en la ciudad de las sombras eléctricas."}, {"id": "zh-b1-59", "title": "Orientación Básica", "description": "Demuestra que tienes buena brújula."}, {"id": "zh-b1-60", "title": "Solo un Poco", "description": "Demuestra que dominas las pequeñas cantidades."}, {"id": "zh-b1-61", "title": "El Precio de Todo", "description": "Demuestra tus dotes de negociador en el mercado de la seda."}, {"id": "zh-b1-62", "title": "Distancias y Trayectos", "description": "Calcula la ruta y prepárate para el viaje."}, {"id": "zh-b1-63", "title": "Máquinas Voladoras", "description": "Elige tu transporte y llega a tiempo."}, {"id": "zh-b1-64", "title": "A Toda Velocidad", "description": "Demuestra tus reflejos rápidos."}, {"id": "zh-b1-65", "title": "Arriba, Abajo, Pasado y Futuro", "description": "Sube al vehículo del conocimiento."}, {"id": "zh-b1-66", "title": "Permítame Presentarle", "description": "Demuestra tus modales y conecta a la gente."}, {"id": "zh-b1-67", "title": "Dame un Segundo", "description": "Domina la paciencia y la cortesía."}, {"id": "zh-b1-68", "title": "Hospitalidad China", "description": "Recibe a tus invitados con honores."}, {"id": "zh-b1-69", "title": "Moviendo el Cuerpo", "description": "Entra a la cancha y demuestra tu destreza."}, {"id": "zh-b1-70", "title": "La Vida Moderna", "description": "Justifica tus faltas con estilo."}, {"id": "zh-b1-71", "title": "Tengo un Asunto", "description": "Aprende a diferenciar la materia de lo intangible."}, {"id": "zh-b1-72", "title": "Comer Medicina", "description": "El examen médico del vocabulario."}, {"id": "zh-b1-73", "title": "En Medio de la Acción", "description": "Congela el tiempo y describe la acción."}, {"id": "zh-b1-74", "title": "¿Cómo se hace?", "description": "Descubre el método de las cosas."}, {"id": "zh-b1-75", "title": "La Esperanza", "description": "Expresa tus mejores deseos."}]), makeZhCertNode("zh-b1-cert", "Nivel B1")],
  },
  {
    id: "ZH-B2",
    title: "Nivel B2: Fluidez e Ideas Complejas",
    description: "Conecta causas, contrastes, comparaciones y matices avanzados en conversaciones reales.",
    color: "blue",
    lessons: [...buildLessons([{"id": "zh-b2-76", "title": "Yo Ya Lo Hice", "description": "Demuestra que YA lo sabes."}, {"id": "zh-b2-77", "title": "¿Entiendes?", "description": "Demuestra que de verdad entiendes."}, {"id": "zh-b2-78", "title": "Misión Cumplida", "description": "Termina tus frases con éxito."}, {"id": "zh-b2-79", "title": "Lo Correcto", "description": "Elige el mejor consejo."}, {"id": "zh-b2-80", "title": "Todos los Días", "description": "Establece tus rutinas chinas."}, {"id": "zh-b2-81", "title": "Un Poco o Algunos", "description": "Elige la cantidad correcta."}, {"id": "zh-b2-82", "title": "Causa y Efecto", "description": "Conecta las causas con sus efectos."}, {"id": "zh-b2-83", "title": "Aunque y Pero", "description": "Supera los obstáculos con 'Pero'."}, {"id": "zh-b2-84", "title": "Déjame Hacerlo", "description": "Descubre quién hace qué."}, {"id": "zh-b2-85", "title": "¿Cuánto Falta?", "description": "Mide el tiempo, el espacio y la edad."}, {"id": "zh-b2-86", "title": "Hacerlo Felizmente", "description": "Transforma los adjetivos en adverbios."}, {"id": "zh-b2-87", "title": "Somos Iguales", "description": "Encuentra las igualdades."}, {"id": "zh-b2-88", "title": "Ya He Estado Allí", "description": "Presume tus experiencias."}, {"id": "zh-b2-89", "title": "Si y Entonces", "description": "Establece las condiciones."}, {"id": "zh-b2-90", "title": "No Solo, Sino También", "description": "Suma cualidades a tus oraciones."}, {"id": "zh-b2-91", "title": "Mucho Mejor Que Tú", "description": "Establece tu superioridad."}, {"id": "zh-b2-92", "title": "Cada Vez Más", "description": "Haz que las cosas crezcan progresivamente."}, {"id": "zh-b2-93", "title": "La Transformación", "description": "Transforma tu vocabulario."}, {"id": "zh-b2-94", "title": "Empieza a Sentirse", "description": "Evalúa las cosas con tus sentidos."}, {"id": "zh-b2-95", "title": "Sigue Así", "description": "Mantén la acción en movimiento."}, {"id": "zh-b2-96", "title": "Hecho y Perfecto", "description": "Asegúrate de que todo quede bien hecho."}, {"id": "zh-b2-97", "title": "Objetivo Alcanzado", "description": "Asegura el éxito de tus acciones."}, {"id": "zh-b2-98", "title": "Alto y Claro", "description": "Hazte entender claramente."}, {"id": "zh-b2-99", "title": "Misión Posible", "description": "Evalúa tus posibilidades."}, {"id": "zh-b2-100", "title": "Apenas Llegas", "description": "Expresa que fue tarde o fue poco."}]), makeZhCertNode("zh-b2-cert", "Nivel B2")],
  },
  {
    id: "ZH-C1",
    title: "Nivel C1: Dominio Estratégico",
    description: "Construye argumentos formales, hipótesis y discursos de alto nivel en chino mandarín.",
    color: "orange",
    lessons: [...buildLessons([{"id": "zh-c1-101", "title": "¿Acaso Es Posible?", "description": "Expresa tu indignación."}, {"id": "zh-c1-102", "title": "Todo o Nada", "description": "Nadie sabe todo."}, {"id": "zh-c1-103", "title": "Por lo Menos", "description": "Establece los mínimos."}, {"id": "zh-c1-104", "title": "Al Fin de Cuentas", "description": "Llega al fondo del asunto."}, {"id": "zh-c1-105", "title": "Contra Todo Pronóstico", "description": "Mantén tu postura frente al peligro."}, {"id": "zh-c1-106", "title": "A Menos Que", "description": "Establece tus condiciones."}, {"id": "zh-c1-107", "title": "Por el Contrario", "description": "Narra los giros inesperados."}, {"id": "zh-c1-108", "title": "De lo Contrario", "description": "Advierte las consecuencias."}, {"id": "zh-c1-109", "title": "Ni Siquiera", "description": "Lleva la conversación al extremo."}, {"id": "zh-c1-110", "title": "Sin Remedio", "description": "Enfrenta lo inevitable."}, {"id": "zh-c1-111", "title": "A Cargo De", "description": "Delega responsabilidades y causas."}, {"id": "zh-c1-112", "title": "Convertirse En", "description": "Narra las metamorfosis."}, {"id": "zh-c1-113", "title": "Estar Sujeto A", "description": "Recibe el impacto abstracto."}, {"id": "zh-c1-114", "title": "Con Respecto A", "description": "Apunta tus argumentos."}, {"id": "zh-c1-115", "title": "Sin Importar Qué", "description": "Declara tu incondicionalidad."}, {"id": "zh-c1-116", "title": "Dado Que", "description": "Plantea tus deducciones lógicas."}, {"id": "zh-c1-117", "title": "Causar y Provocar", "description": "Identifica las causas y sus desastres."}, {"id": "zh-c1-118", "title": "Considerar Como", "description": "Asigna nuevas identidades."}, {"id": "zh-c1-119", "title": "Por Lo Tanto", "description": "Conecta acciones con resultados."}, {"id": "zh-c1-120", "title": "Con El Fin De", "description": "Facilita lo bueno, evita lo malo."}, {"id": "zh-c1-121", "title": "No Es Sino Que", "description": "Desmiente los mitos y di la verdad."}, {"id": "zh-c1-122", "title": "Preferir A que B", "description": "Establece tus límites inquebrantables."}, {"id": "zh-c1-123", "title": "La Hipótesis Irreal", "description": "Plantea escenarios imposibles."}, {"id": "zh-c1-124", "title": "La Condición Absoluta", "description": "Encuentra la única manera de lograrlo."}, {"id": "zh-c1-125", "title": "En Resumen (El Gran Final)", "description": "Da tu discurso final de graduación."}]), makeZhCertNode("zh-c1-cert", "Nivel C1")],
  },
];

export function getChineseLessonById(id: string): LessonNode | undefined {
  const cleanId = id.toLowerCase();
  for (const section of CURRICULUM_ZH) {
    const lesson = section.lessons.find((l) => l.id.toLowerCase() === cleanId);
    if (lesson) return lesson;
  }
  return undefined;
}
