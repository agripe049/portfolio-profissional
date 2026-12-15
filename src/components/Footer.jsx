import { useLenis } from "./SmoothScroll";

const Footer = () => {

    const lenis = useLenis();
    const year = new Date().getFullYear();

    function backToTop() {
        if (lenis) {
            lenis.scrollTo(0);
        } else {
            window.scrollTo({ top: 0 });
        }
    }

    return (
        <footer className="relative mt-6 bg-[#E3EEE5]">
            {/* Linha fina em degradê no topo, com as cores do site */}
            <div aria-hidden="true" className="h-[3px] bg-gradient-to-r from-accent via-accent2 to-accent" />

            <div className="max-w-6xl mx-auto px-6 sm:px-10 py-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 font-body text-sm text-textdim">
                <div>
                    <p className="mt-0.5">© {year} · Matheus Agripe</p>
                </div>

                <div className="flex items-center gap-6">
                    <a
                        href="https://github.com/agripe049"
                        target="_blank"
                        rel="noreferrer"
                        className="font-medium hover:text-accent transition-colors"
                    >
                        GitHub
                    </a>
                    <a
                        href="https://www.linkedin.com/in/matheus-agripe/"
                        target="_blank"
                        rel="noreferrer"
                        className="font-medium hover:text-accent transition-colors"
                    >
                        LinkedIn
                    </a>
                    <button
                        type="button"
                        onClick={backToTop}
                        className="group inline-flex items-center gap-2.5 font-medium hover:text-accent transition-colors"
                    >
                        Voltar ao topo
                        <span className="w-9 h-9 rounded-full grid place-items-center bg-accent text-white transition-transform duration-300 group-hover:-translate-y-1">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M12 19V5M6 11l6-6 6 6" />
                            </svg>
                        </span>
                    </button>
                </div>
            </div>
        </footer>
    )
}

export default Footer