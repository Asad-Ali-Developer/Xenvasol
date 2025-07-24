"use client"

import { useRef, useState, useEffect } from "react"
import { motion, useScroll, useMotionValue, useSpring } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import {
  Menu,
  X,
  Code,
  Smartphone,
  Palette,
  Cloud,
  Users,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  ChevronDown,
  Play,
} from "lucide-react"
import Image from "next/image"

export default function TenvasolCreativeWebsite() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeService, setActiveService] = useState(0)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const { scrollYProgress } = useScroll()
  const containerRef = useRef<HTMLDivElement>(null)

  // Mouse tracking for interactive elements
  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener("mousemove", updateMousePosition)
    return () => window.removeEventListener("mousemove", updateMousePosition)
  }, [])

  const services = [
    {
      id: 0,
      icon: Code,
      title: "Custom Software",
      subtitle: "Development",
      description:
        "Crafting bespoke digital solutions that transform your business vision into powerful, scalable software.",
      color: "from-blue-500 to-cyan-500",
      features: ["Full-stack Architecture", "API Integration", "Performance Optimization", "Scalable Solutions"],
    },
    {
      id: 1,
      icon: Smartphone,
      title: "Web & Mobile",
      subtitle: "Applications",
      description: "Creating immersive digital experiences across all platforms with cutting-edge technologies.",
      color: "from-purple-500 to-pink-500",
      features: ["React/Next.js", "React Native", "Progressive Web Apps", "Cross-platform"],
    },
    {
      id: 2,
      icon: Palette,
      title: "UI/UX",
      subtitle: "Design",
      description: "Designing intuitive interfaces that captivate users and drive meaningful interactions.",
      color: "from-green-500 to-teal-500",
      features: ["User Research", "Design Systems", "Prototyping", "User Testing"],
    },
    {
      id: 3,
      icon: Cloud,
      title: "Cloud Solutions",
      subtitle: "& DevOps",
      description: "Building robust cloud infrastructure that scales with your ambitions and secures your future.",
      color: "from-orange-500 to-red-500",
      features: ["AWS/Azure/GCP", "CI/CD Pipelines", "Container Orchestration", "Monitoring"],
    },
    {
      id: 4,
      icon: Users,
      title: "Technical",
      subtitle: "Consulting",
      description: "Strategic guidance that transforms complex technical challenges into competitive advantages.",
      color: "from-indigo-500 to-purple-500",
      features: ["Technology Strategy", "Architecture Planning", "Team Mentoring", "Best Practices"],
    },
  ]

  const projects = [
    {
      title: "FinTech Revolution",
      category: "Financial Technology",
      description: "Revolutionary trading platform with real-time analytics and AI-powered insights.",
      image: "/fintech-scaled.jpg",
      tech: ["Next.js", "Python", "TensorFlow", "WebSocket"],
      metrics: { users: "50K+", transactions: "$2M+", uptime: "99.9%" },
    },
    {
      title: "HealthCare Connect",
      category: "Healthcare Technology",
      description: "Telemedicine platform connecting patients with healthcare providers seamlessly.",
      image: "/health_care.webp",
      tech: ["React Native", "Node.js", "MongoDB", "WebRTC"],
      metrics: { patients: "25K+", consultations: "100K+", satisfaction: "4.9/5" },
    },
    {
      title: "EcoSmart Cities",
      category: "IoT & Smart Cities",
      description: "Smart city management system with IoT integration and predictive analytics.",
      image: "/smart_city_managment.jpg",
      tech: ["React", "IoT", "Machine Learning", "PostgreSQL"],
      metrics: { sensors: "10K+", cities: "15", efficiency: "+40%" },
    },
  ]

  // Smooth mouse follower
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const springConfig = { damping: 25, stiffness: 700 }
  const cursorXSpring = useSpring(cursorX, springConfig)
  const cursorYSpring = useSpring(cursorY, springConfig)

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16)
      cursorY.set(e.clientY - 16)
    }
    window.addEventListener("mousemove", moveCursor)
    return () => window.removeEventListener("mousemove", moveCursor)
  }, [cursorX, cursorY])

  return (
    <div ref={containerRef} className="min-h-screen bg-black text-white overflow-x-hidden relative">
      {/* Custom Cursor */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full pointer-events-none z-50 mix-blend-difference"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
      />

      {/* Floating Navigation */}
      <motion.nav
        className="fixed top-6 left-1/2 transform -translate-x-1/2 z-40 bg-white/10 backdrop-blur-md rounded-full px-8 py-4 border border-white/20"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <div className="flex items-center space-x-8">
          <motion.div
            className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
            whileHover={{ scale: 1.1 }}
          >
            Tenvasol
          </motion.div>

          <div className="hidden md:flex space-x-6">
            {["Work", "Services", "About", "Contact"].map((item) => (
              <motion.button
                key={item}
                className="text-white/80 hover:text-white transition-colors relative"
                whileHover={{ y: -2 }}
              >
                {item}
                <motion.div
                  className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-blue-400 to-purple-400"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>
            ))}
          </div>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.nav>

      {/* Hero Section - Creative Layout */}
      <section className="min-h-screen relative flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-purple-900/20 to-pink-900/20"
            animate={{
              background: [
                "linear-gradient(45deg, rgba(59, 130, 246, 0.2), rgba(147, 51, 234, 0.2), rgba(236, 72, 153, 0.2))",
                "linear-gradient(225deg, rgba(236, 72, 153, 0.2), rgba(59, 130, 246, 0.2), rgba(147, 51, 234, 0.2))",
                "linear-gradient(45deg, rgba(59, 130, 246, 0.2), rgba(147, 51, 234, 0.2), rgba(236, 72, 153, 0.2))",
              ],
            }}
            transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY }}
          />

          {/* Floating Orbs */}
          {/* <>
            {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-64 h-64 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 blur-3xl"
              style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              }}
              animate={{
              x: [0, 100, -100, 0],
              y: [0, -100, 100, 0],
              scale: [1, 1.2, 0.8, 1],
              }}
              transition={{
              duration: 30 + i * 5, // Slower movement
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
              }}
            />
            ))}
          </> */}
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <motion.h1
              className="text-6xl md:text-8xl lg:text-8xl font-black mb-8 leading-none"
              style={{
                background: "linear-gradient(45deg, #3b82f6, #8b5cf6, #ec4899, #3b82f6)",
                backgroundSize: "300% 300%",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 5,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            >
              YOUR VISION
              <br />
              OUR INNOVATION
            </motion.h1>
          </motion.div>

          <motion.p
            className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            Transforming ambitious ideas into extraordinary digital experiences through innovative technology and
            creative excellence.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-12 py-6 text-lg rounded-full group relative overflow-hidden"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "0%" }}
                  transition={{ duration: 0.3 }}
                />
                <span className="relative z-10 flex items-center">
                  Start Your Project
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Button>
            </motion.div>

            <motion.button
              className="flex items-center space-x-3 text-white/80 hover:text-white transition-colors group"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-12 h-12 rounded-full border-2 border-white/30 flex items-center justify-center group-hover:border-white/60 transition-colors">
                <Play size={16} />
              </div>
              <span>Watch Our Story</span>
            </motion.button>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
        >
          <ChevronDown className="w-6 h-6 text-white/60" />
        </motion.div>
      </section>

      {/* Services Section - Creative Grid */}
      <section className="py-32 relative">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-black mb-6">
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                SERVICES
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              We don't just build software. We craft digital experiences that redefine possibilities.
            </p>
          </motion.div>

          {/* Interactive Service Cards */}
          <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                className={`relative group cursor-pointer ${index === 2 ? "lg:col-span-2" : ""}`}
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                onHoverStart={() => setActiveService(service.id)}
              >
                <Card className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 border-gray-700/50 backdrop-blur-sm h-full overflow-hidden group-hover:border-gray-600/50 transition-all duration-500">
                  <CardContent className="p-8 h-full flex flex-col">
                    <div className="flex items-start justify-between mb-6">
                      <motion.div
                        className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${service.color} flex items-center justify-center`}
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.5 }}
                      >
                        <service.icon className="w-8 h-8 text-white" />
                      </motion.div>
                      <motion.div
                        className="text-6xl font-black text-gray-800 group-hover:text-gray-700 transition-colors"
                        initial={{ opacity: 0.3 }}
                        whileHover={{ opacity: 0.1 }}
                      >
                        0{service.id + 1}
                      </motion.div>
                    </div>

                    <div className="flex-1">
                      <h3 className="text-3xl font-bold mb-2 text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-300">
                        {service.title}
                      </h3>
                      <h4 className="text-2xl font-light text-gray-400 mb-4">{service.subtitle}</h4>
                      <p className="text-gray-300 mb-6 leading-relaxed">{service.description}</p>

                      <div className="grid grid-cols-2 gap-3">
                        {service.features.map((feature, featureIndex) => (
                          <motion.div
                            key={featureIndex}
                            className="flex items-center space-x-2 text-sm text-gray-400"
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: featureIndex * 0.1 }}
                          >
                            <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${service.color}`} />
                            <span>{feature}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    <motion.div
                      className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      whileHover={{ x: 10 }}
                    >
                      <Button variant="ghost" className="text-white hover:text-blue-400 p-0 h-auto font-semibold">
                        Learn More
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section - Asymmetric Layout */}
      <section className="py-32 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <motion.div
            className="mb-20"
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-black mb-6">
              <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                FEATURED
              </span>
              <br />
              WORK
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl">
              Showcasing our most impactful projects that have transformed businesses and delighted users.
            </p>
          </motion.div>

          <div className="space-y-32">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                className={`grid lg:grid-cols-2 gap-16 items-center ${index % 2 === 1 ? "lg:grid-flow-col-dense" : ""}`}
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                  <motion.div
                    className="relative group cursor-pointer"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-300" />
                    <div className="relative bg-gray-900/50 backdrop-blur-sm rounded-3xl overflow-hidden border border-gray-700/50">
                      <Image
                        src={project.image || "/placeholder.svg"}
                        alt={project.title}
                        width={800}
                        height={600}
                        className="w-full h-auto md:h-[600px] object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  </motion.div>
                </div>

                <div className={index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}>
                  <motion.div
                    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    viewport={{ once: true }}
                  >
                    <div className="inline-block px-4 py-2 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-full text-sm text-blue-400 mb-6 border border-blue-500/30">
                      {project.category}
                    </div>
                    <h3 className="text-4xl md:text-5xl font-bold mb-6 text-white">{project.title}</h3>
                    <p className="text-xl text-gray-300 mb-8 leading-relaxed">{project.description}</p>

                    <div className="grid grid-cols-3 gap-6 mb-8">
                      {Object.entries(project.metrics).map(([key, value]) => (
                        <div key={key} className="text-center">
                          <div className="text-2xl font-bold text-white mb-1">{value}</div>
                          <div className="text-sm text-gray-400 capitalize">{key}</div>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-3 mb-8">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-gray-800/50 text-gray-300 text-sm rounded-full border border-gray-700/50"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <motion.div whileHover={{ x: 10 }}>
                      <Button
                        variant="ghost"
                        className="text-white hover:text-blue-400 p-0 h-auto font-semibold text-lg"
                      >
                        View Case Study
                        <ArrowRight className="ml-2 w-5 h-5" />
                      </Button>
                    </motion.div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section - Creative Form */}
      <section className="py-32 relative">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl md:text-7xl font-black mb-8">
                <span className="bg-gradient-to-r from-pink-400 to-orange-400 bg-clip-text text-transparent">
                  LET'S CREATE
                </span>
                <br />
                SOMETHING
                <br />
                <span className="text-white">AMAZING</span>
              </h2>
              <p className="text-xl text-gray-300 mb-12 leading-relaxed">
                Ready to transform your vision into reality? Let's discuss your project and explore the possibilities
                together.
              </p>

              <div className="space-y-8">
                {[
                  { icon: Mail, label: "Email", value: "hello@tenvasol.com" },
                  { icon: Phone, label: "Phone", value: "+1 (555) 123-4567" },
                  { icon: MapPin, label: "Location", value: "Innovation District, Tech City" },
                ].map((contact, index) => (
                  <motion.div
                    key={contact.label}
                    className="flex items-center space-x-4 group cursor-pointer"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ x: 10 }}
                  >
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      <contact.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-400">{contact.label}</div>
                      <div className="text-white font-semibold">{contact.value}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 border-gray-700/50 backdrop-blur-sm">
                <CardContent className="p-8">
                  <form className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <motion.div whileFocus={{ scale: 1.02 }}>
                        <Input
                          placeholder="Your Name"
                          className="bg-gray-800/50 border-gray-600/50 text-white placeholder-gray-400 h-12 rounded-xl focus:border-blue-500 transition-colors"
                        />
                      </motion.div>
                      <motion.div whileFocus={{ scale: 1.02 }}>
                        <Input
                          type="email"
                          placeholder="Your Email"
                          className="bg-gray-800/50 border-gray-600/50 text-white placeholder-gray-400 h-12 rounded-xl focus:border-blue-500 transition-colors"
                        />
                      </motion.div>
                    </div>
                    <motion.div whileFocus={{ scale: 1.02 }}>
                      <Input
                        placeholder="Project Budget"
                        className="bg-gray-800/50 border-gray-600/50 text-white placeholder-gray-400 h-12 rounded-xl focus:border-blue-500 transition-colors"
                      />
                    </motion.div>
                    <motion.div whileFocus={{ scale: 1.02 }}>
                      <Textarea
                        placeholder="Tell us about your project..."
                        rows={6}
                        className="bg-gray-800/50 border-gray-600/50 text-white placeholder-gray-400 rounded-xl focus:border-blue-500 transition-colors resize-none"
                      />
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button
                        type="submit"
                        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white h-12 rounded-xl font-semibold text-lg relative overflow-hidden group"
                      >
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600"
                          initial={{ x: "-100%" }}
                          whileHover={{ x: "0%" }}
                          transition={{ duration: 0.3 }}
                        />
                        <span className="relative z-10">Send Message</span>
                      </Button>
                    </motion.div>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 border-t border-gray-800/50">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <motion.div
              className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4 md:mb-0"
              whileHover={{ scale: 1.05 }}
            >
              Tenvasol
            </motion.div>
            <div className="text-gray-400 text-center md:text-right">
              <p>&copy; {new Date().getFullYear()} Tenvasol. Crafting digital excellence.</p>
              <p className="text-sm mt-1">Made with ❤️ and lots of coffee</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
