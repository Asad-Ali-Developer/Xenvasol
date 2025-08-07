"use client";
import { motion } from "framer-motion";
import {
  Award,
  Globe,
  Heart,
  Lightbulb,
  Target,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import Image from "next/image";

const AboutPageTemplate = () => {
  const stats = [
    { number: "100+", label: "Projects Completed", icon: Target },
    { number: "50+", label: "Happy Clients", icon: Heart },
    { number: "5+", label: "Years Experience", icon: TrendingUp },
    { number: "15+", label: "Team Members", icon: Users },
    { number: "24/7", label: "Support Available", icon: Zap },
    { number: "99.9%", label: "Uptime Guarantee", icon: Award },
  ];

  const values = [
    {
      icon: Lightbulb,
      title: "Innovation",
      description:
        "We constantly push the boundaries of technology to deliver cutting-edge solutions that give our clients a competitive advantage.",
    },
    {
      icon: Users,
      title: "Collaboration",
      description:
        "We believe in working closely with our clients as partners, ensuring transparent communication and shared success.",
    },
    {
      icon: Award,
      title: "Excellence",
      description:
        "We maintain the highest standards in everything we do, from code quality to customer service and project delivery.",
    },
    {
      icon: Globe,
      title: "Impact",
      description:
        "We're committed to creating solutions that make a positive impact on businesses, communities, and the world.",
    },
  ];

  const timeline = [
    {
      year: "2019",
      title: "Company Founded",
      description:
        "Started as a small team of passionate developers with a vision to transform businesses through technology.",
    },
    {
      year: "2020",
      title: "First Major Client",
      description:
        "Secured our first enterprise client and delivered a successful fintech platform that processed millions in transactions.",
    },
    {
      year: "2021",
      title: "Team Expansion",
      description:
        "Grew our team to 10+ specialists and expanded our service offerings to include mobile development and cloud solutions.",
    },
    {
      year: "2022",
      title: "50+ Projects Milestone",
      description:
        "Reached the milestone of 50+ successful projects across various industries including healthcare, finance, and e-commerce.",
    },
    {
      year: "2023",
      title: "International Expansion",
      description:
        "Expanded our services globally and established partnerships with leading technology companies.",
    },
    {
      year: "2024",
      title: "AI & Innovation Focus",
      description:
        "Launched our AI and machine learning division, helping clients leverage artificial intelligence for business growth.",
    },
  ];

  const certifications = [
    {
      name: "AWS Certified Solutions Architect",
      image: "/placeholder.svg?height=100&width=100",
    },
    {
      name: "Google Cloud Professional",
      image: "/placeholder.svg?height=100&width=100",
    },
    {
      name: "Microsoft Azure Expert",
      image: "/placeholder.svg?height=100&width=100",
    },
    {
      name: "ISO 27001 Certified",
      image: "/placeholder.svg?height=100&width=100",
    },
    {
      name: "Agile & Scrum Certified",
      image: "/placeholder.svg?height=100&width=100",
    },
    { name: "GDPR Compliance", image: "/placeholder.svg?height=100&width=100" },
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
              ABOUT US
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 leading-relaxed">
              We are a team of passionate innovators dedicated to transforming
              businesses through cutting-edge technology and exceptional digital
              experiences.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-black mb-8 text-emerald-600">
                OUR STORY
              </h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <p>
                  Founded in 2019, Tenvasol began as a small team of passionate
                  developers and designers who shared a common vision: to help
                  businesses thrive in the digital age through innovative
                  technology solutions.
                </p>
                <p>
                  What started as a local software development company has grown
                  into a trusted partner for businesses worldwide. We've had the
                  privilege of working with startups, scale-ups, and enterprise
                  clients across various industries.
                </p>
                <p>
                  Today, we're proud to be a team of 15+ specialists who are
                  committed to delivering exceptional results and building
                  long-lasting relationships with our clients. Our journey is
                  just beginning, and we're excited about the future we're
                  building together.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Image
                src="/placeholder.svg?height=500&width=600"
                alt="Our Story"
                width={600}
                height={500}
                className="rounded-2xl shadow-lg"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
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
              BY THE NUMBERS
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our achievements and milestones that reflect our commitment to
              excellence.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="text-center group"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <stat.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-4xl font-bold text-emerald-600 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-black mb-6 text-emerald-600">
              OUR VALUES
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The core principles that guide everything we do and shape our
              company culture.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                className="group"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="bg-white border border-gray-200 rounded-2xl p-8 h-full hover:shadow-lg hover:border-emerald-200 transition-all duration-300 group-hover:scale-105">
                  <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-emerald-600 transition-colors">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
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
              OUR JOURNEY
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Key milestones and achievements that have shaped our company's
              growth.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-8 md:left-1/2 transform md:-translate-x-0.5 w-0.5 h-full bg-emerald-200"></div>

              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  className={`relative flex items-center mb-12 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-emerald-600 rounded-full border-4 border-white shadow-lg z-10"></div>

                  {/* Content */}
                  <div
                    className={`w-full md:w-5/12 ${
                      index % 2 === 0
                        ? "md:pr-8 pl-20 md:pl-0"
                        : "md:pl-8 pl-20 md:pl-0"
                    }`}
                  >
                    <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 hover:shadow-xl transition-shadow">
                      <div className="text-2xl font-bold text-emerald-600 mb-2">
                        {item.year}
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-black mb-6 text-emerald-600">
              CERTIFICATIONS
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our team holds industry-leading certifications ensuring the
              highest quality standards.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                className="text-center group"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="bg-gray-100 group-hover:bg-emerald-100 rounded-2xl p-6 transition-colors">
                  <Image
                    src={cert.image || "/placeholder.svg"}
                    alt={cert.name}
                    width={80}
                    height={80}
                    className="mx-auto mb-3 grayscale group-hover:grayscale-0 transition-all"
                  />
                  <h3 className="text-sm font-semibold text-gray-900 group-hover:text-emerald-600 transition-colors">
                    {cert.name}
                  </h3>
                </div>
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
              Ready to Work With Us?
            </h2>
            <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
              Let's discuss how we can help transform your business with
              innovative technology solutions.
            </p>
            <motion.button
              className="bg-white text-emerald-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Start Your Project
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AboutPageTemplate;
