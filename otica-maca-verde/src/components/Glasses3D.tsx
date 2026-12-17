type Glasses3DProps = {
  className?: string
}

/**
 * Óculos construídos em CSS 3D: lentes, ponte e hastes no eixo Z.
 * Quando o container gira em rotateY, a profundidade aparece de verdade.
 * Todas as medidas são proporcionais, então o componente acompanha o container.
 */
export function Glasses3D({ className = '' }: Glasses3DProps) {
  return (
    <div className={`preserve-3d w-full ${className}`} aria-hidden="true">
      <div className="preserve-3d relative flex w-full items-center justify-center">
        {/* hastes indo para trás, no eixo Z */}
        <div
          className="absolute right-full top-1/2 h-[5px] w-[34%] rounded-full bg-gradient-to-l from-apple/70 via-apple-2/30 to-transparent"
          style={{
            transform: 'translateY(-50%) rotateY(-64deg)',
            transformOrigin: 'right center',
          }}
        />
        <div
          className="absolute left-full top-1/2 h-[5px] w-[34%] rounded-full bg-gradient-to-r from-apple/70 via-apple-2/30 to-transparent"
          style={{
            transform: 'translateY(-50%) rotateY(64deg)',
            transformOrigin: 'left center',
          }}
        />

        <Lens />
        <Bridge />
        <Lens />
      </div>
    </div>
  )
}

function Lens() {
  return (
    <div className="relative aspect-[3/2] w-[44%] rounded-[2.8rem] border-[5px] border-apple/85 bg-gradient-to-br from-white/12 via-apple/5 to-transparent shadow-[inset_0_0_50px_rgba(167,224,91,0.16),0_30px_70px_-40px_rgba(167,224,91,0.55)]">
      <div className="absolute inset-[9%] rounded-[2.2rem] border border-white/10" />
      {/* reflexo */}
      <div className="absolute left-[14%] top-[18%] h-[42%] w-[3.5%] rotate-[26deg] rounded-full bg-white/30 blur-[1.5px]" />
      <div className="absolute left-[24%] top-[28%] h-[22%] w-[1.5%] rotate-[26deg] rounded-full bg-white/25" />
      <div className="absolute bottom-[12%] right-[12%] h-[30%] w-[30%] rounded-full bg-apple/10 blur-xl" />
    </div>
  )
}

function Bridge() {
  return (
    <div className="relative z-10 h-[6px] w-[12%] shrink-0 rounded-full bg-apple/85" />
  )
}
