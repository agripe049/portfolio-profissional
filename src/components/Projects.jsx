import { projects } from "../data/projects";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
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

// Esteira: os projetos aparecem duas vezes, para ela nunca ficar vazia
const CARDS = [...projects, ...projects];
const TOTAL = CARDS.length;
const GROWTH = 1.29;   // quanto cada card cresce em relação ao anterior
const SPEED = 0.2;     // quantos cards a esteira anda por segundo

// Mantém a posição sempre entre 0 e TOTAL, para a esteira dar a volta
const wrap = (u) => ((u % TOTAL) + TOTAL) % TOTAL;

function ProjectsBelt({ onOpen, paused }) {
    const beltRef = useRef(null);
    const cardRefs = useRef([]);
    const reduceMotion = useReducedMotion();
    // Estado da animação fica numa ref: muda a cada quadro e não precisa re-renderizar o React
    const motionState = useRef({
        pos: 0, cardWidth: 560, beltWidth: 1200,
        dragging: false, moved: 0, startX: 0, startPos: 0,
        tween: null, resumeAt: 0, visible: true, paused: false,
    });

    useEffect(() => {
        motionState.current.paused = paused;
    }, [paused]);

    // useLayoutEffect posiciona os cards antes da primeira pintura, sem "piscar" empilhados
    useLayoutEffect(() => {
        const belt = beltRef.current;
        const s = motionState.current;
        let frame;
        let last = performance.now();

        function measure() {
            s.beltWidth = belt.clientWidth;
            s.cardWidth = Math.min(580, s.beltWidth * 0.78);
            belt.style.setProperty("--card-w", `${s.cardWidth}px`);
        }

        // Calcula posição, tamanho e transparência de cada card
        function render() {
            const xRight = s.beltWidth * 0.5 - s.cardWidth * 0.32;   // centro do maior card
            const spacing = (1.12 * s.cardWidth) / (GROWTH - 1);
            cardRefs.current.forEach((el, i) => {
                if (!el) return;
                const u = wrap(i + s.pos);
                const k = u - (TOTAL - 1);          // 0 = maior card, negativo = mais longe
                const scale = Math.pow(GROWTH, k);
                const x = xRight - spacing * (1 - scale);
                let opacity = 1;
                if (k > 0) opacity = 1 - k;                    // some saindo pela direita
                if (k < -5) opacity = Math.max(0, k + 6);      // aparece entrando pela esquerda
                el.style.transform = `translate(-50%, -50%) translateX(${x}px) perspective(1100px) rotateY(-16deg) scale(${scale})`;
                el.style.opacity = opacity;
                el.style.zIndex = Math.round(u * 10);
                el.style.pointerEvents = opacity < 0.25 ? "none" : "auto";
            });
        }

        function tick(now) {
            const dt = Math.min(0.05, (now - last) / 1000);
            last = now;
            if (s.tween) {
                const t = Math.min(1, (now - s.tween.start) / s.tween.duration);
                s.pos = s.tween.from + (s.tween.to - s.tween.from) * (1 - Math.pow(1 - t, 3));
                if (t >= 1) s.tween = null;
            } else if (!reduceMotion && s.visible && !s.dragging && !s.paused && now > s.resumeAt) {
                s.pos += SPEED * dt;
            }
            if (s.visible) render();
            frame = requestAnimationFrame(tick);
        }

        // Arrastar: o movimento é ouvido na janela toda, para não perder o mouse se ele sair da esteira
        function handlePointerMove(e) {
            if (!s.dragging) return;
            const dx = e.clientX - s.startX;
            s.moved = Math.max(s.moved, Math.abs(dx));
            s.pos = s.startPos + dx / (s.cardWidth * 0.7);
        }
        function handlePointerUp() {
            if (!s.dragging) return;
            s.dragging = false;
            s.resumeAt = performance.now() + 1500;
        }

        measure();
        render();
        const resizeObserver = new ResizeObserver(() => { measure(); render(); });
        resizeObserver.observe(belt);
        // Só anima quando a esteira está na tela
        const visibilityObserver = new IntersectionObserver(([entry]) => { s.visible = entry.isIntersecting; });
        visibilityObserver.observe(belt);
        window.addEventListener("pointermove", handlePointerMove);
        window.addEventListener("pointerup", handlePointerUp);
        window.addEventListener("pointercancel", handlePointerUp);
        frame = requestAnimationFrame(tick);

        return () => {
            cancelAnimationFrame(frame);
            resizeObserver.disconnect();
            visibilityObserver.disconnect();
            window.removeEventListener("pointermove", handlePointerMove);
            window.removeEventListener("pointerup", handlePointerUp);
            window.removeEventListener("pointercancel", handlePointerUp);
        };
    }, [reduceMotion]);

    function handlePointerDown(e) {
        const s = motionState.current;
        s.dragging = true;
        s.moved = 0;
        s.startX = e.clientX;
        s.startPos = s.pos;
        s.tween = null;
    }

    // Anda um card para frente ou para trás, com uma desacelerada no fim
    function goBy(delta) {
        const s = motionState.current;
        s.tween = { from: s.pos, to: Math.round(s.pos) + delta, start: performance.now(), duration: 700 };
        s.resumeAt = performance.now() + 3200;
    }

    // Teclado: ao focar um card com Tab, a esteira traz ele para a frente
    function handleFocus(i) {
        const s = motionState.current;
        let delta = (TOTAL - 2) - wrap(i + s.pos);
        if (delta > TOTAL / 2) delta -= TOTAL;
        if (delta < -TOTAL / 2) delta += TOTAL;
        s.tween = { from: s.pos, to: s.pos + delta, start: performance.now(), duration: 600 };
        s.resumeAt = performance.now() + 4000;
    }

    // Se o mouse andou mais de 6px, foi um arrasto, e não um clique
    function handleClick(project) {
        if (motionState.current.moved > 6) return;
        onOpen(project);
    }

    return (
        <>
            <div
                ref={beltRef}
                onPointerDown={handlePointerDown}
                aria-label="Projetos. Arraste ou use as setas para navegar"
                className="relative isolate h-[300px] md:h-[480px] overflow-hidden cursor-grab active:cursor-grabbing select-none touch-pan-y bg-[radial-gradient(ellipse_55%_60%_at_62%_55%,rgba(31,111,84,0.16),transparent_70%)]"
            >
                {CARDS.map((project, i) => {
                    const isCopy = i >= projects.length;
                    return (
                        <button
                            key={i}
                            ref={(el) => { cardRefs.current[i] = el; }}
                            type="button"
                            tabIndex={isCopy ? -1 : 0}
                            aria-hidden={isCopy || undefined}
                            aria-label={`Ver detalhes: ${project.name}`}
                            onClick={() => handleClick(project)}
                            onFocus={() => handleFocus(i)}
                            className="absolute left-1/2 top-1/2 w-[var(--card-w)] aspect-[16/10] overflow-hidden rounded-2xl bg-surface text-left will-change-transform shadow-[0_0_0_1px_rgba(20,32,27,0.07),0_44px_70px_-36px_rgba(16,59,46,0.65)] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-accent2"
                        >
                            <img
                                src={project.gallery[0].src}
                                alt=""
                                draggable="false"
                                className="w-full h-full object-cover object-top pointer-events-none"
                            />
                            <span className="absolute inset-0 bg-gradient-to-t from-[#0A241C]/90 via-[#0A241C]/40 via-30% to-transparent to-60% pointer-events-none" />
                            <em className="absolute top-4 left-4 not-italic px-2.5 py-[7px] rounded-full bg-white/90 font-body text-[0.66rem] font-bold leading-none tracking-[0.12em] uppercase text-[#000]">
                                {project.label}
                            </em>
                            <span className="absolute left-4 right-4 bottom-3.5 md:left-[22px] md:bottom-[18px] flex flex-col gap-1.5 text-white">
                                <b className="font-display font-bold text-[1.2rem] md:text-[1.55rem] leading-[1.1] tracking-[-0.025em]">{project.name}</b>
                                <small className="font-body text-[0.68rem] font-semibold tracking-[0.12em] uppercase text-white/80">{project.summary}</small>
                            </span>
                        </button>
                    );
                })}
            </div>

            <div className="max-w-6xl mx-auto px-6 sm:px-10 mt-1 flex items-center justify-between gap-4">
                <span className="font-body text-xs font-semibold tracking-[0.24em] uppercase text-textdim">
                    Arraste para explorar
                </span>
                <div className="flex gap-2.5">
                    {[
                        { delta: -1, label: "Projeto anterior", path: "M15 6l-6 6 6 6" },
                        { delta: 1, label: "Próximo projeto", path: "M9 6l6 6-6 6" },
                    ].map((arrow) => (
                        <button
                            key={arrow.delta}
                            type="button"
                            onClick={() => goBy(arrow.delta)}
                            aria-label={arrow.label}
                            className="group w-12 h-12 rounded-full grid place-items-center bg-surface border border-line hover:bg-accent hover:border-accent transition-colors"
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-text group-hover:text-white" aria-hidden="true">
                                <path d={arrow.path} />
                            </svg>
                        </button>
                    ))}
                </div>
            </div>
        </>
    );
}

function ProjectModal({ project, onClose }) {
    const lenis = useLenis();
    const dialogRef = useRef(null);
    const closeButtonRef = useRef(null);
    const [shot, setShot] = useState(0);

    useEffect(() => {
        // Guarda quem tinha o foco (o card clicado) pra devolver ao fechar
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
            previousFocus?.focus?.({ preventScroll: true });
        };
    }, [lenis, onClose]);

    const links = [
        project.demo && { label: "Acessar projeto", href: project.demo },
        project.repo && { label: "Ver código", href: project.repo },
        project.post && { label: "Post no LinkedIn", href: project.post },
    ].filter(Boolean);
    const current = project.gallery[shot];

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
                aria-label={project.name}
                data-lenis-prevent
                className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto overscroll-contain rounded-[20px] bg-surface grid md:grid-cols-[1.08fr_1fr]"
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 24, scale: 0.98 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={onClose}
                    aria-label="Fechar"
                    className="absolute z-10 top-4 right-4 w-9 h-9 flex items-center justify-center rounded-full bg-bg text-textdim hover:text-text hover:bg-[#E3EEE5] transition-colors"
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                        <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                </button>

                {/* Galeria: foto grande e miniaturas */}
                <div className="flex flex-col gap-3.5 bg-bg p-5 sm:p-6">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-[#E3EBE4] shadow-[0_18px_40px_-26px_rgba(16,59,46,0.5)]">
                        <img src={current.src} alt={current.alt} className="absolute inset-0 w-full h-full object-contain" />
                    </div>
                    {project.gallery.length > 1 && (
                        <div className="flex flex-wrap gap-2.5">
                            {project.gallery.map((g, i) => (
                                <button
                                    key={g.alt}
                                    type="button"
                                    onClick={() => setShot(i)}
                                    aria-label={g.alt}
                                    aria-current={i === shot}
                                    className={`w-24 aspect-[16/10] overflow-hidden rounded-lg bg-[#E3EBE4] transition ${i === shot ? "opacity-100 ring-2 ring-accent" : "opacity-60 hover:opacity-100 border border-line"}`}
                                >
                                    <img src={g.src} alt="" className="w-full h-full object-cover object-top" />
                                </button>
                            ))}
                        </div>
                    )}
                    <ul className="flex flex-wrap gap-1.5">
                        {project.stack.map((t) => (
                            <li key={t} className="px-2 py-1 rounded-md bg-surface border border-line font-body text-xs font-medium text-textdim">
                                {t}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Informações */}
                <div className="flex flex-col gap-4 min-w-0 p-6 sm:p-8">
                    <p className="pr-10 font-body text-xs font-bold tracking-[0.16em] uppercase text-accent">{project.type}</p>
                    <h3 className="-mt-1.5 font-display font-bold text-3xl sm:text-[2.4rem] leading-[1.05] tracking-[-0.025em] text-text">
                        {project.name}
                    </h3>
                    <p className="font-body text-textdim leading-relaxed">{project.lede}</p>

                    <div>
                        <h4 className="mb-1.5 font-body text-xs font-bold tracking-[0.16em] uppercase text-textdim">O desafio</h4>
                        <p className="font-body text-text leading-relaxed">{project.problem}</p>
                    </div>
                    <div>
                        <h4 className="mb-1.5 font-body text-xs font-bold tracking-[0.16em] uppercase text-textdim">Como resolvi</h4>
                        <p className="font-body text-text leading-relaxed">{project.solution}</p>
                    </div>

                    {project.architecture && (
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-1.5 sm:gap-0">
                            {project.architecture.map((node, i) => (
                                <div key={node.layer} className="contents">
                                    {i > 0 && (
                                        <svg width="22" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="self-center shrink-0 text-accent rotate-90 sm:rotate-0" aria-hidden="true">
                                            <path d="M5 12h14M13 6l6 6-6 6" />
                                        </svg>
                                    )}
                                    <div className="flex-1 min-w-0 rounded-[10px] bg-[#E3EEE5] px-3 py-2.5">
                                        <b className="block font-display font-semibold text-sm text-text">{node.layer}</b>
                                        <span className="block font-body text-xs text-textdim">{node.tech}</span>
                                        <em className="not-italic font-body text-[0.7rem] font-semibold text-[#4A6316]">{node.host}</em>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    <ul className="grid gap-2.5 rounded-xl bg-bg px-4 py-3.5">
                        {project.checks.map((c) => (
                            <li key={c} className="flex gap-2.5 font-body text-[0.95rem] text-text">
                                <span aria-hidden="true" className="mt-0.5 w-[18px] h-[18px] shrink-0 rounded-full bg-[#E3EEE5] grid place-items-center text-accent">
                                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M6 12.5l4 4 8-9" />
                                    </svg>
                                </span>
                                {c}
                            </li>
                        ))}
                    </ul>

                    {project.internal && (
                        <p className="font-body text-sm text-textdim">Sistema de uso interno do cliente, sem acesso público.</p>
                    )}

                    <div className="mt-1 flex flex-wrap gap-2.5">
                        {links.map((l, i) => (
                            <a
                                key={l.label}
                                href={l.href}
                                target="_blank"
                                rel="noreferrer"
                                className={`inline-flex items-center px-[18px] py-3 rounded-xl font-body text-sm font-semibold transition-colors ${i === 0 && links.length > 1 ? "bg-accent text-white hover:bg-[#165641]" : "bg-surface text-text border border-line hover:border-accent"}`}
                            >
                                {l.label}
                            </a>
                        ))}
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

    return (
        <section id="projetos" className="overflow-hidden py-24">
            <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
                className="max-w-6xl mx-auto px-6 sm:px-10"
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
                    Alguns sistemas e sites que já fiz. O da tornearia o cliente usa até hoje.
                    Clica em qualquer um pra ver as telas e como ele funciona.
                </motion.p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8 }}
            >
                <ProjectsBelt onOpen={setSelected} paused={selected !== null} />
            </motion.div>

            <AnimatePresence>
                {selected && (
                    <ProjectModal project={selected} onClose={closeModal} />
                )}
            </AnimatePresence>
        </section>
    )
}

export default Projects;