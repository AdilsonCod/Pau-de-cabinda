import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Star, GraduationCap, BookOpen, Briefcase, ChevronRight, X, ArrowRight } from 'lucide-react';
import { atualidades } from '@/data/content';

const iconMap = {
  star: Star,
  'graduation-cap': GraduationCap,
  'book-open': BookOpen,
  briefcase: Briefcase,
};

export const CurrentSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedItem, setSelectedItem] = useState<typeof atualidades[0] | null>(null);

  const scrollToContact = () => {
    const element = document.getElementById('contato');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setSelectedItem(null);
  };

  return (
    <section id="atualmente" className="py-24 relative" ref={ref}>
      <div className="container-editorial">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="accent-line mb-4" />
          <h2 className="heading-section">Atualmente</h2>
          <p className="text-editorial mt-2">O que estou fazendo hoje</p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid sm:grid-cols-2 gap-6">
          {atualidades.map((item, index) => {
            const Icon = iconMap[item.icone as keyof typeof iconMap] || Star;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.1 * index }}
                className="card-editorial group cursor-pointer"
                onClick={() => setSelectedItem(item)}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-accent flex items-center justify-center flex-shrink-0 shadow-glow">
                    <Icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-serif text-lg font-medium text-foreground group-hover:text-primary transition-colors">
                      {item.titulo}
                    </h3>
                    <p className="text-muted-foreground mt-1">{item.descricao}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all flex-shrink-0" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Detail Modal */}
      {selectedItem && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg z-50 p-4"
          >
            <div className="card-editorial">
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 p-2 rounded-lg hover:bg-muted/50 transition-colors"
              >
                <X className="w-5 h-5 text-muted-foreground" />
              </button>

              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-gradient-accent flex items-center justify-center shadow-glow">
                  {(() => {
                    const Icon = iconMap[selectedItem.icone as keyof typeof iconMap] || Star;
                    return <Icon className="w-7 h-7 text-primary-foreground" />;
                  })()}
                </div>
                <div>
                  <h3 className="heading-card text-foreground">{selectedItem.titulo}</h3>
                  <p className="text-muted-foreground">{selectedItem.descricao}</p>
                </div>
              </div>

              <p className="text-editorial mb-6">{selectedItem.detalhes}</p>

              <button onClick={scrollToContact} className="btn-primary w-full">
                Solicitar Proposta
                <ArrowRight className="w-4 h-4 ml-2" />
              </button>
            </div>
          </motion.div>
        </>
      )}
    </section>
  );
};
