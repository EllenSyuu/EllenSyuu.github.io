import React from 'react';
import PropTypes from 'prop-types';
import styled, { keyframes } from 'styled-components';
import { COVER as C, coverScene } from '@utils/cover-scene';

/*
 * A small drawing for each project card, cut in the cover's flat print and set straight on the
 * paper with no frame. One idea per project: what the thing does, in a dozen shapes.
 */

const glow = keyframes`
  0%, 100% { opacity: 1; }
  50%      { opacity: 0.35; }
`;

const Svg = styled.svg`
  display: block;
  width: 100%;
  max-width: 300px;
  height: auto;
  margin: 0 0 18px;
  overflow: visible;

  &.mini {
    overflow: hidden;
    -webkit-mask-image: linear-gradient(to right, transparent, #000 12%, #000 88%, transparent),
      linear-gradient(to bottom, transparent, #000 30%, #000 86%, transparent);
    -webkit-mask-composite: source-in;
    mask-image: linear-gradient(to right, transparent, #000 12%, #000 88%, transparent),
      linear-gradient(to bottom, transparent, #000 30%, #000 86%, transparent);
    mask-composite: intersect;
  }

  .lit {
    animation: ${glow} 4.5s ease-in-out infinite;
  }
  @media (prefers-reduced-motion: reduce) {
    .lit {
      animation: none;
    }
  }
`;

const Mark = ({ children, label }) => (
  <Svg viewBox="0 0 300 96" role="img" aria-label={label}>
    {children}
  </Svg>
);
Mark.propTypes = { children: PropTypes.node, label: PropTypes.string };

// Votes arrive one by one; the rule stops once the lead is safe.
const Stopping = () => {
  const votes = 'AABABAAABAAA'.split('');
  return (
    <Mark label="Votes arriving in sequence, with a line where sampling stops">
      {votes.map((v, i) => (
        <rect
          key={i}
          x={6 + i * 23}
          y={v === 'A' ? 22 : 56}
          width="16"
          height="16"
          rx="3"
          fill={i > 7 ? C.haze : v === 'A' ? C.ink : C.hill}
          opacity={i > 7 ? 0.7 : 1}
        />
      ))}
      <path d="M187 8V88" stroke={C.vermilion} strokeWidth="2" />
      <circle className="lit" cx="187" cy="8" r="4" fill={C.vermilion} />
      <path d="M6 47H294" stroke={C.haze} strokeWidth="1" />
    </Mark>
  );
};

// One chain, saved at intervals; after the break it carries on from the last save.
const Checkpoint = () => {
  const ys = [
    50, 30, 58, 40, 66, 34, 52, 26, 60, 44, 70, 38, 56, 30, 62, 46, 68, 36, 54, 42, 64, 32, 58, 48,
    40,
  ];
  const pts = ys.map((y, i) => [8 + i * 12, y]);
  const seg = (a, b) =>
    pts
      .slice(a, b)
      .map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`)
      .join('');
  return (
    <Mark label="A sampling trace with checkpoints; it resumes from the last one after a break">
      <path d={seg(0, 13)} fill="none" stroke={C.ink} strokeWidth="2" strokeLinejoin="round" />
      <path d={seg(12, 16)} fill="none" stroke={C.haze} strokeWidth="2" strokeDasharray="3 4" />
      <path
        d={
          `M${pts[12][0]} ${pts[12][1]}` +
          pts
            .slice(13, 25)
            .map(([x, y]) => `L${x + 14} ${y}`)
            .join('')
        }
        fill="none"
        stroke={C.back}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {[0, 6, 12, 18].map(i => (
        <g key={i}>
          <path
            d={`M${pts[i][0] + (i > 12 ? 14 : 0)} 12V84`}
            stroke={C.gold}
            strokeWidth="1"
            strokeDasharray="2 3"
          />
          <rect
            className={i === 12 ? 'lit' : undefined}
            x={pts[i][0] + (i > 12 ? 14 : 0) - 5}
            y="7"
            width="10"
            height="10"
            fill={C.gold}
            transform={`rotate(45 ${pts[i][0] + (i > 12 ? 14 : 0)} 12)`}
          />
        </g>
      ))}
    </Mark>
  );
};

// Many postings in, a few applications out.
const Funnel = () => {
  const cols = [15, 9, 5, 2, 1];
  return (
    <Mark label="Columns of dots thinning from many postings to one application">
      {cols.map((n, c) =>
        Array.from({ length: n }, (_, k) => {
          const col = Math.floor(k / 5);
          const row = k % 5;
          const last = c === cols.length - 1;
          return (
            <circle
              key={`${c}-${k}`}
              className={last ? 'lit' : undefined}
              cx={12 + c * 66 + col * 15}
              cy={14 + row * 17 + (5 - Math.min(5, n)) * 8.5}
              r={last ? 8 : 5.5}
              fill={last ? C.gold : [C.haze, C.hill, C.back, C.ink][c]}
            />
          );
        }),
      )}
    </Mark>
  );
};

// One profile, three families of routes.
const Pathways = () => (
  <Mark label="A single path branching into federal, Québec and provincial routes">
    <path d="M8 48H90" stroke={C.ink} strokeWidth="3" strokeLinecap="round" fill="none" />
    <path
      d="M90 48C130 48 130 16 170 16H286"
      stroke={C.back}
      strokeWidth="3"
      strokeLinecap="round"
      fill="none"
    />
    <path d="M90 48H286" stroke={C.gold} strokeWidth="3" strokeLinecap="round" fill="none" />
    <path
      d="M90 48C130 48 130 80 170 80H240"
      stroke={C.hill}
      strokeWidth="3"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M200 16C220 16 220 32 240 32H286"
      stroke={C.back}
      strokeWidth="2"
      strokeLinecap="round"
      fill="none"
    />
    <circle cx="8" cy="48" r="7" fill={C.ink} />
    {[
      [286, 16, C.back],
      [286, 32, C.back],
      [240, 80, C.hill],
    ].map(([x, y, f]) => (
      <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill={f} />
    ))}
    <circle className="lit" cx="286" cy="48" r="7" fill={C.gold} />
    {[150, 196, 242].map(x => (
      <rect key={x} x={x - 3} y="44" width="6" height="8" fill={C.cream} />
    ))}
  </Mark>
);

// The cover, in miniature.
const Site = () => (
  <Svg
    viewBox="560 395 880 281"
    className="mini"
    role="img"
    aria-label="The website's cover drawing of Montréal, in miniature"
    dangerouslySetInnerHTML={{
      __html: coverScene()
        .replace(/cvsky/g, 'cvsky-mini')
        .replace(/cvriver/g, 'cvriver-mini'),
    }}
  />
);

// Papers as places on a map, joined by who cites whom.
const Atlas = () => {
  const nodes = [
    [30, 60, 7],
    [78, 26, 5],
    [96, 70, 9],
    [150, 40, 12],
    [150, 84, 4],
    [206, 22, 6],
    [214, 66, 8],
    [262, 44, 5],
    [280, 78, 4],
  ];
  const links = [
    [0, 2],
    [1, 3],
    [2, 3],
    [3, 5],
    [3, 6],
    [4, 2],
    [6, 7],
    [6, 8],
    [5, 7],
    [0, 1],
  ];
  return (
    <Mark label="A network of papers joined by citations, one of them highlighted">
      {links.map(([a, b]) => {
        const [x1, y1] = nodes[a];
        const [x2, y2] = nodes[b];
        return (
          <path
            key={`${a}-${b}`}
            d={`M${x1} ${y1}Q${(x1 + x2) / 2} ${(y1 + y2) / 2 - 14} ${x2} ${y2}`}
            fill="none"
            stroke={C.hill}
            strokeWidth="1.4"
          />
        );
      })}
      {nodes.map(([x, y, r], i) => (
        <circle
          key={i}
          className={i === 3 ? 'lit' : undefined}
          cx={x}
          cy={y}
          r={r}
          fill={i === 3 ? C.gold : i % 3 === 0 ? C.ink : C.back}
        />
      ))}
    </Mark>
  );
};

// Cohorts moving through age and time.
const Cohorts = () => (
  <Mark label="Diagonal bands of cohorts crossing a grid of age against year">
    <clipPath id="pm-coh">
      <rect x="8" y="8" width="284" height="80" />
    </clipPath>
    <g clipPath="url(#pm-coh)">
      {Array.from({ length: 11 }, (_, i) => (
        <path
          key={i}
          d={`M${-70 + i * 36} 88L${10 + i * 36} 8`}
          stroke={i === 5 ? C.gold : [C.haze, C.hill, C.back][i % 3]}
          strokeWidth={i === 5 ? 12 : 9}
          className={i === 5 ? 'lit' : undefined}
        />
      ))}
    </g>
    {[8, 34.7, 61.3, 88].map(y => (
      <path key={y} d={`M8 ${y}H292`} stroke={C.cream} strokeWidth="1.5" />
    ))}
    <path d="M8 88H292M8 8V88" stroke={C.ink} strokeWidth="1.5" fill="none" />
  </Mark>
);

// Payments along a line of time, and what they grow to.
const CashFlow = () => (
  <Mark label="Equal payments along a time line with an accumulating curve above them">
    <path d="M8 76H292" stroke={C.ink} strokeWidth="1.5" />
    {Array.from({ length: 9 }, (_, i) => (
      <g key={i}>
        <rect
          x={22 + i * 31}
          y={i === 0 ? 76 : 58}
          width="10"
          height={i === 0 ? 14 : 18}
          fill={i === 0 ? C.vermilion : C.back}
        />
        <path d={`M${27 + i * 31} 76v5`} stroke={C.ink} strokeWidth="1" />
      </g>
    ))}
    <path
      d="M27 54C110 50 200 36 275 8"
      fill="none"
      stroke={C.gold}
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <circle className="lit" cx="275" cy="8" r="5" fill={C.gold} />
  </Mark>
);

// A call and a put, meeting at the strike.
const Payoff = () => (
  <Mark label="Payoff lines of a call and a put meeting at the strike price">
    <path d="M8 62H292" stroke={C.haze} strokeWidth="1" />
    <path d="M150 6V90" stroke={C.ink} strokeWidth="1" strokeDasharray="3 4" />
    <path
      d="M8 62H150L250 10"
      fill="none"
      stroke={C.ink}
      strokeWidth="2.6"
      strokeLinejoin="round"
      strokeLinecap="round"
    />
    <path
      d="M50 10L150 62H292"
      fill="none"
      stroke={C.hill}
      strokeWidth="2.6"
      strokeLinejoin="round"
      strokeLinecap="round"
    />
    <circle className="lit" cx="150" cy="62" r="6" fill={C.gold} />
  </Mark>
);

// A question, the page it is answered from, and the one section it cites.
const Cited = () => (
  <Mark label="A question answered from a stack of documents, with the cited section highlighted">
    <path
      d="M8 26a8 8 0 0 1 8-8h52a8 8 0 0 1 8 8v26a8 8 0 0 1-8 8H34l-12 12V60h-6a8 8 0 0 1-8-8Z"
      fill={C.ink}
    />
    <path d="M20 32h44M20 42h30" stroke={C.cream} strokeWidth="3" strokeLinecap="round" />
    <rect x="118" y="6" width="74" height="84" fill={C.haze} />
    <rect x="108" y="12" width="74" height="84" fill="#fffaf0" />
    {[24, 34, 44, 64, 74, 84].map(y => (
      <path
        key={y}
        d={`M118 ${y}h${y === 44 || y === 84 ? 36 : 54}`}
        stroke={C.hill}
        strokeWidth="3"
        strokeLinecap="round"
      />
    ))}
    <rect className="lit" x="114" y="49" width="62" height="10" rx="2" fill={C.gold} />
    <path d="M76 39H104M182 54H214" stroke={C.ink} strokeWidth="1.4" fill="none" />
    <path
      d="M222 34h62M222 46h70M222 58h40"
      stroke={C.back}
      strokeWidth="3"
      strokeLinecap="round"
    />
    <rect x="268" y="53" width="10" height="10" rx="2" fill={C.gold} />
    <path d="M222 80h30" stroke={C.vermilion} strokeWidth="3" strokeLinecap="round" />
    <path
      d="M258 80h34"
      stroke={C.haze}
      strokeWidth="3"
      strokeLinecap="round"
      strokeDasharray="1 7"
    />
  </Mark>
);

// Two waves, counted by the week.
const Waves = () => {
  const h = [4, 7, 14, 30, 58, 72, 50, 28, 14, 8, 6, 8, 12, 20, 30, 36, 32, 24, 16, 10, 6, 4];
  return (
    <Mark label="Weekly counts forming two epidemic waves">
      {h.map((v, i) => (
        <rect
          key={i}
          x={10 + i * 13}
          y={86 - v}
          width="9"
          height={v}
          fill={i < 10 ? C.back : C.hill}
        />
      ))}
      <path d="M8 86H292" stroke={C.ink} strokeWidth="1.5" />
      <circle className="lit" cx="79.5" cy="8" r="4" fill={C.gold} />
    </Mark>
  );
};

const MARKS = [
  ['SDG 4 Indicator Assistant', Cited],
  ['Self-Consistency', Stopping],
  ['NumPyro', Checkpoint],
  ['JobVeyra', Funnel],
  ['IMMCA', Pathways],
  ['This Website', Site],
  ['HosiCite', Atlas],
  ['Bayesian Cohort', Cohorts],
  ['FM Notebook', CashFlow],
  ['Derivatives', Payoff],
  ['Epidemiology', Waves],
];

const ProjectMark = ({ title }) => {
  const hit = MARKS.find(([k]) => (title || '').startsWith(k));
  if (!hit) return null;
  const Art = hit[1];
  return <Art />;
};

ProjectMark.propTypes = { title: PropTypes.string };

export default ProjectMark;
