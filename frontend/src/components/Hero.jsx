const Hero = () => {
  return (
    <section
      id="home"
      className="premium-hero grid-overlay relative flex min-h-screen items-center justify-center overflow-hidden px-6"
    >
      <div className="hero-glow left-[-160px] bottom-[-120px] h-[420px] w-[420px] bg-[#D6E6F3]/22" />
      <div className="hero-glow right-[-160px] top-[-90px] h-[420px] w-[420px] bg-[#0F52BA]/36" />
      <div className="hero-glow left-[48%] top-[48%] h-[360px] w-[360px] bg-white/5" />

      <div className="orbit-ring hidden md:block" />

      <div className="corner-line left-0 top-28 rounded-br-[4rem] border-b border-r" />
      <div className="corner-line right-0 top-28 rounded-bl-[4rem] border-b border-l" />
      <div className="corner-line bottom-16 left-0 rounded-tr-[4rem] border-r border-t" />
      <div className="corner-line bottom-16 right-0 rounded-tl-[4rem] border-l border-t" />

      <div className="relative z-10 mx-auto max-w-5xl pt-24 text-center">
        

        <h1
          className="fade-up mx-auto max-w-4xl text-[clamp(3.2rem,6vw,5.4rem)] font-black leading-[1.04] tracking-[-0.065em] text-white"
          style={{ animationDelay: '0.16s' }}
        >
          From yarn to fabric,
          <span className="gradient-premium block">
            managed with precision.
          </span>
        </h1>

        <p
          className="fade-up mx-auto mt-7 max-w-xl text-base leading-7 text-slate-300 md:text-lg"
          style={{ animationDelay: '0.27s' }}
        >
          A premium conversion support partner for garment manufacturers who
          need clear follow-up, quality focus, and reliable delivery.
        </p>

        <div
          className="fade-up mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          style={{ animationDelay: '0.38s' }}
        >
          <a
            href="#contact"
            className="primary-btn rounded-full bg-white px-8 py-4 text-sm font-black text-[#000926] hover:bg-[#D6E6F3]"
          >
            <span className="relative z-10">Start a Fabric Enquiry</span>
          </a>

          <a
            href="#process"
            className="secondary-btn rounded-full border border-white/18 bg-white/[0.04] px-8 py-4 text-sm font-black text-white backdrop-blur-xl"
          >
            Explore Process
          </a>
        </div>

        <div
          className="premium-chip fade-up mx-auto mt-20 inline-flex rounded-2xl px-6 py-3 text-sm font-medium text-slate-300"
          style={{ animationDelay: '0.5s' }}
        >
          Yarn Receiving. Knitting Follow-up. Fabric Delivery.
        </div>
      </div>
    </section>
  )
}

export default Hero