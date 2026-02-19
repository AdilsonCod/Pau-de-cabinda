import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Star, Clock, GraduationCap, ShoppingCart, FileDown, Newspaper, X } from 'lucide-react';
import { livros, Book } from '@/data/content';

const destaqueIcons = {
  'mais-procurado': { icon: Star, label: 'Mais procurado', color: 'text-gold' },
  'mais-recente': { icon: Clock, label: 'Mais recente', color: 'text-primary' },
  'escolas': { icon: GraduationCap, label: 'Para escolas', color: 'text-green-400' },
};

export const BooksSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  const featuredBooks = livros.filter(book => book.destaque);

  return (
    <section id="livros" className="py-24 relative" ref={ref}>
      <div className="container-editorial">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="accent-line mb-4" />
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <h2 className="heading-section">Livros</h2>
              <p className="text-editorial mt-2">Uma década de publicações (2014–2025)</p>
            </div>
          </div>
        </motion.div>

        {/* Featured Books */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-8 sm:mb-12"
        >
          <h3 className="text-base sm:text-lg font-medium text-foreground mb-4 sm:mb-6">Destaques</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            {featuredBooks.map((book) => {
              const highlight = book.destaque ? destaqueIcons[book.destaque] : null;
              return (
                <button
                  key={book.id}
                  onClick={() => setSelectedBook(book)}
                  className="card-editorial text-left group"
                >
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="w-14 h-20 sm:w-16 sm:h-24 rounded-lg overflow-hidden border border-border flex-shrink-0">
                      <img src={book.capa} alt={book.titulo} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      {highlight && (
                        <div className={`flex items-center gap-1.5 mb-1.5 sm:mb-2 ${highlight.color}`}>
                          <highlight.icon className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                          <span className="text-[10px] sm:text-xs font-medium">{highlight.label}</span>
                        </div>
                      )}
                      <h4 className="font-serif text-sm sm:text-base font-medium text-foreground line-clamp-2 group-hover:text-primary transition-colors">
                        {book.titulo}
                      </h4>

                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Books Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6"
        >
          {livros.map((book, index) => (
            <motion.button
              key={book.id}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.1 * index }}
              onClick={() => setSelectedBook(book)}
              className="group text-left"
            >
              <div className="card-editorial p-0 overflow-hidden">
                {/* Cover */}
                <div className="aspect-[3/4] relative overflow-hidden">
                  <img
                    src={book.capa}
                    alt={book.titulo}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />

                  {/* Status Badge */}
                  <div className="absolute top-3 right-3">
                    <span className={`text-xs px-2 py-1 rounded-full ${book.status === 'publicado'
                      ? 'bg-primary/20 text-primary'
                      : 'bg-gold/20 text-gold'
                      }`}>
                      {book.status === 'publicado' ? 'Publicado' : 'Em edição'}
                    </span>
                  </div>
                </div>

                {/* Info */}
                <div className="p-3 sm:p-4">
                  <div className="flex items-center gap-1.5 sm:gap-2 mb-1.5 sm:mb-2">
                    <span className="chip text-[10px] sm:text-xs">{book.categoria}</span>
                  </div>
                  <h4 className="font-serif text-sm sm:text-base font-medium text-foreground line-clamp-2 group-hover:text-primary transition-colors">
                    {book.titulo}
                  </h4>
                </div>
              </div>
            </motion.button>
          ))}
        </motion.div>
      </div>

      {/* Book Modal */}
      {selectedBook && (
        <BookModal book={selectedBook} onClose={() => setSelectedBook(null)} />
      )}
    </section>
  );
};

const BookModal = ({ book, onClose }: { book: Book; onClose: () => void }) => {
  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
      >
        <div className="card-editorial max-w-2xl w-full max-h-[90vh] overflow-y-auto relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-lg hover:bg-muted/50 transition-colors z-10"
          >
            <X className="w-5 h-5 text-muted-foreground" />
          </button>

          <div className="flex flex-col sm:flex-row gap-6">
            {/* Cover */}
            <div className="w-full sm:w-48 flex-shrink-0">
              <div className="aspect-[3/4] rounded-lg overflow-hidden border border-border">
                <img src={book.capa} alt={book.titulo} className="w-full h-full object-cover" />
              </div>
            </div>

            {/* Details */}
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3">
                <span className="chip-accent">{book.categoria}</span>
                <span className={`text-xs px-2 py-1 rounded-full ${book.status === 'publicado'
                  ? 'bg-primary/20 text-primary'
                  : 'bg-gold/20 text-gold'
                  }`}>
                  {book.status === 'publicado' ? 'Publicado' : 'Em edição'}
                </span>
              </div>

              <h2 className="heading-card text-foreground mb-4">{book.titulo}</h2>
              <p className="text-editorial mb-6">{book.sinopse}</p>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3">
                {book.links.comprar && (
                  <a href={book.links.comprar} className="btn-primary">
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Comprar
                  </a>
                )}
                {book.links.release && (
                  <a href={book.links.release} className="btn-outline">
                    <FileDown className="w-4 h-4 mr-2" />
                    Release
                  </a>
                )}
                {book.links.imprensa && (
                  <a href={book.links.imprensa} className="btn-ghost">
                    <Newspaper className="w-4 h-4 mr-2" />
                    Imprensa
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </>
  );
};
