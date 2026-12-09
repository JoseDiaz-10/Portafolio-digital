export interface Project {
  title: string;
  description: string;
}

export interface ExperienceEntry {
  period?: string;
  role: string;
  company: string;
  summary: string;
}

export interface CapabilityGroup {
  area: string;
  items: string[];
}

export interface EducationEntry {
  title: string;
  detail: string;
}

export const profile = {
  firstName: "Jose",
  lastName: "Sánchez",
  shortName: "Jose Sánchez",
  role: "Desarrollador frontend",
  intro:
    "Creo interfaces web funcionales, intuitivas y adaptables con React y TypeScript. Uso la inteligencia artificial como apoyo para investigar y mejorar soluciones, sin soltar el criterio técnico ni la atención a las personas usuarias.",
  location: "Zulia, Venezuela",
  email: "josediaz.dev10@gmail.com",
  phone: "+58 412 099 8878",
  socials: [
    { label: "GitHub", url: "https://github.com/JoseDiaz-10" },
  ],
};

export const projects: Project[] = [
  {
    title: "Sistema de registro para comedores comunitarios",
    description:
      "Aplicación para apoyar el registro y la organización de información de usuarios en comedores comunitarios.",
  },
  {
    title: "Tienda de guitarras",
    description:
      "Tienda en línea con catálogo y carrito, construida con componentes reutilizables y estilos adaptables.",
  },
  {
    title: "Biblioteca de prompts",
    description:
      "Aplicación para guardar, organizar y reutilizar prompts de inteligencia artificial.",
  },
  {
    title: "Calculadora de propinas",
    description:
      "Calculadora de propinas y división de cuentas con interfaz clara y resultados inmediatos.",
  },
];

export const experience: ExperienceEntry[] = [
  {
    period: "2024 — 2025",
    role: "Desarrollador frontend",
    company: "Tiempo completo",
    summary:
      "Desarrollo de interfaces dinámicas con React y TypeScript. Implementación de estilos con Tailwind CSS y creación de componentes reutilizables, con atención al rendimiento, la organización y la adaptación de las interfaces.",
  },
  {
    role: "Desarrollador freelance",
    company: "Independiente",
    summary:
      "Desarrollo de aplicaciones web personalizadas según las necesidades de cada proyecto. Creación de interfaces modernas y adaptables para apoyar procesos de negocio.",
  },
];

export const capabilities: CapabilityGroup[] = [
  {
    area: "Frontend",
    items: ["React", "TypeScript", "JavaScript", "HTML y CSS", "Tailwind CSS"],
  },
  {
    area: "Backend",
    items: ["Node.js", "SQL"],
  },
  {
    area: "Forma de trabajo",
    items: [
      "Desarrollo asistido por IA",
      "Prompt engineering",
      "Resolución de problemas",
      "Trabajo en equipo",
    ],
  },
];

export const education: EducationEntry[] = [
  {
    title: "Técnico en Informática",
    detail: "En curso — último año",
  },
];

export const languages: string[] = ["Español"];
