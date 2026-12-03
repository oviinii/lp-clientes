import { ArrowRight, Award, Check, Trophy } from 'lucide-react'
import { IMAGES, WA } from '../data/content'
import { Reveal } from '../components/Reveal'

const achievements = [
  'Pódios em campeonatos da CBJJE Brasileiro',
  'Resultados no GuaraFight e em eventos regionais',
  'Equipe filiada à Lotus Club Jiu-Jitsu desde 1989',
]

export function Resultados() {
  return (
    <section className="border-b border-line bg-cream">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:px-10">
        <Reveal>
          <p className="eyebrow text-jade">Prova social</p>
          <h2 className="display-title mt-3 text-4xl text-ink md:text-5xl">
            Quem treina aqui, <span className="text-jade">evolui — e compete.</span>
          </h2>
          <p className="mt-4 font-sans leading-relaxed text-ink-2">
            Se o seu objetivo é subir no pódio, tem equipe pronta para te acompanhar. Se é só
            sentir-se melhor, você também é bem-vindo. Aqui o resultado vem de muitas formas.
          </p>
          <ul className="mt-7 space-y-3">
            {achievements.map((a) => (
              <li key={a} className="flex items-start gap-3 font-sans text-sm text-ink-2">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-jade text-white">
                  <Check size={14} />
                </span>
                {a}
              </li>
            ))}
          </ul>
          <a
            href={WA.competicao}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-cream transition hover:bg-jade-deep"
          >
            Falar sobre a equipe de competição <ArrowRight size={15} />
          </a>
        </Reveal>

        <Reveal delay={0.1} className="relative">
          <img
            src={IMAGES.competicao}
            alt="Competição de Jiu-Jitsu da equipe Lotus Club"
            loading="lazy"
            className="h-[380px] w-full rounded-3xl object-cover shadow-soft md:h-[480px]"
          />
          <div className="absolute bottom-3 left-3 right-3 flex items-center gap-3 rounded-2xl bg-cream/95 px-4 py-3 shadow-soft md:bottom-5 md:left-5 md:right-auto md:px-5 md:py-4">
            <Trophy size={22} className="text-gold" />
            <div>
              <p className="font-display text-lg uppercase leading-none text-ink">GuaraFight · CBJJE</p>
              <p className="mt-1 font-sans text-xs text-ink-2">Resultados que falam por si</p>
            </div>
          </div>
          <div className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-gold text-ink">
            <Award size={22} />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
