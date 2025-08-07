import { DavidDavid, JohnSmith, LisaWang } from "@/assets";
import { StaticImageData } from "next/image";

interface Testimonial {
  name: string;
  company: string;
  role: string;
  content: string;
  rating: number;
  image: StaticImageData;
}

export const testimonials: Testimonial[] = [
  {
    name: "John Smith",
    company: "TechCorp Inc.",
    role: "CEO",
    content:
      "Working with Xenvasol has been a really smooth experience. They understood our needs and delivered exactly what we were looking for.",
    rating: 5,
    image: JohnSmith,
  },
  {
    name: "Lisa Wang",
    company: "StartupXYZ",
    role: "Founder",
    content:
      "The Xenvasol team was super responsive and easy to work with. They helped us bring our ideas to life without any hassle.",
    rating: 5,
    image: LisaWang,
  },
  {
    name: "David Brown",
    company: "Enterprise Solutions",
    role: "CTO",
    content:
      "I really appreciate how committed the Xenvasol team was throughout the project. They kept things on track and made sure we stayed updated at every step.",
    rating: 5,
    image: DavidDavid,
  },
];
