const points = [
  {
    title: '25+ Years in Hosiery',
    description:
      'Built on strong hands-on experience in Tirupur’s hosiery and garment fabric workflow.',
  },
  {
    title: 'Strong Local Network',
    description:
      'Connected with reliable knitting and fabric-related units to support smoother order movement.',
  },
  {
    title: 'One Responsible Partner',
    description:
      'Companies get one clear point of contact instead of chasing multiple vendors for every update.',
  },
  {
    title: 'KG-Wise Service Model',
    description:
      'A practical order-wise approach that helps companies work without adding a full-time fabric team.',
  },
  {
    title: 'Quality-Focused Follow-up',
    description:
      'Important details like GSM, dia, fabric type, output weight, and visible issues stay under attention.',
  },
  {
    title: 'Clear Communication',
    description:
      'Every order is handled with better visibility, practical updates, and simple coordination.',
  },
]

const WhyChooseUs = () => {
  return (
    <section
      id="why"
      className="section-dark relative overflow-hidden px-6 py-28"
    >
      <div className="absolute left-[-160px] top-24 h-[360px] w-[360px] rounded-full bg-[#0F52BA]/20 blur-[120px]" />
      <div className="absolute right-[-140px] bottom-20 h-[340px] w-[340px] rounded-full bg-[#D6E6F3]/10 blur-[110px]" />

      <div className="relative z-10 mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <div className="section-label mb-6 inline-flex rounded-full px-5 py-2 text-xs font-bold uppercase tracking-[0.22em] text-[#D6E6F3]">
            Why Choose Us
          </div>

          <h2 className="text-[clamp(2rem,4vw,3.6rem)] font-black leading-[1.08] tracking-[-0.045em] text-white">
            Experience that understands
            <span className="gradient-premium block">
              the real fabric floor.
            </span>
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-7 text-slate-300 md:text-base">
            Fabric conversion is not only about finding a knitting unit. It
            needs experience, follow-up, quality attention, weight clarity, and
            vendor coordination.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {points.map((point, index) => (
            <div key={point.title} className="why-card rounded-[1.7rem] p-6">
              <div className="relative z-10">
                <div className="why-icon mb-7 flex h-12 w-12 items-center justify-center rounded-2xl text-sm font-black text-[#D6E6F3]">
                  0{index + 1}
                </div>

                <h3 className="text-xl font-black tracking-[-0.025em] text-white">
                  {point.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-400">
                  {point.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs