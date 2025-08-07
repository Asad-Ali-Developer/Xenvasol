interface Team {
  name: string;
  role: string;
  image: string;
  bio: string;
}

export const team: Team[] = [
  {
    name: "Alex Johnson",
    role: "CEO & Founder",
    image: "/placeholder.svg?height=400&width=400",
    bio: "15+ years of experience in software development and business strategy.",
  },
  {
    name: "Sarah Chen",
    role: "CTO",
    image: "/placeholder.svg?height=400&width=400",
    bio: "Expert in cloud architecture and scalable system design.",
  },
  {
    name: "Michael Rodriguez",
    role: "Lead Designer",
    image: "/placeholder.svg?height=400&width=400",
    bio: "Award-winning UI/UX designer with a passion for user-centered design.",
  },
  {
    name: "Emily Davis",
    role: "Project Manager",
    image: "/placeholder.svg?height=400&width=400",
    bio: "Agile expert ensuring projects are delivered on time and within budget.",
  },
];
