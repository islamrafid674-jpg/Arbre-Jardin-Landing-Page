import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { Leaf, Phone, Mail, MapPin, CheckCircle, ArrowRight, Menu, X, Star, Quote, ArrowUpRight, Instagram, Facebook } from "lucide-react";
import React, { useState, useEffect, useRef } from "react";

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  direction?: "up" | "down" | "left" | "right";
}

const FadeIn: React.FC<FadeInProps> = ({ children, delay = 0, className = "", direction = "up" }) => {
  const directions = {
    up: { y: 40 },
    down: { y: -40 },
    left: { x: 40 },
    right: { x: -40 },
  };

  return (
    <motion.div
      initial={{ opacity: 0, ...directions[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Method", href: "#method" },
    { name: "Portfolio", href: "#gallery" },
    { name: "About", href: "#about" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? "py-4" : "py-8"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className={`flex justify-between items-center px-6 py-3 rounded-full transition-all duration-500 ${
          isScrolled ? "glass shadow-lg" : "bg-transparent"
        }`}>
          <a href="#" className="flex items-center gap-3 group">
            <img 
              src="https://i.imgur.com/i4BoATM.png" 
              alt="Arbre & Jardin Logo" 
              className={`h-12 w-auto transition-all duration-500 ${isScrolled ? "" : "invert"}`}
              referrerPolicy="no-referrer"
            />
            <span className={`text-xl font-serif font-bold tracking-tight transition-colors ${isScrolled ? "text-primary" : "text-secondary"}`}>
              Arbre & Jardin
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            <div className="flex gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-[13px] font-semibold tracking-[0.1em] uppercase transition-all hover:text-accent relative group ${
                    isScrolled ? "text-primary/70" : "text-secondary/80"
                  }`}
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </div>
            <a
              href="#contact"
              className={`px-7 py-2.5 rounded-full text-[13px] font-bold tracking-wider uppercase transition-all duration-300 ${
                isScrolled
                  ? "bg-primary text-secondary hover:bg-accent hover:text-primary"
                  : "bg-secondary text-primary hover:bg-accent hover:text-primary"
              }`}
            >
              Contact Us
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className={`w-6 h-6 ${isScrolled ? "text-primary" : "text-secondary"}`} />
            ) : (
              <Menu className={`w-6 h-6 ${isScrolled ? "text-primary" : "text-secondary"}`} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-6 right-6 mt-4 glass rounded-3xl overflow-hidden shadow-2xl"
          >
            <div className="p-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-primary text-lg font-serif font-medium flex justify-between items-center"
                >
                  {link.name}
                  <ArrowUpRight className="w-4 h-4 opacity-40" />
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="bg-primary text-secondary text-center py-4 rounded-2xl font-bold uppercase tracking-widest text-sm mt-4"
              >
                Request Quote
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={containerRef} className="relative h-[110vh] flex items-center overflow-hidden">
      {/* Background Image with Parallax */}
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <img
          src="https://trimlinelandscape.com/hs-fs/hubfs/2025%20Trimline%20Photo%20Shoot/shrubs%20planting%20bed%20home%20nice%20lawn%20trees.jpg?width=1600&height=1067&name=shrubs%20planting%20bed%20home%20nice%20lawn%20trees.jpg"
          alt="Luxury Garden"
          className="w-full h-full object-cover scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-primary/40 mix-blend-multiply"></div>
      </motion.div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 w-full">
        <motion.div style={{ opacity }} className="max-w-4xl">
          <FadeIn delay={0.2}>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-px bg-accent"></div>
              <span className="text-accent font-semibold tracking-[0.3em] uppercase text-[11px]">
                Est. Pontgouin, France
              </span>
            </div>
          </FadeIn>
          
          <h1 className="text-6xl md:text-8xl lg:text-[120px] font-serif text-secondary leading-[0.95] mb-10 tracking-tighter">
            <motion.span 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="block"
            >
              Artisans of
            </motion.span>
            <motion.span 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="block italic font-light text-accent-light"
            >
              Living Nature
            </motion.span>
          </h1>

          <FadeIn delay={0.8}>
            <p className="text-lg md:text-xl text-secondary/80 font-light max-w-xl mb-12 leading-relaxed text-balance">
              We curate and maintain the most prestigious gardens in Eure-et-Loir. Precision pruning, structural landscaping, and bespoke maintenance.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6">
              <a
                href="#contact"
                className="group relative px-10 py-5 bg-accent text-primary overflow-hidden rounded-full font-bold tracking-widest uppercase text-[12px] transition-all"
              >
                <span className="relative z-10">Request Private Quote</span>
                <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
              </a>
              <div className="flex items-center gap-6">
                <a href="tel:065075517" className="text-secondary font-bold tracking-widest uppercase text-[12px] hover:text-accent transition-colors">
                  +33 06 50 75 51 7
                </a>
              </div>
            </div>
          </FadeIn>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-secondary/40 text-[10px] uppercase tracking-[0.4em] font-bold">Scroll</span>
        <div className="w-px h-16 bg-gradient-to-b from-accent to-transparent"></div>
      </motion.div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Garden Maintenance",
      description: "Bespoke upkeep for high-end properties, ensuring your sanctuary remains immaculate throughout the seasons.",
      image: "https://static.vecteezy.com/system/resources/thumbnails/033/859/652/small/caucasian-worker-performing-garden-maintenance-photo.jpg",
      size: "large"
    },
    {
      title: "Architectural Trimming",
      description: "Structural hedge work and topiary that defines the geometry of your outdoor space.",
      image: "https://media.istockphoto.com/id/172397639/photo/tree-trimmer-with-power-saw.jpg?s=612x612&w=0&k=20&c=-JgQkUgTzWJ-P6d7BRNOPP5Cv5qK8Pw1COEH1SSWZXY=",
      size: "small"
    },
    {
      title: "Arboriculture",
      description: "Safe, expert tree surgery and pruning to preserve the majesty and health of your specimen trees.",
      image: "https://miro.medium.com/1*iEX60Ry6ktOh53FGmOKHww.jpeg",
      size: "small"
    },
    {
      title: "Annual Contracts",
      description: "Exclusive maintenance plans for those who demand consistent perfection without compromise.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5E2mWq2A9AYEy85QNhSVeKsbLho9LNkcOgg&s",
      size: "wide"
    }
  ];

  return (
    <section id="services" className="py-32 md:py-48 bg-secondary">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div className="max-w-2xl">
            <FadeIn>
              <span className="text-accent font-bold tracking-[0.3em] uppercase text-[11px] mb-6 block">Our Expertise</span>
              <h2 className="text-5xl md:text-7xl font-serif text-primary leading-[1.1]">
                Curating the <br />
                <span className="italic">Perfect Exterior</span>
              </h2>
            </FadeIn>
          </div>
          <FadeIn delay={0.2}>
            <p className="text-text-muted font-light max-w-sm leading-relaxed">
              From historic estates to modern villas, we provide a level of detail that transforms a simple garden into a living masterpiece.
            </p>
          </FadeIn>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10">
          {services.map((service, index) => (
            <FadeIn 
              key={index} 
              delay={index * 0.1}
              className={`group relative overflow-hidden rounded-[40px] cursor-pointer ${
                service.size === "large" ? "md:col-span-7 md:row-span-2 aspect-[4/5] md:aspect-auto" : 
                service.size === "wide" ? "md:col-span-12 aspect-[16/7]" : 
                "md:col-span-5 aspect-[4/3]"
              }`}
            >
              <img 
                src={service.image} 
                alt={service.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
              <div className="absolute inset-0 p-10 flex flex-col justify-end">
                <h3 className="text-3xl font-serif text-secondary mb-3 group-hover:text-accent transition-colors">{service.title}</h3>
                <p className="text-secondary/70 font-light max-w-md translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  {service.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

const Method = () => {
  const steps = [
    {
      num: "01",
      title: "Consultation",
      text: "We begin with a private walk-through of your property to understand your vision and the unique needs of your landscape."
    },
    {
      num: "02",
      title: "Design & Strategy",
      text: "Our experts develop a seasonal maintenance strategy or a structural design plan tailored to your garden's architecture."
    },
    {
      num: "03",
      title: "Execution",
      text: "Our team of specialists performs the work with surgical precision, ensuring minimal disruption and maximum impact."
    },
    {
      num: "04",
      title: "Stewardship",
      text: "We provide ongoing care and monitoring, adapting our methods as your garden matures and evolves over time."
    }
  ];

  return (
    <section id="method" className="py-32 md:py-48 bg-primary text-secondary overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          <div>
            <FadeIn>
              <span className="text-accent-light font-bold tracking-[0.3em] uppercase text-[11px] mb-6 block">The Method</span>
              <h2 className="text-5xl md:text-7xl font-serif mb-12 leading-tight">
                A Philosophy of <br />
                <span className="italic text-accent-light">Quiet Excellence</span>
              </h2>
              <p className="text-secondary/60 font-light text-lg leading-relaxed mb-16 max-w-md">
                We don't just cut grass or trim trees. We manage ecosystems and preserve the architectural integrity of your outdoor sanctuary.
              </p>
            </FadeIn>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
              {steps.map((step, i) => (
                <FadeIn key={i} delay={i * 0.1}>
                  <div className="group">
                    <span className="text-4xl font-serif text-accent/30 mb-4 block group-hover:text-accent transition-colors duration-500">{step.num}</span>
                    <h4 className="text-xl font-serif mb-4">{step.title}</h4>
                    <p className="text-secondary/50 font-light text-sm leading-relaxed">{step.text}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>

          <FadeIn direction="left" className="relative">
            <div className="aspect-[4/5] rounded-[60px] overflow-hidden">
              <img 
                src="https://static4.depositphotos.com/1007254/297/i/450/depositphotos_2972933-stock-photo-laying-sod-for-new-lawn.jpg" 
                alt="Expert landscaping"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-12 -left-12 glass p-10 rounded-[40px] max-w-xs hidden xl:block">
              <Quote className="w-8 h-8 text-accent mb-6" />
              <p className="text-primary font-serif italic text-lg mb-6">
                "Their attention to detail is unparalleled. My garden has never looked more structured and healthy."
              </p>
              <span className="text-primary/60 text-xs font-bold uppercase tracking-widest">— Private Estate Owner, Pontgouin</span>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section className="py-32 md:py-48 bg-white">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 text-center">
        <FadeIn>
          <div className="flex justify-center gap-1 mb-8">
            {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-accent text-accent" />)}
          </div>
          <h2 className="text-4xl md:text-6xl font-serif text-primary mb-16 leading-tight max-w-4xl mx-auto">
            "Arbre & Jardin transformed our wild property into a <span className="italic text-accent">structured masterpiece</span>. Their reliability is absolute."
          </h2>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-full overflow-hidden mb-6 grayscale hover:grayscale-0 transition-all duration-500">
              <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop" alt="Client" referrerPolicy="no-referrer" />
            </div>
            <span className="text-primary font-bold tracking-widest uppercase text-[11px]">Jean-Pierre D.</span>
            <span className="text-text-muted text-xs font-light mt-1 italic">Estate Owner in Eure-et-Loir</span>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-32 md:py-48 bg-secondary relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 translate-x-1/2"></div>
      
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <div>
            <FadeIn>
              <span className="text-accent font-bold tracking-[0.3em] uppercase text-[11px] mb-6 block">Inquiries</span>
              <h2 className="text-5xl md:text-7xl font-serif text-primary mb-10">Begin Your <br /> Transformation</h2>
              <p className="text-lg text-text-muted font-light leading-relaxed mb-16 max-w-md">
                We accept a limited number of new maintenance contracts each season to ensure our standards remain uncompromising.
              </p>

              <div className="space-y-12">
                <div className="group flex items-center gap-6">
                  <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm group-hover:bg-primary group-hover:text-secondary transition-all duration-500">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted mb-1">Direct Line</h4>
                    <a href="tel:065075517" className="text-2xl font-serif text-primary hover:text-accent transition-colors">
                      06 50 75 51 7
                    </a>
                  </div>
                </div>

                <div className="group flex items-center gap-6">
                  <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm group-hover:bg-primary group-hover:text-secondary transition-all duration-500">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted mb-1">Email</h4>
                    <a href="mailto:arthur.paysage28@gmail.com" className="text-2xl font-serif text-primary hover:text-accent transition-colors">
                      arthur.paysage28@gmail.com
                    </a>
                  </div>
                </div>

                <div className="group flex items-center gap-6">
                  <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm group-hover:bg-primary group-hover:text-secondary transition-all duration-500">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted mb-1">Location</h4>
                    <p className="text-2xl font-serif text-primary">
                      Pontgouin, France
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.2}>
            <div className="bg-white p-10 md:p-16 rounded-[60px] shadow-2xl border border-primary/5">
              <h3 className="text-3xl font-serif text-primary mb-10">Private Consultation</h3>
              
              <form className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="relative">
                    <input type="text" placeholder="Full Name" className="w-full border-b border-primary/10 py-4 focus:outline-none focus:border-accent transition-colors bg-transparent font-light" />
                  </div>
                  <div className="relative">
                    <input type="tel" placeholder="Phone Number" className="w-full border-b border-primary/10 py-4 focus:outline-none focus:border-accent transition-colors bg-transparent font-light" />
                  </div>
                </div>

                <div className="relative">
                  <input type="email" placeholder="Email Address" className="w-full border-b border-primary/10 py-4 focus:outline-none focus:border-accent transition-colors bg-transparent font-light" />
                </div>

                <div className="relative">
                  <select className="w-full border-b border-primary/10 py-4 focus:outline-none focus:border-accent transition-colors bg-transparent font-light text-primary/60">
                    <option value="">Select Service Interest</option>
                    <option value="maintenance">Full Garden Stewardship</option>
                    <option value="trimming">Architectural Trimming</option>
                    <option value="pruning">Arboriculture</option>
                    <option value="design">Landscape Design</option>
                  </select>
                </div>

                <div className="relative">
                  <textarea rows={4} placeholder="Tell us about your property..." className="w-full border-b border-primary/10 py-4 focus:outline-none focus:border-accent transition-colors bg-transparent font-light resize-none"></textarea>
                </div>

                <button className="group relative w-full py-6 bg-primary text-secondary overflow-hidden rounded-2xl font-bold tracking-[0.3em] uppercase text-[11px] transition-all">
                  <span className="relative z-10">Send Inquiry</span>
                  <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                </button>
              </form>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-primary text-secondary pt-24 pb-12">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
          <div className="md:col-span-2">
            <div className="flex items-center gap-4 mb-8">
              <img 
                src="https://i.imgur.com/i4BoATM.png" 
                alt="Arbre & Jardin Logo" 
                className="h-16 w-auto invert"
                referrerPolicy="no-referrer"
              />
              <span className="text-3xl font-serif font-bold tracking-tight">
                Arbre & Jardin
              </span>
            </div>
            <p className="text-secondary/50 font-light max-w-sm leading-relaxed mb-8">
              Dedicated to the preservation and enhancement of the finest landscapes in Pontgouin and the Eure-et-Loir region.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-secondary/10 flex items-center justify-center hover:bg-accent hover:border-accent transition-all duration-500">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-secondary/10 flex items-center justify-center hover:bg-accent hover:border-accent transition-all duration-500">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-accent mb-8">Navigation</h4>
            <ul className="space-y-4">
              {["Services", "Method", "Portfolio", "About", "Contact"].map(item => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="text-secondary/60 hover:text-secondary transition-colors font-light text-sm">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-accent mb-8">Legal</h4>
            <ul className="space-y-4">
              {["Privacy Policy", "Terms of Service", "Cookie Policy", "Legal Notice"].map(item => (
                <li key={item}>
                  <a href="#" className="text-secondary/60 hover:text-secondary transition-colors font-light text-sm">{item}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="pt-12 border-t border-secondary/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-secondary/30">
            © {new Date().getFullYear()} Arbre & Jardin. All rights reserved.
          </p>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-secondary/30">
            Crafted for Excellence
          </p>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-secondary selection:bg-accent selection:text-primary">
      <Navbar />
      <Hero />
      <Services />
      <Method />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}

