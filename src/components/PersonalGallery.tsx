import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { fotosPessoais } from '@/data/content';

export const PersonalGallery = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedImage, setSelectedImage] = useState<typeof fotosPessoais[0] | null>(null);

  const currentIndex = selectedImage ? fotosPessoais.findIndex(f => f.id === selectedImage.id) : -1;

  const navigateImage = (direction: 'prev' | 'next') => {
    if (currentIndex === -1) return;
    const newIndex = direction === 'prev'
      ? (currentIndex - 1 + fotosPessoais.length) % fotosPessoais.length
      : (currentIndex + 1) % fotosPessoais.length;
    setSelectedImage(fotosPessoais[newIndex]);
  };

  return (
    <section id="fotos-pessoais" className="py-24 relative" ref={ref}>
      <div className="container-editorial">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="accent-line mb-4" />
          <h2 className="heading-section">Fotos Pessoais</h2>
          <p className="text-editorial mt-2">Momentos e registros do dia a dia</p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-3 md:gap-4">
          {fotosPessoais.map((foto, index) => (
            <motion.button
              key={foto.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.1 * index }}
              onClick={() => setSelectedImage(foto)}
              className="group relative overflow-hidden rounded-lg sm:rounded-xl aspect-square"
            >
              <img
                src={foto.imagem}
                alt={foto.descricao}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-0 left-0 right-0 p-2 sm:p-3 translate-y-full group-hover:translate-y-0 transition-transform">
                <p className="text-xs sm:text-sm text-foreground font-medium">{foto.descricao}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-4 md:inset-12 z-50 flex items-center justify-center"
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-0 right-0 p-3 rounded-lg hover:bg-muted/50 transition-colors z-10"
            >
              <X className="w-6 h-6 text-foreground" />
            </button>

            <button
              onClick={() => navigateImage('prev')}
              className="absolute left-0 top-1/2 -translate-y-1/2 p-3 rounded-lg hover:bg-muted/50 transition-colors z-10"
            >
              <ChevronLeft className="w-8 h-8 text-foreground" />
            </button>

            <button
              onClick={() => navigateImage('next')}
              className="absolute right-0 top-1/2 -translate-y-1/2 p-3 rounded-lg hover:bg-muted/50 transition-colors z-10"
            >
              <ChevronRight className="w-8 h-8 text-foreground" />
            </button>

            <div className="max-w-4xl w-full">
              <img
                src={selectedImage.imagem}
                alt={selectedImage.descricao}
                className="w-full h-auto max-h-[80vh] object-contain rounded-xl"
              />
              <div className="text-center mt-4">
                <p className="text-foreground font-medium">{selectedImage.descricao}</p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </section>
  );
};
