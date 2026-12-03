import {
  CalendarDays,
  CreditCard,
  HeartHandshake,
  GraduationCap,
  ShieldCheck,
  Shirt,
  Sparkles,
  Sun,
} from 'lucide-react'
import { IMAGES } from '../data/content'
import { Reveal } from '../components/Reveal'

const items = [
  {
    icon: HeartHandshake,
    title: 'Acolhimento de verdade',
    text: 'Ambiente familiar, seguro e sem julgamento. Você é recebido como é, desde o primeiro dia.',
  },
  {
    icon: GraduationCap,
    title: 'Professores atenciosos',
    text: 'Diego e Ana Júlia são elogiados pela didática e pelo cuidado com cada aluno, do iniciante ao avançado.',
  },
  {
    icon: ShieldCheck,
    title: 'Tatame com lona especial',
    text: 'Mais segurança e higiene para treinar com tranquilidade, em qualquer faixa etária.',
  },
  {
    icon: Sparkles,
    title: 'Limpeza impecável',
    text: 'Estrutura organizada e limpa — um dos pontos mais citados por quem treina aqui.',
  },
  {
    icon: CalendarDays,
    title: 'Treinos todos os dias',
    text: 'Manhã e noite, de segunda a sexta, e sábado de manhã. Tem horário para cada rotina.',
  },
  {
    icon: Sun,
    title: 'Aberto em feriados',
    text: 'A unidade não fecha no recesso de fim de ano e mantém treinos em feriados.',
  },
  {
    icon: Shirt,
    title: 'Kimono cedido',
    text: 'Você recebe o kimono para os primeiros treinos. Começar nunca foi tão fácil.',
  },
  {
    icon: CreditCard,
    title: 'Gympass / Wellhub',
    text: 'Aceitamos Gympass e Wellhub para você treinar usando o benefício da sua empresa.',
  },
]

export function Diferenciais() {
  return (
    <section id="estrutura" className="border-b border-line bg-cream-2/60">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:px-10">
        <Reveal>
          <div className="relative">
            <img
              src={IMAGES.diferenciais}
              alt="Alunos treinando Jiu-Jitsu no tatame da Lotus Club"
              loading="lazy"
              className="h-[420px] w-full rounded-3xl object-cover shadow-soft md:h-[540px]"
            />
            <div className="absolute bottom-3 left-3 right-3 rounded-2xl bg-gold px-5 py-4 text-ink shadow-soft md:-bottom-5 md:-left-8 md:right-auto md:px-6">
              <p className="font-display text-2xl uppercase leading-none">5,0 ★</p>
              <p className="mt-1 font-sans text-xs font-semibold uppercase tracking-[0.16em]">
                70+ avaliações no Google
              </p>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow text-jade">Por que a Lotus Club</p>
            <h2 className="display-title mt-3 text-4xl text-ink md:text-5xl">
              Excelência técnica, <span className="text-jade">zero ego</span>
            </h2>
            <p className="mt-4 font-sans leading-relaxed text-ink-2">
              Filial de uma das equipes mais tradicionais do Brasil, com a leveza de uma academia
              de bairro onde todo mundo se conhece. É o melhor dos dois mundos.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {items.map((it) => (
              <Reveal key={it.title}>
                <div className="h-full rounded-2xl border border-line bg-white/75 p-5">
                  <it.icon size={22} className="text-jade-deep" />
                  <p className="mt-3 font-display text-base uppercase tracking-wide text-ink">
                    {it.title}
                  </p>
                  <p className="mt-1.5 font-sans text-sm leading-relaxed text-ink-2">{it.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
