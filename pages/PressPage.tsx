export function PressPage() {
  return (
    <section className="bg-stone-50 px-6 pb-24 pt-36 sm:pt-44">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-display text-5xl text-stone-900 sm:text-7xl">Press</h1>
        <p className="mt-5 font-body text-lg text-stone-600">For Necker Cup media inquiries and interview requests, contact Rem Reynolds.</p>
        <address className="mt-10 space-y-3 rounded-3xl border border-stone-200 bg-white p-6 font-body not-italic sm:p-8">
          <h2 className="font-display text-2xl text-stone-900">Rem Reynolds</h2>
          <p className="text-stone-600">Necker Cup owner</p>
          <a href="mailto:rem@premierlive.com" className="block text-emerald-800 underline">rem@premierlive.com</a>
          <a href="tel:+16784786649" className="block text-emerald-800 underline">678-478-6649</a>
        </address>
      </div>
    </section>
  );
}
