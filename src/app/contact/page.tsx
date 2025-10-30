export default function ContactPage() {
  return (
    <section>
      <h1 className="text-3xl font-bold">Contact</h1>
      <p className="mt-2 text-zinc-600">Questions? Send us a message and we’ll get back within 1 business day.</p>
      <form className="mt-6 grid gap-4 max-w-xl">
        <input className="rounded-xl border border-zinc-300 px-4 py-3" placeholder="Your name" />
        <input className="rounded-xl border border-zinc-300 px-4 py-3" type="email" placeholder="Your email" />
        <textarea className="rounded-xl border border-zinc-300 px-4 py-3" rows={5} placeholder="How can we help?" />
        <button className="rounded-xl bg-black text-white px-5 py-3 w-fit">Send</button>
      </form>
      <p className="mt-4 text-sm text-zinc-600">Or email us at <a className="underline" href="mailto:support@cleargroundverify.com">support@cleargroundverify.com</a></p>
    </section>
  );
}
