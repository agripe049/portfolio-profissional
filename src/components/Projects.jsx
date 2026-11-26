import { projects } from "../data/projects";
import { motion, AnimatePresence } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLenis } from "./SmoothScroll";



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

// Cor de cada etiqueta de tipo
const TAG_STYLES = {
    "Full stack": "bg-accent text-white",
    "Sistema de gestão": "bg-[#EEF4DD] text-[#4A6316]",
    "Estudo": "bg-surface text-textdim border border-line",
};
const DEFAULT_TAG = "bg-[#E3EEE5] text-[#165641]";

const STATUS = {
    live: { label: "No ar", dot: "bg-[#2E9E6A] shadow-[0_0_0_3px_rgba(46,158,106,0.18)]" },
    internal: { label: "Uso interno", dot: "bg-[#9AA6A0]" },
};

// Ícones das camadas da arquitetura
const LAYER_ICONS = {
    screen: (
        <>
            <rect x="3" y="4" width="18" height="12" rx="2" />
            <path d="M8 20h8M12 16v4" />
        </>
    ),
    server: (
        <>
            <rect x="4" y="3" width="16" height="7" rx="1.5" />
            <rect x="4" y="14" width="16" height="7" rx="1.5" />
            <path d="M8 6.5h.01M8 17.5h.01" />
        </>
    ),
    database: (
        <>
            <ellipse cx="12" cy="5.5" rx="7" ry="2.5" />
            <path d="M5 5.5v13c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-13M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5" />
        </>
    ),
};

const linkClasses =
    "font-body text-sm font-semibold text-[#165641] underline decoration-[#1F6F54]/35 underline-offset-4 hover:decoration-accent transition-colors";

function Tag({ children }) {
    return (
        <span className={`inline-block px-2.5 py-1.5 rounded-full font-body text-xs font-semibold leading-none whitespace-nowrap ${TAG_STYLES[children] ?? DEFAULT_TAG}`}>
            {children}
        </span>
    );
}

function StatusBadge({ status }) {
    const s = STATUS[status];
    if (!s) return null;
    return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-surface border border-line font-body text-xs font-semibold leading-none text-textdim whitespace-nowrap">
            <i className={`w-[7px] h-[7px] rounded-full ${s.dot}`} />
            {s.label}
        </span>
    );
}

function StackChips({ stack }) {
    return (
        <ul className="flex flex-wrap gap-1.5">
            {stack.map((t) => (
                <li key={t} className="px-2 py-1 rounded-md bg-surface border border-line font-body text-xs font-medium text-textdim">
                    {t}
                </li>
            ))}
        </ul>
    );
}

function ProjectLinks({ project }) {
    const links = [
        project.demo && { label: "Acessar projeto", href: project.demo },
        project.repo && { label: "Ver código", href: project.repo },
        project.post && { label: "Post no LinkedIn", href: project.post },
    ].filter(Boolean);

    return (
        <div className="flex flex-wrap gap-x-5 gap-y-2.5">
            {links.map((l) => (
                <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className={linkClasses}>
                    {l.label}
                </a>
            ))}
        </div>
    );
}

// Moldura de navegador com o endereço do site em cima da imagem
function BrowserFrame({ label, children, className = "" }) {
    return (
        <div className={`overflow-hidden bg-surface shadow-[0_10px_24px_-16px_rgba(16,59,46,0.4)] ${className}`}>
            <div className="flex items-center gap-[7px] px-3 py-2 bg-[#F4F7F4] border-b border-line font-body text-xs text-textdim">
                <i className="w-2 h-2 rounded-full bg-text/15 shrink-0" />
                <i className="w-2 h-2 rounded-full bg-text/15 shrink-0" />
                <i className="w-2 h-2 rounded-full bg-text/15 shrink-0" />
                <span className="ml-1.5 truncate">{label}</span>
            </div>
            {children}
        </div>
    );
}

// Capa do card. Com uma imagem da página inteira (scroll), ela rola até o fim ao passar o mouse.
function ProjectShot({ src, alt, scroll }) {
    const boxRef = useRef(null);
    const imgRef = useRef(null);

    useEffect(() => {
        if (!scroll) return;
        const box = boxRef.current;
        const img = imgRef.current;

        // Calcula quanto a imagem precisa subir e quanto tempo leva pra isso
        function measure() {
            const distance = img.offsetHeight - box.clientHeight;
            if (distance <= 0) return;
            box.style.setProperty("--shift", `${-distance}px`);
            box.style.setProperty("--duration", `${Math.min(10, Math.max(2.5, distance / 260))}s`);
        }

        const observer = new ResizeObserver(measure);
        observer.observe(box);
        observer.observe(img);
        return () => observer.disconnect();
    }, [scroll]);

    return (
        <div ref={boxRef} className={`project-shot relative aspect-[16/10] overflow-hidden bg-bg ${scroll ? "is-scroll" : ""}`}>
            <img
                ref={imgRef}
                src={src}
                alt={alt}
                loading="lazy"
                className={scroll ? "w-full h-auto" : "w-full h-full object-cover object-left-top"}
            />
            {scroll && (
                <span className="project-hint absolute right-2.5 bottom-2.5 items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-white/95 font-body text-xs font-semibold text-text shadow-[0_6px_16px_-6px_rgba(20,32,27,0.35)]">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                        <path d="M12 5v14M6 13l6 6 6-6" />
                    </svg>
                    Passe o mouse
                </span>
            )}
        </div>
    );
}

// Projeto em destaque: texto e decisões técnicas à esquerda, arquitetura à direita
function FeaturedProject({ project }) {
    return (
        <motion.article
            variants={item}
            className="grid lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] gap-9 lg:gap-14 items-start rounded-2xl bg-[#E3EEE5] px-5 py-8 sm:px-12 sm:py-12"
        >
            <div className="flex flex-col gap-5 min-w-0">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2.5">
                    <h3 className="font-display font-bold text-[1.7rem] sm:text-4xl leading-[1.1] tracking-[-0.025em] text-text">
                        {project.client}
                    </h3>
                    {project.tags.map((t) => <Tag key={t}>{t}</Tag>)}
                    <StatusBadge status={project.status} />
                </div>

                <p className="font-body text-[1.06rem] text-textdim leading-relaxed max-w-[56ch]">{project.solved}</p>

                <div>
                    <h4 className="font-display font-semibold text-[0.95rem] text-text mb-3">Decisões técnicas</h4>
                    <ul className="grid gap-2.5">
                        {project.decisions.map((d) => (
                            <li key={d} className="relative pl-[22px] font-body text-text leading-snug">
                                <span aria-hidden="true" className="absolute left-0.5 top-[0.45em] w-[9px] h-[9px] rounded-[3px] bg-accent" />
                                {d}
                            </li>
                        ))}
                    </ul>
                </div>

                <StackChips stack={project.stack} />
                <ProjectLinks project={project} />
            </div>

            <div className="flex flex-col min-w-0" aria-label={`Arquitetura do sistema ${project.client}`}>
                <h4 className="font-display font-semibold text-[0.95rem] text-text mb-3.5">Como o sistema funciona</h4>
                {project.architecture.map((node, i) => (
                    <div key={node.layer}>
                        {i > 0 && (
                            <div className={`arch-wire ${i === 2 ? "arch-wire-late" : ""} relative h-[50px] ml-[37px] border-l-2 border-dashed border-accent/40`}>
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 font-body text-xs font-medium text-textdim">
                                    {project.connections[i - 1]}
                                </span>
                            </div>
                        )}
                        <div className="grid grid-cols-[40px_minmax(0,1fr)_auto] gap-x-3.5 gap-y-0.5 items-center rounded-xl bg-surface px-[18px] py-4 shadow-[0_12px_28px_-18px_rgba(16,59,46,0.45)]">
                            <span className="row-span-2 w-10 h-10 rounded-[10px] grid place-items-center bg-[#E3EEE5] text-[#165641]">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    {LAYER_ICONS[node.icon]}
                                </svg>
                            </span>
                            <b className="font-display font-semibold text-[1.05rem] tracking-[-0.02em] text-text">{node.layer}</b>
                            <em className="col-start-3 row-start-1 row-span-2 not-italic px-2 py-1.5 rounded-full bg-[#EEF4DD] font-body text-[0.72rem] font-semibold leading-none text-[#4A6316]">
                                {node.host}
                            </em>
                            <span className="col-start-2 font-body text-sm text-textdim">{node.tech}</span>
                            <p className="col-span-3 mt-2.5 pt-2.5 border-t border-line font-body text-sm text-[#165641]">{node.detail}</p>
                        </div>
                    </div>
                ))}
            </div>
        </motion.article>
    );
}

function ProjectCard({ project, onOpen }) {
    const label = project.urlLabel ?? (project.demo ? new URL(project.demo).host : project.client);

    return (
        <motion.article
            variants={item}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25 }}
            className="project-card flex flex-col min-w-0 overflow-hidden rounded-2xl bg-surface shadow-[0_1px_2px_rgba(20,32,27,0.06),0_16px_36px_-26px_rgba(16,59,46,0.4)] hover:shadow-[0_1px_2px_rgba(20,32,27,0.06),0_28px_50px_-28px_rgba(16,59,46,0.5)] transition-shadow duration-300"
        >
            <div className="bg-[#E9EFEA] px-3.5 pt-3.5">
                <BrowserFrame label={label} className="rounded-t-[10px]">
                    <ProjectShot
                        src={project.fullImage ?? project.image}
                        alt={`Página do projeto ${project.client}`}
                        scroll={Boolean(project.fullImage)}
                    />
                </BrowserFrame>
            </div>

            <div className="flex flex-col flex-1 gap-3 p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <h3 className="font-display font-bold text-[1.45rem] leading-[1.15] tracking-[-0.025em] text-text">
                        {project.shortName ?? project.client}
                    </h3>
                    <StatusBadge status={project.status} />
                </div>
                <div className="flex flex-wrap gap-2">
                    {project.tags.map((t) => <Tag key={t}>{t}</Tag>)}
                </div>
                <p className="font-body text-textdim leading-relaxed">{project.challenge}</p>
                <StackChips stack={project.stack} />

                <div className="mt-auto pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-line">
                    <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1.5">
                        {project.demo && <a href={project.demo} target="_blank" rel="noreferrer" className={linkClasses}>Ver site</a>}
                        {project.repo && <a href={project.repo} target="_blank" rel="noreferrer" className={linkClasses}>Ver código</a>}
                        {!project.demo && !project.repo && project.post && (
                            <a href={project.post} target="_blank" rel="noreferrer" className={linkClasses}>Post no LinkedIn</a>
                        )}
                    </div>
                    <button
                        type="button"
                        onClick={() => onOpen(project)}
                        className="mt-1.5 px-3.5 py-2.5 rounded-[10px] bg-bg font-body text-sm font-semibold text-text hover:bg-[#E3EEE5] transition-colors"
                    >
                        Detalhes
                    </button>
                </div>
            </div>
        </motion.article>
    );
}

function ProjectModal({ project, onClose }) {
    const lenis = useLenis();
    const dialogRef = useRef(null);
    const closeButtonRef = useRef(null);

    useEffect(() => {
        // Guarda quem tinha o foco (ex: o botão "Detalhes") pra devolver ao fechar
        const previousFocus = document.activeElement;
        closeButtonRef.current?.focus();

        // Trava a página de fundo enquanto o modal está aberto
        lenis?.stop();
        document.body.style.overflow = "hidden";

        function handleKeyDown(e) {
            if (e.key === "Escape") {
                onClose();
                return;
            }

            // Mantém o Tab circulando só entre os elementos do modal
            if (e.key === "Tab" && dialogRef.current) {
                const focusables = dialogRef.current.querySelectorAll(
                    "a[href], button:not([disabled]), video[controls]"
                );
                if (focusables.length === 0) return;
                const first = focusables[0];
                const last = focusables[focusables.length - 1];

                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        }
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            lenis?.start();
            document.body.style.overflow = "";
            previousFocus?.focus?.();
        };
    }, [lenis, onClose]);

    const label = project.urlLabel ?? (project.demo ? new URL(project.demo).host : project.client);

    return (
        <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-text/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
        >
            <motion.div
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-label={project.client}
                data-lenis-prevent
                className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto overscroll-contain rounded-2xl bg-surface p-6 sm:p-8"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 24 }}
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={onClose}
                    aria-label="Fechar"
                    className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-full bg-bg text-textdim hover:text-text hover:bg-[#E3EEE5] transition-colors"
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                        <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                </button>

                <div className="grid md:grid-cols-[1.1fr_1fr] gap-6 md:gap-8">
                    <BrowserFrame label={label} className="rounded-[10px] self-start">
                        {project.video ? (
                            <video
                                src={project.video}
                                poster={project.image}
                                controls
                                playsInline
                                preload="metadata"
                                className="w-full aspect-[16/11] object-cover"
                            />
                        ) : (
                            <img
                                src={project.image}
                                alt={`Tela do projeto ${project.client}`}
                                className="w-full aspect-[16/11] object-cover object-left-top"
                            />
                        )}
                    </BrowserFrame>

                    <div className="flex flex-col gap-3.5 min-w-0 md:pr-8">
                        <div className="flex flex-wrap items-center gap-2">
                            {project.tags.map((t) => <Tag key={t}>{t}</Tag>)}
                            <StatusBadge status={project.status} />
                        </div>

                        <h3 className="font-display font-bold text-3xl leading-[1.1] tracking-[-0.025em] text-text">
                            {project.client}
                        </h3>

                        <p className="font-body text-textdim leading-relaxed">{project.solved}</p>

                        {project.highlights && (
                            <ul className="space-y-2 font-body text-sm text-textdim">
                                {project.highlights.map((h) => (
                                    <li key={h} className="flex gap-2">
                                        <span aria-hidden="true" className="mt-2 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                                        {h}
                                    </li>
                                ))}
                            </ul>
                        )}

                        <StackChips stack={project.stack} />
                        <ProjectLinks project={project} />
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}

const Projects = () => {

    const [selected, setSelected] = useState(null);

    // useCallback mantém a mesma função entre renders, senão o efeito do modal rodaria de novo
    const closeModal = useCallback(() => setSelected(null), []);

    const featured = projects.find((p) => p.featured);
    const others = projects.filter((p) => !p.featured);

    return (
        <section id="projetos">
            <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.1 }}
                className="max-w-6xl mx-auto px-6 sm:px-10 py-24"
            >
                <motion.h2
                    variants={item}
                    className="font-display font-bold text-4xl sm:text-5xl text-text"
                >
                    Projetos
                </motion.h2>

                <motion.p
                    variants={item}
                    className="font-body text-textdim mt-4 max-w-xl leading-relaxed"
                >
                    Quatro feitos para negócios reais e um de estudo. Passe o mouse nas capas
                    para ver a página inteira.
                </motion.p>

                <div className="mt-12 flex flex-col gap-6">
                    {featured && <FeaturedProject project={featured} />}

                    <div className="grid gap-6 md:grid-cols-2">
                        {others.map((project) => (
                            <ProjectCard key={project.client} project={project} onOpen={setSelected} />
                        ))}
                    </div>
                </div>
            </motion.div>

            <AnimatePresence>
                {selected && (
                    <ProjectModal project={selected} onClose={closeModal} />
                )}
            </AnimatePresence>
        </section>
    )
}

export default Projects