import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Hero from './Hero.jsx';
import useSmoothScroll from './useSmoothScroll.js';
import { CALENDLY, EMAIL, VENMO } from './links.js';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const solution = [
  ['2(x − 3) = 10', 'Start with what the problem gives you.'],
  ['x − 3 = 5', 'Divide both sides by 2.'],
  ['x = 8', 'Add 3 to both sides.'],
  ['2(8 − 3) = 10', 'Put 8 back in to check. It works.']
];

const steps = [
  ['Pick a time', 'Open my Calendly page and choose a 60-minute session. You get a confirmation by email.'],
  ['Tell me what you’re working on', 'Share the topic or assignment, so we can make the most of the hour.'],
  ['Work through it together', 'We meet one-on-one, online or in person, and go at your pace.']
];

const towns = ['Fowlerville', 'Webberville', 'Williamston', 'Okemos', 'Stockbridge', 'Howell', 'Brighton'];

const LogoMark = () => (
  <svg viewBox="16 16 70 70" aria-hidden="true" fill="none" strokeLinecap="round">
    <path d="M20 76H82M26 20V82" stroke="#6fa889" strokeWidth="4" />
    <path d="M34 26Q56 106 78 26" stroke="#c3ea78" strokeWidth="8.5" />
    <circle cx="67" cy="56" r="6" fill="#0f3d2e" stroke="#fff" strokeWidth="4" />
  </svg>
);

const External = props => <a target="_blank" rel="noopener noreferrer" {...props} />;

export default function App() {
  const page = useRef(null);
  useSmoothScroll();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray('[data-reveal]').forEach(el => {
          gsap.from(el, {
            y: 28,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true }
          });
        });
        // The highlighter follows the reader down the worked problem.
        gsap.utils.toArray('.mark').forEach(el => {
          gsap.from(el, {
            scaleX: 0,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top 88%', end: 'top 66%', scrub: 0.4 }
          });
        });
      });
    },
    { scope: page }
  );

  return (
    <div ref={page}>
      <a className="skip" href="#main">Skip to content</a>
      <header className="nav">
        <div className="wrap nav-inner">
          <a className="brand" href="#top"><LogoMark />Sommer Tutoring</a>
          <nav aria-label="Main">
            <a href="#math">Math</a>
            <a href="#how">How it works</a>
            <a href="#price">Price</a>
            <a href="#contact">Contact</a>
          </nav>
          <External className="btn btn-small" href={CALENDLY}>Book</External>
        </div>
      </header>

      <main id="main">
        <Hero />

        <section className="solve">
          <div className="wrap solve-inner">
            <div className="solve-copy" data-reveal>
              <h2>One step at a time, until it makes sense.</h2>
              <p>
                Getting stuck usually comes down to one step. We find that step, work through it, and keep going until
                you can do the next problem yourself.
              </p>
            </div>
            <ol className="solution">
              {solution.map(([line, why]) => (
                <li key={line}>
                  <span className="line"><span className="mark" aria-hidden="true" /><span>{line}</span></span>
                  <span className="why">{why}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="levels" id="math">
          <div className="wrap">
            <h2 data-reveal>6th grade math through Algebra 2</h2>
            <p className="specialty" data-reveal>
              I specialize in 8th grade math through Algebra 2, and I also tutor 6th and 7th grade math.
            </p>
            <div className="level-grid">
              <article className="level" data-reveal>
                <h3>Middle school math</h3>
                <p className="courses">6th, 7th and 8th grade math</p>
                <p>Build a solid foundation and keep up with class.</p>
                <svg viewBox="0 0 240 90" aria-hidden="true">
                  <path d="M10 60H230M20 52v16M60 52v16M100 52v16M140 52v16M180 52v16M220 52v16" />
                  <path className="hop" d="M60 50Q80 14 100 50Q120 14 140 50Q160 14 180 50" />
                </svg>
              </article>
              <article className="level dark" data-reveal>
                <h3>High school math</h3>
                <p className="courses">Algebra 1, Geometry and Algebra 2</p>
                <p>Work through tougher material and prepare for tests.</p>
                <svg viewBox="0 0 240 90" aria-hidden="true">
                  <path d="M10 74H230M40 6V84M52 82L212 18" />
                  <path className="hop" d="M60 8Q120 124 180 8" />
                </svg>
              </article>
            </div>
          </div>
        </section>

        <section className="how" id="how">
          <div className="wrap how-inner">
            <h2 data-reveal>How it works</h2>
            <ol className="steps">
              {steps.map(([title, text]) => (
                <li key={title} data-reveal>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="where" id="where">
          <div className="wrap where-inner" data-reveal>
            <div>
              <h2>Online, or in person near Fowlerville</h2>
              <p>I meet students in these towns, and online from anywhere.</p>
            </div>
            <ul className="towns" aria-label="Towns for in-person sessions">
              {towns.map(town => (
                <li key={town}>{town}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="price" id="price">
          <div className="wrap price-inner">
            <div data-reveal>
              <h2 className="amount">$25</h2>
              <p className="per">for a 60-minute session</p>
            </div>
            <div className="price-copy" data-reveal>
              <p>Sessions run Monday to Friday, <span className="nowrap">2:30–7:30 PM</span>, online or in person.</p>
              <External className="btn" href={CALENDLY}>Schedule a session</External>
              <p className="pay">
                Pay with <External href={VENMO}>Venmo</External>. Please check the amount and recipient before you send.
                Payment happens in Venmo, not on this website.
              </p>
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="wrap contact-inner" data-reveal>
            <div>
              <h2>Have a question first?</h2>
              <p>Email me what you or your student is working on, and we can figure out if it’s a good fit.</p>
            </div>
            <a className="email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <a className="brand" href="#top"><LogoMark />Sommer Tutoring</a>
          <nav aria-label="Footer">
            <a href="#math">Math</a>
            <a href="#how">How it works</a>
            <a href="#price">Price</a>
            <a href="#contact">Contact</a>
            <External href={CALENDLY}>Book</External>
            <External href={VENMO}>Venmo</External>
          </nav>
          <p>© Sommer Tutoring</p>
        </div>
      </footer>
    </div>
  );
}
