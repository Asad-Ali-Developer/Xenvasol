import { services } from "@/data";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useState } from "react";

const ServicesSection = () => {
  const [activeService, setActiveService] = useState(0);
  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl font-black mb-6 text-emerald-600">
            SERVICES
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We don't just build software. We craft digital experiences that
            redefine possibilities.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              className="group cursor-pointer"
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              onHoverStart={() => setActiveService(service.id)}
            >
              <div className="bg-white border border-gray-200 rounded-2xl p-8 h-full hover:shadow-xl hover:border-emerald-200 transition-all duration-300 group-hover:scale-105">
                <div className="flex items-start justify-between mb-6">
                  <motion.div
                    className="w-16 h-16 rounded-2xl bg-emerald-600 flex items-center justify-center"
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <service.icon className="w-8 h-8 text-white" />
                  </motion.div>
                  <div className="text-6xl font-black text-gray-100 group-hover:text-emerald-50 transition-colors">
                    0{service.id + 1}
                  </div>
                </div>

                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-2 text-gray-900 group-hover:text-emerald-600 transition-colors">
                    {service.title}
                  </h3>
                  <h4 className="text-xl font-light text-gray-500 mb-4">
                    {service.subtitle}
                  </h4>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="grid grid-cols-1 gap-3">
                    {service.features.map((feature, featureIndex) => (
                      <motion.div
                        key={featureIndex}
                        className="flex items-center space-x-2 text-sm text-gray-500"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.5,
                          delay: featureIndex * 0.1,
                        }}
                      >
                        <div className="w-2 h-2 rounded-full bg-emerald-600" />
                        <span>{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <motion.div
                  className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  whileHover={{ x: 10 }}
                >
                  <button className="text-emerald-600 hover:text-emerald-700 font-semibold flex items-center">
                    Learn More
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </button>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      {false && activeService}
    </section>
  );
};

export default ServicesSection;
