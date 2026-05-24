'use client';

import Image from 'next/image';
import {useEffect} from 'react';

const TALLY_FORM_URL = 'https://tally.so/r/BzBXWR';
const DASHBOARD_LOGIN_URL = 'https://app.foodsightpro.com';

const trustBadges = [
  'POS + Inventory',
  'Recipe Costing',
  'Waste Tracking',
  'Vendor Pricing',
  'Revenue Recovery',
  'Baseline Intelligence',
];

const problemCards = [
  {
    title: 'Over-prep',
    body: 'Prep gets made too early or in the wrong quantity, then turns into avoidable waste before the shift is over.',
  },
  {
    title: 'Over-portioning',
    body: 'Small portion drift across busy shifts quietly compounds into real dollar loss by the end of the month.',
  },
  {
    title: 'Spoilage',
    body: 'Inventory ages in the walk-in or freezer with no clear visibility into what should have moved sooner.',
  },
  {
    title: 'Vendor price creep',
    body: 'Purchasing costs change gradually, but menu pricing and recipe controls often lag behind the impact.',
  },
  {
    title: 'Dead inventory',
    body: 'Product sits on the shelf because ordering is disconnected from actual movement and usage velocity.',
  },
  {
    title: 'Bar and beverage loss',
    body: 'Pour inconsistency, comps, and untracked movement create blind spots that are hard to catch in daily operations.',
  },
];

const platformBlocks = [
  {
    title: 'Sales + POS visibility',
    body: 'Connect sales patterns to the operating reality behind food cost, prep behavior, and item movement.',
  },
  {
    title: 'Inventory movement',
    body: 'See how product is actually flowing through the restaurant instead of relying on isolated count snapshots.',
  },
  {
    title: 'Recipe and dish-level margin truth',
    body: 'Tie recipes, pack sizes, and costing back to menu performance so margin pressure becomes easier to explain.',
  },
  {
    title: 'Waste and prep intelligence',
    body: 'Track the operational patterns that tend to create avoidable leakage before the month-end report arrives.',
  },
];

const recoveryCards = [
  '$1M revenue × 2% recovery = $20,000 opportunity',
  '$2M revenue × 2% recovery = $40,000 opportunity',
  '$5M revenue × 2% recovery = $100,000 opportunity',
];

const audienceCards = [
  'Independent restaurants',
  'Multi-location groups',
  'Bars and beverage-heavy concepts',
  'Chef-driven restaurants',
  'Fast casual and full service',
  'Catering and prep-heavy operations',
];

const featureList = [
  'Baseline month',
  'POS integration',
  'Inventory tracking',
  'Recipe costing',
  'Dish-level margin tracking',
  'Theoretical vs actual usage',
  'Waste logging',
  'Vendor price tracking',
  'Prep recommendations',
  'Profit recovery dashboard',
  'Multi-location visibility',
  'Smart Vendor Marketplace coming soon',
];

function useTallyWarning() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production' && TALLY_FORM_URL.includes('PASTE_MY_REAL_TALLY_FORM_LINK_HERE')) {
      console.warn(
        'FoodSight Pro website: TALLY_FORM_URL is still a placeholder. Replace TALLY_FORM_URL in website/src/app/page.tsx with the real form link.',
      );
    }
  }, []);
}

function DemoLink({
  className,
  children,
}: {
  className: string;
  children: React.ReactNode;
}) {
  return (
    <a className={className} href={TALLY_FORM_URL} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function BrandMark({footer = false}: {footer?: boolean}) {
  return (
    <div className={footer ? 'brand-mark brand-mark-footer' : 'brand-mark'}>
      <Image
        src="/foodsight-pro-logo.png"
        alt="FoodSight Pro"
        width={360}
        height={90}
        className={footer ? 'footer-logo' : 'brand-logo'}
        priority={!footer}
      />
      <span className={footer ? 'brand-tagline brand-tagline-footer' : 'brand-tagline'}>
        Capture Revenue Leaks Before They Drain Profit
      </span>
    </div>
  );
}

export default function MarketingHomePage() {
  useTallyWarning();

  return (
    <main className="marketing-page">
      <header className="site-header">
        <a className="brand-lockup" href="#top" aria-label="FoodSight Pro home">
          <BrandMark />
        </a>

        <nav className="site-nav" aria-label="Primary">
          <a href="#how-it-works">How It Works</a>
          <a href="#revenue-recovery">Revenue Recovery</a>
          <a href="#features">Features</a>
          <a href="#who-its-for">Who It&apos;s For</a>
        </nav>

        <div className="header-actions">
          <DemoLink className="button button-secondary">Book Demo</DemoLink>
          <a className="button button-ghost" href={DASHBOARD_LOGIN_URL}>
            Login
          </a>
        </div>
      </header>

      <section className="hero-section" id="top">
        <div className="hero-copy">
          <p className="section-kicker">Restaurant Profit Intelligence</p>
          <h1>Capture Revenue Leaks Before They Drain Profit</h1>
          <p className="hero-subheadline">
            FoodSight Pro helps restaurants connect sales, inventory, recipes, waste, prep, and vendor pricing to
            reveal where profit is leaking — and which fixes create the biggest recovery opportunity.
          </p>

          <div className="hero-actions">
            <DemoLink className="button button-primary">Book a Demo</DemoLink>
          </div>

          <a className="hero-signin-link" href={DASHBOARD_LOGIN_URL}>
            Login
          </a>
        </div>

        <div className="hero-dashboard">
          <div className="dashboard-shell">
            <div className="dashboard-header">
              <span className="dashboard-chip">FoodSight Pro</span>
              <span className="dashboard-status">Baseline in progress</span>
            </div>

            <div className="dashboard-grid">
              <article className="dashboard-card dashboard-card-primary">
                <span className="dashboard-label">Estimated Monthly Leakage</span>
                <strong>$8,420</strong>
              </article>
              <article className="dashboard-card">
                <span className="dashboard-label">Recovery Opportunity</span>
                <strong>2.1%</strong>
              </article>
              <article className="dashboard-card">
                <span className="dashboard-label">Vendor Price Creep</span>
                <strong>+6.4%</strong>
              </article>
              <article className="dashboard-card">
                <span className="dashboard-label">Waste Risk</span>
                <strong>High</strong>
              </article>
              <article className="dashboard-card">
                <span className="dashboard-label">Top Leak</span>
                <strong>Over-prep</strong>
              </article>
              <article className="dashboard-card">
                <span className="dashboard-label">Baseline Progress</span>
                <strong>73%</strong>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="trust-strip">
        <p className="trust-line">
          Built for restaurants that need daily visibility into food cost, waste, prep, vendor creep, and margin
          performance.
        </p>
        <div className="trust-badges">
          {trustBadges.map((badge) => (
            <span className="trust-badge" key={badge}>
              {badge}
            </span>
          ))}
        </div>
      </section>

      <section className="content-section" id="revenue-recovery">
        <div className="section-heading">
          <p className="section-kicker">The Problem</p>
          <h2>Most Restaurants Don’t Lose Profit In One Place</h2>
          <p>
            Profit disappears across dozens of small operational gaps — and by the time it shows up on the P&amp;L,
            the money is already gone.
          </p>
        </div>

        <div className="card-grid card-grid-three">
          {problemCards.map((item) => (
            <article className="info-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section content-section-alt">
        <div className="section-heading">
          <p className="section-kicker">Platform</p>
          <h2>One Platform For Restaurant Profit Recovery</h2>
          <p>
            FoodSight Pro brings the daily operating picture together so owners can see what happened, why it
            happened, and what it may be costing them.
          </p>
        </div>

        <div className="platform-grid">
          {platformBlocks.map((block) => (
            <article className="platform-card" key={block.title}>
              <h3>{block.title}</h3>
              <p>{block.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section" id="how-it-works">
        <div className="section-heading">
          <p className="section-kicker">How It Works</p>
          <h2>FoodSight Pro builds the daily operating picture before it pushes harder recommendations</h2>
        </div>

        <div className="steps-grid">
          <article className="step-card">
            <span className="step-number">01</span>
            <h3>Connect the operating data</h3>
            <p>
              Sales, inventory, recipes, waste, vendor pricing, and prep activity begin forming the restaurant&apos;s
              profit picture.
            </p>
          </article>
          <article className="step-card">
            <span className="step-number">02</span>
            <h3>Build the baseline</h3>
            <p>
              FoodSight Pro observes the first month to understand normal patterns before pushing corrective
              recommendations.
            </p>
          </article>
          <article className="step-card">
            <span className="step-number">03</span>
            <h3>Detect the leaks</h3>
            <p>
              The system compares expected usage against real behavior to identify waste, over-ordering, spoilage,
              portion creep, and vendor creep.
            </p>
          </article>
          <article className="step-card">
            <span className="step-number">04</span>
            <h3>Prioritize recovery</h3>
            <p>
              Owners see which issues have the highest dollar impact so they know what to fix first.
            </p>
          </article>
        </div>
      </section>

      <section className="content-section content-section-alt" id="features">
        <div className="section-heading">
          <p className="section-kicker">Revenue Recovery</p>
          <h2>Small Leaks Become Big Money Fast</h2>
          <p>
            FoodSight Pro helps surface recovery opportunity from preventable leakage. It does not guarantee savings,
            but it helps make the daily operating picture clearer.
          </p>
        </div>

        <div className="metric-grid">
          {recoveryCards.map((item) => (
            <article className="metric-card" key={item}>
              <span className="metric-text">{item}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section">
        <div className="section-heading">
          <p className="section-kicker">Why FoodSight Pro Is Different</p>
          <h2>Not Just Reporting, Operational Intelligence</h2>
        </div>

        <div className="comparison-grid">
          <article className="comparison-card comparison-card-muted">
            <h3>Old way</h3>
            <ul>
              <li>End-of-month reports</li>
              <li>Manual spreadsheets</li>
              <li>Reactive food cost checks</li>
              <li>Little visibility into why margin changed</li>
            </ul>
          </article>
          <article className="comparison-card comparison-card-accent">
            <h3>FoodSight Pro</h3>
            <ul>
              <li>Daily profit visibility</li>
              <li>Baseline intelligence</li>
              <li>Theoretical vs actual usage</li>
              <li>Revenue recovery prioritization</li>
              <li>Vendor and inventory intelligence</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="content-section content-section-alt" id="who-its-for">
        <div className="section-heading">
          <p className="section-kicker">Who It&apos;s For</p>
          <h2>Built for operators who need a clearer view of controllable profit</h2>
        </div>

        <div className="card-grid card-grid-three">
          {audienceCards.map((item) => (
            <article className="info-card" key={item}>
              <h3>{item}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section">
        <div className="section-heading">
          <p className="section-kicker">Feature Coverage</p>
          <h2>Built around the daily operating systems restaurants already rely on</h2>
        </div>

        <div className="feature-list-grid">
          {featureList.map((item) => (
            <div className="feature-list-item" key={item}>
              {item}
            </div>
          ))}
        </div>
      </section>

      <section className="final-cta">
        <div className="section-heading section-heading-compact">
          <p className="section-kicker">Final CTA</p>
          <h2>See Where Your Restaurant Is Leaking Profit</h2>
          <p>
            FoodSight Pro gives operators a clearer way to understand food cost, waste, inventory movement, vendor
            pricing, and recovery opportunities before the month is over.
          </p>
        </div>

        <div className="hero-actions">
          <DemoLink className="button button-primary">Book a Demo</DemoLink>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-brand">
          <BrandMark footer />
          <p>Restaurant Profit Intelligence</p>
        </div>

        <div className="footer-links">
          <DemoLink className="footer-link">Book Demo</DemoLink>
          <a className="footer-link" href={DASHBOARD_LOGIN_URL}>
            Login
          </a>
          <a className="footer-link" href="mailto:support@foodsightpro.com">
            Contact
          </a>
          <a className="footer-link" href="/privacy-policy">
            Privacy Policy
          </a>
          <a className="footer-link" href="/terms">
            Terms
          </a>
        </div>
      </footer>
    </main>
  );
}
