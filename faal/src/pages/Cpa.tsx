import { Eye, Medal, Target } from 'lucide-react'
import { CORPO_DIRIGENTE, HISTORIA, MISSAO, VALORES, VISAO } from '../data/institutional'
import { Eyebrow } from '../components/Layout'

export default function Cpa() {
  // Na URL antiga (/cpa/), a FAAL publicava os textos institucionais abaixo
  // (história, missão, visão, valores e corpo dirigente) — sem composição ou
  // documentos próprios da CPA. Reproduzimos esse conteúdo real, sem inventar
  // membros, fotos ou relatórios da comissão.
  const avaliacao = [HISTORIA[5]].filter(Boolean)
  return (
    <>
      <section className="bg-navy py-16 text-white">
        <div className="mx-auto max-w-7xl px-5">
          <Eyebrow>Institucional</Eyebrow>
          <h1 className="mt-3 font-display text-4xl font-bold md:text-6xl">CPA</h1>
          <p className="mt-4 max-w-3xl text-lg text-white/80">
            Comissão Própria de Avaliação da FAAL — no âmbito do projeto educacional da
            Instituição e dos processos avaliativos internos e externos dos seus cursos.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-16">
        <h2 className="font-display text-3xl font-bold text-navy">Avaliação institucional</h2>
        <div className="mt-6 space-y-5 leading-relaxed text-navy/80">
          {avaliacao.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <p>
            {HISTORIA[6]}
          </p>
        </div>
      </section>

      <section className="bg-mist py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 md:grid-cols-2">
          <div className="rounded-3xl bg-white p-8">
            <Target className="h-8 w-8 text-royal" />
            <h2 className="mt-4 font-display text-2xl font-bold text-navy">Missão</h2>
            {MISSAO.map((p, i) => (
              <p key={i} className="mt-3 leading-relaxed text-navy/80">{p}</p>
            ))}
          </div>
          <div className="rounded-3xl bg-white p-8">
            <Eye className="h-8 w-8 text-royal" />
            <h2 className="mt-4 font-display text-2xl font-bold text-navy">Visão</h2>
            {VISAO.map((p, i) => (
              <p key={i} className="mt-3 leading-relaxed text-navy/80">{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20">
        <h2 className="font-display text-4xl font-bold text-navy">Valores</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {VALORES.map((valor) => {
            const [lead, ...rest] = valor.split('–')
            return (
              <div key={lead} className="rounded-3xl bg-mist p-8">
                <Medal className="h-7 w-7 text-royal" />
                <h3 className="mt-4 font-display text-xl font-bold text-navy">{lead.trim()}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy/75">{rest.join('–').trim()}</p>
              </div>
            )
          })}
        </div>
      </section>

      <section className="bg-mist py-20">
        <div className="mx-auto max-w-7xl px-5">
          <Eyebrow>Institucional</Eyebrow>
          <h2 className="mt-3 font-display text-4xl font-bold text-navy">Corpo Dirigente</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORPO_DIRIGENTE.map((member) => (
              <div key={member.name} className="rounded-3xl bg-navy p-8 text-white">
                <p className="font-display text-xl font-bold">{member.name}</p>
                <p className="mt-2 text-sm text-sun">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
