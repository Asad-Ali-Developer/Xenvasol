import { Globe, Database, Cpu, Cloud, Layers, Code } from "lucide-react";

interface Technology {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const technologies: Technology[] = [
  { name: "React", icon: Globe },
  { name: "Node.js", icon: Database },
  { name: "Python", icon: Cpu },
  { name: "AWS", icon: Cloud },
  { name: "MongoDB", icon: Database },
  { name: "Docker", icon: Layers },
  { name: "TypeScript", icon: Code },
  { name: "GraphQL", icon: Layers },
];
