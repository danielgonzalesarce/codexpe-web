export type ProcessStep = {
  step: number;
  title: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: "Descubrimiento",
    description: "Entendemos tu negocio, tus clientes y tus objetivos.",
  },
  {
    step: 2,
    title: "Propuesta",
    description: "Alcance, tiempos y precio claros antes de empezar.",
  },
  {
    step: 3,
    title: "Diseño",
    description: "Prototipo para tu aprobación antes de programar.",
  },
  {
    step: 4,
    title: "Desarrollo",
    description: "Construcción con avances compartidos y ajustes a tiempo.",
  },
  {
    step: 5,
    title: "Lanzamiento y soporte",
    description: "Publicación, capacitación y acompañamiento posterior.",
  },
];
