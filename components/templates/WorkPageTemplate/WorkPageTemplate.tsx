"use client";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, Github } from "lucide-react";
import Image from "next/image";

const WorkPageTemplate = () => {
  const projects = [
    {
      id: 1,
      title: "FinTech Revolution",
      category: "Financial Technology",
      description:
        "A comprehensive trading platform with real-time analytics, AI-powered insights, and advanced portfolio management features.",
      longDescription:
        "This revolutionary fintech platform transforms how users interact with financial markets. Built with cutting-edge technology, it provides real-time market data, advanced charting tools, and AI-driven investment recommendations. The platform handles over $2M in daily transactions and serves 50,000+ active users.",
      image: "/placeholder.svg?height=600&width=800",
      images: [
        "/placeholder.svg?height=400&width=600",
        "/placeholder.svg?height=400&width=600",
        "/placeholder.svg?height=400&width=600",
      ],
      tech: [
        "Next.js",
        "Python",
        "TensorFlow",
        "WebSocket",
        "PostgreSQL",
        "Redis",
      ],
      metrics: {
        users: "50K+",
        transactions: "$2M+",
        uptime: "99.9%",
        performance: "< 100ms",
      },
      features: [
        "Real-time market data streaming",
        "AI-powered investment recommendations",
        "Advanced portfolio analytics",
        "Multi-factor authentication",
        "Mobile-responsive design",
        "API integration with major exchanges",
      ],
      challenges: [
        "Handling high-frequency trading data",
        "Ensuring sub-100ms response times",
        "Implementing robust security measures",
        "Scaling to handle 50K+ concurrent users",
      ],
      results: [
        "300% increase in user engagement",
        "50% reduction in transaction processing time",
        "99.9% uptime achievement",
        "Zero security incidents",
      ],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/example",
    },
    {
      id: 2,
      title: "HealthCare Connect",
      category: "Healthcare Technology",
      description:
        "A comprehensive telemedicine platform connecting patients with healthcare providers through secure video consultations.",
      longDescription:
        "HealthCare Connect revolutionizes healthcare delivery by providing a secure, HIPAA-compliant platform for virtual consultations. The platform includes features for appointment scheduling, medical record management, prescription handling, and integrated payment processing.",
      image: "/placeholder.svg?height=600&width=800",
      images: [
        "/placeholder.svg?height=400&width=600",
        "/placeholder.svg?height=400&width=600",
        "/placeholder.svg?height=400&width=600",
      ],
      tech: ["React Native", "Node.js", "MongoDB", "WebRTC", "Stripe", "AWS"],
      metrics: {
        patients: "25K+",
        consultations: "100K+",
        satisfaction: "4.9/5",
        providers: "500+",
      },
      features: [
        "HD video consultations",
        "Electronic health records",
        "Prescription management",
        "Appointment scheduling",
        "Payment processing",
        "Multi-platform support",
      ],
      challenges: [
        "HIPAA compliance requirements",
        "Real-time video quality optimization",
        "Cross-platform compatibility",
        "Secure data transmission",
      ],
      results: [
        "25,000+ patients onboarded",
        "100,000+ successful consultations",
        "4.9/5 average satisfaction rating",
        "40% reduction in no-show rates",
      ],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/example",
    },
    {
      id: 3,
      title: "EcoSmart Cities",
      category: "IoT & Smart Cities",
      description:
        "An intelligent city management system with IoT integration, predictive analytics, and real-time monitoring capabilities.",
      longDescription:
        "EcoSmart Cities is a comprehensive smart city management platform that integrates IoT sensors, machine learning algorithms, and real-time data processing to optimize urban infrastructure. The system monitors everything from traffic flow to energy consumption, helping cities become more efficient and sustainable.",
      image: "/placeholder.svg?height=600&width=800",
      images: [
        "/placeholder.svg?height=400&width=600",
        "/placeholder.svg?height=400&width=600",
        "/placeholder.svg?height=400&width=600",
      ],
      tech: [
        "React",
        "IoT",
        "Machine Learning",
        "PostgreSQL",
        "Apache Kafka",
        "Docker",
      ],
      metrics: {
        sensors: "10K+",
        cities: "15",
        efficiency: "+40%",
        savings: "$2M+",
      },
      features: [
        "IoT sensor network management",
        "Predictive maintenance algorithms",
        "Real-time dashboard analytics",
        "Energy consumption optimization",
        "Traffic flow management",
        "Environmental monitoring",
      ],
      challenges: [
        "Managing 10,000+ IoT sensors",
        "Processing real-time data streams",
        "Ensuring system reliability",
        "Integrating with legacy systems",
      ],
      results: [
        "40% improvement in city efficiency",
        "$2M+ in operational savings",
        "15 cities successfully deployed",
        "30% reduction in energy consumption",
      ],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/example",
    },
    {
      id: 4,
      title: "EduLearn Platform",
      category: "Education Technology",
      description:
        "A comprehensive e-learning platform with interactive courses, progress tracking, and AI-powered personalized learning paths.",
      image: "/placeholder.svg?height=600&width=800",
      tech: ["Vue.js", "Laravel", "MySQL", "WebRTC", "AWS S3"],
      metrics: { students: "15K+", courses: "200+", completion: "85%" },
    },
    {
      id: 5,
      title: "RetailMax Analytics",
      category: "Retail & E-commerce",
      description:
        "Advanced analytics dashboard for retail businesses with inventory management, sales forecasting, and customer insights.",
      image: "/placeholder.svg?height=600&width=800",
      tech: ["Angular", "Python", "TensorFlow", "PostgreSQL", "Redis"],
      metrics: { retailers: "100+", revenue: "+25%", accuracy: "94%" },
    },
    {
      id: 6,
      title: "LogiTrack Pro",
      category: "Logistics & Supply Chain",
      description:
        "Real-time logistics tracking system with route optimization, fleet management, and predictive delivery analytics.",
      image: "/placeholder.svg?height=600&width=800",
      tech: ["React", "Node.js", "MongoDB", "Google Maps API", "Socket.io"],
      metrics: { deliveries: "1M+", efficiency: "+35%", satisfaction: "4.8/5" },
    },
  ];

  const categories = [
    "All",
    "Financial Technology",
    "Healthcare Technology",
    "IoT & Smart Cities",
    "Education Technology",
    "Retail & E-commerce",
    "Logistics & Supply Chain",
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
              OUR WORK
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 leading-relaxed">
              Showcasing our most impactful projects that have transformed
              businesses and created exceptional digital experiences.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Categories */}
      <section className="py-12 bg-white border-b border-gray-200">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category, index) => (
              <motion.button
                key={category}
                className="px-6 py-2 rounded-full border border-gray-300 text-gray-600 hover:border-emerald-600 hover:text-emerald-600 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="space-y-32">
            {projects.slice(0, 3).map((project, index) => (
              <motion.div
                key={project.id}
                className={`grid lg:grid-cols-2 gap-16 items-center ${
                  index % 2 === 1 ? "lg:grid-flow-col-dense" : ""
                }`}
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
                    <div className="absolute inset-0 bg-emerald-200 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-300 opacity-30" />
                    <div className="relative bg-white rounded-3xl overflow-hidden border border-gray-200 shadow-lg">
                      <Image
                        src={project.image || "/placeholder.svg"}
                        alt={project.title}
                        width={800}
                        height={600}
                        className="w-full h-auto md:h-[400px] object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="flex space-x-3">
                          <button className="bg-white/20 backdrop-blur-sm text-white p-2 rounded-lg hover:bg-white/30 transition-colors">
                            <ExternalLink size={20} />
                          </button>
                          <button className="bg-white/20 backdrop-blur-sm text-white p-2 rounded-lg hover:bg-white/30 transition-colors">
                            <Github size={20} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>

                <div
                  className={
                    index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""
                  }
                >
                  <motion.div
                    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    viewport={{ once: true }}
                  >
                    <div className="inline-block px-4 py-2 bg-emerald-100 rounded-full text-sm text-emerald-700 mb-6 border border-emerald-200">
                      {project.category}
                    </div>
                    <h3 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
                      {project.title}
                    </h3>
                    <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                      {Object.entries(project.metrics).map(([key, value]) => (
                        <div key={key} className="text-center">
                          <div className="text-2xl font-bold text-emerald-600 mb-1">
                            {value}
                          </div>
                          <div className="text-sm text-gray-500 capitalize">
                            {key}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-3 mb-8">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full border border-gray-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <motion.button
                      className="text-emerald-600 hover:text-emerald-700 font-semibold text-lg flex items-center"
                      whileHover={{ x: 10 }}
                    >
                      View Case Study
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </motion.button>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* All Projects Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-black mb-6 text-emerald-600">
              ALL PROJECTS
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Explore our complete portfolio of successful projects across
              various industries.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                className="group cursor-pointer"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
              >
                <div className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="relative overflow-hidden">
                    <Image
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      width={400}
                      height={300}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-emerald-600 text-white text-xs rounded-full">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-emerald-600 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.tech.length > 3 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                          +{project.tech.length - 3} more
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex space-x-4 text-sm text-gray-500">
                        {Object.entries(project.metrics)
                          .slice(0, 2)
                          .map(([key, value]) => (
                            <div key={key}>
                              <span className="font-semibold text-emerald-600">
                                {value}
                              </span>{" "}
                              {key}
                            </div>
                          ))}
                      </div>
                      <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default WorkPageTemplate;
