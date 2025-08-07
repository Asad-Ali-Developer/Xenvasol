"use client";

import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="py-16 bg-white border-t border-gray-200">
      <div className=" mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <motion.div
            className="text-2xl font-bold text-emerald-600 mb-4 md:mb-0"
            whileHover={{ scale: 1.05 }}
          >
            Xenvasol
          </motion.div>
          <div className="text-gray-600 text-center md:text-right">
            <p>
              &copy; {new Date().getFullYear()} Xenvasol. Crafting digital
              excellence.
            </p>
            {/* <p className="text-sm mt-1">Made with ❤️ and lots of coffee</p> */}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
