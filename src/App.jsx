import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import {
  ArrowDown, ArrowDownLeft, ArrowRight, ArrowUpRight, Check, CircleCheck,
  CreditCard, Globe2, Headphones, Menu, MessageCircle, Plane, Plus,
  Radio, ShieldCheck, Signal, Wifi, X,
} from 'lucide-react'
import city from './assets/city-skyline.webp'
import earth from './assets/earth-from-orbit.webp'
import studio from './assets/design-studio.webp'
import './App.css'

const links = [
  ['Personal', '#personal'],
  ['Membership', '#membership'],
  ['Business', '#business'],
  ['FAQ', '#faq'],
]

const benefits = [
  { label: 'Spend abroad', icon: Plane },
  { label: 'Global transfers', icon: Globe2 },
  { label: 'Card protection', icon: ShieldCheck },
  { label: 'One simple card', icon: CreditCard },
]

const plans = [
  { name: 'Standard', price: 'Free', description: 'Everything you need to get started.', features: ['Everyday spending', 'Digital account', 'Basic support'] },
  { name: 'Premium', price: '$9.99', description: 'More freedom for everyday life.', features: ['Extra benefits', 'Global transfers', 'Priority support'] },
  { name: 'Platinum', price: '$19.99', description: 'A more exclusive experience.', features: ['All Premium benefits', 'Exclusive card', 'Dedicated support'] },
]

const questions = [
  ['What is Rovela?', 'Rovela brings everyday spending, global transfers and card management together in one account.'],
  ['How do I choose a membership?', 'Start by comparing Standard, Premium and Platinum. Each plan lists its price, features and level of support.'],
  ['Where can I use my card?', 'The Rovela card is designed for everyday purchases and travel. You can manage it from your account.'],
  ['Can I move money between currencies?', 'The Rovela account supports multiple currencies. Explore Premium and Platinum for global transfers.'],
  ['How can I contact support?', 'Support is available through your account. Premium includes priority support and Platinum includes dedicated support.'],
]

function Brand() {
  return (
    <a className="brand" href="#top" aria-label="Rovela home">
      <span className="brand-mark" aria-hidden="true" />
      Rovela<span className="brand-period">.</span>
    </a>
  )
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main navigation" onKeyDown={(event) => {
        if (event.key === 'Escape') setMenuOpen(false)
      }}>
        <Brand />
        <button
          className="mobile-menu"
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
        <div className={`nav-links ${menuOpen ? 'nav-links-open' : ''}`} id="main-nav">
          {links.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
        </div>
        <a href="#membership" className="button nav-button" onClick={() => setMenuOpen(false)}>Get started <ArrowUpRight size={14} /></a>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <img className="hero-image" src={city} alt="" fetchPriority="high" />
      <div className="hero-content">
        <h1 id="hero-title">Money for a life<br /><em>on the move.</em></h1>
        <p>Spend, send and manage your money around the world from one account.</p>
        <div className="hero-buttons">
          <a href="#membership" className="button">Discover Rovela <ArrowUpRight size={16} /></a>
          <a href="#personal" className="button glass-button">Explore features <ArrowDown size={15} /></a>
        </div>
      </div>
      <ul className="hero-benefits" aria-label="Account features">
        {benefits.map(({ label, icon: Icon }) => <li key={label}><Icon size={19} strokeWidth={1.55} />{label}</li>)}
      </ul>
    </section>
  )
}

function MetalCard({ className = '' }) {
  return (
    <div className={`metal-card ${className}`} aria-hidden="true">
      <span className="metal-brand">Rovela.</span>
      <span className="metal-chip" />
      <Radio className="metal-radio" size={19} />
      <span className="metal-label">PLATINUM</span>
    </div>
  )
}

function Phone({ wallet = false }) {
  return (
    <div className={`phone ${wallet ? 'phone-wallet' : 'phone-account'}`}>
      <div className="phone-status"><span>9:41</span><div><Signal size={12} /><Wifi size={12} /><span className="phone-battery" /></div></div>
      <div className="phone-camera" />
      {wallet ? (
        <div className="phone-wallet-content">
          <MetalCard />
          <Radio className="wallet-icon" size={33} strokeWidth={1.35} />
          <small>Hold near reader</small>
        </div>
      ) : (
        <>
          <div className="phone-top"><span>R</span><Globe2 size={16} /></div>
          <div className="phone-total">
            <span>Available balance</span>
            <strong>$8,451.28</strong>
            <small><span /> USD account</small>
          </div>
          <div className="phone-actions"><span>Add money</span><span>Send</span></div>
          <MetalCard />
        </>
      )}
    </div>
  )
}

function Personal() {
  return (
    <section className="personal dark-section" id="personal">
      <div className="personal-layout content-width">
        <div className="personal-copy">
          <h2>Made for life<br />across borders.</h2>
          <p>Keep your money close, wherever life takes you.</p>
          <dl className="personal-stats">
            <div><dt>150+</dt><dd>Countries</dd></div>
            <div><dt>40+</dt><dd>Currencies</dd></div>
            <div><dt>24/7</dt><dd>Access</dd></div>
          </dl>
          <a href="#global" className="button">Explore personal <ArrowRight size={15} /></a>
        </div>
        <div className="phone-stage" role="img" aria-label="Preview of the Rovela app balance and digital card">
          <div className="phone-render" aria-hidden="true"><Phone wallet /><Phone /></div>
        </div>
      </div>
    </section>
  )
}

function Global() {
  return (
    <section className="global dark-section" id="global">
      <img className="earth-image" src={earth} alt="" loading="lazy" />
      <div className="global-copy content-width">
        <h2>Your money travels<br />with you.</h2>
        <p>From the first booking to the ride home, manage your money wherever you land.</p>
        <ul className="global-benefits">
          {benefits.map(({ label, icon: Icon }) => <li key={label}><Icon size={29} strokeWidth={1.5} />{label}</li>)}
        </ul>
      </div>
    </section>
  )
}

function Rewards() {
  return (
    <section className="rewards" aria-labelledby="rewards-title">
      <div className="rewards-visual">
        <div className="rewards-chip"><Plus size={14} /> Rewards earned</div>
        <div className="rewards-value">$645.43</div>
        <div className="transaction">
          <span className="transaction-icon"><Plane size={17} /></span>
          <span>Travel purchase<small>Card activity</small></span>
          <span className="transaction-amount">−$313.69<small><ArrowDownLeft size={11} /> $6.27</small></span>
        </div>
      </div>
      <div className="rewards-copy">
        <h2 id="rewards-title">Get more back<br />as you spend.</h2>
        <p>Make everyday purchases more rewarding.</p>
        <a href="#membership" className="button dark-button">Explore memberships <ArrowRight size={15} /></a>
      </div>
    </section>
  )
}

function Growth() {
  return (
    <section className="growth section-frame" aria-labelledby="growth-title">
      <div className="growth-copy">
        <h2 id="growth-title">Give your money<br /><span>room to grow.</span></h2>
        <p>Put money aside for whatever comes next.</p>
        <a href="#membership" className="button">Find your plan <ArrowRight size={15} /></a>
      </div>
      <div className="growth-rate">4.67% <small>APY</small></div>
      <div className="growth-bars" aria-hidden="true">
        {[25, 30, 36, 43, 49, 57, 66, 76, 86, 100].map(height => <span key={height} style={{ '--bar-height': `${height}%` }} />)}
      </div>
    </section>
  )
}

function Platinum({ onExplore }) {
  return (
    <section className="platinum" aria-labelledby="platinum-title">
      <div className="platinum-copy">
        <h2 id="platinum-title">Rovela Platinum</h2>
        <p>Our metal card pairs with your account and comes with dedicated support.</p>
        <button className="button" type="button" onClick={() => onExplore(plans[2])}>Explore Platinum <ArrowRight size={15} /></button>
      </div>
      <div className="platinum-stage" aria-hidden="true"><MetalCard /><div className="card-stand" /></div>
    </section>
  )
}

function Support() {
  return (
    <section className="support content-width" id="support">
      <div>
        <h2>Support from<br />real people.</h2>
        <p>Get priority support with Premium and dedicated support with Platinum.</p>
        <a className="support-link" href="#faq"><Headphones size={17} /> Support FAQs <ArrowUpRight size={14} /></a>
      </div>
      <div className="chat" aria-label="Example support conversation">
        <div className="chat-outgoing">I’m travelling tomorrow. Can I use my card abroad?</div>
        <div className="chat-incoming"><span className="chat-icon"><MessageCircle size={17} /></span><span>Yes. You can manage your card from the app while you’re away.</span></div>
      </div>
    </section>
  )
}

function PlanFeatures({ plan }) {
  return <ul className="plan-features">{plan.features.map(feature => <li key={feature}><CircleCheck size={15} strokeWidth={1.5} />{feature}</li>)}</ul>
}

function Membership({ onExplore }) {
  return (
    <section className="membership content-width" id="membership">
      <div className="center-copy">
        <h2>A membership<br />that fits your life.</h2>
        <p>Start with Standard or choose Premium or Platinum for more benefits.</p>
      </div>
      <div className="plans">
        {plans.map((plan) => (
          <article className={`plan plan-${plan.name.toLowerCase()}`} key={plan.name}>
            <div className="plan-details">
              <h3>{plan.name}</h3>
              <p>{plan.description}</p>
              <PlanFeatures plan={plan} />
            </div>
            <div className="plan-action">
              <div className="plan-price">{plan.price}{plan.price !== 'Free' && <small> / month</small>}</div>
              <button type="button" className="button plan-button" onClick={() => onExplore(plan)}>Explore {plan.name} <ArrowUpRight size={14} /></button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Business() {
  return (
    <section className="business section-frame" id="business">
      <figure className="business-image"><img src={studio} alt="Two founders at work in an independent design studio" loading="lazy" /></figure>
      <div className="center-copy">
        <h2>Make more time<br />for the work you love.</h2>
        <p>Spend, send and manage money for the business you’re building.</p>
        <a href="#global" className="button">Explore global transfers <ArrowUpRight size={15} /></a>
      </div>
    </section>
  )
}

function Reviews() {
  return (
    <section className="reviews content-width" aria-labelledby="reviews-title">
      <div className="reviews-heading">
        <h2 id="reviews-title">You’re in<br />good company.</h2>
        <div className="rating" aria-label="Community rating 4.6 out of 5">
          <strong>4.6</strong><span aria-hidden="true">★★★★★</span><small>Community rating</small>
        </div>
      </div>
      <div className="review-grid">
        {['Simple, elegant and easy to use.', 'A fresh perspective on everyday banking.', 'Everything feels thoughtfully designed.'].map(quote => (
          <blockquote key={quote}><span className="review-stars" aria-label="5 out of 5 stars">★★★★★</span><p>“{quote}”</p><footer>Rovela community member</footer></blockquote>
        ))}
      </div>
    </section>
  )
}

function FAQ() {
  return (
    <section className="faq content-width" id="faq">
      <h2>A few useful<br />answers.</h2>
      <div className="faq-list">
        {questions.map(([question, answer], index) => (
          <details name="rovela-faq" key={question} open={index === 0}>
            <summary>{question}<Plus size={17} aria-hidden="true" /></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-cta center-copy">
        <h2>Take Rovela<br />with you.</h2>
        <p>Choose the membership that fits how you spend, send and travel.</p>
        <a href="#membership" className="button">Find your membership <ArrowUpRight size={15} /></a>
        <div className="footer-card" aria-hidden="true"><MetalCard /></div>
      </div>
      <div className="footer-bottom">
        <div className="footer-nav content-width">
          <Brand />
          <nav aria-label="Footer navigation">
            {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
            <a href="#support">Support</a>
          </nav>
        </div>
        <div className="footer-legal content-width"><span>© 2026 Rovela.</span><a href="#top">Back to top ↑</a></div>
      </div>
    </footer>
  )
}

export default function App() {
  const dialogRef = useRef(null)
  const [selectedPlan, setSelectedPlan] = useState(plans[0])

  function explorePlan(plan) {
    flushSync(() => setSelectedPlan(plan))
    dialogRef.current.showModal()
  }

  return (
    <div id="top">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Personal />
        <Global />
        <Rewards />
        <Growth />
        <Platinum onExplore={explorePlan} />
        <Support />
        <Membership onExplore={explorePlan} />
        <Business />
        <Reviews />
        <FAQ />
      </main>
      <Footer />
      <dialog ref={dialogRef} className="plan-dialog" aria-labelledby="dialog-title">
        <form method="dialog">
          <button className="dialog-close" type="submit" aria-label="Close plan details"><X size={21} /></button>
        </form>
        <span className="dialog-mark"><Check size={19} /></span>
        <h2 id="dialog-title">{selectedPlan.name}</h2>
        <p>{selectedPlan.description}</p>
        <PlanFeatures plan={selectedPlan} />
        <div className="plan-price">{selectedPlan.price}{selectedPlan.price !== 'Free' && <small> / month</small>}</div>
      </dialog>
    </div>
  )
}
