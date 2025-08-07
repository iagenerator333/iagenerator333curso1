import { useState } from "react";
import { Brain, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location, setLocation] = useLocation();

  const navigateToSection = (sectionId: string) => {
    if (location === '/') {
      // If on homepage, scroll to section
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      // If on another page, navigate to homepage with hash
      setLocation(`/#${sectionId}`);
      // Wait for navigation then scroll
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <button 
            onClick={() => setLocation('/')} 
            className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
          >
            <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">
              <Brain className="text-white" size={20} />
            </div>
            <span className="text-xl font-bold text-gray-900">iagenerator333</span>
          </button>
          
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => navigateToSection('inicio')} 
              className="text-gray-600 hover:text-purple-600 transition-colors"
            >
              Inicio
            </button>
            <button 
              onClick={() => navigateToSection('caracteristicas')} 
              className="text-gray-600 hover:text-purple-600 transition-colors"
            >
              Características
            </button>
            <button 
              onClick={() => navigateToSection('testimonios')} 
              className="text-gray-600 hover:text-purple-600 transition-colors"
            >
              Testimonios
            </button>
            <button 
              onClick={() => navigateToSection('precio')} 
              className="text-gray-600 hover:text-purple-600 transition-colors"
            >
              Precio
            </button>
            <button 
              onClick={() => navigateToSection('contacto')} 
              className="text-gray-600 hover:text-purple-600 transition-colors"
            >
              Contacto
            </button>
          </div>
          
          <button 
            className="md:hidden text-gray-600"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-gray-200"
            >
              <div className="py-4 space-y-4">
                <button 
                  onClick={() => navigateToSection('inicio')} 
                  className="block w-full text-left text-gray-600 hover:text-purple-600 transition-colors"
                >
                  Inicio
                </button>
                <button 
                  onClick={() => navigateToSection('caracteristicas')} 
                  className="block w-full text-left text-gray-600 hover:text-purple-600 transition-colors"
                >
                  Características
                </button>
                <button 
                  onClick={() => navigateToSection('testimonios')} 
                  className="block w-full text-left text-gray-600 hover:text-purple-600 transition-colors"
                >
                  Testimonios
                </button>
                <button 
                  onClick={() => navigateToSection('precio')} 
                  className="block w-full text-left text-gray-600 hover:text-purple-600 transition-colors"
                >
                  Precio
                </button>
                <button 
                  onClick={() => navigateToSection('contacto')} 
                  className="block w-full text-left text-gray-600 hover:text-purple-600 transition-colors"
                >
                  Contacto
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}
