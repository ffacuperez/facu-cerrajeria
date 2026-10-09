import React from 'react';

const reseñas = [
  {
    nombre: "Karina carnero",
    comentario: "Excelente atención. Super recomendable.",
    estrellas: 5
  },
  {
    nombre: "Diego pérez",
    comentario: "Excelente calidad de atención!!!",
    estrellas: 5
  },
  {
    nombre: "Hernan Poblete",
    comentario: "Servicio Rápido y de Calidad!",
    estrellas: 5
  }
];

// Ficha de Google de la cerrajería (misma que el mapa de Contacto)
const GOOGLE_REVIEW_URL = "https://www.google.com/maps?cid=7292549029850626939";

// Componente pequeño para la estrella dorada
const Star = () => (
  <svg className="w-5 h-5 text-perez-gold fill-current" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

export default function Testimonios() {
  return (
    <section id="testimonios" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        
        {/* Título de la sección */}
        <div className="text-center mb-16">
          <h2 className="text-perez-blue font-bold tracking-[0.2em] uppercase text-xs mb-3">
            Opiniones Reales
          </h2>
          <p className="text-4xl md:text-5xl font-bold text-slate-900">
            Nuestros clientes opinan
          </p>
          <div className="h-1 w-20 bg-perez-gold mx-auto mt-6"></div>
        </div>

        {/* Grid de 3 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {reseñas.map((r, index) => (
            <div 
              key={index} 
              className="bg-white p-8 border border-slate-100 shadow-xl shadow-slate-200/50 relative hover:-translate-y-3 transition-all duration-500 group"
            >
              {/* Comilla decorativa en azul marino */}
              <span className="absolute top-4 right-6 text-6xl text-perez-blue/10 font-serif group-hover:text-perez-blue/20 transition-colors">
                &ldquo;
              </span>

              {/* Estrellas Doradas */}
              <div className="flex gap-1 mb-6">
                {[...Array(r.estrellas)].map((_, i) => <Star key={i} />)}
              </div>

              {/* Texto de la reseña */}
              <p className="text-slate-600 leading-relaxed mb-8 italic">
                "{r.comentario}"
              </p>

              {/* Autor */}
              <div className="flex items-center gap-3 border-t border-slate-50 pt-6">
                <div className="h-10 w-10 bg-perez-blue rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {r.nombre.charAt(0)}
                </div>
                <p className="font-bold text-perez-blue uppercase text-sm tracking-wider">
                  {r.nombre}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Llamado a dejar reseña en Google */}
        <div className="mt-20 bg-white border border-slate-100 border-b-8 border-b-perez-blue shadow-xl shadow-slate-200/50 p-10 md:p-14 text-center max-w-3xl mx-auto">
          <div className="flex justify-center gap-1 mb-6">
            {[...Array(5)].map((_, i) => <Star key={i} />)}
          </div>
          <p className="text-3xl md:text-4xl font-bold text-slate-900">
            ¡Tu reseña nos ayuda a crecer!
          </p>
          <div className="h-1 w-16 bg-perez-gold mx-auto mt-6 mb-10"></div>
          <a
            href="https://g.page/r/CXu7XX-0VjRlEBM/review"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-perez-blue text-white font-bold py-4 px-10 hover:bg-slate-800 transition-all uppercase text-xs tracking-widest shadow-lg"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Dejanos tu opinión en Google
          </a>
        </div>

      </div>
    </section>
  );
}