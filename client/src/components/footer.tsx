import { Brain } from "lucide-react";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">
                <Brain className="text-white" size={20} />
              </div>
              <span className="text-xl font-bold">iagenerator333</span>
            </div>
            <p className="text-gray-400 mb-4">
              Tu plataforma líder para aprender inteligencia artificial en español.
            </p>
            <div className="flex space-x-3">
              {['📱', '📸', '🎥', '💬'].map((emoji, index) => (
                <button 
                  key={index}
                  className="text-gray-400 hover:text-white transition-colors text-lg"
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>
          
          {/* Curso */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Curso</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <button 
                  onClick={() => scrollToSection('caracteristicas')} 
                  className="hover:text-white transition-colors"
                >
                  Características
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('testimonios')} 
                  className="hover:text-white transition-colors"
                >
                  Testimonios
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('precio')} 
                  className="hover:text-white transition-colors"
                >
                  Precio
                </button>
              </li>
              <li>
                <button className="hover:text-white transition-colors">
                  Certificación
                </button>
              </li>
            </ul>
          </div>
          
          {/* Herramientas */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Herramientas</h3>
            <ul className="space-y-2 text-gray-400">
              <li><button className="hover:text-white transition-colors">ChatGPT</button></li>
              <li><button className="hover:text-white transition-colors">Sora</button></li>
              <li><button className="hover:text-white transition-colors">Google Gemini</button></li>
              <li><button className="hover:text-white transition-colors">DALL-E</button></li>
            </ul>
          </div>
          
          {/* Soporte */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Soporte</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <button 
                  onClick={() => scrollToSection('contacto')} 
                  className="hover:text-white transition-colors"
                >
                  Contacto
                </button>
              </li>
              <li><button className="hover:text-white transition-colors">FAQ</button></li>
              <li><button className="hover:text-white transition-colors">Términos de Uso</button></li>
              <li><button className="hover:text-white transition-colors">Privacidad</button></li>
            </ul>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2025 iagenerator333. Todos los derechos reservados.
          </p>
          <p className="text-gray-400 text-sm mt-4 md:mt-0">
            Hecho con ❤️ para la comunidad hispanohablante
          </p>
        </div>
      </div>
    </footer>
  );
}
