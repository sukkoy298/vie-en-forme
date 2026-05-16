export type Exercise = {
  name: string;
  sets: number;
  reps: string;
  notes?: string;
};

export type DayPlan = {
  day: string;
  focus: string;
  isRest: boolean;
  exercises: Exercise[];
};

export type Intensity = "Principiante" | "Intermedio" | "Avanzado";

export type RoutineMeta = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  intensity: Intensity;
  plan: DayPlan[];
};

const planHombreIntermedio: DayPlan[] = [
  {
    day: "Lunes",
    focus: "Pecho y Tríceps",
    isRest: false,
    exercises: [
      { name: "Press de Pecho en Máquina (Elevación)", sets: 4, reps: "8-10", notes: "Aprieta el pecho al final" },
      { name: "Aperturas en Máquina de Mariposa", sets: 3, reps: "10-12", notes: "Controla la vuelta, no dejes caer" },
      { name: "Press Inclinado con Mancuernas", sets: 3, reps: "10-12", notes: "Banco a 30-45°" },
      { name: "Extensión de Tríceps en Polea Alta", sets: 4, reps: "12-15", notes: "Usa cuerda o barra recta corta" },
      { name: "Press Francés con Mancuerna", sets: 3, reps: "10-12", notes: "Un brazo o dos, control en bajada" }
    ]
  },
  {
    day: "Martes",
    focus: "Espalda y Bíceps",
    isRest: false,
    exercises: [
      { name: "Jalón al Pecho en Polea Alta", sets: 4, reps: "8-10", notes: "Agarre ancho, pecho arriba" },
      { name: "Remo en Polea Baja", sets: 4, reps: "8-10", notes: "Barra o agarre V, escápulas al final" },
      { name: "Remo con Mancuerna a 1 Brazo", sets: 3, reps: "10-12", notes: "Apóyate en banco, espalda plana" },
      { name: "Curl de Bíceps en Polea Baja", sets: 4, reps: "10-12", notes: "Barra recta o cuerda" },
      { name: "Curl Martillo con Mancuerna", sets: 3, reps: "12-15", notes: "Palmas enfrentadas, sin balanceo" }
    ]
  },
  {
    day: "Miércoles",
    focus: "Piernas (Fuerza e Hipertrofia)",
    isRest: false,
    exercises: [
      { name: "Sentadilla con Mancuerna (Goblet)", sets: 4, reps: "8-10", notes: "Pecho erguido, talones firmes" },
      { name: "Peso Muerto Rumano con Mancuernas", sets: 4, reps: "10-12", notes: "Espalda recta, estira isquios" },
      { name: "Zancadas con Mancuerna", sets: 3, reps: "12 por pierna", notes: "Rodilla trasera casi toca suelo" },
      { name: "Elevación de Talones (Gemelos)", sets: 4, reps: "15-20", notes: "Con mancuerna o en máquina" },
      { name: "Puente de Glúteo con Mancuerna", sets: 3, reps: "12-15", notes: "Aprieta glúteos arriba" }
    ]
  },
  {
    day: "Jueves",
    focus: "Hombros y Core",
    isRest: false,
    exercises: [
      { name: "Press Militar con Mancuernas", sets: 4, reps: "8-10", notes: "De pie o sentado, controla el core" },
      { name: "Elevaciones Laterales con Mancuerna", sets: 4, reps: "12-15", notes: "Codos ligeros, sin impulso" },
      { name: "Face Pull en Polea Alta", sets: 3, reps: "15-20", notes: "Tira hacia la cara, codos altos" },
      { name: "Crunch en Polea Alta (con cuerda)", sets: 3, reps: "15-20", notes: "Arquea la espalda baja para más recorrido" },
      { name: "Plancha Abdominal", sets: 3, reps: "45-60 seg", notes: "Contrae glúteos y abdomen" }
    ]
  },
  {
    day: "Viernes",
    focus: "Full Body (Brazos extra)",
    isRest: false,
    exercises: [
      { name: "Press de Pecho Inclinado en Máquina", sets: 3, reps: "10-12", notes: "Polea o multipower" },
      { name: "Jalón al Pecho Agarre Cerrado", sets: 3, reps: "10-12", notes: "En polea alta, enfoca dorsal" },
      { name: "Remo en Polea Baja (agarre abierto)", sets: 3, reps: "10-12", notes: "Mantén torso fijo" },
      { name: "Curl de Bíceps con Barra Z (mancuerna)", sets: 3, reps: "12-15", notes: "Puede ser con barra de polea" },
      { name: "Extensión de Tríceps por Encima de la Cabeza", sets: 3, reps: "12-15", notes: "Con mancuerna o polea baja" }
    ]
  },
  {
    day: "Sábado",
    focus: "Descanso Activo o Cardio",
    isRest: true,
    exercises: []
  },
  {
    day: "Domingo",
    focus: "Descanso Total",
    isRest: true,
    exercises: []
  }
];

const planMujerIntermedio: DayPlan[] = [
  {
    day: "Lunes",
    focus: "Cuádriceps y Glúteos",
    isRest: false,
    exercises: [
      { name: "Sentadilla Libre", sets: 4, reps: "10-12", notes: "Baja profundo manteniendo la postura" },
      { name: "Zancadas con mancuernas", sets: 3, reps: "10-12", notes: "Da un paso largo hacia adelante. La distancia debe ser suficiente para que, al bajar, ambas rodillas formen un ángulo de aproximadamente 90 grados." },
      { name: "Hip Thrust", sets: 4, reps: "10-12", notes: "Sostén 2 seg. arriba" },
      { name: "Extensiones de Cuádriceps", sets: 3, reps: "15-20", notes: "Al fallo" },
      { name: "Elevación de Talones", sets: 3, reps: "15-20" },
    ]
  },
  {
    day: "Martes",
    focus: "Tren Superior (Espalda, Hombros, Pecho)",
    isRest: false,
    exercises: [
      { name: "Jalón al Pecho", sets: 4, reps: "10-12" },
      { name: "Remo Gironda", sets: 3, reps: "12-15" },
      { name: "Press Militar con Mancuernas", sets: 3, reps: "10-12" },
      { name: "Elevaciones Laterales", sets: 4, reps: "15-20" },
      { name: "Flexiones (con apoyo de rodillas)", sets: 3, reps: "Al fallo" },
    ]
  },
  {
    day: "Miércoles",
    focus: "Cardio, Core y Glúteo (Activación)",
    isRest: false,
    exercises: [
      { name: "Caminar 2 km", sets: 1, reps: "30 min" },
      { name: "Sentadilla Sumo con mancuerna", sets: 4, reps: "10-12", notes: "Glúteo medio" },
      { name: "Crunch Abdominal", sets: 3, reps: "20" },
      { name: "Elevación de Piernas Colgada", sets: 3, reps: "12-15" },
      { name: "Plancha Abdominal", sets: 3, reps: "45 seg" },
    ]
  },
  {
    day: "Jueves",
    focus: "Brazos (Bíceps/Tríceps) y Hombros",
    isRest: false,
    exercises: [
      { name: "Press Arnold", sets: 3, reps: "10-12" },
      { name: "Elevaciones Laterales con Cable", sets: 3, reps: "12-15" },
      { name: "Curl de Bíceps Alterno", sets: 3, reps: "12-15" },
      { name: "Extensión de Tríceps en Polea", sets: 3, reps: "12-15" },
      { name: "Cardio HIIT", sets: 1, reps: "15 min" },
    ]
  },
  {
    day: "Viernes",
    focus: "Femorales y Glúteos",
    isRest: false,
    exercises: [
      { name: "Peso Muerto Rumano", sets: 4, reps: "10-12", notes: "Siente el estiramiento" },
      { name: "Curl Femoral Tumbado", sets: 3, reps: "12-15" },
      { name: "Sentadilla Búlgara", sets: 3, reps: "10-12 por pierna", notes: "Enfocado en glúteo" },
      { name: "Patada de Glúteo en Polea", sets: 4, reps: "15-20 por pierna" },
      { name: "Hip Thrust Invertido o en Máquina", sets: 3, reps: "12-15" },
    ]
  },
  {
    day: "Sábado",
    focus: "Descanso Activo",
    isRest: true,
    exercises: []
  },
  {
    day: "Domingo",
    focus: "Caminata",
    isRest: false,
    exercises: [
      { name: "Caminar 2 km", sets: 1, reps: "30 min" },
    ]
  }
];

export const routinesHombre: RoutineMeta[] = [
  {
    id: "intermedio",
    title: "Plan Intermedio",
    subtitle: "Rutina de hipertrofia y fuerza para el hombre",
    description: "Entrenamiento equilibrado enfocado en el desarrollo muscular de todo el cuerpo con énfasis en el tren superior.",
    intensity: "Intermedio",
    plan: planHombreIntermedio,
  },
];

export const routinesMujer: RoutineMeta[] = [
  {
    id: "intermedio",
    title: "Plan Intermedio",
    subtitle: "Rutina de tonificación y fuerza para la mujer",
    description: "Entrenamiento diseñado para tonificar glúteos, piernas y core con un enfoque equilibrado en todo el cuerpo.",
    intensity: "Intermedio",
    plan: planMujerIntermedio,
  },
];

export function getRoutinesByGender(gender: "hombre" | "mujer"): RoutineMeta[] {
  return gender === "hombre" ? routinesHombre : routinesMujer;
}

export function getRoutine(gender: "hombre" | "mujer", id: string): RoutineMeta | undefined {
  return getRoutinesByGender(gender).find(r => r.id === id);
}
