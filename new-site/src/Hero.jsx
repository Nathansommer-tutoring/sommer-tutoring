import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import ShapeGrid from './react-bits/ShapeGrid.jsx';
import SplitText from './react-bits/SplitText.jsx';
import { CALENDLY } from './links.js';

// Graph coordinates: 1 unit = 1 grid square, origin at column 1, row 8.
const px = x => x + 1;
const py = y => 8 - y;
const points = [
  [1, 3],
  [3, 1],
  [5, 3]
];

// Non-breaking spaces keep “I get it!” together on one line.
const HEADLINE = 'Make your next “I\u00a0get\u00a0it!” moment.';

export default function Hero() {
  const hero = useRef(null);
  const graph = useRef(null);
  const [cell, setCell] = useState(44);

  // Keep the plotted curve lined up with the squares behind it.
  useEffect(() => {
    const align = () => {
      const size = window.innerWidth < 600 ? 32 : window.innerWidth < 1100 ? 40 : 48;
      setCell(size);
      const svg = graph.current;
      svg.style.width = svg.style.height = `${size * 9}px`;
      svg.style.translate = 'none';
      const a = svg.parentElement.getBoundingClientRect();
      const b = hero.current.getBoundingClientRect();
      const left = a.left - b.left + (a.width - size * 9) / 2;
      const top = a.top - b.top + (a.height - size * 9) / 2;
      const snap = v => Math.round(v / size) * size - v;
      svg.style.translate = `${snap(left)}px ${snap(top)}px`;
    };
    align();
    const watch = new ResizeObserver(align);
    watch.observe(hero.current);
    return () => watch.disconnect();
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap
          .timeline({ delay: 0.5 })
          .fromTo('.curve', { strokeDashoffset: 1.1 }, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut' })
          .from('.point', { scale: 0, transformOrigin: '50% 50%', duration: 0.5, stagger: 0.12, ease: 'back.out(2)' }, 0.8)
          .from('.graph text', { opacity: 0, duration: 0.5, stagger: 0.08 }, 1.1);
      });
    },
    { scope: hero }
  );

  return (
    <section className="hero" id="top" ref={hero}>
      <div className="hero-grid" aria-hidden="true">
        <ShapeGrid
          cellSize={cell}
          direction="none"
          speed={0}
          lineColor="#1d5441"
          hoverColor="#c3ea78"
          fillOpacity={0.12}
          glow={0}
          fade={0}
        />
      </div>
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <SplitText
            tag="h1"
            text={HEADLINE}
            splitType="words"
            textAlign="left"
            trigger="load"
            delay={70}
            duration={0.8}
          />
          <p className="lead">
            One-on-one math tutoring for middle school and high school students, online or in person.
          </p>
          <div className="actions">
            <a className="btn" href={CALENDLY} target="_blank" rel="noopener noreferrer">
              Schedule a session
            </a>
            <a className="text-link" href="#how">
              See how it works
            </a>
          </div>
          <p className="facts">$25 for 60 minutes. Monday to Friday, <span className="nowrap">2:30–7:00 PM.</span></p>
        </div>
        <div className="graph-slot">
          <svg
            ref={graph}
            className="graph"
            viewBox="0 0 9 9"
            role="img"
            aria-label="Graph of the parabola y equals one half times x minus 3 squared, plus 1, with its lowest point at 3, 1"
          >
            <path className="axis" d="M0 8H9M1 0V9" />
            <path className="curve" pathLength="1" d={`M${px(-0.5)} ${py(7.125)}Q${px(3)} ${py(-5.125)} ${px(6.5)} ${py(7.125)}`} />
            {points.map(([x, y]) => (
              <circle key={x} className="point" cx={px(x)} cy={py(y)} r=".15" />
            ))}
            <text x={px(3)} y={py(0.38)} textAnchor="middle">(3, 1)</text>
            <text x={px(5) + 0.35} y={py(2.75)}>(5, 3)</text>
            <text x={px(3)} y={py(5)} textAnchor="middle" className="equation">y = ½(x − 3)² + 1</text>
          </svg>
        </div>
      </div>
    </section>
  );
}
