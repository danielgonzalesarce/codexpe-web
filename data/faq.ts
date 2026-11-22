export type FaqItem = {
  question: string;
  answer: string;
};

export const faqItems: FaqItem[] = [
  {
    question: "¿Cuánto tarda mi proyecto?",
    answer:
      "Depende del alcance. En la propuesta definimos un cronograma claro antes de empezar.",
  },
  {
    question: "¿Qué necesito para empezar?",
    answer:
      "Contarnos qué hace tu negocio y qué quieres lograr. Nosotros te guiamos con el resto.",
  },
  {
    question: "¿Incluyen dominio y hosting?",
    // TODO(Daniel): confirmar
    answer:
      "Te asesoramos y configuramos dominio y hosting. Los costos se detallan en la propuesta.",
  },
  {
    question: "¿Podré editar el contenido yo mismo?",
    // TODO(Daniel): confirmar
    answer:
      "Sí, podemos incluir un panel sencillo para que actualices textos, imágenes y datos sin programar.",
  },
  {
    question: "¿Ofrecen mantenimiento después de entregar?",
    // TODO(Daniel): confirmar
    answer: "Sí, ofrecemos soporte y mantenimiento mensual opcional.",
  },
  {
    question: "¿Cómo se realizan los pagos?",
    answer: "El esquema de pago se acuerda en la propuesta antes de iniciar.",
  },
];

// TODO(Daniel): agregar testimonios reales cuando estén disponibles
export type Testimonial = {
  quote: string;
  author: string;
  role: string;
  company: string;
};

export const testimonials: Testimonial[] = [];
