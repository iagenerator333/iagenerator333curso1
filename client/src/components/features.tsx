import { motion } from "framer-motion";
import { Bot, Video, Brain, Image, Code, Award, Check } from "lucide-react";

const features = [
  {
    icon: Bot,
    title: "ChatGPT & GPT-4",
    description: "Domina el uso profesional de ChatGPT, aprende prompting avanzado y maximiza tu productividad."
  },
  {
    icon: Video,
    title: "Sora & Creación de Video",
    description: "Aprende a generar videos impresionantes con IA, desde conceptos básicos hasta técnicas avanzadas."
  },
  {
    icon: Brain,
    title: "Google Gemini",
    description: "Explora las capacidades de Gemini y aprende a integrarla en tus proyectos profesionales."
  },
  {
    icon: Image,
    title: "Generación de Imágenes",
    description: "Crea imágenes profesionales con DALL-E, Midjourney y otras herramientas de IA generativa."
  },
  {
    icon: Code,
    title: "Programación con IA",
    description: "Acelera tu desarrollo con GitHub Copilot, Claude y otras herramientas de programación asistida."
  },
  {
    icon: Award,
    title: "Certificación Incluida",
    description: "Recibe un certificado digital que valide tus conocimientos en inteligencia artificial."
  }
];

const benefits = [
  "12+ horas de video en alta calidad",
  "Recursos descargables y plantillas",
  "Acceso de por vida al contenido",
  "Actualizaciones gratuitas",
  "Comunidad privada de Discord",
  "Soporte técnico incluido"
];

export default function Features() {
  return (
    <section id="caracteristicas" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            ¿Por qué elegir nuestro curso?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Aprende las herramientas de IA más demandadas del mercado con un método práctico y efectivo
          </p>
        </motion.div>
        
        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <motion.div 
                key={feature.title}
                className="card-hover bg-white p-8 rounded-2xl border border-gray-200 text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="w-16 h-16 gradient-bg rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <IconComponent className="text-white" size={24} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
        
        {/* Additional Benefits */}
        <motion.div 
          className="bg-gray-50 rounded-2xl p-8 md:p-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Lo que incluye el curso:</h3>
              <ul className="space-y-3">
                {benefits.map((benefit, index) => (
                  <motion.li 
                    key={benefit}
                    className="flex items-center space-x-3"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <Check className="text-green-500" size={20} />
                    <span className="text-gray-700">{benefit}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Estudiantes aprendiendo tecnología moderna" 
                className="rounded-xl shadow-lg w-full h-auto"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
