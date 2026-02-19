import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, Award, BookOpen, FileText, Users, Building } from 'lucide-react';
import { formacoes, vinculos } from '@/data/content';

const tipoIcons = {
  doutorado: GraduationCap,
  mestrado: Award,
  graduacao: BookOpen,
  especializacao: FileText,
};

export const EducationSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="formacao" className="py-24 relative" ref={ref}>
      {/* Background Effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>

      <div className="container-editorial relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <div className="accent-line mb-4" />
          <h2 className="heading-section">Formação Acadêmica</h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="relative">
              {/* Vertical Line */}
              <div className="absolute left-6 top-0 bottom-0 w-px bg-border" />

              {/* Timeline Items */}
              <div className="space-y-8">
                {formacoes.map((formacao, index) => {
                  const Icon = tipoIcons[formacao.tipo as keyof typeof tipoIcons] || GraduationCap;
                  return (
                    <motion.div
                      key={formacao.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.4, delay: 0.1 * index }}
                      className="relative flex gap-6"
                    >
                      {/* Icon */}
                      <div className="relative z-10 w-12 h-12 rounded-xl bg-card border border-border flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>

                      {/* Content */}
                      <div className="flex-1 pt-1">
                        <span className="text-xs font-medium text-primary uppercase tracking-wider">
                          {formacao.periodo}
                        </span>
                        <h3 className="font-serif text-lg font-medium text-foreground mt-1">
                          {formacao.titulo}
                        </h3>
                        <p className="text-muted-foreground mt-1">{formacao.instituicao}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Vínculos */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="card-editorial h-full">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center">
                  <Building className="w-5 h-5 text-gold" />
                </div>
                <h3 className="heading-card text-foreground">Atuação & Vínculos</h3>
              </div>

              <div className="space-y-6">
                {vinculos.map((vinculo, index) => (
                  <motion.div
                    key={vinculo.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.3 + 0.1 * index }}
                    className="group"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center flex-shrink-0 group-hover:bg-primary/10 transition-colors">
                        <Users className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                      </div>
                      <div>
                        <span className="text-xs font-medium text-primary uppercase tracking-wider">
                          {vinculo.titulo}
                        </span>
                        <p className="text-foreground mt-1">{vinculo.instituicao}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
