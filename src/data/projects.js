import terraBoa from "../assets/terra-boa-painel.png"
import potCakes from "../assets/pot-cakes.webp"
import potCakesFull from "../assets/pot-cakes-full.webp"
import barbearia from "../assets/barbearia.png"
import cinePot from "../assets/cine-pot.webp"
import cinePotFull from "../assets/cine-pot-full.webp"
import psaPlanejados from "../assets/psa-planejados.webp"
import psaFull from "../assets/psa-full.webp"

// Campos de cada projeto:
// - tags: etiquetas coloridas ("Full stack", "Landing page", "Estudo"...)
// - status: "live" (No ar) ou "internal" (Uso interno)
// - challenge: o desafio técnico, em uma linha, que aparece no card
// - stack: tecnologias, viram etiquetas pequenas
// - image: print da tela inicial (usado no modal)
// - fullImage: print da página inteira, que rola ao passar o mouse no card (opcional)
// - urlLabel: texto da barra do navegador em cima da capa
// - featured: o projeto em destaque, com arquitetura e decisões técnicas

export const projects = [
    {
        client: "Barbearia Sr. Ofrélio",
        type: "Sistema de agendamento",
        tags: ["Full stack"],
        status: "live",
        featured: true,
        image: barbearia,
        stack: ["React", "React Router", "Tailwind", "Node.js", "Express", "MySQL", "JWT", "bcrypt"],
        solved:
            "Agenda online pra tirar o dono do caderno físico e das mensagens perdidas no WhatsApp. O cliente marca o próprio horário, sem cadastro, e o barbeiro gerencia tudo num painel.",
        decisions: [
            "Horários livres calculados pela duração de cada procedimento, com bloqueio de conflito",
            "Login do painel com JWT (sessão de 8h) e senhas com hash bcrypt",
            "Queries parametrizadas em todo acesso ao banco, contra SQL Injection",
            "Rate limiting no login e no agendamento, contra força bruta e spam",
            "Datas sempre no fuso de São Paulo, não importa onde o servidor rode",
        ],
        architecture: [
            { layer: "Tela", icon: "screen", tech: "React · React Router · Tailwind", host: "Vercel", detail: "Agendamento sem login e painel do barbeiro" },
            { layer: "API", icon: "server", tech: "Node.js · Express", host: "Render", detail: "JWT, rate limiting e CORS restrito ao front" },
            { layer: "Banco", icon: "database", tech: "MySQL", host: "Aiven", detail: "Clientes, procedimentos e agendamentos" },
        ],
        // Texto de cada ligação entre as camadas (Tela → API, API → Banco)
        connections: ["HTTPS · JSON", "SQL parametrizado"],
        demo: "https://barbearia-green-iota.vercel.app/",
        repo: "https://github.com/agripe049/barbearia",
        post: "https://lnkd.in/p/gB57_ycb",
    },
    {
        client: "Tornearia e Serralheria Terra Boa",
        shortName: "Tornearia Terra Boa",
        type: "Sistema de gestão interno",
        tags: ["Sistema de gestão"],
        status: "internal",
        image: terraBoa,
        urlLabel: "Sistema interno · Tornearia Terra Boa",
        challenge: "Vendas parceladas com controle de vencimentos e recibo em PDF",
        stack: ["React", "Firebase", "Tailwind", "Recharts"],
        solved:
            "Clientes, produtos, vendas e relatórios num painel só, com lógica financeira pra vendas parceladas e recibo em PDF.",
        highlights: [
            "Cadastro de clientes e produtos",
            "Vendas parceladas com controle de parcelas e vencimentos",
            "Painel com gráficos e relatórios",
            "Recibo em PDF",
        ],
        demo: null,
        repo: null,
        post: "https://lnkd.in/p/gHPwKRXB",
    },
    {
        client: "PSA Planejados",
        type: "Landing page",
        tags: ["Landing page"],
        status: "live",
        image: psaPlanejados,
        fullImage: psaFull,
        challenge: "Galeria por ambiente e orçamento pelo WhatsApp com mensagem pronta",
        stack: ["React", "Tailwind", "Framer Motion"],
        solved:
            "Site pra uma marcenaria de móveis planejados de Terra Boa mostrar seus projetos de cozinhas, quartos, banheiros e salas. E transformar visita em pedido de orçamento pelo WhatsApp.",
        highlights: [
            "Galeria de projetos por ambiente",
            "Orçamento direto pelo WhatsApp com mensagem pronta",
            "Animações com Framer Motion",
        ],
        demo: "https://marcenaria-omega.vercel.app/",
        repo: "https://github.com/agripe049/marcenaria",
        post: "https://lnkd.in/p/dY-5zSFc",
    },
    {
        client: "Pot Cakes Confeitaria",
        type: "Landing page",
        tags: ["Landing page"],
        status: "live",
        image: potCakes,
        fullImage: potCakesFull,
        challenge: "Catálogo animado com pedido direto pelo WhatsApp",
        stack: ["React", "Tailwind", "Framer Motion"],
        solved:
            "Página pra uma confeitaria local mostrar o catálogo com cara profissional e receber pedidos direto pelo WhatsApp.",
        highlights: [
            "Catálogo de produtos da confeitaria",
            "Pedidos direto pelo WhatsApp",
            "Animações com Framer Motion",
        ],
        demo: "https://pot-cakes.vercel.app/",
        repo: "https://github.com/agripe049/potCakes",
        post: "https://lnkd.in/p/dh4iAp5m",
    },
    {
        client: "Cine Pot",
        type: "Consumo de API REST",
        tags: ["Estudo", "API REST"],
        status: "live",
        image: cinePot,
        fullImage: cinePotFull,
        challenge: "Rotas dinâmicas e busca consumindo a API do TMDB",
        stack: ["React", "React Router", "API do TMDB"],
        solved:
            "Catálogo de filmes consumindo a API do TMDB: lista os lançamentos, busca por nome e abre uma página de detalhes de cada filme. O foco foi a integração com a API e o fluxo de dados, não o visual.",
        highlights: [
            "Lista de filmes populares direto da API do TMDB",
            "Busca de filmes por nome",
            "Página de detalhes com rotas dinâmicas (React Router)",
            "Requisições assíncronas com useEffect e useState",
        ],
        demo: "https://api-filmes.vercel.app/",
        repo: "https://github.com/agripe049/api-filmes",
        post: "https://lnkd.in/p/dCYYz-jr",
    },
]