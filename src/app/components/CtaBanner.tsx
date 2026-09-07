import { MessageCircle } from 'lucide-react';
import { useContent } from '../context/ContentContext';

export function CtaBanner() {
  const { content } = useContent();
  return (
    <section className="py-10 md:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[#c026d3] to-[#a855f7] rounded-2xl p-12 text-center text-white">
          <h3 className="text-3xl md:text-4xl mb-4">
            ¿Listo para tu próxima aventura?
          </h3>
          <p className="text-xl mb-8 text-white/90">
            Únete a miles de viajeros satisfechos y descubre el mundo con nosotros
          </p>
          <a
            href={`https://wa.me/${content.whatsappNumber}?text=Hola!%20Quiero%20planificar%20mi%20próximo%20viaje`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-[#c026d3] px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transition-all"
          >
            <MessageCircle className="w-5 h-5" />
            Planifica tu Viaje Ahora
          </a>
        </div>
      </div>
    </section>
  );
}