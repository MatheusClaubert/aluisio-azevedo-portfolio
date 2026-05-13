import Image from "next/image";
import PrintButton from "@/components/print-button";

const featureStats = [
  {
    label: "Fundação",
    value: "1976",
    note: "Implantado em Caxias após os atos oficiais de 26 de dezembro de 1975 e 8 de janeiro de 1976.",
  },
  {
    label: "Território",
    value: "Bairro Ponte",
    note: "A escola se consolidou na Avenida Francisco Castro e tornou-se referência para a comunidade local.",
  },
  {
    label: "Vocação",
    value: "Ensino médio público",
    note: "A instituição é lembrada como pioneira na oferta gratuita do ensino médio no município.",
  },
  {
    label: "Acervo",
    value: "Documentos e retratos",
    note: "Resoluções, decreto, fotografia antiga e quadros de ex-gestores mantêm viva a memória institucional.",
  },
] as const;

const memoryAxes = [
  {
    title: "Implantação para ampliar oportunidades",
    description:
      "A criação da escola respondeu à necessidade de ampliar o acesso ao ensino de 2º grau para a população de Caxias, especialmente no bairro Ponte.",
  },
  {
    title: "Um nome ligado à cultura maranhense",
    description:
      "O nome homenageia Aluísio Tancredo Gonçalves de Azevedo, escritor maranhense nascido em São Luís e figura central da literatura brasileira.",
  },
  {
    title: "Cursos que dialogavam com o mundo do trabalho",
    description:
      "Nos primeiros anos, a escola ofereceu cursos profissionalizantes e habilitações que incluíam áreas como administração, contabilidade, mecânica e formação para o magistério.",
  },
  {
    title: "Do tear à sala de aula",
    description:
      "Segundo a anotação histórica reunida pela escola, o prédio abrigou uma fábrica de tecidos fundada no final do século XIX, por volta de 1880, em funcionamento até 1975.",
  },
] as const;

const timeline = [
  {
    date: "Final do século XIX",
    title: "Origem fabril do prédio",
    description:
      "A anotação histórica enviada pela escola indica que o espaço surgiu por volta de 1880, quando ali funcionava uma fábrica de tecidos.",
  },
  {
    date: "1975",
    title: "Encerramento do ciclo industrial",
    description:
      "O antigo prédio fabril, segundo o registro manuscrito, permaneceu em atividade como fábrica de tecidos até 1975, pouco antes da implantação da escola.",
  },
  {
    date: "26 de dezembro de 1975",
    title: "Autorização da criação",
    description:
      "A Resolução nº 242/75-CEE autoriza, em Caxias, o Centro de Ensino de 2º Grau “Aluísio de Azevedo”.",
  },
  {
    date: "8 de janeiro de 1976",
    title: "Decreto nº 5.979",
    description:
      "O governo estadual formaliza a criação do centro de ensino durante a gestão de Osvaldo da Costa Nunes Freire.",
  },
  {
    date: "31 de outubro de 1986",
    title: "Reconhecimento das habilitações",
    description:
      "A Resolução nº 374/86-CEE reconhece Educação Geral, Técnico em Contabilidade e a formação para o magistério de 1º grau.",
  },
  {
    date: "9 de junho de 1989",
    title: "Expansão dos cursos técnicos",
    description:
      "A Resolução nº 109/89-CEE autoriza as habilitações de Técnico em Eletrotécnica e Técnico em Mecânica.",
  },
  {
    date: "1996",
    title: "Adequação à Lei nº 9.394/96",
    description:
      "Com a nova LDB, a nomenclatura “Centro de Ensino de 2º Grau” foi substituída pela forma vinculada ao ensino médio.",
  },
  {
    date: "30 de agosto de 2016",
    title: "Reinauguração da escola",
    description:
      "Depois de cerca de quarenta anos sem grandes intervenções estruturais, a unidade passou por uma reforma significativa e ganhou novo fôlego.",
  },
] as const;

const documentGallery = [
  {
    src: "/acervo/documentos/resolucao-242-75.jpeg",
    title: "Resolução nº 242/75-CEE",
    caption:
      "Documento de 26 de dezembro de 1975 que autoriza a criação do centro de ensino em Caxias.",
  },
  {
    src: "/acervo/documentos/decreto-5979-1976.jpeg",
    title: "Decreto nº 5.979",
    caption:
      "Ato estadual datado de 8 de janeiro de 1976, associado à implantação oficial da escola.",
  },
  {
    src: "/acervo/documentos/resolucao-374-86.jpeg",
    title: "Resolução nº 374/86-CEE",
    caption:
      "Reconhece habilitações e registra a escola na Avenida Francisco Castro, bairro Ponte.",
  },
  {
    src: "/acervo/documentos/resolucao-109-89.jpeg",
    title: "Resolução nº 109/89-CEE",
    caption:
      "Autoriza as habilitações de Técnico em Eletrotécnica e Técnico em Mecânica em 9 de junho de 1989.",
  },
] as const;

const currentGallery = [
  {
    src: "/acervo/atual/fachada-atual.jpeg",
    title: "Entrada principal",
    caption: "A sinalização vertical e a fachada atual marcam a presença da escola no bairro Ponte.",
  },
  {
    src: "/acervo/atual/corredor-murais.jpeg",
    title: "Murais e circulação",
    caption: "Os corredores revelam uma escola viva, com arte e identidade visual construídas no cotidiano.",
  },
  {
    src: "/acervo/atual/patio-aluizio.jpeg",
    title: "Pátio com homenagem",
    caption: "O retrato de Aluísio Azevedo no pátio reafirma a ligação entre a escola e o patrono maranhense.",
  },
  {
    src: "/acervo/atual/patio-central.jpeg",
    title: "Convivência interna",
    caption: "Jardins, passagens cobertas e áreas abertas compõem o ambiente de circulação dos estudantes.",
  },
  {
    src: "/acervo/atual/cantinho-prosperidade.jpeg",
    title: "Espaços de afeto",
    caption: "Detalhes como o “Cantinho Prosperidade” traduzem valores cultivados dentro da escola.",
  },
  {
    src: "/acervo/atual/bicicletario.jpeg",
    title: "Rotina escolar",
    caption: "O bicicletário e os pátios reforçam o uso cotidiano e comunitário da instituição.",
  },
] as const;

type ManagementEntry = {
  src: string | null;
  slot: string;
  name: string;
  period: string;
  details?: readonly string[];
};

const managementTimeline: ManagementEntry[] = [
  {
    src: "/acervo/gestao/direcao-02.jpeg?v=2",
    slot: "1ª direção",
    name: "Fátima Félix",
    period: "1976 - 1979",
  },
  {
    src: "/acervo/gestao/direcao-10.jpeg?v=2",
    slot: "2ª direção",
    name: "Dalva",
    period: "1980 - 1982",
  },
  {
    src: null,
    slot: "3ª direção",
    name: "Sidney da Costa Rocha",
    period: "1982 - 1984",
  },
  {
    src: null,
    slot: "4ª direção",
    name: "Solidade",
    period: "1985",
  },
  {
    src: null,
    slot: "5ª direção",
    name: "Maria do Carmo e Daniel da Cunha",
    period: "1985 - 1989",
  },
  {
    src: "/acervo/gestao/direcao-06.jpeg?v=2",
    slot: "6ª direção",
    name: "Raimundo Rodrigues da Silva",
    period: "1990 - 1992",
    details: [
      "Vice-diretor desde 1982",
      "Retornou à direção em maio de 1998 - 1999",
    ],
  },
  {
    src: "/acervo/gestao/direcao-08.jpeg?v=2",
    slot: "7ª direção",
    name: "Maria da Conceição Rodrigues Bezerra",
    period: "1992 - 1998",
  },
  {
    src: "/acervo/gestao/direcao-03.jpeg?v=2",
    slot: "9ª direção",
    name: "Antonio Concutele",
    period: "Novembro de 1999 - 2016",
  },
  {
    src: "/acervo/gestao/direcao-01.jpeg?v=2",
    slot: "Sem data informada",
    name: "Iris Melo",
    period: "Sem data informada",
  },
  {
    src: "/acervo/gestao/direcao-04.jpeg?v=2",
    slot: "Sem data informada",
    name: "Mônica Leão Brito",
    period: "Sem data informada",
  },
  {
    src: "/acervo/gestao/direcao-05.jpeg?v=2",
    slot: "Sem data informada",
    name: "Maria do Rosário",
    period: "Sem data informada",
  },
  {
    src: "/acervo/gestao/direcao-07.jpeg?v=2",
    slot: "Sem data informada",
    name: "Ilda Lima Araújo",
    period: "Sem data informada",
  },
  {
    src: "/acervo/gestao/direcao-09.jpeg?v=2",
    slot: "Sem data informada",
    name: "Maria Lurdes Barbosa",
    period: "Sem data informada",
  },
  {
    src: null,
    slot: "Direção atual",
    name: "Domingos Balica",
    period: "Janeiro de 2016 até os dias atuais",
  },
] as const;

const sourceNotes = [
  "Documentos históricos e registros preservados pela comunidade escolar.",
  "Resolução nº 242/75-CEE, de 26 de dezembro de 1975.",
  "Decreto nº 5.979, de 8 de janeiro de 1976.",
  "Resolução nº 374/86-CEE, de 31 de outubro de 1986.",
  "Resolução nº 109/89-CEE, de 9 de junho de 1989.",
  "Anotação manuscrita com a sequência das direções e a memória do antigo prédio fabril.",
  "Fotografia antiga do prédio, retratos de gestão e registros atuais da escola.",
] as const;

const projectTeam = [
  {
    name: "Kethellen Colaço",
    quote: "Cuidar da memória da escola é valorizar quem construiu essa história.",
  },
  {
    name: "Emmily De Oliveira",
    quote: "Cada detalhe deste projeto ajuda a manter viva a identidade da nossa comunidade escolar.",
  },
  {
    name: "Darcy",
    quote: "Conhecer o passado da escola fortalece nosso olhar para o presente e o futuro.",
  },
  {
    name: "Alice Vitória",
    quote: "Registrar lembranças é também reconhecer a importância da educação em nossas vidas.",
  },
  {
    name: "Letícia Carneiro",
    quote: "Este trabalho mostra que a escola é feita de memória, pessoas e pertencimento.",
  },
  {
    name: "Wenderson Silva",
    quote: "A história da escola merece ser contada com respeito, cuidado e orgulho.",
  },
  {
    name: "Tailane Almeida",
    quote: "Cada imagem e cada relato ajudam a aproximar o passado de quem vê este projeto hoje.",
  },
  {
    name: "Paulina Andrade",
    quote: "Preservar a trajetória da escola é preservar parte da história da nossa cidade.",
  },
  {
    name: "Raika Verônica",
    quote: "Este projeto é uma forma de homenagear todos que fizeram parte dessa caminhada.",
  },
  {
    name: "Francicléia Venâncio",
    quote: "A memória escolar inspira novas gerações a seguirem construindo essa história.",
  },
] as const;

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl font-semibold text-navy md:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}

function ManagementCard({ item }: { item: ManagementEntry }) {
  return (
    <article className="paper-panel print-media-card avoid-break overflow-hidden rounded-[1.75rem] border border-white/70 shadow-[0_18px_36px_rgba(15,47,77,0.08)]">
      {item.src ? (
        <div className="print-media-frame relative aspect-[4/5]">
          <Image
            src={item.src}
            alt={`Retrato de ${item.name} preservado no acervo da escola`}
            fill
            unoptimized
            className="bg-[#efe6d7] object-contain object-top p-2"
            sizes="(max-width: 768px) 100vw, 25vw"
          />
        </div>
      ) : (
        <div className="print-media-frame flex aspect-[4/5] items-center justify-center bg-[linear-gradient(135deg,#f6efe1,#e6d4ab)] p-6 text-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-navy/55">
              Acervo
            </p>
            <p className="mt-4 font-display text-3xl text-navy">
              Foto indisponível
            </p>
          </div>
        </div>
      )}
      <div className="p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-navy/55">
          {item.slot}
        </p>
        <h3 className="mt-3 font-display text-2xl text-navy">{item.name}</h3>
        <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
          {item.period}
        </p>
        {item.details ? (
          <div className="mt-3 space-y-1 text-sm leading-relaxed text-slate-600">
            {item.details.map((detail) => (
              <p key={detail}>{detail}</p>
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <main className="page-shell min-h-screen overflow-hidden">
      <header className="no-print sticky top-0 z-50 border-b border-white/15 bg-navy/92 text-white shadow-[0_18px_48px_rgba(8,28,48,0.35)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4 md:px-10">
          <div className="flex items-center gap-3 text-sm md:text-base">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold font-black text-navy">
              EA
            </div>
            <div>
              <p className="font-semibold tracking-[0.14em] text-gold-light">
                Memória Escolar
              </p>
              <p className="font-display text-lg tracking-tight md:text-2xl">
                Centro Educa Mais Aluísio Azevedo
              </p>
            </div>
          </div>

          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-100 md:flex">
            <a href="#historia" className="transition hover:text-gold-light">
              História
            </a>
            <a href="#linha-do-tempo" className="transition hover:text-gold-light">
              Linha do tempo
            </a>
            <a href="#acervo" className="transition hover:text-gold-light">
              Acervo
            </a>
            <a href="#galeria" className="transition hover:text-gold-light">
              Galeria
            </a>
            <a href="#gestao" className="transition hover:text-gold-light">
              Gestão
            </a>
          </nav>

          <PrintButton />
        </div>
      </header>

      <section className="fade-in relative isolate overflow-hidden bg-navy">
        <div className="absolute inset-0">
          <Image
            src="/acervo/atual/fachada-atual.jpeg"
            alt="Entrada atual do Centro Educa Mais Aluísio Azevedo"
            fill
            className="object-cover"
            preload={true}
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(110deg,rgba(8,28,48,0.88),rgba(8,28,48,0.58)_42%,rgba(8,28,48,0.72))]" />

        <div className="relative mx-auto grid min-h-[78vh] max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-[1.2fr_0.8fr] md:px-10">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex rounded-full border border-gold/30 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-gold-light backdrop-blur">
              Portfólio de memória institucional
            </div>
            <h1 className="font-display text-5xl leading-none text-white md:text-7xl">
              Centro Educa Mais Aluísio Azevedo
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-200 md:text-xl">
              Uma escola construída entre o patrimônio do bairro Ponte, a
              força da educação pública e a memória de gerações que passaram
              por Caxias-MA desde 1976.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 text-sm">
              <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-slate-100 backdrop-blur">
                Primeira escola pública do município a ofertar ensino médio gratuito
              </span>
              <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-slate-100 backdrop-blur">
                Reinaugurada em 30 de agosto de 2016
              </span>
            </div>
          </div>

          <div className="avoid-break hidden md:block">
            <div className="rounded-[2rem] border border-white/30 bg-[rgba(255,252,247,0.94)] p-5 shadow-[0_30px_80px_rgba(8,28,48,0.38)] backdrop-blur-2xl">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.26em] text-navy/85">
                Registro histórico
              </p>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] border border-navy/10">
                <Image
                  src="/escola_antiga.jpg"
                  alt="Fotografia antiga do prédio da escola"
                  fill
                  className="object-cover grayscale"
                  sizes="40vw"
                />
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-800">
                A fotografia antiga e a chaminé ainda visível no espaço atual
                ajudam a contar a passagem do antigo prédio fabril para a
                escola que marcou a história educacional de Caxias. Antes das
                salas de aula, o lugar abrigou uma fábrica de tecidos que,
                segundo a memória registrada pela comunidade escolar, funcionou
                até 1975.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14 md:px-10">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {featureStats.map((item) => (
            <article
              key={item.label}
              className="paper-panel avoid-break rounded-[1.75rem] border border-white/70 p-6 shadow-[0_20px_40px_rgba(15,47,77,0.08)]"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-navy/55">
                {item.label}
              </p>
              <p className="mt-3 font-display text-3xl text-navy">{item.value}</p>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                {item.note}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="historia" className="scroll-mt-28 px-6 py-20 md:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Eixos da memória"
            title="Identidade, pioneirismo e permanência"
            description="A trajetória da escola reúne expansão do ensino público, valorização da cultura maranhense e forte vínculo com a comunidade do bairro Ponte."
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {memoryAxes.map((item) => (
              <article
                key={item.title}
                className="paper-panel avoid-break rounded-[1.75rem] border border-white/70 p-6 shadow-[0_20px_40px_rgba(15,47,77,0.08)]"
              >
                <h3 className="font-display text-2xl text-navy">{item.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-break-before px-6 pb-20 md:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-[0.95fr_1.05fr]">
          <div className="avoid-break paper-panel overflow-hidden rounded-[2rem] border border-white/70 p-4 shadow-[0_24px_48px_rgba(15,47,77,0.12)]">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
              <Image
                src="/escola_antiga.jpg"
                alt="Imagem antiga da escola"
                fill
                className="object-cover grayscale"
                sizes="(max-width: 768px) 100vw, 45vw"
              />
            </div>
          </div>

          <div className="avoid-break">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-gold">
              Origem e identidade
            </p>
            <h2 className="font-display text-4xl text-navy md:text-5xl">
              A escola nasceu da expansão do ensino público e ganhou o nome de
              um dos grandes escritores do Maranhão
            </h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-slate-700 md:text-lg">
              <p>
                Localizada em Caxias-MA, no bairro Ponte, a instituição foi
                fundada em <strong>1976</strong>, durante o governo de{" "}
                <strong>Osvaldo da Costa Nunes Freire</strong>. Nos primeiros
                anos de funcionamento, o então Centro de Ensino de 2º Grau
                “Aluísio Azevedo” cumpriu papel estratégico na ampliação do
                acesso à escolarização em nível médio para a população caxiense.
              </p>
              <p>
                O prédio, no entanto, carrega uma memória anterior à criação da
                escola. Segundo a anotação histórica reunida no acervo, o
                espaço foi originalmente uma <strong>fábrica de tecidos</strong>
                , fundada no final do século XIX, por volta de{" "}
                <strong>1880</strong>, e em funcionamento até{" "}
                <strong>1975</strong>. Essa camada industrial ajuda a explicar
                a força simbólica da arquitetura antiga e da chaminé ainda
                lembrada pela comunidade.
              </p>
              <p>
                O nome da escola homenageia{" "}
                <strong>Aluísio Tancredo Gonçalves de Azevedo</strong>, escritor
                maranhense nascido em São Luís, cuja trajetória literária dá à
                instituição uma identidade que une cultura, memória e formação
                humana.
              </p>
              <p>
                A escola também é lembrada como a{" "}
                <strong>
                  primeira escola pública do município a oferecer ensino médio
                  gratuito
                </strong>
                , enquanto outras ofertas desse nível de ensino ainda estavam
                mais associadas à iniciativa particular.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="linha-do-tempo" className="scroll-mt-28 bg-white/55 px-6 py-20 md:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Marcos históricos"
            title="Linha do tempo da trajetória institucional"
            description="As datas abaixo sintetizam momentos decisivos da criação, consolidação e transformação da escola ao longo das décadas."
          />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {timeline.map((item) => (
              <article
                key={`${item.date}-${item.title}`}
                className="paper-panel avoid-break rounded-[1.75rem] border border-white/70 p-7 shadow-[0_18px_36px_rgba(15,47,77,0.08)]"
              >
                <span className="inline-flex rounded-full bg-gold/15 px-4 py-1 text-sm font-semibold text-navy">
                  {item.date}
                </span>
                <h3 className="mt-5 font-display text-2xl text-navy">{item.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 md:text-base">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-break-before px-6 py-20 md:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Transformações"
            title="Do antigo prédio fabril à escola que a comunidade reconhece hoje"
            description="A chaminé, os documentos e as fotos atuais mostram que a modernização do espaço não apagou a memória do lugar."
          />
          <div className="grid gap-8 md:grid-cols-2">
            <article className="paper-panel relative rounded-[2rem] border border-white/70 p-7 pt-12 shadow-[0_20px_40px_rgba(15,47,77,0.08)]">
              <div className="absolute left-7 top-0 -translate-y-1/2 rounded-full bg-slate-200 px-4 py-1 text-sm font-semibold text-slate-700">
                Antes
              </div>
              <h3 className="font-display text-3xl text-navy">
                Um espaço marcado pelo tempo
              </h3>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                A antiga fotografia evidencia a fase em que a estrutura ainda
                carregava com mais força a materialidade do prédio histórico.
                Antes de abrigar a escola, o lugar funcionou como fábrica de
                tecidos e, segundo a anotação histórica preservada, manteve
                esse uso até 1975. Os registros da escola também apontam que o
                local passou décadas sem uma grande intervenção estrutural.
              </p>
              <div className="print-media-frame relative mt-6 aspect-[4/3] overflow-hidden rounded-[1.4rem] border border-slate-200">
                <Image
                  src="/escola_antiga.jpg"
                  alt="Registro antigo da escola"
                  fill
                  className="object-cover grayscale"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </article>

            <article className="relative overflow-hidden rounded-[2rem] border border-navy/80 bg-navy p-7 pt-12 text-white shadow-[0_24px_48px_rgba(8,28,48,0.3)]">
              <div className="absolute right-7 top-5 rounded-full bg-gold px-4 py-1 text-sm font-semibold text-navy">
                Depois
              </div>
              <h3 className="font-display text-3xl text-gold-light">
                Requalificação e permanência
              </h3>
              <p className="mt-4 text-base leading-relaxed text-slate-200">
                Em <strong>30 de agosto de 2016</strong>, a escola passou por
                uma reinauguração que marcou a primeira grande reforma após
                aproximadamente quarenta anos. As imagens atuais revelam pátios
                arborizados, murais, áreas de circulação e novos usos do
                espaço, sem romper com a memória arquitetônica do conjunto.
              </p>
              <div className="print-media-frame relative mt-6 aspect-[4/3] overflow-hidden rounded-[1.4rem] border border-gold/25">
                <Image
                  src="/acervo/atual/patio-aluizio.jpeg"
                  alt="Pátio atual da escola com mural de Aluísio Azevedo"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </article>
          </div>

          <div className="paper-panel mt-10 rounded-[2rem] border border-white/70 p-8 text-center shadow-[0_18px_36px_rgba(15,47,77,0.08)]">
            <p className="font-display text-2xl italic text-navy/80 md:text-3xl">
              “Preservar a história da escola é reconhecer o valor de quem a
              construiu e de quem continua dando sentido a ela todos os dias.”
            </p>
          </div>
        </div>
      </section>

      <section id="acervo" className="scroll-mt-28 bg-white/55 px-6 py-20 md:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Acervo documental"
            title="Os papéis antigos ajudam a sustentar a narrativa histórica"
            description="Os documentos preservados registram a criação da escola, a oferta de cursos e a continuidade de sua presença na educação maranhense."
          />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {documentGallery.map((item) => (
              <article
                key={item.src}
                className="paper-panel print-media-card avoid-break overflow-hidden rounded-[1.75rem] border border-white/70 shadow-[0_18px_36px_rgba(15,47,77,0.08)]"
              >
                <div className="print-media-frame relative aspect-[4/5] bg-[#e8eef5]">
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    className="object-contain p-3"
                    sizes="(max-width: 768px) 100vw, 25vw"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-2xl text-navy">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {item.caption}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="galeria" className="scroll-mt-28 px-6 py-20 md:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Escola hoje"
            title="As fotografias atuais mostram uma escola em uso, com arte, circulação e pertencimento"
            description="Os espaços atuais revelam uma escola em movimento, marcada por convivência, identidade visual e presença cotidiana da comunidade escolar."
          />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {currentGallery.map((image) => (
              <article
                key={image.src}
                className="paper-panel print-media-card avoid-break overflow-hidden rounded-[1.8rem] border border-white/70 shadow-[0_18px_36px_rgba(15,47,77,0.08)]"
              >
                <div className="print-media-frame relative aspect-[4/5]">
                  <Image
                    src={image.src}
                    alt={image.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-2xl text-navy">{image.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {image.caption}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="gestao" className="scroll-mt-28 bg-white/55 px-6 py-20 md:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Memória de gestão"
            title="As direções também fazem parte da memória institucional"
            description="A trajetória da escola também se revela por meio das gestões que contribuíram para sua organização, continuidade e fortalecimento ao longo do tempo."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {managementTimeline.map((item) => (
              <ManagementCard key={`${item.slot}-${item.name}`} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="page-break-before px-6 py-20 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="paper-panel rounded-[2rem] border border-white/70 p-8 shadow-[0_20px_40px_rgba(15,47,77,0.08)] md:p-10">
            <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr]">
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-gold">
                  Memória e legado
                </p>
                <h2 className="font-display text-4xl text-navy md:text-5xl">
                  Uma escola que atravessa gerações em Caxias-MA
                </h2>
                <div className="mt-6 space-y-5 text-base leading-relaxed text-slate-700 md:text-lg">
                  <p>
                    A história do Centro Educa Mais Aluísio Azevedo é feita de
                    pioneirismo, adaptação e permanência. Ao longo das décadas,
                    a escola mudou de nomenclatura, diversificou cursos,
                    atravessou reformas e conservou um lugar afetivo na memória
                    de estudantes, professores e famílias.
                  </p>
                  <p>
                    Seu acervo documental, seus retratos e seus espaços atuais
                    revelam uma instituição que preserva o passado sem perder de
                    vista o presente. A escola permanece como referência de
                    ensino, pertencimento e memória para a cidade de Caxias.
                  </p>
                </div>
              </div>

              <div className="avoid-break">
                <h3 className="font-display text-3xl text-navy">
                  Referências históricas
                </h3>
                <ul className="mt-6 space-y-4 text-sm leading-relaxed text-slate-600 md:text-base">
                  {sourceNotes.map((note) => (
                    <li key={note} className="flex items-start gap-3">
                      <span className="mt-2 h-2 w-2 rounded-full bg-gold" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 pb-20 md:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Equipe do trabalho"
            title="Quem ajudou a construir este projeto"
            description="Os integrantes abaixo assinam esta homenagem à memória escolar do Centro Educa Mais Aluísio Azevedo."
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {projectTeam.map((member) => (
              <article
                key={member.name}
                className="paper-panel avoid-break rounded-[1.75rem] border border-white/70 p-6 shadow-[0_18px_36px_rgba(15,47,77,0.08)]"
              >
                <h3 className="font-display text-2xl text-navy">{member.name}</h3>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 md:text-base">
                  “{member.quote}”
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-navy-dark py-8 text-center text-sm text-slate-300">
        <p className="mb-2">
          <strong>Centro Educa Mais Aluísio Azevedo</strong> | memória,
          patrimônio e transformação em Caxias-MA.
        </p>
        <p className="no-print">Portfólio de Memória Institucional.</p>
      </footer>
    </main>
  );
}
