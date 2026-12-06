import { Archive, ShieldCheck } from "lucide-react";

export default function Home() {
  return (
    <section className="flex min-h-screen items-center justify-center bg-background px-6 py-16 text-foreground">
      <div className="w-full max-w-3xl rounded-2xl border bg-card p-8 shadow-sm sm:p-12">
        <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-xl bg-navy text-white"><Archive aria-hidden="true" /></div>
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-gold">Pengelolaan surat dan arsip digital</p>
        <h1 className="text-4xl font-bold tracking-tight text-navy dark:text-white sm:text-5xl">E-Arsip Premium</h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">Platform pengelolaan surat masuk, surat keluar, dan arsip digital yang aman, tertata, dan mudah ditelusuri.</p>
        <div className="mt-8 flex items-center gap-2 text-sm text-muted-foreground"><ShieldCheck className="h-4 w-4 text-gold" /> Fondasi aplikasi siap dikembangkan secara bertahap.</div>
      </div>
    </section>
  );
}
