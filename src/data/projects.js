import barbeariaAgenda from "../assets/barbearia-agenda.webp"
import barbeariaPainel from "../assets/barbearia-painel.webp"
import barbeariaMob from "../assets/barbearia-mob.webp"
import terraBoaPainel from "../assets/terra-boa-painel.webp"
import terraBoaServico from "../assets/terra-boa.webp"
import psaPlanejados from "../assets/psa-planejados.webp"
import psaMob from "../assets/psa-mob.webp"
import potCakes from "../assets/pot-cakes.webp"
import potCakesMob from "../assets/pot-cakes-mob.webp"
import cinePot from "../assets/cine-pot.webp"
import cineMob from "../assets/cine-mob.webp"

// Campos de cada projeto:
// - label: etiqueta do card na esteira ("Full stack", "Sistema", "Site", "Estudo")
// - type: linha em cima do título, nos detalhes
// - summary: linha curta embaixo do nome, no card
// - gallery: fotos dos detalhes. A primeira também é a capa do card
// - lede, problem, solution: resumo, "O desafio" e "Como resolvi"
// - checks: lista de resultados com ✓
// - architecture: opcional, mostra Tela → API → Banco nos detalhes
// - internal: true quando o sistema é de uso interno, sem link público

export const projects = [
    {
        name: "Barbearia Sr. Ofrélio",
        label: "Sistema",
        type: "Sistema web · Agendamento",
        summary: "Agenda online com painel do barbeiro",
        gallery: [
            { src: barbeariaAgenda, alt: "Tela de agendamento do cliente" },
            { src: barbeariaPainel, alt: "Painel do barbeiro" },
            { src: barbeariaMob, alt: "Agendamento no celular" },
        ],
        lede: "Agenda online em que o cliente marca o próprio horário, sem cadastro, e o barbeiro gerencia tudo num painel.",
        problem: "Uma agenda de barbearia tem regras que um formulário simples não resolve: cada serviço tem uma duração, os horários livres mudam conforme o dia e dois clientes não podem marcar o mesmo horário.",
        solution: "Front em React conversando com uma API própria em Node.js e Express, com MySQL. Cada parte publicada num serviço gratuito.",
        architecture: [
            { layer: "Tela", tech: "React", host: "Vercel" },
            { layer: "API", tech: "Node + Express", host: "Render" },
            { layer: "Banco", tech: "MySQL", host: "Aiven" },
        ],
        checks: [
            "Horários livres calculados pela duração de cada procedimento",
            "Login do painel com JWT e senhas com bcrypt",
            "Queries parametrizadas e rate limiting contra abuso",
        ],
        stack: ["React", "React Router", "Tailwind", "Node.js", "Express", "MySQL", "JWT"],
        demo: "https://barbearia-green-iota.vercel.app/",
        repo: "https://github.com/agripe049/barbearia",
        post: "https://lnkd.in/p/gB57_ycb",
    },
    {
        name: "Tornearia Terra Boa",
        label: "Sistema",
        type: "Sistema de gestão · Uso interno",
        summary: "Vendas parceladas e relatórios",
        gallery: [
            { src: terraBoaPainel, alt: "Relatório de faturamento" },
            { src: terraBoaServico, alt: "Cadastro de serviço" },
        ],
        lede: "Sistema Web de gestão para uma tornearia controlar seus clientes, produtos e serviços.",
        problem: "No fim do mês, o faturamento era calculado somando à mão dezenas de serviços anotados num caderno, o que levava tempo e abria espaço para erro. E para saber se ainda tinha parafuso ou porca, era preciso parar o trabalho e contar peça por peça.",
        solution: "Um sistema web em React com Firebase. Cada serviço lançado já entra no relatório, e o faturamento do período aparece na hora, com um gráfico por dia. Quando um serviço usa material, o estoque dá baixa sozinho, e o sistema avisa quando um item está acabando.",
        checks: [
            "Faturamento do período na hora, com gráfico por dia",
            "Baixa automática no estoque e aviso de material acabando",
            "Vendas parceladas com controle de vencimentos",
            "Recibo em PDF",
        ],
        stack: ["React", "Firebase", "Tailwind", "Recharts"],
        internal: true,
        demo: null,
        repo: null,
        post: "https://lnkd.in/p/gHPwKRXB",
    },
    {
        name: "PSA Planejados",
        label: "Site",
        type: "Landing page",
        summary: "Marcenaria de móveis planejados",
        gallery: [
            { src: psaPlanejados, alt: "Página inicial" },
            { src: psaMob, alt: "No celular" },
        ],
        lede: "Site para uma marcenaria de Terra Boa mostrar seus projetos e receber pedidos de orçamento.",
        problem: "A marcenaria precisava mostrar cozinhas, quartos, banheiros e salas com cara profissional e transformar visita em orçamento.",
        solution: "Uma landing page com galeria por ambiente, animações com Framer Motion e orçamento direto pelo WhatsApp, com mensagem pronta.",
        checks: [
            "Galeria de projetos por ambiente",
            "Orçamento pelo WhatsApp com mensagem pronta",
            "Animações com Framer Motion",
        ],
        stack: ["React", "Tailwind", "Framer Motion"],
        demo: "https://marcenaria-omega.vercel.app/",
        repo: "https://github.com/agripe049/marcenaria",
        post: "https://lnkd.in/p/dY-5zSFc",
    },
    {
        name: "Pot Cakes Confeitaria",
        label: "Site",
        type: "Landing page",
        summary: "Catálogo com pedido pelo WhatsApp",
        gallery: [
            { src: potCakes, alt: "Página inicial" },
            { src: potCakesMob, alt: "No celular" },
        ],
        lede: "Página para uma confeitaria local mostrar o catálogo e receber pedidos direto pelo WhatsApp.",
        problem: "A confeitaria precisava mostrar o catálogo com cara profissional e ter um jeito simples de receber pedidos.",
        solution: "Uma página com o catálogo organizado por categoria, animações com Framer Motion e pedido direto pelo WhatsApp.",
        checks: [
            "Catálogo de bolos, doces, cookies e sobremesas",
            "Pedidos direto pelo WhatsApp",
            "Animações com Framer Motion",
        ],
        stack: ["React", "Tailwind", "Framer Motion"],
        demo: "https://pot-cakes.vercel.app/",
        repo: "https://github.com/agripe049/potCakes",
        post: "https://lnkd.in/p/dh4iAp5m",
    },
    {
        name: "Cine Pot",
        label: "Site",
        type: "Catálogo de filmes · API REST",
        summary: "Catálogo de filmes com a API do TMDB",
        gallery: [
            { src: cinePot, alt: "Lista de lançamentos" },
            { src: cineMob, alt: "No celular" },
        ],
        lede: "Catálogo de filmes que lista os lançamentos, busca por nome e abre uma página de detalhes de cada filme.",
        problem: "Montar um catálogo de filmes sempre atualizado sem ter um banco de dados próprio: tudo vem da API do TMDB, e cada filme precisa da sua própria página.",
        solution: "Os dados vêm da API do TMDB com useEffect e useState, e o React Router monta uma página de detalhes para cada filme.",
        checks: [
            "Lista de lançamentos direto da API",
            "Busca de filmes por nome",
            "Página de detalhes com rotas dinâmicas",
        ],
        stack: ["React", "React Router", "API do TMDB"],
        demo: "https://api-filmes.vercel.app/",
        repo: "https://github.com/agripe049/api-filmes",
        post: "https://lnkd.in/p/dCYYz-jr",
    },
]