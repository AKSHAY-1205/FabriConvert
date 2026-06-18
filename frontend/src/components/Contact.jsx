const Contact = () => {
  return (
    <section
      id="contact"
      className="section-dark relative overflow-hidden px-6 py-28"
    >
      <div className="absolute left-[-140px] bottom-20 h-[360px] w-[360px] rounded-full bg-[#D6E6F3]/10 blur-[110px]" />
      <div className="absolute right-[-160px] top-20 h-[380px] w-[380px] rounded-full bg-[#0F52BA]/24 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <div className="section-label mx-auto mb-6 inline-flex rounded-full px-5 py-2 text-xs font-bold uppercase tracking-[0.22em] text-[#D6E6F3]">
            Contact Us
          </div>

          <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-black leading-[1.08] tracking-[-0.045em] text-white">
            Start with one
            <span className="gradient-premium block">fabric enquiry.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-slate-300 md:text-base">
            Share your yarn details, required fabric type, GSM, dia, and
            quantity. We will review the requirement and guide the next step.
          </p>
        </div>

        <div className="contact-panel grid overflow-hidden rounded-[2rem] lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative border-b border-white/10 p-7 md:p-10 lg:border-b-0 lg:border-r">
            <div className="absolute left-[-80px] top-[-80px] h-[220px] w-[220px] rounded-full bg-[#0F52BA]/24 blur-[80px]" />

            <div className="relative z-10">
              <h3 className="text-3xl font-black tracking-[-0.04em] text-white">
                FabriConvert
              </h3>

              <p className="mt-4 max-w-md text-sm leading-7 text-slate-300">
                Yarn to fabric conversion support for garment manufacturers,
                hosiery units, and production teams.
              </p>

              <div className="mt-10 space-y-4">
                <div className="contact-info-card rounded-2xl p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#A6C5D7]">
                    Location
                  </p>
                  <p className="mt-2 font-semibold text-white">
                    Tirupur, Tamil Nadu
                  </p>
                </div>

                <div className="contact-info-card rounded-2xl p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#A6C5D7]">
                    Service Model
                  </p>
                  <p className="mt-2 font-semibold text-white">
                    Order-wise / KG-wise
                  </p>
                </div>

                <div className="contact-info-card rounded-2xl p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#A6C5D7]">
                    Primary Focus
                  </p>
                  <p className="mt-2 font-semibold text-white">
                    Yarn to Knitted Fabric Conversion
                  </p>
                </div>
              </div>

              <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <p className="text-sm leading-7 text-slate-300">
                  Contact number, WhatsApp, and email can be added here once the
                  business details are finalized.
                </p>
              </div>
            </div>
          </div>

          <form className="space-y-5 p-7 md:p-10">
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-300">
                  Company Name
                </label>
                <input
                  className="contact-input"
                  placeholder="Enter company name"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-300">
                  Contact Number
                </label>
                <input
                  className="contact-input"
                  placeholder="Enter mobile number"
                />
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-300">
                  Yarn Count
                </label>
                <input
                  className="contact-input"
                  placeholder="Example: 30s cotton"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-300">
                  Quantity
                </label>
                <input
                  className="contact-input"
                  placeholder="Example: 500 kg"
                />
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-300">
                  Fabric Type
                </label>
                <input
                  className="contact-input"
                  placeholder="Single jersey, rib, interlock..."
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-300">
                  GSM / Dia
                </label>
                <input
                  className="contact-input"
                  placeholder="Example: 180 GSM, 34 dia"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-300">
                Requirement Details
              </label>
              <textarea
                rows="5"
                className="contact-input resize-none"
                placeholder="Share fabric requirement, delivery expectation, or any special note..."
              />
            </div>

            <button
              type="button"
              className="primary-btn w-full rounded-2xl bg-white px-7 py-4 text-sm font-black text-[#000926] hover:bg-[#D6E6F3]"
            >
              <span className="relative z-10">Submit Enquiry</span>
            </button>

            <p className="text-center text-xs leading-6 text-slate-500">
              This is a frontend form for now. Backend, email, or WhatsApp
              integration can be connected later.
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact