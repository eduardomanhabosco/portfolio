import Image from "next/image";

// os nomes de arquivo têm espaços e acentos, por isso o encodeURI no vídeo
const VIDEO_PROFISSIONAL_DO_FUTURO =
  "/fotos/video mostrando o off das apresentrações profissional do futuro.MOV";
const ARTIGO_RV = "/publicartigo-realidade-virtual.pdf";
const VIAGEM = "/fotos/viagem/Fotos do iCloud/";

type Foto = { src: string; largura: number; altura: number; legenda: string };

const fotosInovacao: Foto[] = [
  {
    src: "/fotos/sw evento apresentando.JPEG",
    largura: 1848,
    altura: 4000,
    legenda: "Apresentando a ideia ao público no fim do Startup Weekend (2025)",
  },
  {
    src: "/fotos/eu na organização do sw.jpg",
    largura: 480,
    altura: 853,
    legenda: "Na organização do Startup Weekend Ijuí (2026)",
  },
  {
    src: "/fotos/eu visitando o CELTA, ambiente de inovação e startups.JPEG",
    largura: 1330,
    altura: 2364,
    legenda: "Visita ao CELTA, em Florianópolis",
  },
  { src: "/fotos/foto acate.JPEG", largura: 1330, altura: 2364, legenda: "ACATE, em Florianópolis" },
];

const fotosViagem: Foto[] = [
  { src: `${VIAGEM}IMG_9529.JPG`, largura: 2048, altura: 1536, legenda: "Marabá (PA)" },
  { src: `${VIAGEM}IMG_9191.JPEG`, largura: 1330, altura: 2365, legenda: "Onça no zoológico militar de Marabá" },
  { src: `${VIAGEM}IMG_9169.JPEG`, largura: 1330, altura: 2365, legenda: "Arara no zoológico militar de Marabá" },
  {
    src: `${VIAGEM}2F7A39B2-08E6-4278-8362-040F0FAB388A.jpg`,
    largura: 1440,
    altura: 1800,
    legenda: "Palácio Itamaraty, em Brasília",
  },
  {
    src: `${VIAGEM}C64E550A-3085-45C9-AC5A-15420C260755.jpg`,
    largura: 1170,
    altura: 2080,
    legenda: "Catedral de Brasília",
  },
];

// cartões do mesmo tamanho; foto deitada ocupa duas colunas
function Fotos({ fotos, className = "grid-cols-2" }: { fotos: Foto[]; className?: string }) {
  return (
    <div className={`grid gap-4 md:gap-6 ${className}`}>
      {fotos.map((f) => {
        const deitada = f.largura > f.altura;
        return (
          <figure
            key={f.src}
            className={`border-4 border-tinta bg-creme p-2 text-tinta shadow-[6px_6px_0_0_var(--color-vermelho)] ${deitada ? "col-span-2" : ""}`}
          >
            <Image
              src={f.src}
              width={f.largura}
              height={f.altura}
              alt={f.legenda}
              sizes="(min-width: 1024px) 300px, 50vw"
              className={`w-full object-cover ${deitada ? "aspect-[4/3]" : "aspect-[3/4]"}`}
            />
            <figcaption className="mt-2 font-mono text-xs md:text-sm">{f.legenda}</figcaption>
          </figure>
        );
      })}
    </div>
  );
}

const experiencia = [
  {
    empresa: "Abase Sistemas",
    cargo: "Dev full stack",
    periodo: "10/2024 – 11/2026",
    resumo: "Plataforma de gestão escolar usada por mais de 150 municípios.",
    itens: [
      "Desenvolvi de ponta a ponta (API em .NET + front em Ext JS) telas dos novos portais do professor e do estudante: atividades e documentos, notas parciais, plano de adaptação curricular, IMC, parecer final, biblioteca, conteúdos, observações diárias, perfil e ações pedagógicas.",
      "Mantive e evoluí a API dos apps mobile do professor e do estudante.",
      "Trabalhei numa arquitetura multi-tenant, com um banco PostgreSQL por município: Clean Architecture, EF Core com SQL otimizado, JWT, Redis, Docker e GitLab CI/CD.",
    ],
    midia: (
      <iframe
        src="https://www.youtube-nocookie.com/embed/LjHqaT_xI-g"
        title="Demonstração do portal do estudante"
        loading="lazy"
        allow="encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        className="aspect-video w-full border-4 border-tinta"
      />
    ),
  },
  {
    empresa: "Lojas Fricke",
    cargo: "Desenvolvedor",
    periodo: "02/2023 – 05/2023",
    itens: [
      "Desenvolvi telas no ERP da empresa (Java/Adempiere) para controle de carga de caminhões, ordens de serviço e estoque, além de etiquetas para impressora com relatórios no iReport/JasperReports.",
    ],
  },
  {
    empresa: "Bolsista de Extensão (PIBEX) — Realidade Virtual",
    cargo: "Pesquisador / Desenvolvedor",
    periodo: "01/2022 – 01/2023",
    resumo: "Bolsa de um ano na UNIJUÍ, na área de realidade virtual e metaverso.",
    itens: [
      "No projeto principal, recriamos em realidade virtual um dos prédios da universidade, o mesmo em que trabalhávamos.",
      "Usamos NVIDIA Omniverse como ferramenta principal, Sketchfab para alguns objetos, Blender para modelagem e Photoshop para texturas.",
      "Apresentei o projeto em cerca de 10 sessões no evento Profissional do Futuro, com cerca de 50 alunos cada.",
      "Fiz também palestras avulsas para quem queria conhecer a realidade virtual, de crianças a idosos, de todas as áreas.",
    ],
    midia: (
      <div className="grid gap-4 sm:grid-cols-2">
        <Image
          src="/fotos/print predio desenvolvido na bolsa realidade virtual.png"
          width={359}
          height={448}
          alt="Hall de entrada e sala de coworking do prédio recriados em realidade virtual"
          className="h-auto w-full border-4 border-tinta"
        />
        <video
          src={encodeURI(VIDEO_PROFISSIONAL_DO_FUTURO)}
          // como um GIF; os controles ficam para quem precisar pausar
          autoPlay
          loop
          muted
          playsInline
          controls
          aria-label="Bastidores das apresentações no Profissional do Futuro"
          className="w-full border-4 border-tinta"
        >
          <a href={encodeURI(VIDEO_PROFISSIONAL_DO_FUTURO)}>Baixar o vídeo</a>
        </video>
      </div>
    ),
  },
];

const tecnologias = [
  ["Back-end", "C#, .NET 10, ASP.NET Core Web API, EF Core, SQL, PostgreSQL, JWT"],
  ["Front-end", "Ext JS 7, JavaScript, Sass"],
  ["Infra", "Docker, Nginx, GitLab CI/CD, Git"],
  ["Arquitetura", "Clean Architecture, multi-tenant, Repository, injeção de dependência"],
  ["Testes", "xUnit"],
];

// a faixa que passa no topo usa a mesma lista, item por item
const pilha = tecnologias.flatMap(([, lista]) => lista.split(", "));

const projetos = [
  {
    nome: "TCC: quanto custa usar um ORM?",
    paragrafos: [
      "Comparei ADO.NET, Dapper e EF Core em operações CRUD com BenchmarkDotNet, em bancos PostgreSQL de 10 mil a 1 milhão de registros, para ver se a diferença de desempenho se mantinha com mais dados.",
    ],
  },
  {
    nome: "coletor-conversas (Python)",
    paragrafos: [
      "Nasceu de um problema meu: eu procurava quais IAs usar para criar um canal dark, mas os vídeos eram quase todos publi e eu não achava avaliação de verdade. Como sempre confiei mais em opinião de fórum, escrevi um coletor que junta posts e comentários de 6 comunidades abertas num JSON. Com ele, dá para contar com um script Python quais IAs são mais citadas, ou pedir para uma IA resumir as opiniões.",
    ],
  },
  {
    nome: "Mini projetos",
    paragrafos: ["Landing page de imobiliária e calculadora de IMC."],
  },
];

const contatos = [
  ["E-mail", "mailto:manhaboscoeduardo@gmail.com", "manhaboscoeduardo@gmail.com"],
  ["LinkedIn", "https://www.linkedin.com/in/eduardo-manhabosco-41b729240/", "eduardo-manhabosco"],
  ["GitHub", "https://github.com/eduardomanhabosco", "eduardomanhabosco"],
];

const secoes = ["Sobre", "Experiência", "Pesquisa e projetos", "Inovação", "Viagens", "Contato"];

// "Pesquisa e projetos" -> "pesquisa-e-projetos", para as âncoras do menu
const ancora = (titulo: string) =>
  titulo.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().replace(/ /g, "-");

// marca-texto verde-limão atrás de uma palavra
function Marca({ children }: { children: React.ReactNode }) {
  return <mark className="inline-block bg-limao px-[0.1em] pt-[0.05em] text-tinta">{children}</mark>;
}

// cada seção é uma faixa de ponta a ponta; `cor` alterna faixas claras e escuras
function Secao({
  titulo,
  chamada,
  cor,
  children,
}: {
  titulo: string;
  chamada: React.ReactNode;
  cor: string;
  children: React.ReactNode;
}) {
  const numero = String(secoes.indexOf(titulo) + 1).padStart(2, "0");
  return (
    <section id={ancora(titulo)} className={cor}>
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 py-20 md:px-10 md:py-28">
        <div className="text-center md:text-left">
          <p className="font-mono text-sm uppercase tracking-widest">
            {numero} · {titulo}
          </p>
          <h2 className="mt-4 font-display text-6xl uppercase leading-[1.15] md:text-8xl lg:text-9xl">{chamada}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <header id="topo" className="flex min-h-svh flex-col">
        <nav aria-label="Seções" className="border-b-4 border-tinta">
          <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-x-5 px-3 py-2 font-mono text-xs font-bold uppercase md:justify-start md:gap-x-8 md:px-10 md:py-3 md:text-sm">
            {secoes.map((s) => (
              <a key={s} href={`#${ancora(s)}`} className="py-1.5 hover:bg-limao">
                {s}
              </a>
            ))}
          </div>
        </nav>

        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-5 md:px-10">
          {/* minmax(0,1fr): a coluna do nome encolhe em vez de empurrar a foto para fora da tela */}
          <div className="grid flex-1 items-center gap-10 py-12 md:grid-cols-[minmax(0,1fr)_auto]">
            <div className="text-center md:text-left">
              {/* "MANHABOSCO" ocupa ~5x o tamanho da fonte; os vw abaixo fazem caber ao lado da foto */}
              <h1 className="font-display text-[16vw] uppercase leading-[0.9] md:text-[9vw] lg:text-[length:min(10.5vw,10rem)]">
                <span className="block">Eduardo</span>
                {/* letra vazada: só o contorno, sem preenchimento */}
                <span className="mt-0.5 block text-transparent [-webkit-text-stroke:2px_var(--color-tinta)]">
                  Manhabosco
                </span>
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg leading-snug md:mx-0 md:mt-8 md:border-l-8 md:border-vermelho md:pl-4 md:text-3xl md:font-semibold">
                Dev full stack com foco em <Marca>back-end</Marca>: APIs em C#/.NET e PostgreSQL.
              </p>
              <p className="mt-3 font-mono text-sm">
                Ijuí/RS · aberto a vagas remotas · Ciência da Computação (UNIJUÍ, 2026)
              </p>
            </div>
            <Image
              src="/fotos/eu.jpg"
              width={1200}
              height={1800}
              alt="Retrato de Eduardo Manhabosco"
              sizes="(min-width: 1024px) 320px, 256px"
              preload
              className="h-auto w-56 justify-self-center border-4 border-tinta shadow-[12px_12px_0_0_var(--color-tinta)] sm:w-64 lg:w-80"
            />
          </div>
        </div>

        {/* duas cópias iguais lado a lado: quando a 1ª sai da tela, a 2ª está no lugar dela */}
        <div className="overflow-hidden bg-tinta py-4 text-limao">
          <div className="flex w-max animate-faixa hover:[animation-play-state:paused] active:[animation-play-state:paused]">
            {[0, 1].map((copia) => (
              <ul
                key={copia}
                aria-label={copia === 0 ? "Tecnologias" : undefined}
                aria-hidden={copia === 1}
                className="flex shrink-0 gap-8 pr-8 font-display text-3xl uppercase"
              >
                {pilha.map((t) => (
                  <li key={t} className="flex items-center gap-8">
                    {t}
                    <span className="text-vermelho">✦</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </header>

      <main>
        <Secao titulo="Sobre" cor="bg-tinta text-creme" chamada={<>Do banco <Marca>à tela</Marca></>}>
          <div className="grid gap-12 lg:grid-cols-2">
            <div className="flex max-w-2xl flex-col gap-5 text-lg md:text-xl">
              <p>
                Sou o Eduardo, dev de Ijuí, no interior do RS. Nos últimos dois anos, construí do banco à tela os
                portais de professores e estudantes de uma plataforma escolar usada por mais de 150 municípios. No
                TCC, fui atrás de uma dúvida minha como dev .NET: quanto custa usar um ORM?
              </p>
              {/* A frase sobre as playlists volta quando o link do Spotify entrar na página. */}
              <p>
                Fora do código, sou bem ativo e gosto de praticar esportes e conhecer lugares novos. Também estou
                sempre com fone: Charlie Brown Jr. e rap no repeat 🤘
              </p>
            </div>
            <div>
              <h3 className="font-mono text-sm uppercase tracking-widest text-limao">Tecnologias</h3>
              <dl className="mt-4 grid gap-4 sm:grid-cols-2">
                {tecnologias.map(([area, lista]) => (
                  <div key={area} className="border-2 border-creme p-4">
                    <dt className="font-display text-xl uppercase text-limao">{area}</dt>
                    <dd className="mt-1">{lista}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Secao>

        <Secao titulo="Experiência" cor="bg-creme" chamada={<>Onde já <Marca>trabalhei</Marca></>}>
          <div className="flex flex-col gap-12">
            {experiencia.map((e) => (
              <article
                key={e.empresa}
                className={`grid gap-8 border-4 border-tinta bg-white p-6 shadow-[10px_10px_0_0_var(--color-tinta)] md:p-10 ${e.midia ? "lg:grid-cols-2" : ""}`}
              >
                <div className="flex flex-col gap-3">
                  <p className="w-fit bg-limao px-2 py-0.5 font-mono text-sm">{e.periodo}</p>
                  <h3 className="font-display text-3xl uppercase leading-none md:text-4xl">{e.empresa}</h3>
                  <p className="font-semibold">{e.cargo}</p>
                  {e.resumo && <p>{e.resumo}</p>}
                  <ul className="list-disc space-y-2 pl-5">
                    {e.itens.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                {e.midia}
              </article>
            ))}
          </div>
        </Secao>

        <Secao
          titulo="Pesquisa e projetos"
          cor="bg-tinta text-creme"
          chamada={
            <>
              Pesquisa <span className="text-vermelho">&</span> projetos
            </>
          }
        >
          <div className="grid gap-8 md:grid-cols-3">
            {projetos.map((p) => (
              <article
                key={p.nome}
                className="flex flex-col gap-3 bg-creme p-6 text-tinta shadow-[8px_8px_0_0_var(--color-limao)]"
              >
                <h3 className="font-display text-2xl uppercase leading-tight">{p.nome}</h3>
                {p.paragrafos.map((texto) => (
                  <p key={texto}>{texto}</p>
                ))}
              </article>
            ))}
          </div>
          <article className="grid gap-6 bg-creme p-6 text-tinta shadow-[8px_8px_0_0_var(--color-limao)] md:p-10 lg:grid-cols-[1fr_2fr]">
            <div className="flex flex-col gap-3">
              <h3 className="font-display text-2xl uppercase leading-tight">Artigo: realidade virtual e metaverso</h3>
              <p>Publicado nos eventos científicos da UNIJUÍ.</p>
              {/* muitos celulares não exibem PDF dentro da página */}
              <a
                href={ARTIGO_RV}
                className="w-fit border-2 border-tinta bg-limao px-4 py-2 font-mono text-sm uppercase hover:bg-white"
              >
                Abrir ou baixar o PDF
              </a>
            </div>
            <iframe
              src={ARTIGO_RV}
              title="Artigo sobre realidade virtual e metaverso (PDF)"
              loading="lazy"
              className="h-[70vh] w-full border-4 border-tinta"
            />
          </article>
        </Secao>

        <Secao
          titulo="Inovação"
          cor="bg-limao text-tinta"
          chamada={
            <>
              Inovação e <span className="text-vermelho">startups</span>
            </>
          }
        >
          <div className="grid gap-12 lg:grid-cols-2">
            <article className="flex flex-col gap-6">
              <h3 className="font-display text-3xl uppercase">Startup Weekend Ijuí</h3>
              <p className="text-lg md:min-h-28 md:text-xl">
                Sou apaixonado por inovação e startups. Em 2025 participei do Techstars Startup Weekend Ijuí (SW):
                foram 3 dias criando uma ideia, que apresentei ao público no final. Gostei tanto que, em 2026, fui
                convidado para participar da organização.
              </p>
              <Fotos fotos={fotosInovacao.slice(0, 2)} />
            </article>
            <article className="flex flex-col gap-6">
              <h3 className="font-display text-3xl uppercase">Florianópolis</h3>
              <p className="text-lg md:min-h-28 md:text-xl">
                Essa paixão também me levou a uma viagem pelos ambientes de inovação de Florianópolis, como o CELTA e
                a ACATE.
              </p>
              <Fotos fotos={fotosInovacao.slice(2)} />
            </article>
          </div>
        </Secao>

        <Secao titulo="Viagens" cor="bg-tinta text-creme" chamada={<>Sempre <Marca>viajando</Marca></>}>
          <p className="max-w-3xl text-lg md:text-xl">
            Gosto de estar sempre viajando. Uma das minhas visitas mais marcantes foi a Marabá, no Pará, onde conheci o
            zoológico da cidade e uma cultura muito diferente da minha, o que achei muito legal. Também tivemos um
            imprevisto na ida: ficamos presos em Brasília, mas aproveitamos o dia para conhecer a cidade. Seguem algumas
            fotos do passeio completo.
          </p>
          {/* foto original deitada: girada aqui, sem alterar o arquivo */}
          <figure className="mx-auto w-full max-w-4xl">
            <div className="relative aspect-video overflow-hidden border-4 border-creme">
              <Image
                src={`${VIAGEM}92181E7C-F719-432D-B1F7-299793BFBABE.jpg`}
                width={1170}
                height={2080}
                alt="Passeio de barco com a família em Marabá"
                sizes="(min-width: 1280px) 680px, 56vw"
                className="absolute left-1/2 top-1/2 h-auto w-[56.25%] max-w-none -translate-x-1/2 -translate-y-1/2 -rotate-90"
              />
            </div>
            <figcaption className="mt-2 font-mono text-sm">Passeio de barco em Marabá</figcaption>
          </figure>
          <div className="flex flex-col gap-12">
            <div className="flex flex-col gap-4">
              <h3 className="font-display text-3xl uppercase text-limao">Marabá (PA)</h3>
              <Fotos fotos={fotosViagem.slice(0, 3)} className="grid-cols-2 md:grid-cols-4" />
            </div>
            <div className="flex flex-col gap-4">
              <h3 className="font-display text-3xl uppercase text-limao">Brasília</h3>
              <Fotos fotos={fotosViagem.slice(3)} className="grid-cols-2 md:grid-cols-4" />
            </div>
          </div>
        </Secao>

        <Secao
          titulo="Contato"
          cor="bg-creme"
          chamada={
            <>
              Vamos <span className="text-vermelho">conversar</span>?
            </>
          }
        >
          <ul className="grid gap-8 md:grid-cols-3">
            {contatos.map(([rotulo, href, texto]) => (
              <li key={rotulo}>
                <a
                  href={href}
                  className="flex h-full flex-col gap-2 border-4 border-tinta bg-white p-6 shadow-[8px_8px_0_0_var(--color-tinta)] hover:bg-limao"
                >
                  <span className="font-mono text-sm uppercase tracking-widest">{rotulo}</span>
                  <span className="break-all text-lg font-semibold">{texto}</span>
                </a>
              </li>
            ))}
          </ul>
        </Secao>
      </main>

      <footer className="bg-tinta text-creme">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-4 px-5 py-8 font-mono text-sm md:px-10">
          <p>Eduardo Manhabosco · 2026</p>
          <a href="#topo" className="hover:text-limao">
            Voltar ao topo ↑
          </a>
        </div>
      </footer>
    </>
  );
}
