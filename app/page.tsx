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

function Fotos({ fotos }: { fotos: Foto[] }) {
  return (
    <div className="columns-2 gap-4 sm:columns-3">
      {fotos.map((f) => (
        <figure key={f.src} className="mb-4 break-inside-avoid">
          <Image
            src={f.src}
            width={f.largura}
            height={f.altura}
            alt={f.legenda}
            sizes="(min-width: 640px) 240px, 50vw"
            className="h-auto w-full rounded"
          />
          <figcaption className="mt-1 text-sm leading-5 opacity-70">{f.legenda}</figcaption>
        </figure>
      ))}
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
        className="aspect-video w-full rounded"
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
          className="h-auto w-full rounded"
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
          className="w-full rounded"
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

const secoes = ["Sobre", "Experiência", "Tecnologias", "Projetos", "Inovação", "Viagens", "Contato"];

// "Experiência" -> "experiencia", para as âncoras do menu
const ancora = (titulo: string) =>
  titulo.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

function Secao({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <section id={ancora(titulo)} className="flex flex-col gap-4">
      <h2 className="text-2xl font-semibold tracking-tight">{titulo}</h2>
      {children}
    </section>
  );
}

export default function Home() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-16 px-6 py-16 leading-7">
      <header className="flex flex-col gap-3">
        <Image
          src="/fotos/eu.JPEG"
          width={4032}
          height={6048}
          alt="Retrato de Eduardo Manhabosco"
          sizes="160px"
          preload
          className="h-auto w-40 rounded"
        />
        <h1 className="text-4xl font-semibold tracking-tight">Eduardo Manhabosco</h1>
        <p className="text-lg">Dev full stack com foco em back-end: APIs em C#/.NET e PostgreSQL.</p>
        <p className="opacity-70">Ijuí/RS · aberto a vagas remotas · Ciência da Computação (UNIJUÍ, 2026)</p>
        <nav aria-label="Seções" className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
          {secoes.map((s) => (
            <a key={s} href={`#${ancora(s)}`} className="underline underline-offset-4">
              {s}
            </a>
          ))}
        </nav>
      </header>

      <main className="flex flex-col gap-16">
        <Secao titulo="Sobre">
          <p>
            Sou o Eduardo, dev de Ijuí, no interior do RS. Nos últimos dois anos, construí do banco à tela os
            portais de professores e estudantes de uma plataforma escolar usada por mais de 150 municípios. No
            TCC, fui atrás de uma dúvida minha como dev .NET: quanto custa usar um ORM?
          </p>
          {/* A frase sobre as playlists volta quando o link do Spotify entrar na página. */}
          <p>
            Fora do código, sou bem ativo e gosto de conhecer lugares novos. Deixei umas fotos dos passeios aqui.
            Também estou sempre com fone: Charlie Brown Jr. e rap no repeat.
          </p>
        </Secao>

        <Secao titulo="Experiência">
          {experiencia.map((e) => (
            <article key={e.empresa} className="flex flex-col gap-2">
              <h3 className="text-lg font-semibold">{e.empresa}</h3>
              <p className="opacity-70">{[e.cargo, e.periodo].filter(Boolean).join(" · ")}</p>
              {e.resumo && <p>{e.resumo}</p>}
              <ul className="list-disc space-y-1 pl-5">
                {e.itens.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {e.midia}
            </article>
          ))}
        </Secao>

        <Secao titulo="Tecnologias">
          <dl className="flex flex-col gap-2">
            {tecnologias.map(([area, lista]) => (
              <div key={area}>
                <dt className="inline font-semibold">{area}: </dt>
                <dd className="inline">{lista}</dd>
              </div>
            ))}
          </dl>
        </Secao>

        <Secao titulo="Projetos">
          {projetos.map((p) => (
            <article key={p.nome} className="flex flex-col gap-2">
              <h3 className="text-lg font-semibold">{p.nome}</h3>
              {p.paragrafos.map((texto) => (
                <p key={texto}>{texto}</p>
              ))}
            </article>
          ))}
          <article className="flex flex-col gap-2">
            <h3 className="text-lg font-semibold">Artigo: realidade virtual e metaverso</h3>
            <p>Publicado nos eventos científicos da UNIJUÍ.</p>
            <iframe
              src={ARTIGO_RV}
              title="Artigo sobre realidade virtual e metaverso (PDF)"
              loading="lazy"
              className="h-[80vh] w-full rounded border"
            />
            {/* muitos celulares não exibem PDF dentro da página */}
            <a href={ARTIGO_RV} className="underline underline-offset-4">
              Abrir ou baixar o PDF
            </a>
          </article>
        </Secao>

        <Secao titulo="Inovação">
          <p>
            Sou apaixonado por inovação e startups. Em 2025 participei do Techstars Startup Weekend Ijuí (SW):
            foram 3 dias criando uma ideia, que apresentei ao público no final. Gostei tanto que, em 2026, fui
            convidado para participar da organização.
          </p>
          <p>
            Essa paixão também me levou a uma viagem pelos ambientes de inovação de Florianópolis, como o CELTA e
            a ACATE.
          </p>
          <Fotos fotos={fotosInovacao} />
        </Secao>

        <Secao titulo="Viagens">
          <p>
            Gosto de estar sempre viajando. Fomos ao Pará visitar meus tios em Marabá e acabamos ficando presos em
            Brasília. Em Marabá conheci o zoológico militar, e gostei muito por causa da cultura diferente.
          </p>
          {/* foto original deitada: girada aqui, sem alterar o arquivo */}
          <figure>
            <div className="relative aspect-video overflow-hidden rounded">
              <Image
                src={`${VIAGEM}92181E7C-F719-432D-B1F7-299793BFBABE.jpg`}
                width={1170}
                height={2080}
                alt="Passeio de barco com a família em Marabá"
                sizes="(min-width: 768px) 720px, 100vw"
                className="absolute left-1/2 top-1/2 h-auto w-[56.25%] max-w-none -translate-x-1/2 -translate-y-1/2 -rotate-90"
              />
            </div>
            <figcaption className="mt-1 text-sm opacity-70">Passeio de barco em Marabá</figcaption>
          </figure>
          <Fotos fotos={fotosViagem} />
        </Secao>

        <Secao titulo="Contato">
          <ul className="space-y-1">
            {contatos.map(([rotulo, href, texto]) => (
              <li key={rotulo}>
                {rotulo}:{" "}
                <a href={href} className="break-all underline underline-offset-4">
                  {texto}
                </a>
              </li>
            ))}
          </ul>
        </Secao>
      </main>
    </div>
  );
}
