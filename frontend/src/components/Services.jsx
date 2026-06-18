const services = [
  {
    title: 'Yarn to Fabric Conversion',
    description:
      'We coordinate the conversion of supplied yarn into knitted fabric based on required fabric type, GSM, dia, and quantity.',
  },
  {
    title: 'Knitting Follow-up',
    description:
      'We manage the follow-up with suitable knitting units so your team does not need to chase multiple people daily.',
  },
  {
    title: 'Quality Focus',
    description:
      'We help monitor important fabric details like GSM, dia, visible defects, and order requirements before delivery.',
  },
  {
    title: 'Weight Reconciliation',
    description:
      'We maintain clarity on yarn received, fabric output, wastage, balance yarn, and final delivery weight.',
  },
]

const Services = () => {
  return (
    <section id="services" className="section-dark relative overflow-hidden px-6 py-28">
      <div className="absolute left-[-140px] top-20 h-[320px] w-[320px] rounded-full bg-[#D6E6F3]/10 blur-[100px]" />
      <div className="absolute right-[-120px] bottom-20 h-[360px] w-[360px] rounded-full bg-[#0F52BA]/20 blur-[110px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <div className="section-label mx-auto mb-6 inline-flex rounded-full px-5 py-2 text-xs font-bold uppercase tracking-[0.22em] text-[#D6E6F3]">
            Our Services
          </div>

          <h2 className="text-[clamp(2rem,4vw,3.6rem)] font-black leading-[1.08] tracking-[-0.045em] text-white">
            Fabric conversion support,
            <span className="gradient-premium block">
              handled with clarity.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-slate-300 md:text-base">
            We start with the core yarn-to-fabric workflow and keep every step
            organized, visible, and accountable.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <div key={service.title} className="service-card rounded-[1.7rem] p-6">
              <div className="relative z-10">
                <div className="service-number mb-8 flex h-12 w-12 items-center justify-center rounded-2xl text-sm font-black text-[#D6E6F3]">
                  0{index + 1}
                </div>

                <h3 className="text-xl font-black tracking-[-0.025em] text-white">
                  {service.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-400">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services