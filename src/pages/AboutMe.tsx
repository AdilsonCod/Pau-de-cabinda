import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FileText, ExternalLink, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { artigos, areas } from '@/data/content';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

const AboutMe = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <div className="min-h-screen">
            <Header />
            <main className="pt-24 pb-16">
                <div className="container-editorial">
                    {/* Back Button */}
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Voltar para o Início
                    </Link>

                    {/* Section Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="mb-12"
                    >
                        <div className="accent-line mb-4" />
                        <h1 className="heading-section">Sobre Mim</h1>
                    </motion.div>

                    <div className="space-y-16">
                        {/* Top Row: Portrait & Research */}
                        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-start">
                            {/* Portrait */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.6 }}
                                className="lg:col-span-3"
                            >
                                <div className="relative group">
                                    <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-primary/10 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                                    <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-border shadow-2xl">
                                        <img
                                            src="/pau-de-cabinda.jpg"
                                            alt="Pau de Cabinda"
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                        />
                                    </div>
                                    <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/60 to-transparent text-white rounded-b-2xl">
                                        <p className="text-sm font-medium tracking-widest uppercase mb-1 opacity-80">Autor & Pesquisador</p>
                                        <h2 className="text-2xl font-serif">Pau de Cabinda</h2>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Research & Articles Box */}
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                                className="lg:col-span-2"
                            >
                                <div className="card-editorial h-full flex flex-col">
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                                            <FileText className="w-6 h-6 text-primary" />
                                        </div>
                                        <div>
                                            <h3 className="heading-card text-foreground mb-1">Pesquisa & Artigos</h3>
                                            <p className="text-xs text-muted-foreground uppercase tracking-wider">Produção Científica</p>
                                        </div>
                                    </div>

                                    <ul className="space-y-4 flex-1">
                                        {artigos.map((artigo, index) => (
                                            <li key={artigo.id}>
                                                <a
                                                    href="#"
                                                    className="group flex items-start gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors"
                                                >
                                                    <span className="text-primary/60 font-mono text-xs mt-1">0{index + 1}</span>
                                                    <span className="flex-1 text-sm leading-relaxed group-hover:text-primary transition-colors">{artigo.titulo}</span>
                                                    <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all flex-shrink-0 mt-1 transform group-hover:translate-x-1" />
                                                </a>
                                            </li>
                                        ))}
                                    </ul>

                                    <div className="mt-8 pt-6 border-t border-border/50">
                                        <div className="flex flex-wrap gap-2">
                                            {areas.slice(0, 3).map((area, index) => (
                                                <span key={index} className="text-[10px] font-medium uppercase tracking-wider px-2 py-1 rounded bg-primary/5 text-primary/70">
                                                    {area}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>

                        {/* Biography Content Row */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.3 }}
                            className="max-w-4xl"
                        >
                            <div className="space-y-8 text-justify">
                                <div className="prose prose-editorial max-w-none">
                                    <p className="text-editorial leading-relaxed text-xl font-serif text-foreground/90 italic mb-12 border-l-4 border-primary/30 pl-8 py-2">
                                        "Minha trajetória é marcada pelo compromisso com a valorização da produção intelectual africana e negra, consolidando-se como uma voz ativa no debate contemporâneo."
                                    </p>

                                    <div className="space-y-6">
                                        <p className="text-editorial leading-relaxed text-lg">
                                            Pau de Cabinda é autor, pesquisador, professor e editor, com atuação interdisciplinar nas áreas de Literatura, Linguística, Educação e Estudos Africanos. É doutorando em Estudos Literários pela Universidade Federal do Paraná (UFPR), mestre em Estudos da Linguagem pela Universidade da Integração Internacional da Lusofonia Afro-Brasileira (UNILAB) e graduado em Letras – Língua Portuguesa pela mesma instituição. Possui especialização em Ensino de Língua e Literatura pela Universidade Federal do Pará (UFPA) e pós-graduação em Gestão Escolar pela Universidade Federal do Norte do Tocantins (UFNT).
                                        </p>
                                        <p className="text-editorial leading-relaxed">
                                            Atua como docente da Academia de Gestão e Administração – ADMANGOLA, integrando também o Centro de Estudos de Administração Pública (CEAP). É coordenador do Centro Literário dos Autores Angolanos e membro do Grupo de Pesquisa GEREL – Grupos de Pesquisa em Pós-Crítica, vinculado à Universidade do Estado da Bahia (UNEB). Ao longo de sua trajetória acadêmica, participou ativamente de instâncias universitárias, tendo sido representante discente no Conselho de Ensino, Pesquisa e Extensão (CONSEPE) da UNILAB.
                                        </p>
                                        <p className="text-editorial leading-relaxed">
                                            É fundador da Editora Afrobooks, uma editora independente voltada à publicação de obras afrocentradas, africanas e da diáspora, com forte compromisso com a democratização do acesso ao livro e à produção científica de autores negros e africanos. Atua também como Diretor Editorial da Editora Terapia Lírica e é membro da International Association of Writers & Editors (IAPWE), sediada em Nova York.
                                        </p>
                                        <p className="text-editorial leading-relaxed">
                                            Como escritor, é autor de mais de dez obras literárias, entre as quais se destacam <span className="italic font-medium text-primary">O menino que não acredita em Deus</span>, <span className="italic">O homem ainda não acredita em Deus</span> e <span className="italic">O peso de ser Deus</span>. Sua produção literária transita entre autobiografia, conto, prosa, poesia e reflexão filosófica.
                                        </p>
                                        <p className="text-editorial leading-relaxed">
                                            Como pesquisador, seus interesses concentram-se em Literaturas africanas em Língua Portuguesa, Literatura angolana, Estudos da Linguagem, Educação, Epistemologias Africanas e origens da vida no contexto cósmico. É criador da teoria <span className="italic font-medium text-primary">A Regra da Mente</span>, atualmente em processo de aprofundamento.
                                        </p>
                                    </div>
                                </div>

                                {/* Areas/Tags */}
                                <div className="mt-16 pt-12 border-t border-border/50">
                                    <h3 className="text-xl font-serif font-medium mb-8 flex items-center gap-3">
                                        <div className="w-8 h-[2px] bg-primary"></div>
                                        Áreas de Especialização
                                    </h3>
                                    <div className="flex flex-wrap gap-3">
                                        {areas.map((area, index) => (
                                            <span key={index} className="chip-accent px-5 py-2.5 text-sm hover:scale-105 transition-transform cursor-default">
                                                {area}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default AboutMe;
