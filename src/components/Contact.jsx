import { useRef, useState } from "react"
import { motion } from "framer-motion"
import perfil from "../assets/perfil.jpeg"

const CONTACT_EMAIL = "agripeheber@gmail.com";
const WHATSAPP_NUMBER = "5544998995803";
const WHATSAPP_DISPLAY = "(44) 99899-5803";
const TOPICS = ["Vaga", "Projeto freelance", "Outro assunto"];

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

const WhatsAppIcon = ({ size = 17 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 00-8.6 15L2 22l5.2-1.4A10 10 0 1012 2zm5.8 14.2c-.25.7-1.4 1.3-2.1 1.4-.55.1-1.25.15-4-.85-3.35-1.25-5.5-4.65-5.7-4.9-.15-.25-1.35-1.8-1.35-3.4s.85-2.4 1.15-2.7c.3-.3.65-.4.85-.4h.65c.2 0 .5-.05.75.6l.9 2.2c.1.25.15.4 0 .65-.1.25-.2.4-.35.6-.2.2-.35.4-.15.75.6 1 1.3 1.8 2.2 2.5 1 .8 1.4.9 1.7.9.25 0 .4-.1.6-.3l.85-1c.2-.25.45-.2.75-.1l1.95.95c.25.1.4.2.45.3.05.15.05.65-.2 1.35z" />
    </svg>
);

const CHANNELS = [
    {
        label: WHATSAPP_DISPLAY,
        href: `https://wa.me/${WHATSAPP_NUMBER}`,
        icon: <WhatsAppIcon />,
    },
    {
        // O e-mail abre como mailto: (o endereço aparece no title e no aria-label)
        type: "email",
        label: CONTACT_EMAIL,
        icon: (
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 7l9 6 9-6" />
            </svg>
        ),
    },
    {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/matheus-agripe/",
        icon: (
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <rect x="3" y="9" width="4" height="12" />
                <circle cx="5" cy="4" r="2" />
                <path d="M11 9h3.6v1.9h.05c.5-.9 1.75-1.9 3.6-1.9 3.85 0 4.75 2.4 4.75 5.6V21h-4v-5.6c0-1.35 0-3.1-1.95-3.1-1.95 0-2.25 1.45-2.25 3v5.7h-4V9z" />
            </svg>
        ),
    },
    {
        label: "GitHub",
        href: "https://github.com/agripe049",
        icon: (
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2a10 10 0 00-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.36 1.09 2.93.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.4 9.4 0 015 0c1.91-1.3 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0012 2z" />
            </svg>
        ),
    },
];

const inputClasses =
    "w-full bg-white/[0.08] border border-white/[0.12] px-4 py-3.5 font-body text-base text-white placeholder:text-white/40 focus:outline-none focus:border-accent2 focus:ring-[3px] focus:ring-accent2/25 transition";

const Contact = () => {
    const [name, setName] = useState("");
    const [topic, setTopic] = useState(TOPICS[0]);
    const [message, setMessage] = useState("");
    const [nameError, setNameError] = useState(false);
    const [copied, setCopied] = useState(false);
    const nameRef = useRef(null);

    // Monta a mensagem que vai pro WhatsApp com o que a pessoa preencheu
    const lines = [`Olá, Matheus! Meu nome é ${name.trim()}.`, `Assunto: ${topic}`];
    if (message.trim()) lines.push("", message.trim());
    const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;

    // Sem nome não envia: mostra o erro e devolve o foco pro campo
    function isValid() {
        if (name.trim()) return true;
        setNameError(true);
        nameRef.current?.focus();
        return false;
    }

    function handleSendClick(e) {
        if (!isValid()) e.preventDefault();
    }

    // Enter dentro do formulário também envia
    function handleSubmit(e) {
        e.preventDefault();
        if (isValid()) window.open(whatsappHref, "_blank", "noopener,noreferrer");
    }

    async function copyEmail() {
        try {
            await navigator.clipboard.writeText(CONTACT_EMAIL);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
        } catch {
            setCopied(false);
        }
    }

    return (
        <section id="contato" className="pt-24 md:pt-32 pb-10">
            <div className="max-w-6xl mx-auto px-6 sm:px-10">
                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                    className="relative isolate overflow-hidden grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:grid-rows-[auto_1fr] rounded-[22px] sm:rounded-[28px] bg-gradient-to-br from-[#17533F] via-[#0F3A2D] to-[#0C3126] text-[#CFE3D6] shadow-[0_50px_90px_-50px_rgba(16,59,46,0.75)]"
                >
                    {/* Brilhos do fundo: um fixo no canto e um que se move devagar */}
                    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_0%_100%,rgba(143,179,57,0.3),transparent_50%)]" />
                    <motion.div
                        aria-hidden="true"
                        className="absolute -z-10 w-[520px] h-[520px] -right-36 -top-44 rounded-full blur-[10px] bg-[radial-gradient(circle,rgba(143,179,57,0.22),transparent_65%)]"
                        animate={{ x: -120, y: 90, scale: 1.15 }}
                        transition={{ duration: 14, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
                    />

                    {/* Chamada: no desktop fica no alto da coluna esquerda */}
                    <div className="flex flex-col gap-[22px] min-w-0 px-[22px] pt-[30px] pb-7 sm:px-[52px] sm:pt-[52px] lg:pb-0 lg:col-start-1 lg:row-start-1">
                        <motion.p variants={item} className="self-start inline-flex items-center gap-2.5 pl-3 pr-3.5 py-[7px] rounded-full bg-accent2/15 font-body text-sm font-semibold text-[#D7EBA6]">
                            <span className="relative flex w-2 h-2">
                                <span className="absolute inline-flex w-full h-full rounded-full bg-accent2 opacity-75 animate-ping" />
                                <span className="relative inline-flex w-2 h-2 rounded-full bg-accent2" />
                            </span>
                            Disponível para vagas
                        </motion.p>

                        <motion.h2 variants={item} className="font-display font-bold text-[2.2rem] sm:text-5xl lg:text-[3.4rem] leading-[1.04] tracking-[-0.03em] text-white">
                            Procurando um dev full stack? <span className="text-accent2">Vamos conversar.</span>
                        </motion.h2>

                        <motion.p variants={item} className="font-body text-[1.05rem] leading-relaxed max-w-[40ch]">
                            Me conta sobre a vaga ou o projeto.
                        </motion.p>
                    </div>

                    {/* Canais: no celular vêm depois do chat; no desktop ficam embaixo da chamada, à esquerda */}
                    <div className="order-last lg:order-none flex flex-col gap-[22px] min-w-0 px-[22px] pt-7 pb-[30px] sm:px-[52px] sm:pb-[52px] lg:pt-7 lg:col-start-1 lg:row-start-2">
                        {/* Canais lado a  lado: só o ícone, com o nome no aria-label e no title */}
                        <motion.ul variants={item} className="flex flex-wrap gap-3">
                            {CHANNELS.map((c) => {
                                const isEmail = c.type === "email";
                                return (
                                    <li key={c.label}>
                                        <a
                                            href={isEmail ? `mailto:${CONTACT_EMAIL}` : c.href}
                                            target={isEmail ? undefined : "_blank"}
                                            rel="noreferrer"
                                            aria-label={isEmail ? `Enviar e-mail para ${CONTACT_EMAIL}` : c.label}
                                            title={c.label}
                                            className="w-12 h-12 rounded-full grid place-items-center bg-white/[0.08] border border-white/[0.12] text-white transition duration-300 ease-out hover:-translate-y-1 hover:bg-accent2 hover:border-accent2 hover:text-[#0E2A20] hover:shadow-[0_12px_24px_-10px_rgba(143,179,57,0.65)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent2"
                                        >
                                            {c.icon}
                                        </a>
                                    </li>
                                );
                            })}
                        </motion.ul>

                        <motion.a
                            variants={item}
                            href="/curriculo.pdf"
                            download="Curriculo-Matheus-Agripe.pdf"
                            className="self-start mt-1.5 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 border border-white/20 font-body font-semibold text-white hover:bg-white/[0.18] transition-colors"
                        >
                            Baixar currículo
                        </motion.a>
                    </div>

                    {/* Lado direito: o formulário em formato de conversa */}
                    <motion.form
                        variants={item}
                        onSubmit={handleSubmit}
                        noValidate
                        className="flex flex-col min-w-0 overflow-hidden mx-3 sm:mx-[18px] lg:m-7 lg:ml-0 lg:col-start-2 lg:row-start-1 lg:row-span-2 rounded-[20px] sm:rounded-3xl bg-white/[0.07] ring-1 ring-inset ring-white/10"
                    >
                        <div className="flex items-center gap-3 px-5 py-4 bg-black/[0.12]">
                            <span className="relative shrink-0">
                                <img src={perfil} alt="" className="w-[42px] h-[42px] rounded-full object-cover object-[center_20%]" />
                                <i className="absolute right-0 bottom-px w-[11px] h-[11px] rounded-full bg-accent2 ring-2 ring-[#133F31]" />
                            </span>
                            <span className="flex flex-col leading-tight">
                                <b className="font-display font-semibold text-[0.98rem] text-white">Matheus Agripe</b>
                                <small className="font-body text-xs text-white/60">Conversa pelo WhatsApp</small>
                            </span>
                        </div>

                        {/* Balões: o meu fixo e o da pessoa, que se monta enquanto ela digita */}
                        <div className="flex flex-col gap-2.5 px-4 sm:px-5 pt-[22px] pb-2" aria-live="polite">
                            <motion.p
                                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                                className="self-start max-w-[86%] px-[15px] py-[11px] rounded-[18px] rounded-bl-md bg-white/[0.12] font-body text-[0.95rem] leading-[1.45] text-white"
                            >
                                Olá! Me conta quem é você e sobre o que quer falar.
                            </motion.p>
                            <motion.p
                                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                                className="self-end max-w-[86%] px-[15px] py-[11px] rounded-[18px] rounded-br-md bg-[#E4F3C4] font-body text-[0.95rem] leading-[1.45] text-[#173A12] whitespace-pre-line break-words"
                            >
                                {"Olá, Matheus! Meu nome é "}
                                {name.trim() ? name.trim() : <span className="text-[#173A12]/45">(seu nome)</span>}
                                {`.\nAssunto: ${topic}`}
                                {message.trim() && `\n\n${message.trim()}`}
                            </motion.p>
                        </div>

                        <div className="flex flex-col gap-2 px-4 sm:px-5 pt-2.5 pb-[22px]">
                            <label htmlFor="name" className="mt-2.5 font-body text-sm font-semibold text-white/80">Seu nome</label>
                            <input
                                ref={nameRef}
                                id="name"
                                type="text"
                                autoComplete="name"
                                placeholder="Como posso te chamar?"
                                value={name}
                                onChange={(e) => { setName(e.target.value); setNameError(false); }}
                                aria-invalid={nameError}
                                aria-describedby={nameError ? "name-error" : undefined}
                                className={`${inputClasses} rounded-full px-[18px] ${nameError ? "border-[#FFB4A2]" : ""}`}
                            />
                            {nameError && (
                                <p id="name-error" className="font-body text-sm text-[#FFC9BA]">
                                    Escreve o seu nome para eu saber com quem estou falando.
                                </p>
                            )}

                            <fieldset className="mt-2.5 flex flex-wrap gap-2">
                                <legend className="mb-2.5 font-body text-sm font-semibold text-white/80">Sobre o que quer falar?</legend>
                                {TOPICS.map((t) => (
                                    <label key={t} className="cursor-pointer">
                                        <input
                                            type="radio"
                                            name="topic"
                                            value={t}
                                            checked={topic === t}
                                            onChange={() => setTopic(t)}
                                            className="peer sr-only"
                                        />
                                        <span className="inline-block px-[15px] py-2.5 rounded-full bg-white/5 font-body text-sm font-semibold text-white ring-1 ring-inset ring-white/20 hover:ring-white/50 transition peer-checked:bg-accent2 peer-checked:text-[#0E2A20] peer-checked:ring-0 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-white peer-focus-visible:outline-offset-2">
                                            {t}
                                        </span>
                                    </label>
                                ))}
                            </fieldset>

                            <label htmlFor="message" className="mt-2.5 font-body text-sm font-semibold text-white/80">
                                Conte um pouco <small className="font-medium text-white/50">(opcional)</small>
                            </label>
                            <textarea
                                id="message"
                                rows={3}
                                placeholder="Ex: Temos uma vaga de desenvolvedor full stack júnior..."
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                className={`${inputClasses} rounded-2xl resize-none`}
                            />

                            <a
                                href={whatsappHref}
                                target="_blank"
                                rel="noreferrer"
                                onClick={handleSendClick}
                                className="mt-3.5 flex items-center justify-center gap-2.5 px-5 py-4 rounded-full bg-accent2 font-body font-bold text-white/80 hover:bg-[#A1C44A] hover:-translate-y-0.5 transition"
                            >
                                <WhatsAppIcon size={19} />
                                Enviar pelo WhatsApp
                            </a>
                        </div>
                    </motion.form>
                </motion.div>
            </div>
        </section>
    )
}

export default Contact