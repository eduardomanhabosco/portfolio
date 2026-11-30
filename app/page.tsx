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

const secoes = ["Sobre", "Experiência", "Tecnologias", "Projetos", "Contato"];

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
          {/* As frases sobre fotos e playlists voltam quando as duas entrarem na página. */}
          <p>
            Fora do código, sou bem ativo e gosto de conhecer lugares novos. Também estou sempre com fone:
            Charlie Brown Jr. e rap no repeat.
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
