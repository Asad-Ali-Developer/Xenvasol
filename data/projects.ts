import { Fintech, HealthCare, SmartCity } from "@/assets";
import { StaticImageData } from "next/image";

interface Project {
  title: string;
  category: string;
  description: string;
  image: StaticImageData;
  tech: string[];
  metrics: Record<string, string>; // Flexible key-value pairs like users, transactions, etc.
}

export const projects: Project[] = [
  {
    title: "FinTech Revolution",
    category: "Financial Technology",
    description:
      "Revolutionary trading platform with real-time analytics and AI-powered insights.",
    image: Fintech,
    tech: ["Next.js", "Python", "TensorFlow", "WebSocket"],
    metrics: { users: "50K+", transactions: "$2M+", uptime: "99.9%" },
  },
  {
    title: "HealthCare Connect",
    category: "Healthcare Technology",
    description:
      "Telemedicine platform connecting patients with healthcare providers seamlessly.",
    image: HealthCare,
    tech: ["React Native", "Node.js", "MongoDB", "WebRTC"],
    metrics: {
      patients: "25K+",
      consultations: "100K+",
      satisfaction: "4.9/5",
    },
  },
  {
    title: "EcoSmart Cities",
    category: "IoT & Smart Cities",
    description:
      "Smart city management system with IoT integration and predictive analytics.",
    image: SmartCity,
    tech: ["React", "IoT", "Machine Learning", "PostgreSQL"],
    metrics: { sensors: "10K+", cities: "15", efficiency: "+40%" },
  },
];
