"use client";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import Image from "next/image";

// Define Social Links Type
type SocialLinks = {
  linkedin?: string;
  twitter?: string;
  github?: string;
  email?: string;
};

// Define Team Member Type
interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio: string;
  expertise: string[];
  social: SocialLinks;
}

// Define Team Section Props
interface TeamSectionProps {
  title: string;
  members: TeamMember[];
  delay?: number;
}

// Reusable Team Section Component
const TeamSection: React.FC<TeamSectionProps> = ({ title, members, delay = 0 }) => {
  return (
    <section className="mb-20">
      <motion.h2
        className="text-3xl md:text-4xl font-bold text-emerald-600 mb-12 text-center"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay }}
        viewport={{ once: true }}
      >
        {title}
      </motion.h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {members.map((member, index) => (
          <motion.div
            key={index}
            className="group"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: delay + index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
          >
            <div className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="relative overflow-hidden">
                <Image
                  src={member.image}
                  alt={member.name}
                  width={400}
                  height={400}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                  priority={false}
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex space-x-3">
                    {member.social.linkedin && (
                      <a
                        href={member.social.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white/20 backdrop-blur-sm text-white p-2 rounded-lg hover:bg-white/30 transition-colors"
                        aria-label={`${member.name} on LinkedIn`}
                      >
                        <Linkedin size={18} />
                      </a>
                    )}
                    {member.social.twitter && (
                      <a
                        href={member.social.twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white/20 backdrop-blur-sm text-white p-2 rounded-lg hover:bg-white/30 transition-colors"
                        aria-label={`${member.name} on Twitter`}
                      >
                        <Twitter size={18} />
                      </a>
                    )}
                    {member.social.github && (
                      <a
                        href={member.social.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white/20 backdrop-blur-sm text-white p-2 rounded-lg hover:bg-white/30 transition-colors"
                        aria-label={`${member.name} on GitHub`}
                      >
                        <Github size={18} />
                      </a>
                    )}
                    {member.social.email && (
                      <a
                        href={`mailto:${member.social.email}`}
                        className="bg-white/20 backdrop-blur-sm text-white p-2 rounded-lg hover:bg-white/30 transition-colors"
                        aria-label={`Email ${member.name}`}
                      >
                        <Mail size={18} />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors">
                  {member.name}
                </h3>
                <p className="text-emerald-600 font-semibold mb-4">{member.role}</p>
                <p className="text-gray-600 mb-4 leading-relaxed text-sm">{member.bio}</p>
                <div className="flex flex-wrap gap-2">
                  {member.expertise.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-2 py-1 bg-emerald-100 text-emerald-700 text-xs rounded-full border border-emerald-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

// Main Component
const TeamPageTemplate = () => {
  const leadership: TeamMember[] = [
    {
      name: "Alex Johnson",
      role: "CEO & Founder",
      image: "/placeholder.svg?height=400&width=400",
      bio: "With over 15 years of experience in software development and business strategy, Alex leads Tenvasol with a vision to transform businesses through innovative technology solutions.",
      expertise: ["Business Strategy", "Product Management", "Team Leadership", "Client Relations"],
      social: {
        linkedin: "https://linkedin.com/in/alexjohnson",
        twitter: "https://twitter.com/alexjohnson",
        email: "alex@tenvasol.com",
      },
    },
    {
      name: "Sarah Chen",
      role: "CTO",
      image: "/placeholder.svg?height=400&width=400",
      bio: "Sarah is a cloud architecture expert with deep knowledge in scalable system design. She ensures our technical solutions are robust, secure, and future-proof.",
      expertise: ["Cloud Architecture", "System Design", "DevOps", "Security"],
      social: {
        linkedin: "https://linkedin.com/in/sarahchen",
        github: "https://github.com/sarahchen",
        email: "sarah@tenvasol.com",
      },
    },
  ];

  const developers: TeamMember[] = [
    {
      name: "Michael Rodriguez",
      role: "Senior Full-Stack Developer",
      image: "/placeholder.svg?height=400&width=400",
      bio: "Michael specializes in modern web technologies and has a passion for creating scalable, performant applications.",
      expertise: ["React", "Node.js", "Python", "AWS"],
      social: {
        linkedin: "https://linkedin.com/in/michaelrodriguez",
        github: "https://github.com/michaelrodriguez",
        email: "michael@tenvasol.com",
      },
    },
    {
      name: "Emily Davis",
      role: "Frontend Developer",
      image: "/placeholder.svg?height=400&width=400",
      bio: "Emily creates beautiful, responsive user interfaces with a focus on user experience and accessibility.",
      expertise: ["React", "Vue.js", "TypeScript", "UI/UX"],
      social: {
        linkedin: "https://linkedin.com/in/emilydavis",
        github: "https://github.com/emilydavis",
        email: "emily@tenvasol.com",
      },
    },
    {
      name: "David Kim",
      role: "Backend Developer",
      image: "/placeholder.svg?height=400&width=400",
      bio: "David builds robust server-side applications and APIs with expertise in database design and optimization.",
      expertise: ["Node.js", "Python", "PostgreSQL", "MongoDB"],
      social: {
        linkedin: "https://linkedin.com/in/davidkim",
        github: "https://github.com/davidkim",
        email: "david@tenvasol.com",
      },
    },
    {
      name: "Lisa Wang",
      role: "Mobile Developer",
      image: "/placeholder.svg?height=400&width=400",
      bio: "Lisa develops cross-platform mobile applications with a focus on performance and user experience.",
      expertise: ["React Native", "Flutter", "iOS", "Android"],
      social: {
        linkedin: "https://linkedin.com/in/lisawang",
        github: "https://github.com/lisawang",
        email: "lisa@tenvasol.com",
      },
    },
  ];

  const designers: TeamMember[] = [
    {
      name: "James Wilson",
      role: "UI/UX Designer",
      image: "/placeholder.svg?height=400&width=400",
      bio: "James creates intuitive and visually appealing designs that enhance user experience and drive engagement.",
      expertise: ["UI Design", "UX Research", "Prototyping", "Design Systems"],
      social: {
        linkedin: "https://linkedin.com/in/jameswilson",
        twitter: "https://twitter.com/jameswilson",
        email: "james@tenvasol.com",
      },
    },
    {
      name: "Anna Martinez",
      role: "Graphic Designer",
      image: "/placeholder.svg?height=400&width=400",
      bio: "Anna specializes in brand identity and visual communication, creating compelling designs that tell stories.",
      expertise: ["Brand Design", "Visual Identity", "Illustration", "Marketing Design"],
      social: {
        linkedin: "https://linkedin.com/in/annamartinez",
        twitter: "https://twitter.com/annamartinez",
        email: "anna@tenvasol.com",
      },
    },
  ];

  const specialists: TeamMember[] = [
    {
      name: "Robert Taylor",
      role: "DevOps Engineer",
      image: "/placeholder.svg?height=400&width=400",
      bio: "Robert ensures smooth deployment processes and maintains our cloud infrastructure with expertise in automation.",
      expertise: ["AWS", "Docker", "Kubernetes", "CI/CD"],
      social: {
        linkedin: "https://linkedin.com/in/roberttaylor",
        github: "https://github.com/roberttaylor",
        email: "robert@tenvasol.com",
      },
    },
    {
      name: "Jennifer Brown",
      role: "QA Engineer",
      image: "/placeholder.svg?height=400&width=400",
      bio: "Jennifer ensures the highest quality standards through comprehensive testing and quality assurance processes.",
      expertise: ["Test Automation", "Manual Testing", "Performance Testing", "Quality Assurance"],
      social: {
        linkedin: "https://linkedin.com/in/jenniferbrown",
        email: "jennifer@tenvasol.com",
      },
    },
    {
      name: "Mark Thompson",
      role: "Project Manager",
      image: "/placeholder.svg?height=400&width=400",
      bio: "Mark coordinates projects from inception to delivery, ensuring timelines are met and quality standards maintained.",
      expertise: ["Agile", "Scrum", "Project Planning", "Team Coordination"],
      social: {
        linkedin: "https://linkedin.com/in/markthompson",
        email: "mark@tenvasol.com",
      },
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-emerald-50 via-emerald-100 to-emerald-200">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-black mb-6 bg-gradient-to-r from-emerald-600 via-emerald-500 to-emerald-700 bg-clip-text text-transparent">
              OUR TEAM
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 leading-relaxed">
              Meet the talented individuals who bring your ideas to life through 
              innovation, expertise, and dedication.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Sections */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <TeamSection title="Leadership" members={leadership} delay={0} />
          <TeamSection title="Development Team" members={developers} delay={0.2} />
          <TeamSection title="Design Team" members={designers} delay={0.4} />
          <TeamSection title="Specialists" members={specialists} delay={0.6} />
        </div>
      </section>

      {/* Join Team CTA */}
      <section className="py-20 bg-emerald-600">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Join Our Team</h2>
            <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
              We're always looking for talented individuals who share our passion for 
              innovation and excellence. Explore career opportunities with us.
            </p>
            <motion.button
              className="bg-white text-emerald-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Open Positions
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default TeamPageTemplate;