import { projects } from "@/data";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

const PortfolioSection = () => {
  return (
    <section id="work" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl font-black mb-6 text-emerald-600">
            FEATURED WORK
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl">
            Showcasing our most impactful projects that have transformed
            businesses and delighted users.
          </p>
        </motion.div>

        <div className="space-y-24">
          {projects.map((project, index) => (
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

                  <div className="grid grid-cols-3 gap-6 mb-8">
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
                        className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full border border-gray-200 hover:bg-emerald-600 hover:text-white transition-colors duration-100"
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
  );
};

export default PortfolioSection;
