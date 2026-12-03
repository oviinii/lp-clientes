import { GALLERY } from '../data/content'
import { Reveal } from '../components/Reveal'

export function Galeria() {
  return (
    <section id="galeria" className="bg-cream">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-jade">Galeria</p>
          <h2 className="display-title mt-3 text-4xl text-ink md:text-5xl">
            O dia a dia <span className="text-jade">no tatame</span>
          </h2>
          <p className="mt-4 font-sans text-ink-2">
            Treinos, competições, turma feminina, kids e gente que virou família.
          </p>
        </Reveal>

        <div className="mt-11 grid grid-cols-2 gap-3 md:grid-cols-4">
          {GALLERY.map((g, i) => (
            <Reveal key={g.src} delay={(i % 4) * 0.05}>
              <figure className="group relative aspect-square overflow-hidden rounded-2xl bg-ink">
                <img
                  src={g.src}
                  alt={g.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110 group-hover:opacity-80"
                />
                <figcaption className="absolute bottom-3 left-3 rounded-full bg-ink/75 px-3 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-cream opacity-0 backdrop-blur transition group-hover:opacity-100 md:opacity-100">
                  {g.label}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
