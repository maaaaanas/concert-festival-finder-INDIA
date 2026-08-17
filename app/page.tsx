import { SearchForm } from '@/components/search-form';
import Image from 'next/image';

export default function Home() {
  return (
    <main className="min-h-[90dvh] flex flex-col">
      <section className="relative top-[-4rem] z-10 h-[60vh] flex items-center justify-center overflow-hidden">
        <Image
          src="/hero-background.jpg"
          alt="Concert crowd in India"
          fill
          sizes="100vw"
          quality={75}
          priority={true}
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 px-6 text-center text-white">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-white/80">
            Concerts • Festivals • Live Music
          </p>

          <h1 className="text-5xl font-bold sm:text-6xl lg:text-7xl">
            Discover India's
            <span className="block">Live Experiences</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/80">
            Find concerts, festivals and unforgettable events happening
            across India.
          </p>
        </div>
      </section>

      <section className="container flex-grow mt-[-4rem] flex items-center justify-center p-4 md:p-8">
        <SearchForm />
      </section>
    </main>
  );
}