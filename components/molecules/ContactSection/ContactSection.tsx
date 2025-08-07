"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-black mb-8 text-emerald-600">
              LET'S CREATE SOMETHING AMAZING
            </h2>
            <p className="text-xl text-gray-600 mb-12 leading-relaxed">
              Ready to transform your vision into reality? Let's discuss your
              project and explore the possibilities together.
            </p>

            <div className="space-y-8">
              {[
                { icon: Mail, label: "Email", value: "hello@xenvasol.com" },
                { icon: Phone, label: "Phone", value: "+92 343 7467362" },
                {
                  icon: MapPin,
                  label: "Location",
                  value: "Lahore, Pakistan",
                },
              ].map((contact, index) => (
                <motion.div
                  key={contact.label}
                  className="flex items-center space-x-4 group cursor-pointer"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ x: 10 }}
                >
                  <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <contact.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">{contact.label}</div>
                    <div className="text-gray-900 font-semibold">
                      {contact.value}
                    </div>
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
            <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg">
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <motion.div>
                    <input
                      type="text"
                      placeholder="Your Name"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-emerald-500 focus:outline-none transition-colors"
                    />
                  </motion.div>
                  <motion.div>
                    <input
                      type="email"
                      placeholder="Your Email"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-emerald-500 focus:outline-none transition-colors"
                    />
                  </motion.div>
                </div>
                <motion.div>
                  <input
                    type="text"
                    placeholder="Project Budget"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-emerald-500 focus:outline-none transition-colors"
                  />
                </motion.div>
                <motion.div>
                  <textarea
                    placeholder="Tell us about your project..."
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-emerald-500 focus:outline-none transition-colors resize-none"
                  />
                </motion.div>
                <motion.button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-lg font-semibold text-lg transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Send Message
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
