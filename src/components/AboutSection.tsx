import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FileText, ExternalLink, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { artigos, areas } from '@/data/content';

export const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="sobre" className="py-24 relative" ref={ref}>
      <div className="container-editorial">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <div className="accent-line mb-4" />
          <h2 className="heading-section">Sobre Mim</h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Main Bio */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-2"
          >
            <div className="flex flex-col sm:flex-row gap-6 sm:gap-8">
              {/* Portrait */}
              <div className="flex-shrink-0 flex justify-center sm:justify-start">
                <div className="w-32 h-40 sm:w-40 sm:h-52 rounded-lg overflow-hidden border border-border">
                  <img
                    src="/pau-de-cabinda.jpg"
                    alt="Pau de Cabinda"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Bio Text */}
              <div className="flex-1 space-y-4 text-justify sm:text-left">
                <p className="text-editorial">
                  Pau de Cabinda é autor, pesquisador, professor e editor, com atuação interdisciplinar nas áreas de Literatura, Linguística, Educação e Estudos Africanos. É doutorando em Estudos Literários pela UFPR, mestre em Estudos da Linguagem e fundador da Editora Afrobooks.
                </p>
                <p className="text-editorial line-clamp-3">
                  Sua trajetória é marcada pelo compromisso com a valorização da produção intelectual africana e negra, pela defesa da universidade pública e pela construção de pontes entre ciência, literatura, educação e intervenção social...
                </p>

                <Link
                  to="/sobre-mim"
                  className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all mt-4 group"
                >
                  Ler biografia completa
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Areas/Tags */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 flex flex-wrap gap-2"
            >
              {areas.slice(0, 6).map((area, index) => (
                <span key={index} className="chip-accent">
                  {area}
                </span>
              ))}
              <Link to="/sobre-mim" className="text-xs text-muted-foreground hover:text-primary transition-colors flex items-center ml-2">
                Ver todas +
              </Link>
            </motion.div>
          </motion.div>

          {/* Research & Articles */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="card-editorial h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <h3 className="heading-card text-foreground">Pesquisa & Artigos</h3>
              </div>

              <ul className="space-y-4">
                {artigos.map((artigo, index) => (
                  <li key={artigo.id}>
                    <a
                      href="#"
                      className="group flex items-start gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <span className="text-primary/60 font-mono text-xs mt-1">0{index + 1}</span>
                      <span className="flex-1 leading-relaxed">{artigo.titulo}</span>
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 mt-1" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
