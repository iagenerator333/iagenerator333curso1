import { motion } from "framer-motion";
import { Check, Shield } from "lucide-react";
import { Link } from "wouter";

const features = [
  "12+ horas de video HD",
  "ChatGPT, Sora, Gemini y más",
  "Recursos descargables",
  "Certificado digital",
  "Comunidad Discord",
  "Actualizaciones gratuitas",
  "Soporte técnico incluido",
  "Garantía de 30 días"
];

const faqs = [
  {
    question: "¿El curso incluye certificado?",
    answer: "Sí, al completar el curso recibes un certificado digital que valida tus conocimientos en IA."
  },
  {
    question: "¿Cuánto tiempo tengo de acceso?",
    answer: "El acceso es de por vida, incluyendo todas las actualizaciones futuras del contenido."
  },
  {
    question: "¿Necesito conocimientos previos?",
    answer: "No, el curso está diseñado para principiantes. Comenzamos desde lo básico hasta nivel avanzado."
  }
];

export default function Pricing() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="precio" className="py-20 bg-white">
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
            Acceso completo al curso
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Una inversión que transformará tu carrera profesional
          </p>
        </motion.div>
        
        {/* Pricing Card */}
        <motion.div 
          className="max-w-lg mx-auto mb-16"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="card-hover bg-white border-2 border-purple-200 rounded-3xl p-8 shadow-xl relative overflow-hidden">
            
            {/* Popular Badge */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="gradient-bg px-6 py-2 rounded-full text-white font-semibold text-sm">
                MÁS POPULAR
              </div>
            </div>
            
            {/* Pricing Header */}
            <div className="text-center mb-8 mt-4">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Curso Completo de IA</h3>
              
              {/* Price Display */}
              <div className="mb-4">
                <div className="text-5xl font-bold gradient-text mb-2">2.560 VES</div>
                <div className="text-lg text-gray-500">($20 USD aprox.)</div>
                <div className="text-sm text-gray-400 mt-1">Tipo de cambio BCV: ~128 VES/USD</div>
              </div>
              
              <p className="text-gray-600">Acceso completo de por vida</p>
            </div>
            
            {/* Features List */}
            <div className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <motion.div 
                  key={feature}
                  className="flex items-center space-x-3"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Check className="text-green-500" size={18} />
                  <span className="text-gray-700">{feature}</span>
                </motion.div>
              ))}
            </div>
            
            {/* CTA Button */}
            <Link href="/pago">
              <motion.button 
                className="w-full py-4 gradient-bg text-white font-bold rounded-xl hover:scale-105 transition-all duration-300 text-lg"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Inscribirme Ahora
              </motion.button>
            </Link>
            
            {/* Payment Methods */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-500 mb-3">Métodos de pago disponibles:</p>
              <div className="flex justify-center space-x-4 text-2xl text-gray-400">
                <span>💳</span>
                <span>💰</span>
                <span>📱</span>
                <span>🏦</span>
              </div>
            </div>
            
            {/* Guarantee */}
            <div className="mt-6 p-4 bg-green-50 rounded-xl">
              <div className="flex items-center justify-center space-x-2 text-green-700">
                <Shield size={16} />
                <span className="font-medium text-sm">Garantía de satisfacción 30 días</span>
              </div>
            </div>
          </div>
        </motion.div>
        
        {/* FAQ Section */}
        <motion.div 
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">Preguntas Frecuentes</h3>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div 
                key={faq.question}
                className="border border-gray-200 rounded-lg p-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <h4 className="font-semibold text-gray-900 mb-2">{faq.question}</h4>
                <p className="text-gray-600">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
