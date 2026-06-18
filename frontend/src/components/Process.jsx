const processSteps = [
  {
    title: 'Yarn Received',
    description:
      'Yarn is received with basic order details, quantity, count, and requirement clarity.',
  },
  {
    title: 'Requirement Confirmation',
    description:
      'Fabric type, GSM, dia, gauge, quantity, and delivery expectation are confirmed before starting.',
  },
  {
    title: 'Knitting Coordination',
    description:
      'The right knitting unit is coordinated based on the fabric requirement and order priority.',
  },
  {
    title: 'Fabric Follow-up',
    description:
      'Progress is followed regularly so the company does not need to chase multiple vendors.',
  },
  {
    title: 'Quality Review',
    description:
      'Fabric output is reviewed for important details like GSM, dia, visible defects, and order matching.',
  },
  {
    title: 'Delivery Coordination',
    description:
      'Final fabric output, weight details, and delivery coordination are handled clearly.',
  },
]

const Process = () => {
  return (
    <section
      id="process"
      className="section-dark relative overflow-hidden px-6 py-28"
    >
      <div className="absolute left-1/2 top-20 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-[#0F52BA]/16 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <div className="section-label mx-auto mb-6 inline-flex rounded-full px-5 py-2 text-xs font-bold uppercase tracking-[0.22em] text-[#D6E6F3]">
            Our Process
          </div>

          <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-black leading-[1.08] tracking-[-0.045em] text-white">
            A clear path from yarn
            <span className="gradient-premium block">to finished fabric output.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-slate-300 md:text-base">
            Every order moves through a structured flow, keeping the conversion
            process organized, traceable, and easier for garment teams.
          </p>
        </div>

        <div className="relative mx-auto max-w-5xl">
          <div className="process-line absolute left-6 top-0 hidden h-full w-px md:block" />

          <div className="space-y-5">
            {processSteps.map((step, index) => (
              <div
                key={step.title}
                className="process-card rounded-[1.7rem] p-6 md:ml-16"
              >
                <div className="flex flex-col gap-5 md:flex-row md:items-start">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#D6E6F3]/20 bg-[#D6E6F3]/10 text-sm font-black text-[#D6E6F3]">
                    0{index + 1}
                  </div>

                  <div>
                    <h3 className="text-xl font-black tracking-[-0.025em] text-white">
                      {step.title}
                    </h3>

                    <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-400">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Process