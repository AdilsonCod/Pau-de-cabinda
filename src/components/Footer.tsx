import { motion } from 'framer-motion';
import { BookOpen, ArrowUp, Download, Instagram, Linkedin, Facebook } from 'lucide-react';
import { contatos } from '@/data/content';

const navItems = [
  { label: 'Sobre mim', href: '#sobre' },
  { label: 'Livros', href: '#livros' },
  { label: 'Formação', href: '#formacao' },
  { label: 'Atualmente', href: '#atualmente' },
  { label: 'Consultoria', href: '#consultoria' },
  { label: 'Eventos', href: '#eventos' },
  { label: 'Contato', href: '#contato' },
];

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative pt-20 pb-8 border-t border-border">
      {/* Decorative Top Border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="container-editorial">
        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 sm:mb-16"
        >
          <blockquote className="font-serif text-lg sm:text-xl md:text-2xl italic text-foreground max-w-3xl mx-auto px-4">
            "O tempo é o rio que nos leva. Que minhas criações deixem rastros na correnteza."
          </blockquote>
          <p className="text-sm sm:text-base text-muted-foreground mt-3 sm:mt-4">— Pau de Cabinda</p>
        </motion.div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-8 sm:mb-12">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <a href="#" onClick={(e) => { e.preventDefault(); scrollToTop(); }} className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4 group">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-gradient-accent flex items-center justify-center">
                <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 text-primary-foreground" />
              </div>
              <span className="font-serif text-lg sm:text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                Pau de Cabinda
              </span>
            </a>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Escritor, Professor e Curador. Dedicado às literaturas africanas em língua portuguesa e à promoção de vozes afrodescendentes.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm sm:text-base font-medium text-foreground mb-3 sm:mb-4">Navegação</h4>
            <ul className="space-y-1.5 sm:space-y-2">
              {navItems.slice(0, 4).map((item) => (
                <li key={item.href}>
                  <button
                    onClick={() => scrollToSection(item.href)}
                    className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm sm:text-base font-medium text-foreground mb-3 sm:mb-4">Serviços</h4>
            <ul className="space-y-1.5 sm:space-y-2">
              {navItems.slice(4).map((item) => (
                <li key={item.href}>
                  <button
                    onClick={() => scrollToSection(item.href)}
                    className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li>
                <a href="#" className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors">
                  Editora Afrobooks
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div className="col-span-2 sm:col-span-1">
            <h4 className="text-sm sm:text-base font-medium text-foreground mb-3 sm:mb-4">Downloads & Redes</h4>
            <div className="space-y-4">
              <button className="btn-outline w-full text-xs sm:text-sm">
                <Download className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
                Portfólio em PDF
              </button>
              <div className="flex gap-2">
                {contatos.redes.instagram !== '#' && (
                  <a href={contatos.redes.instagram} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-muted hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors" title="Instagram">
                    <Instagram className="w-4 h-4" />
                  </a>
                )}
                {contatos.redes.linkedin !== '#' && (
                  <a href={`https://${contatos.redes.linkedin}`} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-muted hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors" title="LinkedIn">
                    <Linkedin className="w-4 h-4" />
                  </a>
                )}
                {contatos.redes.facebook && contatos.redes.facebook !== '#' && (
                  <a href={contatos.redes.facebook} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-muted hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors" title="Facebook">
                    <Facebook className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 pt-6 sm:pt-8 border-t border-border">
          <p className="text-xs sm:text-sm text-muted-foreground text-center sm:text-left">
            © {new Date().getFullYear()} Pau de Cabinda. Todos os direitos reservados.
          </p>

          <button
            onClick={scrollToTop}
            className="p-2 sm:p-3 rounded-lg bg-muted hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors"
            aria-label="Voltar ao topo"
          >
            <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
