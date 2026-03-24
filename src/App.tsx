import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  Coffee, 
  MapPin, 
  Clock, 
  Instagram, 
  ChevronRight, 
  Star, 
  Menu as MenuIcon, 
  X, 
  Heart, 
  Phone, 
  ArrowRight,
  GraduationCap
} from 'lucide-react';

// --- Types ---
interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  category: 'coffee' | 'pastry' | 'refresher';
}

interface Review {
  id: string;
  author: string;
  text: string;
  rating: number;
}

// --- Data ---
const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Biscoff Latte',
    description: 'Balanced bliss. Our signature espresso blended with creamy Biscoff and a hint of spice.',
    price: '$6.50',
    image: 'https://picsum.photos/seed/biscoff-latte/600/800',
    category: 'coffee'
  },
  {
    id: '2',
    name: 'Dubai Knaffe',
    description: 'Magical layers of shredded phyllo, sweet cheese, and a pistachio-kissed golden glow.',
    price: '$12.00',
    image: 'https://picsum.photos/seed/knaffe/600/800',
    category: 'pastry'
  },
  {
    id: '3',
    name: 'Artisanal Baklava',
    description: 'Flaky, buttery layers of pastry filled with premium nuts and light honey syrup.',
    price: '$4.50',
    image: 'https://picsum.photos/seed/baklava/600/800',
    category: 'pastry'
  },
  {
    id: '4',
    name: 'Karak Tea',
    description: 'Strong black tea infused with cardamom, saffron, and evaporated milk. A Levantine hug.',
    price: '$5.00',
    image: 'https://picsum.photos/seed/karak-tea/600/800',
    category: 'coffee'
  },
  {
    id: '5',
    name: 'Strawberry Matcha',
    description: 'Ceremonial grade matcha layered over fresh strawberry purée and your choice of milk.',
    price: '$7.00',
    image: 'https://picsum.photos/seed/strawberry-matcha/600/800',
    category: 'refresher'
  },
  {
    id: '6',
    name: 'Pistachio Refresher',
    description: 'A light, nutty, and incredibly refreshing drink made with real Levantine ingredients.',
    price: '$6.00',
    image: 'https://picsum.photos/seed/pistachio-drink/600/800',
    category: 'refresher'
  }
];

const REVIEWS: Review[] = [
  {
    id: '1',
    author: 'Sarah M.',
    text: "The Biscoff Latte is life-changing. Not too sweet, just perfect balance. Best coffee in Anaheim!",
    rating: 5
  },
  {
    id: '2',
    author: 'Omar K.',
    text: "That Dubai Knaffe is magical. You can tell it's made with love. The family who runs this is so kind.",
    rating: 5
  },
  {
    id: '3',
    author: 'Jessica L.',
    text: "Perfect spot to study. The vibe is so cozy and the pastries are next level. 10/10 recommend.",
    rating: 5
  }
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-ink/90 backdrop-blur-lg py-4 border-b border-gold-accent/20' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 border border-gold-accent rounded-full flex items-center justify-center">
            <span className="text-gold-accent font-serif text-xl font-bold">L</span>
          </div>
          <span className={`font-serif text-2xl tracking-tighter ${isScrolled ? 'text-white' : 'text-cream'}`}>Levant Cafe</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {['Menu', 'Story', 'Atmosphere', 'Visit'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="text-sm uppercase tracking-widest font-medium text-cream/80 hover:text-gold-accent transition-colors"
            >
              {item}
            </a>
          ))}
          <button className="bg-gold-accent text-ink px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white transition-all transform hover:scale-105">
            Find Us
          </button>
        </div>

        <button className="md:hidden text-cream" onClick={() => setIsMobileMenuOpen(true)}>
          <MenuIcon size={24} />
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 bg-ink z-[60] flex flex-col items-center justify-center gap-8"
          >
            <button className="absolute top-6 right-6 text-cream" onClick={() => setIsMobileMenuOpen(false)}>
              <X size={32} />
            </button>
            {['Menu', 'Story', 'Atmosphere', 'Visit'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-3xl font-serif text-cream hover:text-gold-accent"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 200]);

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/levant-hero/1920/1080?blur=2" 
          className="w-full h-full object-cover brightness-[0.4]"
          alt="Levant Cafe Atmosphere"
          referrerPolicy="no-referrer"
        />
      </motion.div>
      
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-gold-accent uppercase tracking-[0.3em] text-sm font-bold mb-4 block">Flavors of the Levant, Elevated</span>
          <h1 className="text-6xl md:text-8xl text-cream mb-6 leading-tight">
            Levantine Indulgence, <br />
            <span className="italic font-light">Perfected.</span>
          </h1>
          <p className="text-cream/80 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            Best coffee in Anaheim. Unforgettable pastries. <br />
            A cozy escape that feels like home.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto bg-gold-accent text-ink px-10 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-white transition-all transform hover:scale-105 flex items-center justify-center gap-2">
              Explore Menu <ArrowRight size={18} />
            </button>
            <button className="w-full sm:w-auto border border-cream/30 text-cream px-10 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-cream hover:text-ink transition-all">
              Find Us
            </button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-16 flex items-center justify-center gap-8"
        >
          <div className="flex items-center gap-2">
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map(i => <Star key={i} size={14} fill="#d4af37" className="text-gold-accent" />)}
            </div>
            <span className="text-cream/60 text-xs uppercase tracking-widest">5-Star Average</span>
          </div>
          <div className="h-4 w-px bg-cream/20" />
          <span className="text-cream/60 text-xs uppercase tracking-widest">Just opened, already loved</span>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-cream/30">
        <ChevronRight size={32} className="rotate-90" />
      </div>

      <div className="absolute bottom-10 right-10 z-20">
        <div className="bg-emerald-deep/80 backdrop-blur-md border border-gold-accent/30 p-4 rounded-2xl flex items-center gap-3">
          <div className="bg-gold-accent p-2 rounded-full text-ink">
            <GraduationCap size={20} />
          </div>
          <div>
            <p className="text-gold-accent text-[10px] font-bold uppercase tracking-widest">Student Exclusive</p>
            <p className="text-cream text-sm font-medium">10% Off with ID</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const Story = () => {
  return (
    <section id="story" className="py-24 px-6 bg-cream arabesque-pattern overflow-hidden">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="https://picsum.photos/seed/levant-family/800/1000" 
              className="w-full h-full object-cover"
              alt="Our Story"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-emerald-deep rounded-3xl -z-10 hidden md:block" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-terracotta uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Our Heritage</span>
          <h2 className="text-5xl md:text-6xl text-ink mb-8 leading-tight">
            A Warm, Cultural <br />
            <span className="italic">Hug in Every Sip.</span>
          </h2>
          <div className="space-y-6 text-ink/70 text-lg leading-relaxed font-light">
            <p>
              Levant Cafe was born from a family passion for authentic flavors—brought to Anaheim with love, quality beans, and zero compromise on sweetness.
            </p>
            <p>
              We believe in the Levant region's heritage of generous hospitality. Every cup of Karak tea and every slice of Knaffe is a tribute to our roots, reimagined for modern indulgence.
            </p>
            <p className="font-serif italic text-ink text-xl">
              "Where ancient flavors meet modern seduction."
            </p>
          </div>
          
          <div className="mt-10 flex items-center gap-6">
            <div className="flex -space-x-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-12 h-12 rounded-full border-2 border-cream overflow-hidden">
                  <img src={`https://i.pravatar.cc/150?u=${i + 10}`} alt="Team" />
                </div>
              ))}
            </div>
            <p className="text-sm font-medium text-ink/60">Family-run with genuine kindness.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const MenuTeaser = () => {
  return (
    <section id="menu" className="py-24 px-6 bg-ink text-cream relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-gold-accent uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Signature Indulgences</span>
            <h2 className="text-5xl md:text-6xl leading-tight">
              Savor the <span className="italic text-gold-accent">Balance.</span>
            </h2>
          </div>
          <button className="text-gold-accent flex items-center gap-2 group font-bold uppercase tracking-widest text-sm">
            Full Menu (PDF) <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {MENU_ITEMS.map((item, idx) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-6">
                <img 
                  src={item.image} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  alt={item.name}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                  <button className="w-full bg-cream text-ink py-3 rounded-xl font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2">
                    <Heart size={14} /> Add to Wishlist
                  </button>
                </div>
                <div className="absolute top-4 right-4 bg-ink/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
                  <span className="text-gold-accent font-bold">{item.price}</span>
                </div>
              </div>
              <h3 className="text-2xl mb-2 group-hover:text-gold-accent transition-colors">{item.name}</h3>
              <p className="text-cream/60 font-light text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Atmosphere = () => {
  return (
    <section id="atmosphere" className="py-24 px-6 bg-cream relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-terracotta uppercase tracking-[0.3em] text-xs font-bold mb-4 block">The Experience</span>
          <h2 className="text-5xl md:text-6xl text-ink">Your New <span className="italic">Sanctuary.</span></h2>
        </div>

        <div className="grid grid-cols-12 gap-4 h-[600px]">
          <div className="col-span-12 md:col-span-8 rounded-3xl overflow-hidden relative group">
            <img 
              src="https://picsum.photos/seed/cafe-vibe-1/1200/800" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              alt="Atmosphere"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-ink/20 group-hover:bg-ink/0 transition-colors duration-500" />
            <div className="absolute bottom-8 left-8 text-white">
              <p className="text-xs uppercase tracking-[0.2em] font-bold mb-1">Cozy Nooks</p>
              <h4 className="text-2xl font-serif">Lantern-lit corners for deep focus.</h4>
            </div>
          </div>
          <div className="col-span-6 md:col-span-4 rounded-3xl overflow-hidden group">
            <img 
              src="https://picsum.photos/seed/cafe-vibe-2/600/800" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              alt="Atmosphere"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="col-span-6 md:col-span-4 rounded-3xl overflow-hidden group">
            <img 
              src="https://picsum.photos/seed/cafe-vibe-3/600/800" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              alt="Atmosphere"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="hidden md:block col-span-8 rounded-3xl overflow-hidden group">
            <img 
              src="https://picsum.photos/seed/cafe-vibe-4/1200/400" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              alt="Atmosphere"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        <div className="mt-16 flex flex-wrap justify-center gap-12 text-center">
          <div>
            <p className="text-3xl font-serif text-emerald-deep mb-2">Chill</p>
            <p className="text-xs uppercase tracking-widest text-ink/40">With Friends</p>
          </div>
          <div className="w-px h-12 bg-ink/10" />
          <div>
            <p className="text-3xl font-serif text-emerald-deep mb-2">Study</p>
            <p className="text-xs uppercase tracking-widest text-ink/40">In Peace</p>
          </div>
          <div className="w-px h-12 bg-ink/10" />
          <div>
            <p className="text-3xl font-serif text-emerald-deep mb-2">Feel</p>
            <p className="text-xs uppercase tracking-widest text-ink/40">The Culture</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const Reviews = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % REVIEWS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 px-6 bg-emerald-deep text-cream overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="arabesque-pattern w-full h-full" />
      </div>
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="flex justify-center gap-1 mb-8">
          {[1, 2, 3, 4, 5].map(i => <Star key={i} size={20} fill="#d4af37" className="text-gold-accent" />)}
        </div>

        <div className="relative h-[250px] md:h-[200px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0"
            >
              <p className="text-2xl md:text-3xl font-serif italic leading-relaxed mb-8">
                "{REVIEWS[activeIdx].text}"
              </p>
              <p className="text-gold-accent font-bold uppercase tracking-[0.2em] text-sm">
                — {REVIEWS[activeIdx].author}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-3 mt-8">
          {REVIEWS.map((_, idx) => (
            <button 
              key={idx}
              onClick={() => setActiveIdx(idx)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${idx === activeIdx ? 'bg-gold-accent w-8' : 'bg-cream/30'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const Visit = () => {
  return (
    <section id="visit" className="py-24 px-6 bg-cream">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-terracotta uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Visit Us</span>
          <h2 className="text-5xl md:text-6xl text-ink mb-8">Come Say <span className="italic">Hello.</span></h2>
          
          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="w-12 h-12 bg-emerald-deep rounded-2xl flex items-center justify-center text-gold-accent flex-shrink-0">
                <MapPin size={24} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-ink/40 font-bold mb-1">Location</p>
                <p className="text-xl text-ink">313 S Magnolia Ave, Anaheim, CA</p>
                <button className="text-emerald-deep text-sm font-bold mt-2 hover:underline">Get Directions</button>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="w-12 h-12 bg-emerald-deep rounded-2xl flex items-center justify-center text-gold-accent flex-shrink-0">
                <Clock size={24} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-ink/40 font-bold mb-1">Hours</p>
                <p className="text-xl text-ink">8:00 AM — 8:00 PM Daily</p>
                <p className="text-sm text-ink/60 mt-1">Free parking available.</p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="w-12 h-12 bg-emerald-deep rounded-2xl flex items-center justify-center text-gold-accent flex-shrink-0">
                <Phone size={24} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-ink/40 font-bold mb-1">Contact</p>
                <p className="text-xl text-ink">(714) 555-0123</p>
                <button className="text-emerald-deep text-sm font-bold mt-2 hover:underline">WhatsApp Us</button>
              </div>
            </div>
          </div>

          <div className="mt-12 p-8 bg-gold-accent/10 border border-gold-accent/20 rounded-3xl">
            <div className="flex items-center gap-4 mb-4">
              <GraduationCap className="text-gold-accent" size={32} />
              <h4 className="text-2xl font-serif">Student Discount</h4>
            </div>
            <p className="text-ink/70 leading-relaxed">
              Show your student ID and enjoy 10% off your entire order. The perfect fuel for your study sessions.
            </p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl overflow-hidden shadow-2xl border-8 border-white h-[500px] lg:h-auto relative"
        >
          {/* Mock Map */}
          <div className="absolute inset-0 bg-slate-200 flex items-center justify-center">
            <div className="text-center p-10">
              <MapPin size={48} className="text-terracotta mx-auto mb-4" />
              <p className="font-serif text-2xl text-ink mb-2">Find Us in Anaheim</p>
              <p className="text-ink/60 max-w-xs mx-auto">Interactive map loading... <br /> 313 S Magnolia Ave</p>
            </div>
          </div>
          <img 
            src="https://picsum.photos/seed/anaheim-map/1000/1000?grayscale" 
            className="w-full h-full object-cover opacity-30"
            alt="Map"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-ink text-cream pt-24 pb-12 px-6 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-full h-full opacity-[0.02] pointer-events-none">
        <div className="arabesque-pattern w-full h-full" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="col-span-1 lg:col-span-2">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 border border-gold-accent rounded-full flex items-center justify-center">
                <span className="text-gold-accent font-serif text-2xl font-bold">L</span>
              </div>
              <span className="font-serif text-3xl tracking-tighter">Levant Cafe</span>
            </div>
            <p className="text-cream/60 text-lg max-w-md leading-relaxed mb-8">
              Join our community for secret menu drops, cultural events, and the first taste of our newest Levantine pastries.
            </p>
            <div className="flex gap-4">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="bg-white/5 border border-white/10 rounded-full px-6 py-3 flex-grow focus:outline-none focus:border-gold-accent transition-colors"
              />
              <button className="bg-gold-accent text-ink px-8 py-3 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-white transition-all">
                Join
              </button>
            </div>
          </div>

          <div>
            <h5 className="text-gold-accent uppercase tracking-widest text-xs font-bold mb-8">Explore</h5>
            <ul className="space-y-4 text-cream/60">
              <li><a href="#menu" className="hover:text-gold-accent transition-colors">Menu</a></li>
              <li><a href="#story" className="hover:text-gold-accent transition-colors">Our Story</a></li>
              <li><a href="#atmosphere" className="hover:text-gold-accent transition-colors">Atmosphere</a></li>
              <li><a href="#visit" className="hover:text-gold-accent transition-colors">Visit Us</a></li>
            </ul>
          </div>

          <div>
            <h5 className="text-gold-accent uppercase tracking-widest text-xs font-bold mb-8">Connect</h5>
            <div className="flex gap-6 mb-8">
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-gold-accent hover:text-ink transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-gold-accent hover:text-ink transition-all">
                <Coffee size={20} />
              </a>
            </div>
            <p className="text-cream/40 text-sm">
              @levantcafee <br />
              #LevantCafeAnaheim
            </p>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-cream/40 text-xs tracking-widest uppercase">
            © 2026 Levant Cafe. All Rights Reserved.
          </p>
          <div className="flex gap-8 text-cream/40 text-xs tracking-widest uppercase">
            <a href="#" className="hover:text-gold-accent">Privacy</a>
            <a href="#" className="hover:text-gold-accent">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="bg-cream min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Story />
        <MenuTeaser />
        <Atmosphere />
        <Reviews />
        <Visit />
      </main>
      <Footer />
      
      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/1234567890" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-40 bg-emerald-deep text-gold-accent p-4 rounded-full shadow-2xl hover:scale-110 transition-transform border border-gold-accent/30"
      >
        <Phone size={24} />
      </a>
    </div>
  );
}
