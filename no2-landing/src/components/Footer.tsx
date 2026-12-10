const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-line bg-carbon px-6 py-12 text-sm text-ash md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-[clamp(3rem,10vw,8rem)] font-semibold leading-none tracking-[-0.05em] text-line">NO2</p>
          <p className="eyebrow mt-2">Performance · Detailing studio</p>
        </div>
        <div className="flex flex-col gap-2 md:items-end">
          <nav className="flex gap-6">
            <a href="#servicios" className="hover:text-pure">Servicios</a>
            <a href="#proceso" className="hover:text-pure">Proceso</a>
            <a href="#presupuesto" className="hover:text-pure">Contacto</a>
          </nav>
          <p>© {YEAR} NO2 Performance</p>
        </div>
      </div>
    </footer>
  )
}
