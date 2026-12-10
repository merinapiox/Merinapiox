import { AnimatePresence, m } from 'framer-motion'
import { useId, useState } from 'react'
import type { FormEvent } from 'react'
import { EASE_LUX } from '../lib/motion'
import { MagneticButton } from './MagneticButton'
import { MaskText } from './MaskText'

const options = ['Corrección de pintura', 'Coating cerámico', 'PPF', 'Detailing interior']

/** Input con etiqueta flotante y subrayado que se dibuja al enfocar. */
function Field({ label, name, type = 'text', required = false, autoComplete }: { label: string; name: string; type?: string; required?: boolean; autoComplete?: string }) {
  const id = useId()
  return (
    <div className="group relative pt-6">
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        placeholder=" "
        className="peer w-full border-b border-line bg-transparent pb-3 font-display text-xl text-pure outline-none transition-colors placeholder:text-transparent md:text-2xl"
      />
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-0 top-7 origin-left font-display text-xl text-ash transition-all duration-500 ease-lux peer-focus:top-0 peer-focus:scale-[0.6] peer-focus:text-silver peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:scale-[0.6] md:text-2xl"
      >
        {label}
      </label>
      <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-pure transition-transform duration-700 ease-lux peer-focus:scale-x-100" />
    </div>
  )
}

export function QuoteCTA() {
  const [service, setService] = useState(options[0])
  const [sent, setSent] = useState(false)

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // TODO: conectar con backend / CRM (Supabase, email o WhatsApp Business)
    setSent(true)
  }

  return (
    <section id="presupuesto" className="relative overflow-hidden bg-carbon px-6 py-28 md:px-10 md:py-40">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-px w-[80%] -translate-x-1/2 bg-gradient-to-r from-transparent via-silver/50 to-transparent" />
      <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-2">
        <div>
          <p className="eyebrow mb-6 text-silver">04 · Presupuesto</p>
          <h2 className="font-display text-[clamp(2.6rem,7vw,6rem)] font-semibold leading-[0.92] tracking-[-0.04em]">
            <MaskText inView lines={['Tu coche,']} />
            <MaskText inView delay={0.12} lines={['en su mejor', 'versión.']} lineClassName="chrome-text" />
          </h2>
          <p className="mt-8 max-w-sm text-silver">Cuéntanos el modelo y el servicio. Te respondemos con un presupuesto orientativo y fechas disponibles.</p>
        </div>

        <div className="relative">
          <AnimatePresence mode="wait" initial={false}>
            {!sent ? (
              <m.form
                key="form"
                onSubmit={onSubmit}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: EASE_LUX }}
                className="space-y-10"
              >
                <Field label="Marca y modelo" name="modelo" required autoComplete="off" />

                <fieldset>
                  <legend className="mb-5 font-display text-sm text-ash">Servicio</legend>
                  <div className="flex flex-wrap gap-2">
                    {options.map((o) => {
                      const on = service === o
                      return (
                        <label key={o} className="relative cursor-pointer rounded-full px-5 py-2.5 text-sm ring-1 ring-line transition-colors has-[:focus-visible]:ring-silver">
                          <input type="radio" name="servicio" value={o} checked={on} onChange={() => setService(o)} className="sr-only" />
                          {on && (
                            <m.span
                              layoutId="chip"
                              transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                              className="absolute inset-0 rounded-full bg-pure"
                            />
                          )}
                          <span className={`relative transition-colors duration-300 ${on ? 'text-carbon' : 'text-silver hover:text-pure'}`}>{o}</span>
                        </label>
                      )
                    })}
                  </div>
                </fieldset>

                <Field label="Teléfono o email" name="contacto" required autoComplete="email" />

                <MagneticButton type="submit">Solicitar presupuesto</MagneticButton>
              </m.form>
            ) : (
              <m.div
                key="ok"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: EASE_LUX }}
                className="flex h-full flex-col justify-center"
                role="status"
              >
                <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden className="mb-8">
                  <circle cx="28" cy="28" r="27" stroke="#3f3f46" fill="none" />
                  <m.path
                    d="M17 29l7 7 15-16"
                    stroke="#fafafa"
                    strokeWidth="2"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.8, ease: EASE_LUX, delay: 0.2 }}
                  />
                </svg>
                <p className="font-display text-3xl tracking-tight">Solicitud recibida.</p>
                <p className="mt-3 text-silver">Te escribiremos con el presupuesto de {service.toLowerCase()} lo antes posible.</p>
                <button type="button" onClick={() => setSent(false)} className="mt-8 self-start text-sm text-ash underline-offset-8 hover:text-pure hover:underline">
                  Enviar otra solicitud
                </button>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
