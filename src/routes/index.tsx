import { createFileRoute } from "@tanstack/react-router";
import { Search, ShoppingBag, Heart, Menu, Star, Truck, Shield, Sparkles } from "lucide-react";
import logo from "@/assets/yadid-logo.jpg";
import hero from "@/assets/hero-yadid.jpg";
import pNecklace from "@/assets/product-necklace.jpg";
import pShuka from "@/assets/product-shuka.jpg";
import pSandals from "@/assets/product-sandals.jpg";
import pDress from "@/assets/product-ankara-dress.jpg";
import pHeadwrap from "@/assets/product-headwrap.jpg";
import pEarrings from "@/assets/product-earrings.jpg";
import pBasket from "@/assets/product-basket.jpg";
import pBracelets from "@/assets/product-bracelets.jpg";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Yadid Store — Authentic African Attire & Crafts" },
      { name: "description", content: "Shop authentic African attire, Maasai shukas, Ankara prints, beaded jewelry and handcrafted treasures from Yadid Store." },
      { property: "og:title", content: "Yadid Store — Authentic African Attire & Crafts" },
      { property: "og:description", content: "Authentic African attire, Maasai shukas, Ankara prints, beaded jewelry and handcrafted treasures." },
    ],
  }),
});

const newArrivals = [
  { name: "Sunburst Ankara Dress", price: 4500, img: pDress, tag: "New" },
  { name: "Maasai Heritage Shuka", price: 2800, img: pShuka, tag: "New" },
  { name: "Royal Headwrap", price: 1200, img: pHeadwrap, tag: "New" },
  { name: "Beaded Hoop Earrings", price: 950, img: pEarrings, tag: "New" },
];

const topSelling = [
  { name: "Tribal Bead Necklace", price: 1800, img: pNecklace, rating: 4.9 },
  { name: "Handcrafted Leather Sandals", price: 3200, img: pSandals, rating: 4.8 },
  { name: "Woven Sisal Basket", price: 2200, img: pBasket, rating: 4.9 },
  { name: "Maasai Bracelet Stack", price: 850, img: pBracelets, rating: 4.7 },
];

const categories = [
  { name: "Attire", img: pDress },
  { name: "Shukas", img: pShuka },
  { name: "Jewelry", img: pNecklace },
  { name: "Headwraps", img: pHeadwrap },
  { name: "Footwear", img: pSandals },
  { name: "Crafts", img: pBasket },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Announcement bar */}
      <div className="bg-brand-brown text-brand-cream text-center text-xs sm:text-sm py-2 px-4">
        <span className="inline-flex items-center gap-2">
          <Sparkles className="h-3.5 w-3.5 text-brand-yellow" />
          Free shipping across Kenya on orders over KSh 5,000
        </span>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur bg-background/85 border-b border-border">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 px-4 sm:px-6 py-3">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Yadid Store logo" className="h-12 w-12 sm:h-14 sm:w-14 rounded-full object-cover ring-2 ring-brand-gold" />
            <div className="leading-tight">
              <div className="font-display text-xl sm:text-2xl text-brand-brown font-bold">Yadid Store</div>
              <div className="text-[10px] sm:text-xs uppercase tracking-[0.18em] text-brand-gold">African Attire & Crafts</div>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-foreground/80">
            <a href="#new" className="hover:text-brand-red transition">New Arrivals</a>
            <a href="#categories" className="hover:text-brand-red transition">Categories</a>
            <a href="#top" className="hover:text-brand-red transition">Top Selling</a>
            <a href="#story" className="hover:text-brand-red transition">Our Story</a>
          </nav>
          <div className="flex items-center gap-1 sm:gap-2">
            <button aria-label="Search" className="p-2 rounded-full hover:bg-secondary"><Search className="h-5 w-5" /></button>
            <button aria-label="Wishlist" className="p-2 rounded-full hover:bg-secondary hidden sm:inline-flex"><Heart className="h-5 w-5" /></button>
            <button aria-label="Cart" className="relative p-2 rounded-full hover:bg-secondary">
              <ShoppingBag className="h-5 w-5" />
              <span className="absolute -top-0.5 -right-0.5 h-4 w-4 text-[10px] grid place-items-center rounded-full bg-brand-red text-white">2</span>
            </button>
            <button aria-label="Menu" className="p-2 md:hidden"><Menu className="h-5 w-5" /></button>
          </div>
        </div>
        <div className="h-1 w-full" style={{ background: "var(--gradient-warm)" }} />
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 items-center px-4 sm:px-6 py-14 lg:py-20">
          <div>
            <span className="inline-block text-xs uppercase tracking-[0.25em] text-brand-red font-semibold mb-5">Heritage · Handmade · Authentic</span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-brand-brown leading-[1.05]">
              Wear the spirit of <span className="text-brand-red">Africa</span>, woven by hand.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-muted-foreground max-w-xl">
              Discover Ankara prints, Maasai shukas, beaded jewelry and handcrafted treasures — sourced directly from
              artisans across the continent.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#new" className="inline-flex items-center gap-2 rounded-full bg-brand-brown text-brand-cream px-6 py-3 text-sm font-semibold hover:bg-brand-red transition shadow-[var(--shadow-warm)]">
                Shop New Arrivals <ShoppingBag className="h-4 w-4" />
              </a>
              <a href="#categories" className="inline-flex items-center rounded-full border-2 border-brand-brown text-brand-brown px-6 py-3 text-sm font-semibold hover:bg-brand-brown hover:text-brand-cream transition">
                Browse Categories
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-6 text-sm text-foreground/70">
              <div className="flex items-center gap-2"><Truck className="h-4 w-4 text-brand-green" /> Fast Kenya delivery</div>
              <div className="flex items-center gap-2"><Shield className="h-4 w-4 text-brand-green" /> Secure checkout</div>
              <div className="flex items-center gap-2"><Star className="h-4 w-4 text-brand-gold" /> 4.9 artisan rating</div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-6 rounded-[2rem] -z-10 opacity-30 blur-2xl" style={{ background: "var(--gradient-warm)" }} />
            <div className="relative rounded-[1.5rem] overflow-hidden shadow-[var(--shadow-warm)] border-4 border-brand-cream">
              <img src={hero} alt="Woman in African attire" width={1600} height={1200} className="w-full h-[420px] sm:h-[520px] object-cover" />
            </div>
            <div className="absolute -bottom-5 -left-5 bg-card rounded-2xl px-4 py-3 shadow-lg border border-border hidden sm:flex items-center gap-3">
              <img src={pNecklace} alt="" className="h-12 w-12 rounded-lg object-cover" />
              <div className="text-xs">
                <div className="font-semibold">Tribal Beads</div>
                <div className="text-brand-red font-bold">KSh 1,800</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <SectionHeader eyebrow="Explore" title="Shop by Category" />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mt-8">
          {categories.map((c) => (
            <a key={c.name} href="#" className="group">
              <div className="aspect-square rounded-2xl overflow-hidden bg-secondary ring-1 ring-border group-hover:ring-brand-gold transition">
                <img src={c.img} alt={c.name} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition duration-500" />
              </div>
              <div className="mt-3 text-center font-semibold text-sm text-brand-brown">{c.name}</div>
            </a>
          ))}
        </div>
      </section>

      {/* New Arrivals */}
      <section id="new" className="bg-secondary/40 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeader eyebrow="Fresh in" title="New Arrivals" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
            {newArrivals.map((p) => <ProductCard key={p.name} {...p} />)}
          </div>
        </div>
      </section>

      {/* Promo banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="relative overflow-hidden rounded-3xl p-8 sm:p-12 text-brand-cream" style={{ background: "var(--gradient-hero)" }}>
          <div className="absolute inset-y-0 right-0 w-1/2 opacity-20" style={{ background: "var(--gradient-warm)" }} />
          <div className="relative max-w-xl">
            <span className="text-xs uppercase tracking-[0.25em] text-brand-yellow font-semibold">Heritage Collection</span>
            <h3 className="font-display text-3xl sm:text-4xl font-bold mt-3">Crafted by hand. Worn with pride.</h3>
            <p className="mt-3 text-brand-cream/80">Up to 25% off on Ankara prints and beaded jewelry this week only.</p>
            <a href="#top" className="inline-flex mt-6 items-center gap-2 rounded-full bg-brand-yellow text-brand-brown px-6 py-3 text-sm font-semibold hover:bg-brand-cream transition">
              Shop the collection
            </a>
          </div>
        </div>
      </section>

      {/* Top Selling */}
      <section id="top" className="max-w-7xl mx-auto px-4 sm:px-6 pb-14">
        <SectionHeader eyebrow="Loved by you" title="Top Selling" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
          {topSelling.map((p) => <ProductCard key={p.name} {...p} />)}
        </div>
      </section>

      {/* Story */}
      <section id="story" className="bg-brand-brown text-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid lg:grid-cols-2 gap-10 items-center">
          <img src={logo} alt="" className="rounded-3xl w-full max-w-sm mx-auto ring-4 ring-brand-gold/40" />
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-brand-yellow font-semibold">Our Story</span>
            <h3 className="font-display text-3xl sm:text-4xl font-bold mt-3">More than a store — a celebration of culture.</h3>
            <p className="mt-4 text-brand-cream/80 leading-relaxed">
              Yadid Store partners with women-led cooperatives and master artisans across East and West Africa. Every
              piece you wear carries a story, a tradition, and the hands that made it.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4">
              <Stat number="120+" label="Artisans" />
              <Stat number="14" label="Communities" />
              <Stat number="9k+" label="Happy customers" />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
          <div>
            <div className="flex items-center gap-3">
              <img src={logo} alt="" className="h-10 w-10 rounded-full ring-2 ring-brand-gold" />
              <div className="font-display text-lg font-bold text-brand-brown">Yadid Store</div>
            </div>
            <p className="mt-3 text-muted-foreground">Authentic African attire and handcrafted treasures, delivered with love.</p>
          </div>
          <FooterCol title="Shop" items={["New Arrivals", "Top Selling", "Categories", "Sale"]} />
          <FooterCol title="Support" items={["Contact", "Shipping", "Returns", "FAQ"]} />
          <div>
            <div className="font-semibold text-brand-brown mb-3">Join the family</div>
            <form className="flex gap-2">
              <input type="email" placeholder="you@email.com" className="flex-1 rounded-full border border-border bg-card px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-gold" />
              <button className="rounded-full bg-brand-brown text-brand-cream px-4 py-2 text-sm font-semibold hover:bg-brand-red transition">Join</button>
            </form>
          </div>
        </div>
        <div className="h-1 w-full" style={{ background: "var(--gradient-warm)" }} />
        <div className="text-center text-xs text-muted-foreground py-4">© {new Date().getFullYear()} Yadid Store. Made with heart in Africa.</div>
      </footer>
    </div>
  );
}

function SectionHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="flex items-end justify-between gap-4">
      <div>
        <span className="text-xs uppercase tracking-[0.25em] text-brand-red font-semibold">{eyebrow}</span>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-brown mt-2">{title}</h2>
      </div>
      <a href="#" className="hidden sm:inline text-sm font-semibold text-brand-brown hover:text-brand-red">View all →</a>
    </div>
  );
}

function ProductCard({ name, price, img, tag, rating }: { name: string; price: number; img: string; tag?: string; rating?: number }) {
  return (
    <div className="group bg-card rounded-2xl overflow-hidden border border-border hover:shadow-[var(--shadow-warm)] transition">
      <div className="relative aspect-square overflow-hidden bg-secondary">
        <img src={img} alt={name} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition duration-500" />
        {tag && <span className="absolute top-3 left-3 bg-brand-red text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">{tag}</span>}
        <button aria-label="Wishlist" className="absolute top-3 right-3 h-9 w-9 grid place-items-center rounded-full bg-background/90 hover:bg-brand-red hover:text-white transition">
          <Heart className="h-4 w-4" />
        </button>
      </div>
      <div className="p-4">
        <div className="font-semibold text-brand-brown line-clamp-1">{name}</div>
        <div className="flex items-center justify-between mt-2">
          <div className="text-brand-red font-bold">KSh {price.toLocaleString()}</div>
          {rating && (
            <div className="text-xs text-muted-foreground flex items-center gap-1">
              <Star className="h-3.5 w-3.5 fill-brand-gold text-brand-gold" /> {rating}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Stat({ number, label }: { number: string; label: string }) {
  return (
    <div>
      <div className="font-display text-3xl font-bold text-brand-yellow">{number}</div>
      <div className="text-xs uppercase tracking-wider text-brand-cream/70 mt-1">{label}</div>
    </div>
  );
}

function FooterCol({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <div className="font-semibold text-brand-brown mb-3">{title}</div>
      <ul className="space-y-2 text-muted-foreground">
        {items.map((i) => <li key={i}><a href="#" className="hover:text-brand-red">{i}</a></li>)}
      </ul>
    </div>
  );
}
