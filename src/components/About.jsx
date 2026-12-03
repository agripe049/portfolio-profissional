import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import perfil from '../assets/perfil.jpeg'

const container = {
    hidden: {},
    show: {
        transition: { staggerChildren: 0.12 },
    },
};

const item = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

// Título dividido em linhas e palavras. A palavra com highlight fica verde.
const TITLE = [
    [{ text: "Do" }, { text: "caderno", highlight: true }, { text: "ao" }, { text: "sistema." }],
    [{ text: "É" }, { text: "isso" }, { text: "que" }, { text: "eu" }, { text: "faço" }, { text: "desde" }, { text: "2022." }],
];
const TOTAL_WORDS = TITLE.flat().length;

const SKILLS = [
    {
        title: "Front-end",
        items: ["Interfaces em React e Tailwind", "Animações com Framer Motion", "Telas que funcionam do celular ao desktop"],
        icon: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16" />,
    },
    {
        title: "Back-end",
        items: ["APIs REST com Node.js e Express", "Login com JWT e senhas com bcrypt", "Queries parametrizadas e rate limiting"],
        icon: (
            <>
                <rect x="4" y="3" width="16" height="7" rx="1.5" />
                <rect x="4" y="14" width="16" height="7" rx="1.5" />
                <path d="M8 6.5h.01M8 17.5h.01" />
            </>
        ),
    },
    {
        title: "Dados",
        items: ["MySQL para agenda e cadastros", "Firebase com Firestore e login", "Relatórios e gráficos com Recharts"],
        icon: (
            <>
                <ellipse cx="12" cy="5.5" rx="7" ry="2.5" />
                <path d="M5 5.5v13c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-13M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5" />
            </>
        ),
    },
    {
        title: "Do zero ao deploy",
        items: ["Levantamento direto com o dono", "Publicação na Vercel, Render e Aiven", "Ajustes depois que o sistema está no ar"],
        icon: (
            <>
                <path d="M12 15V4M7.5 8.5L12 4l4.5 4.5" />
                <path d="M5 14v4a2 2 0 002 2h10a2 2 0 002-2v-4" />
            </>
        ),
    },
];

// Cada palavra acende na sua vez: a palavra 3 de 11 acende quando a rolagem passa de 3/11 até 4/11
function Word({ word, index, progress }) {
    const opacity = useTransform(progress, [index / TOTAL_WORDS, (index + 1) / TOTAL_WORDS], [0.16, 1]);
    return (
        <motion.span style={{ opacity }} className={word.highlight ? "text-accent" : undefined}>
            {word.text}
        </motion.span>
    );
}

const About = () => {
    const titleRef = useRef(null);
    const reduceMotion = useReducedMotion();

    // 0 quando o topo do título está a 90% da altura da tela, 1 quando chega a 45%
    const { scrollYProgress } = useScroll({
        target: titleRef,
        offset: ["start 0.9", "start 0.45"],
    });

    let wordIndex = 0;

    return (
        <section id='sobre' className="border-t border-line">
            <div className="max-w-6xl mx-auto w-full px-6 sm:px-10 py-24 md:py-32">
                <div className="grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] gap-11 lg:gap-[72px] items-center">
                    <div className="flex flex-col gap-[22px] min-w-0">
                        <h2
                            ref={titleRef}
                            className="mb-2 font-display font-bold text-[2.3rem] sm:text-5xl lg:text-[3.9rem] leading-[1.04] tracking-[-0.03em] text-text"
                        >
                            {TITLE.map((line, l) => (
                                <span key={l} className="block">
                                    {line.map((word, w) => {
                                        const index = wordIndex++;
                                        return (
                                            <span key={w}>
                                                {w > 0 && " "}
                                                {reduceMotion ? (
                                                    <span className={word.highlight ? "text-accent" : undefined}>{word.text}</span>
                                                ) : (
                                                    <Word word={word} index={index} progress={scrollYProgress} />
                                                )}
                                            </span>
                                        );
                                    })}
                                </span>
                            ))}
                        </h2>

                        <motion.div
                            variants={container}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.4 }}
                            className="flex flex-col gap-[22px]"
                        >
                            <motion.p variants={item} className="font-body text-lg text-textdim leading-relaxed max-w-[52ch]">
                                Comecei a programar em 2022, na faculdade. Os primeiros projetos de verdade
                                vieram de negócios do interior do Paraná: uma barbearia, uma tornearia, uma
                                confeitaria e uma marcenaria.
                            </motion.p>
                            <motion.p variants={item} className="font-body text-lg text-textdim leading-relaxed max-w-[52ch]">
                                Agora busco uma vaga de desenvolvedor full stack. Enquanto isso, estou
                                estudando Go para abrir outras frentes no back-end.
                            </motion.p>
                        </motion.div>
                    </div>

                    {/* Foto em card, com a frase e o nome por cima */}
                    <motion.figure
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.6 }}
                        className="relative m-0 w-full max-w-[420px] lg:max-w-none aspect-[4/5] overflow-hidden rounded-[22px] shadow-[0_40px_80px_-44px_rgba(16,59,46,0.6),0_0_0_1px_rgba(20,32,27,0.06)]"
                    >
                        <img
                            src={perfil}
                            alt="Matheus Agripe"
                            className="w-full h-full object-cover object-[center_22%]"
                        />
                        <figcaption className="absolute inset-x-0 bottom-0 flex flex-col gap-1.5 px-5 sm:px-[26px] pt-20 sm:pt-[90px] pb-5 sm:pb-6 bg-gradient-to-t from-[#0A241C]/95 via-[#0A241C]/70 to-transparent text-white">
                            <blockquote className="m-0 mb-3 font-body text-[1.02rem] leading-[1.45] text-white/95">
                                “Converso direto com o dono do negócio e desenvolvo o sistema do começo ao fim.”
                            </blockquote>
                            <span className="flex items-center gap-3">
                                <i className="w-6 h-0.5 rounded-full bg-accent2" />
                                <b className="font-display font-bold text-lg leading-none tracking-[-0.02em]">Matheus Agripe</b>
                            </span>
                            <small className="pl-9 font-body text-[0.72rem] font-semibold tracking-[0.16em] uppercase text-white/70">
                                Desenvolvedor full stack
                            </small>
                        </figcaption>
                    </motion.figure>
                </div>

                {/* O que eu faço */}
                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                    className="mt-14 sm:mt-20 grid gap-3.5 sm:gap-[18px] sm:grid-cols-2 lg:grid-cols-4"
                >
                    {SKILLS.map((skill) => (
                        <motion.article
                            key={skill.title}
                            variants={item}
                            whileHover={{ y: -4 }}
                            className="group flex flex-col gap-3.5 rounded-[20px] border border-line bg-surface px-6 pt-[26px] pb-7 transition-[border-color,box-shadow] duration-300 hover:border-accent/50 hover:shadow-[0_24px_48px_-30px_rgba(16,59,46,0.45)]"
                        >
                            <span className="w-[46px] h-[46px] rounded-xl grid place-items-center border border-accent/20 bg-[#E3EEE5] text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    {skill.icon}
                                </svg>
                            </span>
                            <h3 className="mt-2.5 font-display font-bold text-[1.3rem] leading-[1.15] text-text">{skill.title}</h3>
                            <ul className="grid gap-2.5">
                                {skill.items.map((t) => (
                                    <li key={t} className="relative pl-4 font-body text-[0.95rem] leading-[1.45] text-textdim">
                                        <span aria-hidden="true" className="absolute left-0 top-[0.6em] w-[5px] h-[5px] rounded-full bg-accent" />
                                        {t}
                                    </li>
                                ))}
                            </ul>
                        </motion.article>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}

export default About