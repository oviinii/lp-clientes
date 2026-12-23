import { useState } from 'react'

const KEY = 'sinos-cookie-choice'

export function CookieBar() {
  const [visible, setVisible] = useState(() => !localStorage.getItem(KEY))
  const [settings, setSettings] = useState(false)
  const [thirdParty, setThirdParty] = useState(true)

  const save = (all: boolean) => {
    localStorage.setItem(KEY, all ? 'all' : 'strict')
    setVisible(false)
    setSettings(false)
  }

  if (!visible) return null

  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-[60] border-t border-gold/30 bg-paper/95 text-ink shadow-[0_-18px_40px_-30px_rgba(22,22,22,.5)] backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-5 md:flex-row md:items-center md:justify-between md:px-8">
          <div className="max-w-3xl text-xs leading-relaxed text-ink/70">
            <p className="font-medium text-ink">
              Nós usamos cookies para dar a você uma melhor experiência em nosso site
            </p>
            <p className="mt-1">
              Você pode descobrir mais sobre quais cookies estamos usando ou desativá-los em
              configurações.
            </p>
          </div>
          <div className="flex shrink-0 gap-3">
            <button
              onClick={() => setSettings(true)}
              className="btn btn-outline !px-5 !py-3 text-[10px]"
            >
              Configurações
            </button>
            <button onClick={() => save(true)} className="btn btn-gold !px-6 !py-3 text-[10px]">
              Aceitar
            </button>
          </div>
        </div>
      </div>

      {settings && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Configurações de cookies"
          className="fixed inset-0 z-[70] flex items-end justify-center bg-ink-deep/70 p-4 backdrop-blur-sm md:items-center"
        >
          <div className="max-h-[85vh] w-full max-w-xl overflow-y-auto bg-paper p-7 shadow-soft md:p-9">
            <div className="flex items-start justify-between gap-6">
              <h2 className="font-display text-2xl text-ink">Política de Privacidade</h2>
              <button
                onClick={() => setSettings(false)}
                className="text-xs uppercase tracking-[0.2em] text-ink/50 hover:text-gold"
              >
                Fechar
              </button>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-ink/60">
              Este site usa cookies para que possamos fornecer a melhor experiência de usuário
              possível. As informações de cookies são armazenadas em seu navegador e executam
              funções como reconhecê-lo quando você retorna ao nosso site e ajudar nossa equipe a
              entender quais seções do site você considera mais interessantes e úteis.
            </p>

            <div className="mt-7 border border-line">
              <div className="flex items-center justify-between gap-4 border-b border-line bg-ivory/60 px-5 py-4">
                <div>
                  <p className="text-sm font-medium text-ink">Cookies estritamente necessários</p>
                  <p className="mt-1 text-[11px] leading-relaxed text-ink/55">
                    O cookie estritamente necessário deve estar ativado o tempo todo para que
                    possamos salvar suas preferências para configurações de cookies.
                  </p>
                </div>
                <span className="shrink-0 border border-gold/40 px-2 py-1 text-[10px] uppercase tracking-widest text-gold">
                  Ativo
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 px-5 py-4">
                <div>
                  <p className="text-sm font-medium text-ink">Cookies de terceiros</p>
                  <p className="mt-1 text-[11px] leading-relaxed text-ink/55">
                    Este site usa o Google Analytics para coletar informações anônimas, como o
                    número de visitantes do site e as páginas mais populares. Manter esse cookie
                    ativado nos ajuda a melhorar nosso site.
                  </p>
                </div>
                <button
                  role="switch"
                  aria-checked={thirdParty}
                  onClick={() => setThirdParty((v) => !v)}
                  className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
                    thirdParty ? 'bg-gold' : 'bg-ink/20'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${
                      thirdParty ? 'left-[22px]' : 'left-0.5'
                    }`}
                  />
                </button>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap justify-end gap-3">
              <button onClick={() => save(true)} className="btn btn-gold !px-5 !py-3 text-[10px]">
                Habilitar Todos
              </button>
              <button
                onClick={() => save(thirdParty)}
                className="btn btn-dark !px-5 !py-3 text-[10px]"
              >
                Salvar Alterações
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
