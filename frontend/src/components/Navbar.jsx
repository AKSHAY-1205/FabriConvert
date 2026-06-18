import { useState } from 'react'

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Products', href: '#products' },
  { label: 'Process', href: '#process' },
  { label: 'Why Us', href: '#why' },
  { label: 'Contact', href: '#contact' },
]

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="fixed left-0 top-0 z-50 w-full px-4 py-4">
      <nav className="sharp-nav mx-auto max-w-6xl rounded-3xl px-4 py-3">
        <div className="flex items-center justify-between">
          <a href="#home" className="group flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-sm font-black text-[#000926] transition duration-300 group-hover:bg-[#D6E6F3]">
              FC
            </div>

            <div>
              <h2 className="text-base font-black leading-none tracking-[-0.03em] text-white">
                FabriConvert
              </h2>
              <p className="mt-1 text-[11px] font-medium text-[#A6C5D7]">
                Yarn to Fabric Partner
              </p>
            </div>
          </a>

          <div className="hidden items-center gap-9 text-[13px] font-semibold md:flex">
            {navLinks.map((link) => (
              <a key={link.href} className="nav-link" href={link.href}>
                {link.label}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="primary-btn hidden rounded-2xl bg-white px-5 py-2.5 text-[13px] font-black text-[#000926] hover:bg-[#D6E6F3] md:inline-flex"
          >
            <span className="relative z-10">Start Enquiry</span>
          </a>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-white md:hidden"
          >
            {isOpen ? '×' : '☰'}
          </button>
        </div>

        {isOpen && (
          <div className="mt-4 border-t border-white/10 pt-4 md:hidden">
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-semibold text-slate-300 transition hover:bg-white/[0.08] hover:text-white"
                >
                  {link.label}
                </a>
              ))}

              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="rounded-2xl bg-white px-4 py-3 text-center text-sm font-black text-[#000926]"
              >
                Start Enquiry
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

export default Navbar