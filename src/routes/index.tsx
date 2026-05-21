import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo, useEffect } from "react";
import { Search, ShoppingBag, Heart, Menu, Star, Truck, Shield, Sparkles, X, Plus, Minus, Check, CreditCard, ArrowLeft } from "lucide-react";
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

type Product = { id: string; name: string; price: number; img: string; tag?: string; rating?: number };
type CartItem = Product & { qty: number };

const newArrivals: Product[] = [
  { id: "dress", name: "Sunburst Ankara Dress", price: 4500, img: pDress, tag: "New" },
  { id: "shuka", name: "Maasai Heritage Shuka", price: 2800, img: pShuka, tag: "New" },
  { id: "headwrap", name: "Royal Headwrap", price: 1200, img: pHeadwrap, tag: "New" },
  { id: "earrings", name: "Beaded Hoop Earrings", price: 950, img: pEarrings, tag: "New" },
];

const topSelling: Product[] = [
  { id: "necklace", name: "Tribal Bead Necklace", price: 1800, img: pNecklace, rating: 4.9 },
  { id: "sandals", name: "Handcrafted Leather Sandals", price: 3200, img: pSandals, rating: 4.8 },
  { id: "basket", name: "Woven Sisal Basket", price: 2200, img: pBasket, rating: 4.9 },
  { id: "bracelets", name: "Maasai Bracelet Stack", price: 850, img: pBracelets, rating: 4.7 },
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
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const cartCount = useMemo(() => cart.reduce((n, i) => n + i.qty, 0), [cart]);
  const subtotal = useMemo(() => cart.reduce((s, i) => s + i.price * i.qty, 0), [cart]);
  const shipping = subtotal > 5000 || subtotal === 0 ? 0 : 350;
  const total = subtotal + shipping;

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  };

  const addToCart = (p: Product) => {
    setCart((c) => {
      const existing = c.find((i) => i.id === p.id);
      if (existing) return c.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i));
      return [...c, { ...p, qty: 1 }];
    });
    showToast(`${p.name} added to cart`);
  };
  const updateQty = (id: string, delta: number) =>
    setCart((c) => c.flatMap((i) => (i.id === id ? (i.qty + delta <= 0 ? [] : [{ ...i, qty: i.qty + delta }]) : [i])));
  const removeItem = (id: string) => setCart((c) => c.filter((i) => i.id !== id));

  useEffect(() => {
    if (cartOpen || checkoutOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [cartOpen, checkoutOpen]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="bg-brand-brown text-brand-cream text-center text-xs sm:text-sm py-2 px-4">
        <span className="inline-flex items-center gap-2">
          <Sparkles className="h-3.5 w-3.5 text-brand-yellow" />
          Free shipping across Kenya on orders over KSh 5,000
        </span>
      </div>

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
            <button aria-label="Cart" onClick={() => setCartOpen(true)} className="relative p-2 rounded-full hover:bg-secondary">
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 h-4 min-w-4 px-1 text-[10px] grid place-items-center rounded-full bg-brand-red text-white font-bold">{cartCount}</span>
              )}
            </button>
            <button aria-label="Menu" className="p-2 md:hidden"><Menu className="h-5 w-5" /></button>
          </div>
        </div>
        <div className="h-1 w-full" style={{ background: "var(--gradient-warm)" }} />
      </header>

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
            <button onClick={() => addToCart(topSelling[0])} className="absolute -bottom-5 -left-5 bg-card rounded-2xl px-4 py-3 shadow-lg border border-border hidden sm:flex items-center gap-3 hover:border-brand-gold transition">
              <img src={pNecklace} alt="" className="h-12 w-12 rounded-lg object-cover" />
              <div className="text-xs text-left">
                <div className="font-semibold">Tribal Beads</div>
                <div className="text-brand-red font-bold">KSh 1,800</div>
              </div>
              <Plus className="h-4 w-4 text-brand-brown" />
            </button>
          </div>
        </div>
      </section>

      <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <SectionHeader eyebrow="Explore" title="Shop by Category" />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mt-8">
          {categories.map((c) => (
            <a key={c.name} href="#new" className="group">
              <div className="aspect-square rounded-2xl overflow-hidden bg-secondary ring-1 ring-border group-hover:ring-brand-gold transition">
                <img src={c.img} alt={c.name} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition duration-500" />
              </div>
              <div className="mt-3 text-center font-semibold text-sm text-brand-brown">{c.name}</div>
            </a>
          ))}
        </div>
      </section>

      <section id="new" className="bg-secondary/40 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeader eyebrow="Fresh in" title="New Arrivals" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
            {newArrivals.map((p) => <ProductCard key={p.id} product={p} onAdd={addToCart} />)}
          </div>
        </div>
      </section>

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

      <section id="top" className="max-w-7xl mx-auto px-4 sm:px-6 pb-14">
        <SectionHeader eyebrow="Loved by you" title="Top Selling" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
          {topSelling.map((p) => <ProductCard key={p.id} product={p} onAdd={addToCart} />)}
        </div>
      </section>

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
            <form onSubmit={(e) => { e.preventDefault(); showToast("Karibu! You're subscribed."); }} className="flex gap-2">
              <input type="email" required placeholder="you@email.com" className="flex-1 rounded-full border border-border bg-card px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-gold" />
              <button className="rounded-full bg-brand-brown text-brand-cream px-4 py-2 text-sm font-semibold hover:bg-brand-red transition">Join</button>
            </form>
          </div>
        </div>
        <div className="h-1 w-full" style={{ background: "var(--gradient-warm)" }} />
        <div className="text-center text-xs text-muted-foreground py-4">© {new Date().getFullYear()} Yadid Store. Made with heart in Africa.</div>
      </footer>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] bg-brand-brown text-brand-cream px-5 py-3 rounded-full shadow-lg flex items-center gap-2 text-sm font-medium animate-in fade-in slide-in-from-bottom-4">
          <Check className="h-4 w-4 text-brand-yellow" /> {toast}
        </div>
      )}

      {/* Cart Drawer */}
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        subtotal={subtotal}
        shipping={shipping}
        total={total}
        updateQty={updateQty}
        removeItem={removeItem}
        onCheckout={() => { setCartOpen(false); setCheckoutOpen(true); }}
      />

      {/* Checkout */}
      <CheckoutModal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        cart={cart}
        total={total}
        subtotal={subtotal}
        shipping={shipping}
        onSuccess={() => { setCart([]); setCheckoutOpen(false); showToast("Asante! Order placed successfully."); }}
      />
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
      <a href="#new" className="hidden sm:inline text-sm font-semibold text-brand-brown hover:text-brand-red">View all →</a>
    </div>
  );
}

function ProductCard({ product, onAdd }: { product: Product; onAdd: (p: Product) => void }) {
  return (
    <div className="group bg-card rounded-2xl overflow-hidden border border-border hover:shadow-[var(--shadow-warm)] transition flex flex-col">
      <div className="relative aspect-square overflow-hidden bg-secondary">
        <img src={product.img} alt={product.name} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition duration-500" />
        {product.tag && <span className="absolute top-3 left-3 bg-brand-red text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">{product.tag}</span>}
        <button aria-label="Wishlist" className="absolute top-3 right-3 h-9 w-9 grid place-items-center rounded-full bg-background/90 hover:bg-brand-red hover:text-white transition">
          <Heart className="h-4 w-4" />
        </button>
      </div>
      <div className="p-4 flex flex-col gap-3 flex-1">
        <div>
          <div className="font-semibold text-brand-brown line-clamp-1">{product.name}</div>
          <div className="flex items-center justify-between mt-2">
            <div className="text-brand-red font-bold">KSh {product.price.toLocaleString()}</div>
            {product.rating && (
              <div className="text-xs text-muted-foreground flex items-center gap-1">
                <Star className="h-3.5 w-3.5 fill-brand-gold text-brand-gold" /> {product.rating}
              </div>
            )}
          </div>
        </div>
        <button
          onClick={() => onAdd(product)}
          className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-brand-brown text-brand-cream text-xs font-semibold py-2.5 hover:bg-brand-red transition"
        >
          <ShoppingBag className="h-3.5 w-3.5" /> Add to cart
        </button>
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

function CartDrawer({
  open, onClose, cart, subtotal, shipping, total, updateQty, removeItem, onCheckout,
}: {
  open: boolean; onClose: () => void; cart: CartItem[]; subtotal: number; shipping: number; total: number;
  updateQty: (id: string, delta: number) => void; removeItem: (id: string) => void; onCheckout: () => void;
}) {
  return (
    <div className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`}>
      <div onClick={onClose} className={`absolute inset-0 bg-brand-brown/50 transition-opacity ${open ? "opacity-100" : "opacity-0"}`} />
      <aside className={`absolute right-0 top-0 h-full w-full sm:max-w-md bg-background shadow-2xl flex flex-col transition-transform ${open ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-brand-brown" />
            <h3 className="font-display text-xl font-bold text-brand-brown">Your Cart</h3>
            <span className="text-sm text-muted-foreground">({cart.reduce((n, i) => n + i.qty, 0)})</span>
          </div>
          <button aria-label="Close cart" onClick={onClose} className="p-2 rounded-full hover:bg-secondary"><X className="h-5 w-5" /></button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <div className="h-20 w-20 rounded-full grid place-items-center mb-4" style={{ background: "var(--gradient-warm)" }}>
                <ShoppingBag className="h-9 w-9 text-brand-cream" />
              </div>
              <div className="font-display text-xl font-bold text-brand-brown">Your cart is empty</div>
              <p className="text-sm text-muted-foreground mt-2 max-w-xs">Start adding beautiful pieces — your treasures are waiting.</p>
              <button onClick={onClose} className="mt-6 rounded-full bg-brand-brown text-brand-cream px-5 py-2.5 text-sm font-semibold hover:bg-brand-red transition">Continue shopping</button>
            </div>
          ) : (
            cart.map((i) => (
              <div key={i.id} className="flex gap-3 bg-card border border-border rounded-2xl p-3">
                <img src={i.img} alt={i.name} className="h-20 w-20 rounded-xl object-cover" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="font-semibold text-brand-brown text-sm line-clamp-2">{i.name}</div>
                    <button aria-label="Remove" onClick={() => removeItem(i.id)} className="text-muted-foreground hover:text-brand-red"><X className="h-4 w-4" /></button>
                  </div>
                  <div className="text-brand-red font-bold text-sm mt-1">KSh {(i.price * i.qty).toLocaleString()}</div>
                  <div className="flex items-center gap-2 mt-2">
                    <button onClick={() => updateQty(i.id, -1)} className="h-7 w-7 grid place-items-center rounded-full border border-border hover:bg-secondary"><Minus className="h-3 w-3" /></button>
                    <span className="text-sm font-semibold w-6 text-center">{i.qty}</span>
                    <button onClick={() => updateQty(i.id, 1)} className="h-7 w-7 grid place-items-center rounded-full border border-border hover:bg-secondary"><Plus className="h-3 w-3" /></button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-border p-5 space-y-3 bg-secondary/40">
            <Row label="Subtotal" value={`KSh ${subtotal.toLocaleString()}`} />
            <Row label="Shipping" value={shipping === 0 ? "Free" : `KSh ${shipping}`} />
            <div className="h-px bg-border" />
            <Row label="Total" value={`KSh ${total.toLocaleString()}`} bold />
            <button onClick={onCheckout} className="w-full mt-2 rounded-full bg-brand-brown text-brand-cream py-3 text-sm font-semibold hover:bg-brand-red transition shadow-[var(--shadow-warm)] inline-flex items-center justify-center gap-2">
              Checkout <CreditCard className="h-4 w-4" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className={`flex items-center justify-between text-sm ${bold ? "font-bold text-brand-brown text-base" : "text-foreground/80"}`}>
      <span>{label}</span><span>{value}</span>
    </div>
  );
}

function CheckoutModal({
  open, onClose, cart, total, subtotal, shipping, onSuccess,
}: {
  open: boolean; onClose: () => void; cart: CartItem[]; total: number; subtotal: number; shipping: number; onSuccess: () => void;
}) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [processing, setProcessing] = useState(false);
  const [form, setForm] = useState({
    fullName: "", email: "", phone: "",
    address: "", city: "Nairobi", country: "Kenya",
    payment: "mpesa" as "mpesa" | "card",
    cardNumber: "", cardExp: "", cardCvc: "",
    mpesaPhone: "",
  });

  useEffect(() => { if (open) setStep(1); }, [open]);

  if (!open) return null;

  const update = (k: keyof typeof form, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    setTimeout(() => { setProcessing(false); onSuccess(); }, 1600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
      <div onClick={onClose} className="absolute inset-0 bg-brand-brown/60" />
      <div className="relative bg-background rounded-3xl w-full max-w-3xl max-h-[92vh] overflow-hidden shadow-2xl flex flex-col">
        <div className="flex items-center justify-between px-5 sm:px-7 py-4 border-b border-border">
          <div className="flex items-center gap-3">
            {step > 1 && !processing && (
              <button onClick={() => setStep((s) => (s === 3 ? 2 : 1))} className="p-1.5 rounded-full hover:bg-secondary"><ArrowLeft className="h-4 w-4" /></button>
            )}
            <h3 className="font-display text-xl sm:text-2xl font-bold text-brand-brown">Checkout</h3>
          </div>
          <button aria-label="Close" onClick={onClose} className="p-2 rounded-full hover:bg-secondary"><X className="h-5 w-5" /></button>
        </div>

        {/* Steps indicator */}
        <div className="flex items-center gap-2 px-5 sm:px-7 py-4 bg-secondary/40 border-b border-border text-xs font-semibold">
          {["Contact", "Shipping", "Payment"].map((label, idx) => {
            const n = (idx + 1) as 1 | 2 | 3;
            const active = step === n;
            const done = step > n;
            return (
              <div key={label} className="flex items-center gap-2 flex-1">
                <div className={`h-6 w-6 rounded-full grid place-items-center text-[11px] ${done ? "bg-brand-green text-white" : active ? "bg-brand-brown text-brand-cream" : "bg-secondary text-muted-foreground border border-border"}`}>
                  {done ? <Check className="h-3 w-3" /> : n}
                </div>
                <span className={active ? "text-brand-brown" : done ? "text-brand-green" : "text-muted-foreground"}>{label}</span>
                {n < 3 && <div className={`flex-1 h-px ${done ? "bg-brand-green" : "bg-border"}`} />}
              </div>
            );
          })}
        </div>

        <form onSubmit={submit} className="grid lg:grid-cols-[1fr_320px] flex-1 overflow-hidden">
          <div className="p-5 sm:p-7 overflow-y-auto space-y-4">
            {step === 1 && (
              <>
                <Field label="Full name" value={form.fullName} onChange={(v) => update("fullName", v)} required placeholder="Amani Wanjiku" />
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Email" type="email" value={form.email} onChange={(v) => update("email", v)} required placeholder="you@email.com" />
                  <Field label="Phone" value={form.phone} onChange={(v) => update("phone", v)} required placeholder="+254 712 345 678" />
                </div>
              </>
            )}
            {step === 2 && (
              <>
                <Field label="Street address" value={form.address} onChange={(v) => update("address", v)} required placeholder="123 Ngong Road" />
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="City" value={form.city} onChange={(v) => update("city", v)} required />
                  <Field label="Country" value={form.country} onChange={(v) => update("country", v)} required />
                </div>
                <div className="bg-brand-green/10 border border-brand-green/30 rounded-xl p-3 text-xs text-brand-brown flex items-center gap-2">
                  <Truck className="h-4 w-4 text-brand-green" />
                  Delivery in 2–4 working days across Kenya.
                </div>
              </>
            )}
            {step === 3 && (
              <>
                <div className="grid grid-cols-2 gap-3">
                  <PaymentOption active={form.payment === "mpesa"} onClick={() => update("payment", "mpesa")} label="M-Pesa" sub="Pay via STK push" />
                  <PaymentOption active={form.payment === "card"} onClick={() => update("payment", "card")} label="Card" sub="Visa / Mastercard" />
                </div>
                {form.payment === "mpesa" ? (
                  <Field label="M-Pesa phone number" value={form.mpesaPhone} onChange={(v) => update("mpesaPhone", v)} required placeholder="+254 712 345 678" />
                ) : (
                  <>
                    <Field label="Card number" value={form.cardNumber} onChange={(v) => update("cardNumber", v)} required placeholder="4242 4242 4242 4242" />
                    <div className="grid grid-cols-2 gap-4">
                      <Field label="Expiry" value={form.cardExp} onChange={(v) => update("cardExp", v)} required placeholder="MM / YY" />
                      <Field label="CVC" value={form.cardCvc} onChange={(v) => update("cardCvc", v)} required placeholder="123" />
                    </div>
                  </>
                )}
                <div className="text-xs text-muted-foreground flex items-center gap-2 mt-2">
                  <Shield className="h-3.5 w-3.5 text-brand-green" /> Demo only — no real payment will be processed.
                </div>
              </>
            )}
          </div>

          {/* Summary */}
          <aside className="bg-secondary/40 border-t lg:border-t-0 lg:border-l border-border p-5 sm:p-6 flex flex-col">
            <div className="text-xs uppercase tracking-[0.2em] text-brand-red font-semibold">Order summary</div>
            <div className="mt-4 space-y-3 flex-1 overflow-y-auto max-h-48 lg:max-h-none">
              {cart.map((i) => (
                <div key={i.id} className="flex gap-3 text-sm">
                  <div className="relative">
                    <img src={i.img} alt="" className="h-12 w-12 rounded-lg object-cover" />
                    <span className="absolute -top-1 -right-1 h-5 w-5 grid place-items-center rounded-full bg-brand-brown text-brand-cream text-[10px] font-bold">{i.qty}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-brand-brown text-xs line-clamp-2">{i.name}</div>
                    <div className="text-muted-foreground text-xs">KSh {i.price.toLocaleString()}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 space-y-2 border-t border-border pt-4">
              <Row label="Subtotal" value={`KSh ${subtotal.toLocaleString()}`} />
              <Row label="Shipping" value={shipping === 0 ? "Free" : `KSh ${shipping}`} />
              <Row label="Total" value={`KSh ${total.toLocaleString()}`} bold />
            </div>
            <div className="flex gap-2 mt-5">
              {step < 3 ? (
                <button type="button" onClick={() => setStep((s) => (s === 1 ? 2 : 3))} className="flex-1 rounded-full bg-brand-brown text-brand-cream py-3 text-sm font-semibold hover:bg-brand-red transition">
                  Continue
                </button>
              ) : (
                <button type="submit" disabled={processing} className="flex-1 rounded-full bg-brand-brown text-brand-cream py-3 text-sm font-semibold hover:bg-brand-red transition disabled:opacity-70 inline-flex items-center justify-center gap-2">
                  {processing ? (<><span className="h-4 w-4 rounded-full border-2 border-brand-cream/30 border-t-brand-cream animate-spin" /> Processing…</>) : (<>Pay KSh {total.toLocaleString()}</>)}
                </button>
              )}
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, type = "text", required, placeholder }: {
  label: string; value: string; onChange: (v: string) => void; type?: string; required?: boolean; placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="text-xs font-semibold text-brand-brown uppercase tracking-wider">{label}</span>
      <input
        type={type}
        required={required}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1.5 w-full rounded-xl border border-border bg-card px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-gold focus:border-transparent"
      />
    </label>
  );
}

function PaymentOption({ active, onClick, label, sub }: { active: boolean; onClick: () => void; label: string; sub: string }) {
  return (
    <button type="button" onClick={onClick} className={`text-left rounded-2xl border-2 p-4 transition ${active ? "border-brand-brown bg-brand-brown/5" : "border-border hover:border-brand-gold"}`}>
      <div className="flex items-center justify-between">
        <div className="font-semibold text-brand-brown text-sm">{label}</div>
        <div className={`h-4 w-4 rounded-full border-2 ${active ? "border-brand-brown bg-brand-brown" : "border-border"}`}>
          {active && <Check className="h-3 w-3 text-brand-cream" />}
        </div>
      </div>
      <div className="text-xs text-muted-foreground mt-1">{sub}</div>
    </button>
  );
}
