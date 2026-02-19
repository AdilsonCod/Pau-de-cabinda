import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Award, BookOpen, Users } from 'lucide-react';
import { useState } from 'react';
import { PalestraModal } from './PalestraModal';
import heroPhoto from '@/assets/hero-photo.png';

const credentials = [
  { icon: Award, text: 'Diretor editorial da Terapia Lírica (2019–2025)' },
  { icon: BookOpen, text: 'Escritor e CEO da Editora Afrobooks (2025)' },
  { icon: Sparkles, text: 'Curador do espaço "Vozes Negras" — Bienal do Livro do Paraná (2025)' },
  { icon: Users, text: 'Redator da Associação Internacional de Escritores (IAPWE) (2025)' },
];

export const HeroSection = () => {
  const [isPalestraModalOpen, setIsPalestraModalOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Background Image - Right Side */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Gradient overlays */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gold/5 rounded-full blur-3xl" />
        </div>

        {/* Hero Image - Full Right Side */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="absolute top-0 right-0 w-full lg:w-1/2 h-full hidden lg:block"
        >
          <div className="relative w-full h-full">
            {/* Image */}
            <img
              src={heroPhoto}
              alt="Pau de Cabinda - Escritor, Professor e Curador"
              className="w-full h-full object-cover object-top"
            />
            {/* Gradient fade to blend with background - more subtle */}
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
          </div>
        </motion.div>

        <div className="container-editorial relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Column - Content */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="order-2 lg:order-1"
            >
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 mb-6"
              >
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-primary">Professor de Literaturas Africanas</span>
              </motion.div>

              {/* Name */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="heading-display mb-4"
              >
                PAU DE CABINDA
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-base sm:text-xl md:text-2xl font-light tracking-wider text-muted-foreground mb-6 sm:mb-8"
              >
                ESCRITOR / PROFESSOR / CURADOR
              </motion.p>

              {/* Credentials */}
              <motion.ul
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="space-y-2 sm:space-y-3 mb-8 sm:mb-10"
              >
                {credentials.map((cred, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="flex items-start gap-2 sm:gap-3 text-sm sm:text-base text-editorial"
                  >
                    <cred.icon className="w-4 h-4 sm:w-5 sm:h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>{cred.text}</span>
                  </motion.li>
                ))}
              </motion.ul>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
                className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4"
              >
                <button
                  onClick={() => scrollToSection('livros')}
                  className="btn-primary group"
                >
                  Ver Livros
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={() => scrollToSection('consultoria')}
                  className="btn-outline"
                >
                  Consultoria
                </button>
                <button
                  onClick={() => setIsPalestraModalOpen(true)}
                  className="btn-ghost"
                >
                  Convite para Palestra
                </button>
              </motion.div>

            </motion.div>

            {/* Right Column - Mobile Image Only */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="order-1 lg:order-2 flex justify-center lg:hidden"
            >
              <div className="relative">
                <div className="relative w-56 h-72 sm:w-72 sm:h-96 rounded-xl overflow-hidden">
                  <img
                    src={heroPhoto}
                    alt="Pau de Cabinda - Escritor, Professor e Curador"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2"
          >
            <div className="w-1.5 h-3 bg-primary rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      <PalestraModal
        isOpen={isPalestraModalOpen}
        onClose={() => setIsPalestraModalOpen(false)}
      />
    </>
  );
};
