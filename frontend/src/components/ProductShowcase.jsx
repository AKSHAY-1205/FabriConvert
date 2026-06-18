const products = [
  {
    title: 'Single Jersey Fabric',
    image: '/products/single-jersey.jpg',
    description:
      'Soft knitted fabric suitable for t-shirts, casual wear, innerwear, and lightweight garment production.',
    details: 'Common use: T-shirts, tops, casual wear',
  },
  {
    title: 'Rib Fabric',
    image: '/products/rib-fabric.jpg',
    description:
      'Stretchable knitted fabric commonly used for collars, cuffs, waistbands, and fitted garment parts.',
    details: 'Common use: Collars, cuffs, necklines',
  },
  {
    title: 'Interlock Fabric',
    image: '/products/interlock.jpg',
    description:
      'Smooth, stable, and slightly thicker knitted fabric suitable for premium garments and structured wear.',
    details: 'Common use: Premium tees, kidswear, uniforms',
  },
]

const ProductShowcase = () => {
  return (
    <section
      id="products"
      className="section-dark relative overflow-hidden px-6 py-28"
    >
      <div className="absolute left-[-140px] top-24 h-[340px] w-[340px] rounded-full bg-[#0F52BA]/20 blur-[110px]" />
      <div className="absolute right-[-140px] bottom-20 h-[340px] w-[340px] rounded-full bg-[#D6E6F3]/10 blur-[110px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <div className="section-label mx-auto mb-6 inline-flex rounded-full px-5 py-2 text-xs font-bold uppercase tracking-[0.22em] text-[#D6E6F3]">
            Fabric Outputs
          </div>

          <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-black leading-[1.08] tracking-[-0.045em] text-white">
            Fabric types we can
            <span className="gradient-premium block">
              coordinate and deliver.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-slate-300 md:text-base">
            A simple showcase of the fabric outputs that can be handled through
            the yarn-to-fabric conversion process.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <div key={product.title} className="product-card rounded-[1.8rem] p-4">
              <div className="product-image h-64 rounded-[1.4rem] bg-white/5">
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-4">
                <div className="product-tag mb-5 inline-flex rounded-full px-4 py-2 text-xs font-bold text-[#D6E6F3]">
                  Knitted Fabric
                </div>

                <h3 className="text-2xl font-black tracking-[-0.035em] text-white">
                  {product.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-400">
                  {product.description}
                </p>

                <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
                  <p className="text-xs font-medium text-slate-300">
                    {product.details}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-14 max-w-3xl rounded-[1.7rem] border border-white/10 bg-white/[0.04] p-6 text-center backdrop-blur-xl">
          <p className="text-sm leading-7 text-slate-300">
            More fabric categories can be added after confirming the exact
            process, fabric types, and vendor capabilities with your father.
          </p>
        </div>
      </div>
    </section>
  )
}

export default ProductShowcase