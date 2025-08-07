import { motion } from "framer-motion";
import { Users, Star, Clock } from "lucide-react";
import { Link } from "wouter";

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="inicio" className="relative py-20 lg:py-32 hero-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Hero Content */}
          <motion.div 
            className="text-center lg:text-left"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Domina la <span className="gradient-text">Inteligencia Artificial</span> desde cero
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Conviértete en un experto en IA con nuestro curso completo en español. Aprende ChatGPT, Sora, Gemini y las herramientas más avanzadas del mercado.
            </p>
            
            {/* Hero Stats */}
            <div className="flex flex-col sm:flex-row gap-6 mb-8">
              <motion.div 
                className="flex items-center justify-center lg:justify-start space-x-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="w-10 h-10 gradient-bg rounded-full flex items-center justify-center">
                  <Users className="text-white" size={20} />
                </div>
                <span className="text-gray-700 font-medium">+2,500 estudiantes</span>
              </motion.div>
              <motion.div 
                className="flex items-center justify-center lg:justify-start space-x-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <div className="w-10 h-10 gradient-bg rounded-full flex items-center justify-center">
                  <Star className="text-white" size={20} />
                </div>
                <span className="text-gray-700 font-medium">4.9/5 calificación</span>
              </motion.div>
              <motion.div 
                className="flex items-center justify-center lg:justify-start space-x-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <div className="w-10 h-10 gradient-bg rounded-full flex items-center justify-center">
                  <Clock className="text-white" size={20} />
                </div>
                <span className="text-gray-700 font-medium">12+ horas de contenido</span>
              </motion.div>
            </div>
            
            {/* CTA Buttons */}
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <Link href="/pago">
                <button className="px-8 py-4 gradient-bg text-white font-semibold rounded-lg hover:scale-105 transition-all duration-300 text-center">
                  Comenzar Ahora
                </button>
              </Link>
              <button 
                onClick={() => scrollToSection('caracteristicas')} 
                className="px-8 py-4 border-2 border-purple-500 text-purple-600 font-semibold rounded-lg hover:bg-purple-50 transition-all duration-300 text-center"
              >
                Ver Más Info
              </button>
            </motion.div>
          </motion.div>
          
          {/* Hero Video */}
          <motion.div 
            className="animate-fade-in"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="youtube-container shadow-2xl">
              <iframe 
                src="https://www.youtube.com/embed/DP-nMWyhsVY" 
                title="Curso de Inteligencia Artificial"
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen>
              </iframe>
            </div>
            <p className="text-center text-sm text-gray-500 mt-4">Vista previa del curso</p>
          </motion.div>
        </div>
      </div>
      
      {/* Background Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse-slow"></div>
      <div className="absolute bottom-20 left-10 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse-slow"></div>
    </section>
  );
}
