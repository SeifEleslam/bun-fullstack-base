import React from "react";
import PageTransition from "./PageTransition";
import { ArrowRight, ChevronRight, Heart } from "lucide-react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <PageTransition>
      <div className="container mx-auto space-y-10 px-4 py-8 lg:space-y-16 lg:px-8 lg:py-16 xl:max-w-7xl">
        
        {/* Upcoming Games */}
        <section className="flex flex-col gap-6">
          <SectionHeader title="Upcoming Games" link="/upcoming" />
          <nav className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            <GameCard 
              title="Grand Theft Auto VI" 
              subtitle="2026" 
              image="https://images.igdb.com/igdb/image/upload/t_720p/ar3m54.webp" 
            />
            <GameCard 
              title="The Elder Scrolls VI" 
              subtitle="2026" 
              image="https://images.igdb.com/igdb/image/upload/t_720p/mqigp2o68gdskjmarrog.webp" 
            />
            <GameCard 
              title="Hollow Knight: Silksong" 
              subtitle="2025" 
              image="https://images.igdb.com/igdb/image/upload/t_720p/ar5sq.webp" 
            />
            <GameCard 
              title="Resident Evil Requiem" 
              subtitle="2025" 
              image="https://images.igdb.com/igdb/image/upload/t_720p/ar3otk.webp" 
            />
          </nav>
        </section>

        {/* Special Discounts */}
        <section className="flex flex-col gap-6">
          <SectionHeader title="Special Discounts" link="/discounts" />
          <nav className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            <DiscountCard 
              title="The Witcher 3" 
              oldPrice="$59.99" 
              newPrice="$23.99" 
              discount="-60%" 
              image="https://images.igdb.com/igdb/image/upload/t_720p/sciabe.webp" 
              large 
            />
            <DiscountCard 
              title="Cyberpunk 2077" 
              oldPrice="$59.99" 
              newPrice="$14.99" 
              discount="-75%" 
              image="https://images.igdb.com/igdb/image/upload/t_720p/lelfskpwy4slftl3qdeb.webp" 
              large 
            />
            <DiscountCard 
              title="Red Dead Redemption 2" 
              oldPrice="$49.99" 
              newPrice="$24.99" 
              discount="-50%" 
              image="https://images.igdb.com/igdb/image/upload/t_720p/ar3qmt.webp" 
            />
            <DiscountCard 
              title="God of War Ragnarök" 
              oldPrice="$69.99" 
              newPrice="$41.99" 
              discount="-40%" 
              image="https://images.igdb.com/igdb/image/upload/t_720p/ar3sea.webp" 
            />
          </nav>
        </section>

        {/* Best Sellers */}
        <section className="flex flex-col gap-6">
          <SectionHeader title="Best Sellers" link="/bestsellers" />
          <nav className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            <BestSellerCard rank={1} title="PEAK" price="$9.49" image="https://images.igdb.com/igdb/image/upload/t_720p/ar3slc.webp" />
            <BestSellerCard rank={2} title="Elden Ring" price="$59.99" image="https://images.igdb.com/igdb/image/upload/t_720p/scu5kw.webp" />
            <BestSellerCard rank={3} title="Baldur's Gate 3" price="$59.99" image="https://images.igdb.com/igdb/image/upload/t_720p/ar3n2s.webp" />
            <BestSellerCard rank={4} title="Trine 5" price="$19.99" image="https://images.igdb.com/igdb/image/upload/t_720p/ar29qd.webp" />
            <BestSellerCard rank={5} title="Balatro" price="$19.99" image="https://images.igdb.com/igdb/image/upload/t_720p/scmsev.webp" />
            <BestSellerCard rank={6} title="Mafia: The Old Country" price="$49.99" image="https://images.igdb.com/igdb/image/upload/t_720p/scxza3.webp" />
            <BestSellerCard rank={7} title="Hades 2" price="$24.99" image="https://images.igdb.com/igdb/image/upload/t_720p/scka7e.webp" />
            <BestSellerCard rank={8} title="Marvel's Spider-Man 2" price="$59.99" image="https://images.igdb.com/igdb/image/upload/t_720p/scfeho.webp" />
          </nav>
        </section>
      </div>
    </PageTransition>
  );
};

const SectionHeader = ({ title, link }: { title: string, link: string }) => (
  <div className="flex items-center justify-between">
    <h2 className="text-xl font-semibold text-zinc-200">{title}</h2>
    <Link to={link} className="group flex items-center gap-1 text-sm text-zinc-400 transition hover:text-white active:text-zinc-400">
      <span>See All</span>
      <ChevronRight className="size-5 opacity-50 transition ease-out group-hover:opacity-100 group-active:translate-x-2" />
    </Link>
  </div>
);

const GameCard = ({ title, subtitle, image }: { title: string, subtitle: string, image: string }) => (
  <a href="#" className="group relative w-full overflow-hidden rounded-2xl bg-black/25 transition hover:ring-4 hover:ring-teal-500/50 active:opacity-75 active:ring-teal-500/25">
    <img src={image} className="aspect-16/10 w-full object-cover sm:aspect-3/4" alt={title} />
    <div className="absolute inset-0 flex flex-col justify-end bg-linear-to-b from-transparent via-black/75 to-black">
      <div className="flex items-end justify-between gap-2 px-4 py-5">
        <div>
          <h3 className="font-semibold text-white">{title}</h3>
          <p className="mt-1 text-xs font-semibold text-zinc-500">{subtitle}</p>
        </div>
        <div className="flex size-10 items-center justify-center rounded-full bg-zinc-500/25 text-zinc-400 transition group-hover:scale-110 group-hover:bg-teal-500 group-hover:text-white group-active:scale-100">
          <ArrowRight className="size-4" />
        </div>
      </div>
    </div>
  </a>
);

const DiscountCard = ({ title, oldPrice, newPrice, discount, image, large = false }: { title: string, oldPrice: string, newPrice: string, discount: string, image: string, large?: boolean }) => (
  <a href="#" className={`group relative w-full overflow-hidden rounded-2xl bg-black/25 transition hover:ring-4 hover:ring-teal-500/50 active:opacity-75 active:ring-teal-500/25 ${large ? 'lg:row-span-2' : ''}`}>
    <div className="absolute start-4 top-5 z-10 rounded bg-rose-600 px-2 py-1 text-xs font-bold text-white">
      {discount}
    </div>
    <img src={image} className={`aspect-16/10 w-full object-cover ${large ? 'sm:aspect-3/4' : ''}`} alt={title} />
    <div className="absolute inset-0 flex flex-col justify-end bg-linear-to-b from-transparent via-black/75 to-black">
      <div className="flex items-end justify-between gap-2 px-4 py-5">
        <div>
          <h3 className="font-semibold text-white">{title}</h3>
          <div className="mt-1 flex items-center gap-2">
            <span className="text-xs font-semibold text-zinc-400 line-through">{oldPrice}</span>
            <span className="text-xs font-semibold text-teal-400">{newPrice}</span>
          </div>
        </div>
        <div className="flex size-10 items-center justify-center rounded-full bg-zinc-500/25 text-zinc-400 transition group-hover:scale-110 group-hover:bg-teal-500 group-hover:text-white group-active:scale-100">
          <ArrowRight className="size-4" />
        </div>
      </div>
    </div>
  </a>
);

const BestSellerCard = ({ rank, title, price, image }: { rank: number, title: string, price: string, image: string }) => (
  <a href="#" className="group relative w-full overflow-hidden rounded-2xl bg-black/25 transition hover:ring-4 hover:ring-teal-500/50 active:opacity-75 active:ring-teal-500/25">
    <div className="absolute start-4 top-5 z-10 rounded bg-teal-600 px-2 py-1 text-xs font-bold text-white">
      #{rank}
    </div>
    <img src={image} className="aspect-16/9 w-full object-cover" alt={title} />
    <div className="absolute inset-0 flex flex-col justify-end bg-linear-to-b from-transparent via-black/75 to-black">
      <div className="flex items-end justify-between gap-2 px-4 py-5">
        <div>
          <h3 className="font-semibold text-white">{title}</h3>
          <div className="mt-1 flex items-center gap-2">
            <span className="text-xs font-semibold text-zinc-400">{price}</span>
          </div>
        </div>
        <div className="flex size-10 items-center justify-center rounded-full bg-zinc-500/25 text-zinc-400 transition group-hover:scale-110 group-hover:bg-teal-500 group-hover:text-white group-active:scale-100">
          <ArrowRight className="size-4" />
        </div>
      </div>
    </div>
  </a>
);

export default Home;
