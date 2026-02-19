import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, X, ChevronLeft, ChevronRight, Images } from 'lucide-react';
import { eventos, Evento } from '@/data/content';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';


const AllEvents = () => {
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
    <div className="min-h-screen">
      <Header />
      <main className="pt-24 pb-16">
        <div className="container-editorial">
          {/* Back Button */}
          <Link
            to="/#eventos"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar
          </Link>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <div className="accent-line mb-4" />
            <h1 className="heading-section">EVENTOS LITERÁRIOS, PALESTRAS E LANÇAMENTOS DE LIVROS</h1>
            <p className="text-editorial mt-2">Galeria completa de eventos literários</p>
          </motion.div>

          {/* Events Count */}
          <p className="text-sm text-muted-foreground mb-4 sm:mb-6">
            {eventos.length} evento{eventos.length !== 1 ? 's' : ''} encontrado{eventos.length !== 1 ? 's' : ''}
          </p>

          {eventos.length === 0 ? (
            <div className="text-center py-16 text-muted-foreground">
              <p>Em breve, novos eventos serão adicionados.</p>
            </div>
          ) : (
            /* Events Grid */
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {eventos.map((evento, index) => (
                <motion.div
                  key={evento.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.05 * index }}
                  className="group"
                >
                  {/* Main cover photo */}
                  <button
                    onClick={() => openLightbox(evento, 0)}
                    className="w-full text-left"
                  >
                    <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-2 sm:mb-3">
                      <img
                        src={evento.imagens.find(img => !img.toLowerCase().endsWith('.mp4')) || evento.imagens[0]}
                        alt={evento.titulo}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      {evento.imagens.length > 1 && (
                        <div className="absolute top-2 right-2 flex items-center gap-1 px-2 py-1 rounded-full bg-background/70 backdrop-blur-sm text-xs text-foreground">
                          <Images className="w-3 h-3" />
                          <span>{evento.imagens.length}</span>
                        </div>
                      )}
                    </div>
                  </button>

                  {/* Thumbnails for grouped photos */}
                  {evento.imagens.length > 1 && (
                    <div className="flex gap-1.5 mb-2 overflow-x-auto">
                      {evento.imagens.slice(1, 4).map((media, i) => (
                        <button
                          key={i}
                          onClick={() => openLightbox(evento, i + 1)}
                          className="flex-shrink-0 w-12 h-12 rounded-lg overflow-hidden border border-border hover:border-primary transition-colors flex items-center justify-center bg-muted"
                        >
                          {media.toLowerCase().endsWith('.mp4') ? (
                            <Images className="w-5 h-5 text-muted-foreground" />
                          ) : (
                            <img src={media} alt={`${evento.titulo} - Midia ${i + 2}`} className="w-full h-full object-cover" />
                          )}
                        </button>
                      ))}
                      {evento.imagens.length > 4 && (
                        <button
                          onClick={() => openLightbox(evento, 4)}
                          className="flex-shrink-0 w-12 h-12 rounded-lg overflow-hidden border border-border bg-muted/50 flex items-center justify-center text-xs text-muted-foreground hover:border-primary transition-colors"
                        >
                          +{evento.imagens.length - 4}
                        </button>
                      )}
                    </div>
                  )}

                  <p className="text-[10px] sm:text-xs text-primary font-medium uppercase tracking-wider">{evento.tipo}</p>
                  <h3 className="text-sm sm:text-base text-foreground font-medium mt-1 group-hover:text-primary transition-colors line-clamp-2">
                    {evento.titulo}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-1">{evento.local} • {evento.data}</p>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />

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
                <p className="text-primary text-sm font-medium uppercase tracking-wider">
                  {selectedEvento.tipo} • {selectedEvento.data}
                </p>
                <h3 className="text-xl font-serif font-medium text-foreground mt-2">{selectedEvento.titulo}</h3>
                <p className="text-muted-foreground mt-1">{selectedEvento.descricao}</p>
                <p className="text-sm text-muted-foreground mt-2">{selectedEvento.local}</p>
                {selectedEvento.imagens.length > 1 && (
                  <div className="flex items-center justify-center gap-2 mt-4">
                    {selectedEvento.imagens.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedPhotoIndex(i)}
                        className={`w-2.5 h-2.5 rounded-full transition-colors ${i === selectedPhotoIndex ? 'bg-primary' : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'}`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </div>
  );
};

export default AllEvents;
