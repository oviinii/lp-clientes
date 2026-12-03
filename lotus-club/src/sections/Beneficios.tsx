import { Brain, HeartHandshake, Shield, Smile, Sparkles, Zap } from 'lucide-react'
import { BENEFITS, IMAGES } from '../data/content'
import { Reveal } from '../components/Reveal'

const icons = [Smile, Shield, Zap, Brain, HeartHandshake, Sparkles]

export function Beneficios() {
  return (
    <section id="beneficios" className="border-y border-line-light bg-ink text-cream">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:px-10">
        <Reveal className="relative">
          <img
            src={IMAGES.beneficios}
            alt="Alunos se cumprimentando no tatame da Lotus Club"
            loading="lazy"
            className="h-[420px] w-full rounded-3xl object-cover shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] md:h-[540px]"
          />
          <div className="absolute bottom-3 left-3 right-3 rounded-2xl border border-gold/30 bg-forest px-5 py-4 shadow-soft md:-bottom-5 md:-right-8 md:left-auto md:max-w-[260px] md:px-6 md:py-5">
            <p className="font-display text-xl uppercase leading-tight text-gold">
              Muito mais que uma academia
            </p>
            <p className="mt-1 font-sans text-sm text-cream/70">Uma família em busca de evolução.</p>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow text-gold">Por que o Jiu-Jitsu</p>
            <h2 className="display-title mt-3 text-4xl md:text-5xl">
              O treino muda o corpo. <span className="text-jade">E muda a pessoa.</span>
            </h2>
            <p className="mt-4 font-sans leading-relaxed text-cream/70">
              O Jiu-Jitsu te encontra do jeito que você está e te transforma no processo. É
              evolução física, mental e de caráter — com respeito, cuidado e gente ao seu lado.
            </p>
          </Reveal>

          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            {BENEFITS.map((b, i) => {
              const Icon = icons[i]
              return (
                <Reveal key={b.title} delay={(i % 2) * 0.06}>
                  <div className="h-full rounded-2xl border border-line-light bg-cream/5 p-5">
                    <Icon size={22} className="text-gold" />
                    <p className="mt-3 font-display text-lg uppercase tracking-wide text-cream">
                      {b.title}
                    </p>
                    <p className="mt-1.5 font-sans text-sm leading-relaxed text-cream/60">{b.text}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
