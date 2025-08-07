"use client";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle,
  Cloud,
  Code,
  Database,
  Palette,
  Shield,
  Smartphone,
} from "lucide-react";
import Image from "next/image";

const ServicesPageTemplate = () => {
  const services = [
    {
      icon: Code,
      title: "Custom Software Development",
      description:
        "Tailored software solutions built from the ground up to meet your specific business requirements and objectives.",
      features: [
        "Full-stack web applications",
        "Enterprise software solutions",
        "API development and integration",
        "Legacy system modernization",
        "Performance optimization",
        "Scalable architecture design",
      ],
      technologies: ["React", "Node.js", "Python", "Java", ".NET"],
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      icon: Smartphone,
      title: "Mobile App Development",
      description:
        "Native and cross-platform mobile applications that deliver exceptional user experiences across all devices.",
      features: [
        "iOS and Android native apps",
        "React Native development",
        "Flutter applications",
        "Progressive Web Apps (PWA)",
        "App Store optimization",
        "Mobile UI/UX design",
      ],
      technologies: ["React Native", "Flutter", "Swift", "Kotlin", "Xamarin"],
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description:
        "User-centered design solutions that create intuitive, engaging, and conversion-focused digital experiences.",
      features: [
        "User research and analysis",
        "Wireframing and prototyping",
        "Visual design and branding",
        "Usability testing",
        "Design system creation",
        "Responsive design",
      ],
      technologies: ["Figma", "Adobe XD", "Sketch", "InVision", "Principle"],
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      icon: Cloud,
      title: "Cloud Solutions & DevOps",
      description:
        "Scalable cloud infrastructure and DevOps practices that ensure reliability, security, and optimal performance.",
      features: [
        "Cloud migration services",
        "Infrastructure as Code",
        "CI/CD pipeline setup",
        "Container orchestration",
        "Monitoring and logging",
        "Security implementation",
      ],
      technologies: ["AWS", "Azure", "GCP", "Docker", "Kubernetes"],
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      icon: Database,
      title: "Data Analytics & AI",
      description:
        "Transform your data into actionable insights with advanced analytics and artificial intelligence solutions.",
      features: [
        "Data warehouse design",
        "Business intelligence dashboards",
        "Machine learning models",
        "Predictive analytics",
        "Data visualization",
        "Real-time analytics",
      ],
      technologies: [
        "Python",
        "TensorFlow",
        "Power BI",
        "Tableau",
        "Apache Spark",
      ],
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      icon: Shield,
      title: "Cybersecurity Services",
      description:
        "Comprehensive security solutions to protect your digital assets and ensure compliance with industry standards.",
      features: [
        "Security audits and assessments",
        "Penetration testing",
        "Compliance consulting",
        "Security training",
        "Incident response",
        "Security monitoring",
      ],
      technologies: ["OWASP", "ISO 27001", "GDPR", "SOC 2", "PCI DSS"],
      image: "/placeholder.svg?height=400&width=600",
    },
  ];

  const processSteps = [
    {
      step: "01",
      title: "Discovery & Analysis",
      description:
        "We start by understanding your business goals, target audience, and technical requirements through comprehensive research and stakeholder interviews.",
    },
    {
      step: "02",
      title: "Strategy & Planning",
      description:
        "Based on our findings, we develop a detailed project roadmap, technical architecture, and implementation strategy tailored to your needs.",
    },
    {
      step: "03",
      title: "Design & Prototyping",
      description:
        "Our design team creates wireframes, mockups, and interactive prototypes to visualize the solution before development begins.",
    },
    {
      step: "04",
      title: "Development & Testing",
      description:
        "Using agile methodologies, we build your solution with regular testing, code reviews, and quality assurance throughout the process.",
    },
    {
      step: "05",
      title: "Deployment & Support",
      description:
        "We handle the deployment process and provide ongoing support, maintenance, and optimization to ensure long-term success.",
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
              OUR SERVICES
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 leading-relaxed">
              Comprehensive technology solutions designed to accelerate your
              business growth and digital transformation journey.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div
                key={index}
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
                    className="relative group"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="absolute inset-0 bg-emerald-200 rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity" />
                    <div className="relative bg-white rounded-3xl overflow-hidden border border-gray-200 shadow-lg">
                      <Image
                        src={service.image || "/placeholder.svg"}
                        alt={service.title}
                        width={600}
                        height={400}
                        className="w-full h-80 object-cover"
                      />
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
                    <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                      <service.icon className="w-8 h-8 text-white" />
                    </div>

                    <h3 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
                      {service.title}
                    </h3>
                    <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                      {service.description}
                    </p>

                    <div className="mb-8">
                      <h4 className="text-lg font-semibold text-gray-900 mb-4">
                        Key Features:
                      </h4>
                      <div className="grid md:grid-cols-2 gap-3">
                        {service.features.map((feature, featureIndex) => (
                          <div
                            key={featureIndex}
                            className="flex items-center space-x-3"
                          >
                            <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                            <span className="text-gray-600">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mb-8">
                      <h4 className="text-lg font-semibold text-gray-900 mb-4">
                        Technologies:
                      </h4>
                      <div className="flex flex-wrap gap-3">
                        {service.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 bg-emerald-100 text-emerald-700 text-sm rounded-full border border-emerald-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <motion.button
                      className="text-emerald-600 hover:text-emerald-700 font-semibold text-lg flex items-center"
                      whileHover={{ x: 10 }}
                    >
                      Learn More
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </motion.button>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-black mb-6 text-emerald-600">
              OUR PROCESS
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A proven methodology that ensures successful project delivery
              every time.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-5 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="w-16 h-16 bg-emerald-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {step.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-emerald-600">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
              Let's discuss how our services can help transform your business
              and achieve your goals.
            </p>
            <motion.button
              className="bg-white text-emerald-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Started Today
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPageTemplate;
