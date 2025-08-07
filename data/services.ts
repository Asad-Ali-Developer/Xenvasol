import {
  Code,
  Smartphone,
  Palette,
  Database,
  Cloud,
  Cpu,
  Gamepad2,
  Megaphone,
  Users,
  PenTool,
} from "lucide-react";

interface Service {
  id: number;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
}

export const services: Service[] = [
  {
    id: 0,
    icon: Code,
    title: "Web Development",
    subtitle: "Dynamic & Scalable",
    description:
      "Building high-performance, responsive websites and web applications using modern frameworks and best practices.",
    features: [
      "React, Next.js, Vue, Angular",
      "SEO-Optimized Frontends",
      "Progressive Web Apps (PWA)",
      "CMS Integration (WordPress, Strapi)",
    ],
  },
  {
    id: 1,
    icon: Smartphone,
    title: "App Development",
    subtitle: "iOS & Android",
    description:
      "Creating cross-platform and native mobile apps that deliver seamless user experiences on all devices.",
    features: [
      "React Native, Flutter, Swift, Kotlin",
      "Offline-First Design",
      "Push Notifications & APIs",
      "App Store & Play Store Deployment",
    ],
  },
  {
    id: 2,
    icon: Palette,
    title: "UI/UX Design",
    subtitle: "User-Centered",
    description:
      "Designing intuitive, engaging interfaces that enhance usability and drive user satisfaction.",
    features: [
      "User Research & Personas",
      "Wireframing & Prototyping",
      "Figma/Adobe XD Design Systems",
      "Usability Testing & Feedback Loops",
    ],
  },
  {
    id: 3,
    icon: Database,
    title: "ERP Solutions",
    subtitle: "Integrated Business Systems",
    description:
      "Streamlining operations with custom ERP systems that unify finance, HR, inventory, and more into one platform.",
    features: [
      "Custom Module Development",
      "Legacy System Integration",
      "Role-Based Access Control",
      "Real-time Analytics & Reporting",
    ],
  },
  {
    id: 4,
    icon: Code,
    title: "Custom Software",
    subtitle: "Tailored to Your Needs",
    description:
      "End-to-end software solutions built specifically for your business processes and goals.",
    features: [
      "Full-Stack Development",
      "APIs & Microservices",
      "Scalable Architecture",
      "Ongoing Maintenance & Support",
    ],
  },
  {
    id: 5,
    icon: PenTool,
    title: "Graphic Designing",
    subtitle: "Visual Storytelling",
    description:
      "Creating compelling visual content that strengthens brand identity and engages audiences.",
    features: [
      "Logo & Brand Identity",
      "Marketing Collaterals",
      "Social Media Graphics",
      "Illustrations & Infographics",
    ],
  },
  {
    id: 6,
    icon: Cloud,
    title: "Cloud Solutions",
    subtitle: "Secure & Scalable",
    description:
      "Leveraging cloud platforms to build resilient, cost-effective, and high-availability systems.",
    features: [
      "AWS, Azure, Google Cloud",
      "Migration & Optimization",
      "Serverless & Containerization",
      "CI/CD & DevOps Automation",
    ],
  },
  {
    id: 7,
    icon: Cpu,
    title: "AI Automation",
    subtitle: "Smarter Workflows",
    description:
      "Integrating artificial intelligence to automate tasks, gain insights, and enhance decision-making.",
    features: [
      "Chatbots & Virtual Assistants",
      "Predictive Analytics",
      "Document & Data Processing",
      "Custom AI/ML Models",
    ],
  },
  {
    id: 8,
    icon: Megaphone,
    title: "Digital Marketing",
    subtitle: "Grow Your Reach",
    description:
      "Driving brand visibility and customer acquisition through data-driven online marketing strategies.",
    features: [
      "SEO & Content Marketing",
      "PPC & Social Media Ads",
      "Email Campaigns & Automation",
      "Analytics & Conversion Optimization",
    ],
  },
];
