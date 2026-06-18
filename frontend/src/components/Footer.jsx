const Footer = () => {
  return (
    <footer className="footer-panel px-6 py-14">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-sm font-black text-[#000926]">
              FC
            </div>

            <div>
              <h3 className="text-xl font-black tracking-[-0.04em] text-white">
                FabriConvert
              </h3>
              <p className="text-xs font-medium text-[#A6C5D7]">
                Yarn to Fabric Partner
              </p>
            </div>
          </div>

          <p className="mt-6 max-w-md text-sm leading-7 text-slate-400">
            Professional yarn-to-fabric conversion support for garment
            manufacturers, hosiery units, and production teams in Tirupur.
          </p>
        </div>

        <div>
          <h4 className="mb-5 text-sm font-black uppercase tracking-[0.18em] text-[#D6E6F3]">
            Navigation
          </h4>

          <div className="space-y-3 text-sm">
            <a className="footer-link block" href="#services">
              Services
            </a>
            <a className="footer-link block" href="#products">
              Products
            </a>
            <a className="footer-link block" href="#process">
              Process
            </a>
            <a className="footer-link block" href="#why">
              Why Us
            </a>
            <a className="footer-link block" href="#contact">
              Contact
            </a>
          </div>
        </div>

        <div>
          <h4 className="mb-5 text-sm font-black uppercase tracking-[0.18em] text-[#D6E6F3]">
            Business
          </h4>

          <div className="space-y-3 text-sm text-slate-400">
            <p>Tirupur, Tamil Nadu</p>
            <p>Order-wise / KG-wise Model</p>
            <p>Yarn to Knitted Fabric Conversion</p>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-7xl flex-col justify-between gap-4 border-t border-white/10 pt-7 text-xs text-slate-500 md:flex-row">
        <p>© 2026 FabriConvert. All rights reserved.</p>
        <p>Built for garment manufacturers and hosiery production teams.</p>
      </div>
    </footer>
  )
}

export default Footer