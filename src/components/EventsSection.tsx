import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, GraduationCap, BookOpen, Building, X, ChevronLeft, ChevronRight, ArrowRight, Images } from 'lucide-react';
import { eventos, Evento } from '@/data/content';



const atuacoes = [
  {
    id: 'curadoria',
    titulo: 'Curadoria Cultural',
    subtitulo: 'Curador do espaço "Vozes Negras" na Bienal Internacional do Livro do Paraná',
    descricao: 'Foco em debates sobre literatura afro-brasileira, africana e diaspórica, promovendo o protagonismo negro na cena literária nacional.',
    icon: Star,
  },
  {
    id: 'docencia',
    titulo: 'Docência',
    subtitulo: 'Professor de Literaturas Africanas em Língua Portuguesa',
    descricao: 'Ensino voltado para vozes independentes e narrativas de resistência, explorando a riqueza das literaturas do continente africano.',
    icon: GraduationCap,
  },
  {
    id: 'formacao',
    titulo: 'Formação Continuada',
    subtitulo: 'Professor de curso de aperfeiçoamento — UFPR',
    descricao: 'Temas: identidade, cultura afrodiaspórica, literatura como ferramenta de transformação social.',
    icon: BookOpen,
  },
  {
    id: 'editorial',
    titulo: 'Gestão Editorial',
    subtitulo: 'Diretor da Editora Afrobooks',
    descricao: 'Selo editorial voltado a autores afrodescendentes e africanos independentes; oficinas e fomento à leitura e escrita.',
    icon: Building,
  },
];

export const EventsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedEvento, setSelectedEvento] = useState<Evento | null>(null);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);

  const openLightbox = (evento: Evento, photoIndex: number = 0) => {
    setSelectedEvento(evento);
    setSelectedPhotoIndex(photoIndex);
  };

  const navigatePhoto = (direction: 'prev' | 'next') => {
    if (!selectedEvento) return;
    const total = selectedEvento.imagens.length;
    if (direction === 'prev') {
      setSelectedPhotoIndex((selectedPhotoIndex - 1 + total) % total);
    } else {
      setSelectedPhotoIndex((selectedPhotoIndex + 1) % total);
    }
  };

  return (
    <section id="eventos" className="py-24 relative" ref={ref}>
      <div className="container-editorial">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <div className="accent-line mb-4" />
          <h2 className="heading-section">EVENTOS LITERÁRIOS, PALESTRAS E LANÇAMENTOS DE LIVROS</h2>
          <p className="text-editorial mt-2">Curadoria, docência e produção cultural</p>
        </motion.div>

        {/* Atuações */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid md:grid-cols-2 gap-6 mb-16"
        >
          {atuacoes.map((atuacao, index) => (
            <motion.div
              key={atuacao.id}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.1 + 0.1 * index }}
              className="card-editorial"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <atuacao.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-medium text-foreground">{atuacao.titulo}</h3>
                  <p className="text-primary text-sm font-medium mt-1">{atuacao.subtitulo}</p>
                  <p className="text-muted-foreground mt-3">{atuacao.descricao}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Gallery Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h3 className="heading-card text-foreground mb-6">Galeria de Eventos</h3>

          {eventos.length === 0 ? (
            <div className="text-center py-16 text-muted-foreground">
              <p>Em breve, novos eventos serão adicionados.</p>
            </div>
          ) : (
            <>
              {/* Events Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {eventos.map((evento, index) => (
                  <motion.button
                    key={evento.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.1 * (index % 6) }}
                    onClick={() => openLightbox(evento)}
                    className="group text-left"
                  >
                    <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-3">
                      <img
                        src={evento.imagens.find(img => !img.toLowerCase().endsWith('.mp4')) || evento.imagens[0]}
                        alt={evento.titulo}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      {evento.imagens.length > 1 && (
                        <div className="absolute top-2 right-2 flex items-center gap-1 px-2 py-1 rounded-full bg-background/70 backdrop-blur-sm text-xs text-foreground">
                          <Images className="w-3 h-3" />
                          <span>{evento.imagens.length}</span>
                        </div>
                      )}
                    </div>
                    <p className="text-[10px] sm:text-xs text-primary font-medium uppercase tracking-wider">{evento.tipo}</p>
                    <h4 className="text-sm sm:text-base text-foreground font-medium mt-1 group-hover:text-primary transition-colors line-clamp-2">
                      {evento.titulo}
                    </h4>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-1">{evento.local} • {evento.data}</p>
                  </motion.button>
                ))}
              </div>

              {/* Ver Todos Button */}
              <div className="flex justify-center mt-10">
                <Link
                  to="/eventos"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-medium hover:bg-primary/90 transition-colors"
                >
                  Ver todos os eventos
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </>
          )}
        </motion.div>
      </div>

      {/* Lightbox */}
      {selectedEvento && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedEvento(null)}
            className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-4 md:inset-12 z-50 flex items-center justify-center"
          >
            <button
              onClick={() => setSelectedEvento(null)}
              className="absolute top-0 right-0 p-3 rounded-lg hover:bg-muted/50 transition-colors z-10"
            >
              <X className="w-6 h-6 text-foreground" />
            </button>

            {selectedEvento.imagens.length > 1 && (
              <>
                <button
                  onClick={() => navigatePhoto('prev')}
                  className="absolute left-0 top-1/2 -translate-y-1/2 p-3 rounded-lg hover:bg-muted/50 transition-colors z-10"
                >
                  <ChevronLeft className="w-8 h-8 text-foreground" />
                </button>

                <button
                  onClick={() => navigatePhoto('next')}
                  className="absolute right-0 top-1/2 -translate-y-1/2 p-3 rounded-lg hover:bg-muted/50 transition-colors z-10"
                >
                  <ChevronRight className="w-8 h-8 text-foreground" />
                </button>
              </>
            )}

            <div className="max-w-4xl w-full">
              {selectedEvento.imagens[selectedPhotoIndex].toLowerCase().endsWith('.mp4') ? (
                <video
                  src={selectedEvento.imagens[selectedPhotoIndex]}
                  controls
                  autoPlay
                  className="w-full h-auto max-h-[70vh] rounded-xl"
                />
              ) : (
                <img
                  src={selectedEvento.imagens[selectedPhotoIndex]}
                  alt={`${selectedEvento.titulo} - Foto ${selectedPhotoIndex + 1}`}
                  className="w-full h-auto max-h-[70vh] object-contain rounded-xl"
                />
              )}
              <div className="text-center mt-6">
                <p className="text-primary text-sm font-medium uppercase tracking-wider">{selectedEvento.tipo} • {selectedEvento.data}</p>
                <h3 className="text-xl font-serif font-medium text-foreground mt-2">{selectedEvento.titulo}</h3>
                <p className="text-muted-foreground mt-1">{selectedEvento.descricao}</p>
                <p className="text-sm text-muted-foreground mt-2">{selectedEvento.local}</p>
                {selectedEvento.imagens.length > 1 && (
                  <div className="flex items-center justify-center gap-2 mt-4">
                    {selectedEvento.imagens.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedPhotoIndex(i)}
                        className={`w-2 h-2 rounded-full transition-colors ${i === selectedPhotoIndex ? 'bg-primary' : 'bg-muted-foreground/30'}`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </section>
  );
};
