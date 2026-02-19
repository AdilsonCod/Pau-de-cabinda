import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { BookOpen, Lightbulb, Mic, ArrowRight, Check, ChevronDown } from 'lucide-react';
import { servicos, faq } from '@/data/content';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const iconMap = {
  book: BookOpen,
  lightbulb: Lightbulb,
  mic: Mic,
};

const steps = [
  { number: '01', title: 'Briefing', desc: 'Conversa inicial para entender seu projeto' },
  { number: '02', title: 'Diagnóstico', desc: 'Análise detalhada das necessidades' },
  { number: '03', title: 'Plano de Ação', desc: 'Estratégia personalizada' },
  { number: '04', title: 'Entrega', desc: 'Acompanhamento de resultados' },
];

export const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const scrollToContact = (assunto: string) => {
    const element = document.getElementById('contato');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="consultoria" className="py-24 relative" ref={ref}>
      {/* Background Effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/3 rounded-full blur-3xl" />
      </div>

      <div className="container-editorial relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <div className="accent-line mx-auto mb-4" />
          <h2 className="heading-section">Consultoria & Serviços</h2>
          <p className="text-editorial mt-4 max-w-2xl mx-auto">
            Transforme sua visão literária em realidade com acompanhamento especializado
          </p>
        </motion.div>

        {/* Services Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-16 sm:mb-20">
          {servicos.map((servico, index) => {
            const Icon = iconMap[servico.icone as keyof typeof iconMap] || BookOpen;
            return (
              <motion.div
                key={servico.id}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.1 * index }}
                className="card-editorial flex flex-col h-full"
              >
                {/* Icon */}
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-gradient-accent flex items-center justify-center mb-4 sm:mb-6 shadow-glow">
                  <Icon className="w-6 h-6 sm:w-8 sm:h-8 text-primary-foreground" />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-foreground mb-1 sm:mb-2">
                    {servico.nome}
                  </h3>
                  <p className="text-primary text-xs sm:text-sm font-medium mb-3 sm:mb-4">{servico.subtitulo}</p>
                  <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6">{servico.descricao}</p>

                  {/* Deliverables */}
                  <ul className="space-y-2 sm:space-y-3 mb-6 sm:mb-8">
                    {servico.entregas.map((entrega, i) => (
                      <li key={i} className="flex items-start gap-2 sm:gap-3 text-xs sm:text-sm">
                        <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{entrega}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <button
                  onClick={() => scrollToContact(servico.ctaAction)}
                  className="btn-primary w-full group text-sm sm:text-base"
                >
                  {servico.cta}
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* How it Works */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mb-16 sm:mb-20"
        >
          <h3 className="heading-card text-center text-foreground mb-8 sm:mb-12">Como Funciona</h3>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.5 + 0.1 * index }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl border-2 border-primary/30 bg-primary/5 mb-3 sm:mb-4">
                  <span className="text-lg sm:text-2xl font-serif font-bold text-primary">{step.number}</span>
                </div>
                <h4 className="font-serif text-base sm:text-lg font-medium text-foreground mb-1 sm:mb-2">{step.title}</h4>
                <p className="text-xs sm:text-sm text-muted-foreground">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* FAQ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <h3 className="heading-card text-center text-foreground mb-8">Perguntas Frequentes</h3>

          {/* Two Column Layout */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* First Column */}
            <Accordion type="single" collapsible className="space-y-4">
              {faq.slice(0, 3).map((item, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="card-editorial border-none px-6">
                  <AccordionTrigger className="text-left font-serif text-lg font-medium text-foreground hover:text-primary py-4 hover:no-underline">
                    {item.pergunta}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-4">
                    {item.resposta}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            {/* Second Column */}
            <Accordion type="single" collapsible className="space-y-4">
              {faq.slice(3, 6).map((item, index) => (
                <AccordionItem key={index + 3} value={`item-${index + 3}`} className="card-editorial border-none px-6">
                  <AccordionTrigger className="text-left font-serif text-lg font-medium text-foreground hover:text-primary py-4 hover:no-underline">
                    {item.pergunta}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-4">
                    {item.resposta}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
