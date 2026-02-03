import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Instagram, Phone, MessageCircle } from "lucide-react";

import { Link, useNavigate } from "react-router-dom";
import CartDrawer from "@/components/shop/CartDrawer";

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
);

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Shop", href: "/shop", isRoute: true },
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (link: typeof navLinks[0]) => {
    setIsMobileMenuOpen(false);
    if (link.isRoute) {
      navigate(link.href);
    } else {
      const element = document.querySelector(link.href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      } else if (window.location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          const el = document.querySelector(link.href);
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    }
  };

  const scrollToSection = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    } else if (window.location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? "bg-background/95 backdrop-blur-md shadow-soft py-3" 
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a 
            href="#home" 
            onClick={(e) => { e.preventDefault(); scrollToSection("#home"); }}
            className="flex items-center"
          >
            <span className={`text-2xl md:text-3xl font-serif font-bold tracking-tight ${
              isScrolled ? "text-primary" : "text-primary-foreground"
            }`}>
              Sassy<span className="text-gradient-gold">bypreshie</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link)}
                className={`font-medium transition-colors hover:text-accent ${
                  isScrolled ? "text-foreground" : "text-primary-foreground"
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <CartDrawer />
            <a 
              href="https://instagram.com/sassybypreshie" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button 
                variant={isScrolled ? "outline" : "ghost"} 
                size="sm"
                className={!isScrolled ? "text-primary-foreground hover:bg-primary-foreground/10" : ""}
              >
                <Instagram className="w-4 h-4" />
              </Button>
            </a>
            <a 
              href="https://www.tiktok.com/@sassybypreshie" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button 
                variant={isScrolled ? "outline" : "ghost"} 
                size="sm"
                className={!isScrolled ? "text-primary-foreground hover:bg-primary-foreground/10" : ""}
              >
                <TikTokIcon />
              </Button>
            </a>
            <a 
              href="https://wa.me/2349054414668" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button variant={isScrolled ? "default" : "gold"} size="sm">
                <MessageCircle className="w-4 h-4 mr-2" />
                WhatsApp
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden p-2 ${
              isScrolled ? "text-foreground" : "text-primary-foreground"
            }`}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 animate-fade-in">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link)}
                  className={`py-3 px-4 rounded-lg font-medium transition-colors text-left ${
                    isScrolled 
                      ? "text-foreground hover:bg-secondary" 
                      : "text-primary-foreground hover:bg-primary-foreground/10"
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <div className="grid grid-cols-2 gap-2 mt-2">
                <a 
                  href="https://instagram.com/sassybypreshie" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" size="sm" className="w-full">
                    <Instagram className="w-4 h-4 mr-2" />
                    Instagram
                  </Button>
                </a>
                <a 
                  href="https://www.tiktok.com/@sassybypreshie" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" size="sm" className="w-full">
                    <TikTokIcon />
                    <span className="ml-2">TikTok</span>
                  </Button>
                </a>
                <a 
                  href="https://wa.me/2349054414668" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="col-span-2"
                >
                  <Button variant="gold" className="w-full">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    WhatsApp Us
                  </Button>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
