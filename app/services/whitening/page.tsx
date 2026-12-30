import Link from 'next/link'

const WhiteningPage = () => {
  return (
    <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-20">
      <Link href="/services" className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-3 py-1.5 text-sm font-medium text-teal-700 transition hover:bg-teal-100">
        ← Back to services
      </Link>
      <h1 className="mt-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">Teeth Whitening</h1>
      <p className="mt-6 border-l-4 border-teal-500 pl-4 text-base leading-relaxed text-slate-600 sm:text-lg">
        Safe, professional whitening that brightens stained teeth and gives you a more even shade.
      </p>
    </section>
  )
}

export default WhiteningPage
