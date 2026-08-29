import React, { useState, useEffect } from "react";
import {
  ChefHat,
  Clock,
  Users,
  Star,
  ArrowRight,
  Mail,
  Camera,
  Globe,
  Play,
  Menu,
  X,
  Coffee,
  Soup,
  Cookie,
  CupSoda,
} from "lucide-react";
import "./MimiKitchenLanding.css";
import { assets } from "../../assets/assets";

/**
 * Mimi Kitchen — Landing Page
 * Plain React + plain CSS (see MimiKitchenLanding.css).
 * Warm "recipe box" concept: parchment tones, a rust accent, illustrated
 * recipe cards styled like they're pinned to a corkboard with washi tape.
 */

const CATEGORIES = [
  { name: "Breakfast & Brunch", count: 28, icon: Coffee, tone: "mustard" },
  { name: "Sunday Suppers", count: 41, icon: Soup, tone: "rust" },
  { name: "Sweet Endings", count: 33, icon: Cookie, tone: "slate" },
  { name: "Something to Sip", count: 19, icon: CupSoda, tone: "sage" },
];

const NOTES = [
  {
    quote:
      "I made the pot roast for my in-laws' first visit and my mother-in-law asked for the recipe before dessert. 10/10.",
    name: "Adaeze O.",
    place: "Lagos",
    tilt: "tilt-neg-2",
  },
  {
    quote:
      "The biscuit recipe finally explained WHY you fold the dough. Small note, huge difference.",
    name: "Priya R.",
    place: "Austin",
    tilt: "tilt-1",
  },
  {
    quote:
      "It reads like a letter from your grandmother, not a food blog. I actually read the stories now.",
    name: "Tomás F.",
    place: "Lisbon",
    tilt: "tilt-neg-1",
  },
];

function RecipeCard({
  tone = "rust",
  tilt = "tilt-3",
  caption,
  className = "",
}) {
  return (
    <div className={`recipe-card ${tilt} ${className}`}>
      <span className="tape tape-left" />
      <span className="tape tape-right" />
      <div className="recipe-card-inner">
        <div className={`recipe-card-image gradient-${tone}`}>
          <ChefHat className="recipe-card-icon" strokeWidth={1.5} />
        </div>
        {caption && <p className="recipe-card-caption">{caption}</p>}
      </div>
    </div>
  );
}

export default function MimiKitchenLanding() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [menuOpen]);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) setSubscribed(true);
  };

  const navItems = ["Recipes", "About Mimi", "Journal", "Contact"];

  return (
    <div className="mk-app">
      {/* ---------------- NAV ---------------- */}
      <header className="navbar">
        <div className="navbar-inner">
          <a href="#top" className="logo">
            <span className="logo-icon">
              <ChefHat size={20} color="#FFFBF2" strokeWidth={2} />
            </span>
            <span className="logo-text">
              Mimi <span className="logo-text-accent">Kitchen</span>
            </span>
          </a>

          <nav className="nav-links">
            {navItems.map((item) => (
              <a href="#" className="nav-link" key={item}>
                {item}
              </a>
            ))}
          </nav>

          <a href="#newsletter" className="nav-cta">
            Get the Recipes
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {menuOpen && (
          <div className="mobile-menu">
            {navItems.map((item) => (
              <a
                href="#"
                className="mobile-menu-link"
                key={item}
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <a
              href="#newsletter"
              className="mobile-cta"
              onClick={() => setMenuOpen(false)}
            >
              Get the Recipes
            </a>
          </div>
        )}
      </header>

      {/* ---------------- HERO ---------------- */}
      <section id="top" className="hero">
        <div className="hero-content">
          <span className="eyebrow">
            <span className="eyebrow-line" />A home cook's notebook
          </span>

          <h1 className="hero-title">Recipes worth pulling up a chair for.</h1>

          <p className="hero-subtitle">
            No ten-page life stories before the ingredient list. Just the
            recipes Mimi actually cooks on a daily - tested, fussed over, and
            written the way she'd explain them to you in her kitchen.
          </p>

          <div className="hero-buttons">
            <a href="#featured" className="btn btn-primary">
              Browse the Recipe Box
              <ArrowRight size={16} />
            </a>
            <a href="#" className="btn btn-secondary">
              Meet Mimi
            </a>
          </div>

          <div className="hero-rating">
            <div className="stars">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} fill="#E3A72E" color="#E3A72E" />
              ))}
            </div>
            <span>trusted by 40,000+ home cooks</span>
          </div>
        </div>

        <div className="hero-visual">
          {/* <img src={assets.food_2} alt=""
            tone="mustard"
            tilt="tilt-neg-6"
            className="hero-card-back"
          /> */}
          <img
            src={assets.food_12}
            tone="rust"
            tilt="tilt-5"
            caption="— Mimi's favorite!"
            className="hero-card-front"
          />
        </div>
      </section>

      {/* ---------------- FEATURED RECIPE ---------------- */}
      <section id="featured" className="featured">
        <div className="featured-inner">
          <div className="featured-visual">
            {/* <RecipeCard tone="sage" tilt="tilt-neg-2" /> */}
            <img src={assets.beefcurry} />
          </div>

          <div className="featured-info">
            <span className="label label-rust">This week's pick</span>
            <h2 className="featured-title">Mimi's Tasty Beef Curry</h2>

            <div className="featured-meta">
              <span className="meta-item">
                <Clock size={16} /> 30 min active, 1hr 30 mins total
              </span>
              <span className="meta-item">
                <Users size={16} /> Serves 6
              </span>
            </div>

            <p className="featured-desc">
              This is the one that makes the whole kitchen smell like dinner.
              Tender beef simmered low and slow with onions, tomatoes, and a
              warm blend of curry spices until the sauce turns rich and silky.
              Mimi's note in the margin just says: "give it time to bloom."
            </p>

            <div className="tag-list">
              {["Beginner-friendly", "One pot", "Make-ahead"].map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>

            <a href="#" className="featured-link">
              Get the recipe <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* ---------------- CATEGORIES ---------------- */}
      <section className="categories">
        <div className="section-header">
          <h2 className="section-title">Find your next favorite</h2>
          <p className="section-desc">
            The whole notebook, sorted the way Mimi keeps her recipe box — by
            what you're actually hungry for.
          </p>
        </div>

        <div className="category-grid">
          {CATEGORIES.map(({ name, count, icon: Icon, tone }) => (
            <a href="#" className="category-card" key={name}>
              <span className={`category-icon icon-${tone}`}>
                <Icon size={24} strokeWidth={1.75} />
              </span>
              <p className="category-name">{name}</p>
              <p className="category-count">{count} recipes</p>
            </a>
          ))}
        </div>
      </section>

      {/* ---------------- NOTES FROM THE NOTEBOOK ---------------- */}
      <section className="notes-section">
        <div className="section-header section-header-dark">
          <span className="label label-mustard">Notes from the notebook</span>
          <h2 className="section-title section-title-light">
            What people write back
          </h2>
        </div>

        <div className="notes-grid">
          {NOTES.map(({ quote, name, place, tilt }) => (
            <div className={`note-card ${tilt}`} key={name}>
              <p className="note-quote">"{quote}"</p>
              <p className="note-author">
                {name} <span className="note-place">· {place}</span>
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- NEWSLETTER ---------------- */}
      <section id="newsletter" className="newsletter">
        <div className="newsletter-box">
          <Mail size={32} color="#B8452F" strokeWidth={1.5} />
          <h2 className="newsletter-title">Ingredients for your inbox</h2>
          <p className="newsletter-desc">
            One new recipe a week, a pinch of kitchen wisdom, and absolutely no
            spam. Mimi doesn't have time for that either.
          </p>

          {subscribed ? (
            <p className="newsletter-success">
              You're in! Check your inbox on Sunday. 🍲
            </p>
          ) : (
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="newsletter-input"
              />
              <button type="submit" className="newsletter-btn">
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>

      {/* ---------------- FOOTER ---------------- */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <div className="logo">
              <span className="logo-icon logo-icon-sm">
                <ChefHat size={16} color="#fff" />
              </span>
              <span className="logo-text logo-text-light">Mimi Kitchen</span>
            </div>
            <p className="footer-desc">
              Recipes from a real kitchen table, written down so they don't get
              lost.
            </p>
          </div>

          <div className="footer-col">
            <p className="footer-col-title">Explore</p>
            <ul className="footer-links">
              {navItems.map((l) => (
                <li key={l}>
                  <a href="#">{l}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <p className="footer-col-title">Categories</p>
            <ul className="footer-links">
              {CATEGORIES.map((c) => (
                <li key={c.name}>
                  <a href="#">{c.name}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <p className="footer-col-title">Follow along</p>
            <div className="social-links">
              <a href="#" aria-label="Instagram">
                <Camera size={20} />
              </a>
              <a href="#" aria-label="Community">
                <Globe size={20} />
              </a>
              <a href="#" aria-label="Videos">
                <Play size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Mimi Kitchen. All recipes, all love.
          </span>
          <span>Made with a wooden spoon, not a stock photo.</span>
        </div>
      </footer>
    </div>
  );
}
