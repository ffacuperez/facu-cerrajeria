"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';

const slides = [
  {
    url: '/carousel-urgencias.webp',
    title: 'Urgencias las 24 Horas',
    subtitle: 'Llegamos rápido a donde estés. Aperturas residenciales y comerciales sin daños.'
  },
  {
    url: '/carousel-copias.webp',
    title: 'Copias de Alta Precisión',
    subtitle: 'Especialistas en llaves Doble Paleta, Candados y Pines Magnéticos. Duplicados en el acto.'
  },
  {
    url: '/carousel-cerradura.webp',
    title: 'Cambio de Combinación y Cerraduras',
    subtitle: 'Te mudaste o perdiste las llaves? Cambiamos tu combinación o instalamos cerraduras nuevas para tu tranquilidad.'
  }
];

export default function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  }, []);

  // Swipe handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    const threshold = 50; // mínimo de px para considerar swipe

    if (Math.abs(diff) > threshold) {
      if (diff > 0) {
        nextSlide(); // swipe izquierda → siguiente
      } else {
        prevSlide(); // swipe derecha → anterior
      }
    }
  };

  // Autoplay
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(timer);
  }, [currentIndex, nextSlide]);

  return (
    <div
      className="relative h-screen w-full overflow-hidden bg-black group"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      
      {/* Título principal para Google y lectores de pantalla (no cambia el diseño) */}
      <h1 className="sr-only">Cerrajería en Córdoba: cerrajero 24 horas a domicilio</h1>

      {/* Contenedor de Imágenes con Transición de Opacidad */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <Image
            src={slide.url}
            alt=""
            fill
            sizes="100vw"
            quality={70}
            priority={index === 0}
            className="object-cover"
            style={{ objectPosition: 'center 35%' }}
          />
          {/* Overlay y Textos Alineados a la Izquierda */}
          <div className="absolute inset-0 bg-black/60 flex flex-col items-start justify-center px-6 md:px-24">
            <div className={`max-w-3xl transition-all duration-1000 delay-300 transform ${
              index === currentIndex ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}>
              <h2 className="text-white text-5xl md:text-7xl font-bold mb-5 uppercase tracking-tighter drop-shadow-2xl">
                {slide.title}
              </h2>
              <p className="text-perez-silver text-xl md:text-2xl font-light italic max-w-xl drop-shadow-lg">
                {slide.subtitle}
              </p>
            </div>
          </div>
        </div>
      ))}

      {/* Flechas de Navegación */}
      <button 
        onClick={prevSlide}
        aria-label="Slide anterior"
        className="hidden group-hover:block absolute top-1/2 left-6 -translate-y-1/2 z-30 p-4 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white transition-all shadow-2xl"
      >
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
      </button>
      
      <button 
        onClick={nextSlide}
        aria-label="Slide siguiente"
        className="hidden group-hover:block absolute top-1/2 right-6 -translate-y-1/2 z-30 p-4 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white transition-all shadow-2xl"
      >
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
      </button>

      {/* Indicadores (Barras abajo a la izquierda) */}
      <div className="absolute bottom-12 left-6 md:left-24 flex gap-4 z-30">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            aria-label={`Ir al slide ${index + 1}`}
            className={`h-1 transition-all duration-500 rounded-full ${
              index === currentIndex ? 'bg-white w-20' : 'bg-white/30 w-12 hover:bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
}