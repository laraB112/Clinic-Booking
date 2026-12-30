import Link from 'next/link'

const services = [
  {
    href: '/services/cleaning',
    number: '01',
    title: 'Teeth Cleaning',
    description: 'Removes plaque and tartar and helps prevent gum disease and cavities.',
  },
  {
    href: '/services/whitening',
    number: '02',
    title: 'Teeth Whitening',
    description: 'Safe, professional whitening that brightens stained teeth.',
  },
]

const ServicesPage = () => {
  return (
    <>
      {/* HEADER */}
      <section className="bg-linear-to-b from-teal-50 to-white px-4 py-12 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-teal-600">What we offer</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Our Services
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            General and cosmetic dental care for the whole family.
          </p>
        </div>
      </section>

      {/* SERVICE CARDS */}
      <section className="mx-auto max-w-5xl px-4 pb-16 sm:px-6 sm:pb-24">
        <div className="grid gap-5 sm:gap-6 md:grid-cols-2">
          {services.map((service) => (
            <Link
              key={service.href}
              href={service.href}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-teal-300 hover:shadow-lg hover:shadow-teal-500/10 sm:p-8"
            >
              {/* Teal bar that grows along the top on hover */}
              <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-linear-to-r from-teal-500 to-cyan-400 transition-transform duration-300 group-hover:scale-x-100" />

              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-sm font-semibold text-teal-700 transition group-hover:bg-teal-600 group-hover:text-white">
                {service.number}
              </span>
              <h2 className="mt-5 text-xl font-semibold text-slate-900 sm:text-2xl">{service.title}</h2>
              <p className="mt-2 leading-relaxed text-slate-600">{service.description}</p>
              <span className="mt-6 inline-flex items-center gap-2 font-medium text-teal-700 transition-all group-hover:gap-3">
                Learn more <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}

export default ServicesPage
