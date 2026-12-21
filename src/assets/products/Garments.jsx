import { useId } from 'react'

/* ---------- colour helpers ---------- */
const clamp = (n) => Math.max(0, Math.min(255, Math.round(n)))
const parse = (hex) => {
  const h = hex.replace('#', '')
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16))
}
/** amt -1..1 : negative mixes toward black, positive toward white */
export const shade = (hex, amt) => {
  const [r, g, b] = parse(hex)
  const t = amt < 0 ? 0 : 255
  const p = Math.abs(amt)
  const out = [r, g, b].map((c) => clamp(c + (t - c) * p))
  return `#${out.map((c) => c.toString(16).padStart(2, '0')).join('')}`
}
const luminance = (hex) => {
  const [r, g, b] = parse(hex)
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
}

const SILVER = '#C0C0C0'
const FONT = "Unbounded, 'Michroma', sans-serif"

/* ---------- shared bits ---------- */
function Logo({ x, y, w, size, ink, anchor = 'middle', opacity = 1 }) {
  return (
    <text
      x={x}
      y={y}
      fontFamily={FONT}
      fontWeight="500"
      fontSize={size}
      fill={ink}
      opacity={opacity}
      textAnchor={anchor}
      textLength={w}
      lengthAdjust="spacing"
    >
      REVO®
    </text>
  )
}

/** Silhouette path with soft lighting overlays */
function Piece({ d, fill, id, edge, strokeW = 1.4 }) {
  return (
    <g>
      <path d={d} fill={fill} />
      <path d={d} fill={`url(#${id}-h)`} />
      <path d={d} fill={`url(#${id}-v)`} />
      <path d={d} fill="none" stroke={edge} strokeWidth={strokeW} strokeLinejoin="round" />
    </g>
  )
}

function Defs({ id }) {
  return (
    <defs>
      <linearGradient id={`${id}-h`} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#000" stopOpacity=".42" />
        <stop offset=".2" stopColor="#000" stopOpacity=".08" />
        <stop offset=".42" stopColor="#fff" stopOpacity=".1" />
        <stop offset=".58" stopColor="#fff" stopOpacity=".03" />
        <stop offset=".82" stopColor="#000" stopOpacity=".1" />
        <stop offset="1" stopColor="#000" stopOpacity=".46" />
      </linearGradient>
      <linearGradient id={`${id}-v`} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity=".08" />
        <stop offset=".6" stopColor="#000" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity=".26" />
      </linearGradient>
      <radialGradient id={`${id}-spot`} cx=".5" cy=".36" r=".72">
        <stop offset="0" stopColor="#4a4a4a" />
        <stop offset=".45" stopColor="#242424" />
        <stop offset="1" stopColor="#080808" />
      </radialGradient>
      <radialGradient id={`${id}-floor`} cx=".5" cy=".5" r=".5">
        <stop offset="0" stopColor="#000" stopOpacity=".7" />
        <stop offset="1" stopColor="#000" stopOpacity="0" />
      </radialGradient>
      <filter id={`${id}-wash`} x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency=".035 .05" numOctaves="4" seed="7" />
        <feColorMatrix values="0 0 0 0 .78  0 0 0 0 .78  0 0 0 0 .78  1.9 0 0 0 -.82" />
      </filter>
      <filter id={`${id}-soft`} x="-10%" y="-10%" width="120%" height="120%">
        <feDropShadow dx="0" dy="14" stdDeviation="16" floodColor="#000" floodOpacity=".55" />
      </filter>
    </defs>
  )
}

function Zipper({ x1, y1, x2, y2, w = 5 }) {
  return (
    <g strokeLinecap="round">
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={SILVER} strokeWidth={w} />
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#242424" strokeWidth={w} strokeDasharray="1.6 3" opacity=".75" />
    </g>
  )
}

const ctx = (color) => {
  const dark = luminance(color) < 0.35
  const light = luminance(color) > 0.7
  return {
    fill: color,
    deep: shade(color, -0.45),
    rib: shade(color, dark ? 0.06 : -0.12),
    seam: shade(color, dark ? 0.22 : -0.38),
    edge: dark ? 'rgba(192,192,192,.32)' : 'rgba(0,0,0,.35)',
    ink: light ? '#080808' : SILVER,
  }
}

const seamProps = (c, dash) => ({
  fill: 'none',
  stroke: c.seam,
  strokeWidth: 1.4,
  strokeLinecap: 'round',
  strokeDasharray: dash ? '3.5 3.5' : undefined,
  opacity: 0.9,
})

/* ---------- T-SHIRT ---------- */
function Tee({ c, id, view, boxy }) {
  const t = boxy ? 12 : 0
  const front = view === 'front'
  const body =
    'M236 120 L150 148 L52 232 L98 318 L168 284 L168 640 L432 640 L432 284 L502 318 L548 232 L450 148 L364 120 Q300 ' +
    (front ? '176' : '140') +
    ' 236 120 Z'
  return (
    <g>
      <Piece d={body} fill={c.fill} id={id} edge={c.edge} />
      <path
        d={`M236 120 Q300 ${(front ? 184 : 150) + t} 364 120 L372 ${130 + t / 2} Q300 ${(front ? 212 : 168) + t * 2} 228 ${130 + t / 2} Z`}
        fill={c.rib}
        stroke={c.edge}
        strokeWidth="1"
      />
      <path d="M150 148 Q174 215 168 284" {...seamProps(c)} />
      <path d="M450 148 Q426 215 432 284" {...seamProps(c)} />
      <path d="M66 248 L108 306" {...seamProps(c, true)} />
      <path d="M534 248 L492 306" {...seamProps(c, true)} />
      <path d="M170 618 H430" {...seamProps(c, true)} />
      {boxy && front && (
        <g>
          <rect x="404" y="590" width="16" height="22" rx="2" fill={SILVER} stroke="#8a8a8a" strokeWidth="1" />
          <path d="M408 598 H416 M408 603 H416" stroke="#242424" strokeWidth="1.2" />
        </g>
      )}
      {front ? (
        <Logo x={388} y={206} w={58} size={13} ink={c.ink} />
      ) : (
        <>
          <Logo x={300} y={188} w={46} size={10} ink={c.ink} opacity=".8" />
          <Logo x={300} y={340} w={200} size={30} ink={c.ink} />
        </>
      )}
    </g>
  )
}

/* ---------- HOODIES ---------- */
const hoodShape = (front) =>
  front
    ? 'M214 140 Q192 40 300 26 Q408 40 386 140 Q300 184 214 140 Z'
    : 'M214 140 Q192 40 300 26 Q408 40 386 140 Q300 116 214 140 Z'

function Hoodie({ c, id, view, washed }) {
  const front = view === 'front'
  const body =
    'M222 134 L150 158 L96 192 L40 560 L112 582 L150 340 L150 650 L450 650 L450 340 L488 582 L560 560 L504 192 L450 158 L378 134 Z'
  return (
    <g>
      <Piece d={hoodShape(front)} fill={c.fill} id={id} edge={c.edge} />
      <Piece d={body} fill={c.fill} id={id} edge={c.edge} />
      {washed && (
        <>
          <clipPath id={`${id}-wclip`}>
            <path d={hoodShape(front)} />
            <path d={body} />
          </clipPath>
          <rect width="600" height="750" filter={`url(#${id}-wash)`} clipPath={`url(#${id}-wclip)`} opacity=".2" />
        </>
      )}
      {front ? (
        <>
          <path d="M238 134 Q230 72 300 62 Q370 72 362 134 Q300 170 238 134 Z" fill={c.deep} stroke={c.edge} strokeWidth="1" />
          <path d="M230 138 Q222 62 300 52 Q378 62 370 138" {...seamProps(c)} />
        </>
      ) : (
        <>
          <path d="M300 28 L300 124" {...seamProps(c)} />
          <path d="M222 134 Q300 112 378 134" {...seamProps(c)} />
        </>
      )}
      {/* ribs */}
      <path d="M150 626 H450 V650 H150 Z" fill={c.rib} stroke={c.edge} strokeWidth="1" />
      <path d="M42 534 L116 556 L112 582 L40 560 Z" fill={c.rib} stroke={c.edge} strokeWidth="1" />
      <path d="M558 534 L484 556 L488 582 L560 560 Z" fill={c.rib} stroke={c.edge} strokeWidth="1" />
      {/* seams */}
      <path d="M150 158 Q166 250 150 340" {...seamProps(c)} />
      <path d="M450 158 Q434 250 450 340" {...seamProps(c)} />
      {front ? (
        <>
          <path d="M178 470 L422 470 L452 626 L148 626 Z" {...seamProps(c)} />
          <path d="M188 476 L214 566" {...seamProps(c, true)} />
          <path d="M412 476 L386 566" {...seamProps(c, true)} />
          <g stroke={SILVER} strokeWidth="3" strokeLinecap="round">
            <path d="M274 160 L268 262" />
            <path d="M326 160 L332 268" />
          </g>
          <rect x="265" y="262" width="6" height="16" rx="2" fill={SILVER} />
          <rect x="329" y="268" width="6" height="16" rx="2" fill={SILVER} />
          <circle cx="274" cy="152" r="3.4" fill={SILVER} />
          <circle cx="326" cy="152" r="3.4" fill={SILVER} />
          <Logo x={392} y={236} w={58} size={13} ink={c.ink} />
        </>
      ) : (
        <>
          <path d="M150 196 Q300 236 450 196" {...seamProps(c, true)} />
          <Logo x={300} y={330} w={210} size={30} ink={c.ink} />
        </>
      )}
    </g>
  )
}

/* ---------- ZIP-UP HOODIE (technical) ---------- */
function ZipHoodie({ c, id, view }) {
  const front = view === 'front'
  const body =
    'M226 136 L168 158 L120 188 L72 560 L136 580 L166 332 L166 650 L434 650 L434 332 L464 580 L528 560 L480 188 L432 158 L374 136 Z'
  return (
    <g>
      <Piece d={hoodShape(front)} fill={c.fill} id={id} edge={c.edge} />
      <Piece d={body} fill={c.fill} id={id} edge={c.edge} />
      {front ? (
        <>
          <path d="M240 134 Q232 72 300 62 Q368 72 360 134 Q300 168 240 134 Z" fill={c.deep} stroke={c.edge} strokeWidth="1" />
          <path d="M230 138 Q222 62 300 52 Q378 62 370 138" {...seamProps(c)} />
        </>
      ) : (
        <>
          <path d="M300 28 L300 124" {...seamProps(c)} />
          <path d="M226 136 Q300 114 374 136" {...seamProps(c)} />
        </>
      )}
      {/* ribs */}
      <path d="M166 628 H434 V650 H166 Z" fill={c.rib} stroke={c.edge} strokeWidth="1" />
      <path d="M76 534 L140 554 L136 580 L72 560 Z" fill={c.rib} stroke={c.edge} strokeWidth="1" />
      <path d="M524 534 L460 554 L464 580 L528 560 Z" fill={c.rib} stroke={c.edge} strokeWidth="1" />
      {/* technical panelling */}
      <path d="M168 158 Q178 250 166 332" {...seamProps(c)} />
      <path d="M432 158 Q422 250 434 332" {...seamProps(c)} />
      <path d="M100 400 L152 418" {...seamProps(c, true)} />
      <path d="M500 400 L448 418" {...seamProps(c, true)} />
      <path d="M234 292 L234 626" {...seamProps(c, true)} />
      <path d="M366 292 L366 626" {...seamProps(c, true)} />
      {front ? (
        <>
          <path d="M170 262 Q300 292 430 262" {...seamProps(c)} />
          <path d="M170 270 Q300 300 430 270" {...seamProps(c, true)} />
          {/* centre zip */}
          <Zipper x1="300" y1="168" x2="300" y2="650" />
          <rect x="293" y="650" width="14" height="6" rx="1.5" fill={SILVER} />
          <g>
            <rect x="294" y="178" width="12" height="22" rx="3" fill={SILVER} />
            <rect x="296" y="200" width="8" height="26" rx="2.5" fill={SILVER} />
            <rect x="298.2" y="206" width="3.6" height="14" rx="1.6" fill="#242424" opacity=".7" />
          </g>
          {/* zipped pockets */}
          <Zipper x1="198" y1="444" x2="222" y2="580" w={3.5} />
          <Zipper x1="402" y1="444" x2="378" y2="580" w={3.5} />
          <Logo x={404} y={238} w={50} size={11} ink={c.ink} />
        </>
      ) : (
        <>
          <path d="M170 210 Q300 250 430 210" {...seamProps(c)} />
          <path d="M300 250 L300 628" {...seamProps(c)} />
          <Logo x={300} y={340} w={190} size={28} ink={c.ink} />
          <Logo x={300} y={190} w={44} size={9} ink={c.ink} opacity=".75" />
        </>
      )}
    </g>
  )
}

/* ---------- CARGO PANTS ---------- */
function Cargo({ c, id, view }) {
  const front = view === 'front'
  const body = 'M186 100 L414 100 L432 262 L458 704 L324 704 L306 342 L294 342 L276 704 L142 704 L168 262 Z'
  const pocket = (x, flip) => {
    const d = flip ? -1 : 1
    const p = (px) => x + px * d
    return (
      <g>
        <path d={`M${p(0)} 400 L${p(78)} 400 L${p(80)} 528 L${p(-2)} 528 Z`} fill={c.fill} />
        <path d={`M${p(0)} 400 L${p(78)} 400 L${p(80)} 528 L${p(-2)} 528 Z`} fill="rgba(0,0,0,.14)" stroke={c.seam} strokeWidth="1.4" />
        <path d={`M${p(0)} 400 L${p(78)} 400 L${p(79)} 436 L${p(-1)} 436 Z`} fill={c.rib} stroke={c.seam} strokeWidth="1.4" />
        <circle cx={p(39)} cy="436" r="4.5" fill={SILVER} />
        <path d={`M${p(8)} 454 L${p(70)} 454`} {...seamProps(c, true)} />
      </g>
    )
  }
  return (
    <g>
      <Piece d={body} fill={c.fill} id={id} edge={c.edge} />
      {/* waistband */}
      <path d="M186 100 L414 100 L416 132 L184 132 Z" fill={c.rib} stroke={c.edge} strokeWidth="1" />
      {[212, 262, 338, 388].map((x) => (
        <rect key={x} x={x} y="98" width="9" height="38" rx="1.5" fill={c.rib} stroke={c.seam} strokeWidth="1" />
      ))}
      {front ? (
        <>
          <path d="M300 132 L300 252 Q300 262 288 262" {...seamProps(c)} />
          <Zipper x1="300" y1="136" x2="300" y2="236" w={3.5} />
          <circle cx="300" cy="143" r="5" fill={SILVER} />
          <path d="M190 132 Q236 164 236 224" {...seamProps(c)} />
          <path d="M410 132 Q364 164 364 224" {...seamProps(c)} />
          {pocket(160, false)}
          {pocket(441, true)}
          <path d="M146 678 H274" {...seamProps(c, true)} />
          <path d="M326 678 H454" {...seamProps(c, true)} />
          <Zipper x1="148" y1="640" x2="152" y2="704" w={3} />
          <Zipper x1="452" y1="640" x2="456" y2="704" w={3} />
          <Logo x={236} y={160} w={34} size={8} ink={c.ink} opacity=".9" />
        </>
      ) : (
        <>
          <path d="M300 132 L300 342" {...seamProps(c)} />
          <path d="M184 132 L300 184 L416 132" {...seamProps(c)} />
          {[196, 316].map((x) => (
            <g key={x}>
              <path d={`M${x} 236 L${x + 88} 236 L${x + 86} 320 L${x + 44} 334 L${x + 2} 320 Z`} fill="rgba(0,0,0,.14)" stroke={c.seam} strokeWidth="1.4" />
              <path d={`M${x} 236 L${x + 88} 236 L${x + 87} 258 L${x + 1} 258 Z`} fill={c.rib} stroke={c.seam} strokeWidth="1.4" />
            </g>
          ))}
          <Logo x={360} y={300} w={40} size={9} ink={c.ink} />
          <path d="M146 678 H274" {...seamProps(c, true)} />
          <path d="M326 678 H454" {...seamProps(c, true)} />
        </>
      )}
    </g>
  )
}


/* ---------- TRACKSUIT (nylon jacket + pants, white piping) ---------- */
const WHITE = '#FFFFFF'
function Tracksuit({ c, id, view }) {
  const front = view === 'front'
  const jacket =
    'M228 124 L170 142 L112 174 L62 540 L130 560 L162 320 L162 640 L438 640 L438 320 L470 560 L538 540 L488 174 L430 142 L372 124 Z'
  const pants = 'M186 100 L414 100 L432 262 L458 704 L324 704 L306 342 L294 342 L276 704 L142 704 L168 262 Z'
  const pipe = { fill: 'none', stroke: WHITE, strokeWidth: 5, strokeLinecap: 'round' }
  return (
    <g>
      {/* jacket */}
      <g transform="translate(102 6) scale(.66)">
        <Piece d={jacket} fill={c.fill} id={id} edge={c.edge} />
        <path d="M162 622 H438 V640 H162 Z" fill={c.rib} stroke={c.edge} strokeWidth="1" />
        <path d="M64 516 L132 536 L130 560 L62 540 Z" fill={c.rib} stroke={c.edge} strokeWidth="1" />
        <path d="M536 516 L468 536 L470 560 L538 540 Z" fill={c.rib} stroke={c.edge} strokeWidth="1" />
        <path d="M170 142 Q178 240 162 320" {...seamProps(c)} />
        <path d="M430 142 Q422 240 438 320" {...seamProps(c)} />
        {/* curved piping */}
        <path d="M122 190 L78 520" {...pipe} />
        <path d="M478 190 L522 520" {...pipe} />
        <path d="M172 214 Q214 340 168 500" {...pipe} />
        <path d="M428 214 Q386 340 432 500" {...pipe} />
        {/* stand-up collar */}
        <path d="M232 92 L368 92 L374 128 Q300 150 226 128 Z" fill={c.rib} stroke={c.edge} strokeWidth="1.2" />
        <path d="M232 92 Q300 108 368 92" fill="none" stroke={WHITE} strokeWidth="3" />
        {front ? (
          <>
            <Zipper x1="300" y1="140" x2="300" y2="640" />
            <rect x="293" y="104" width="14" height="22" rx="3" fill={SILVER} />
            <Logo x={392} y={236} w={50} size={11} ink={WHITE} />
            {/* toggle hem */}
            <path d="M196 640 L194 676 M404 640 L406 676" stroke={SILVER} strokeWidth="2.4" strokeLinecap="round" />
            <rect x="188" y="672" width="12" height="16" rx="3" fill={SILVER} />
            <rect x="400" y="672" width="12" height="16" rx="3" fill={SILVER} />
          </>
        ) : (
          <>
            <path d="M300 140 L300 622" {...seamProps(c)} />
            <Logo x={300} y={300} w={170} size={26} ink={WHITE} />
          </>
        )}
      </g>
      {/* pants */}
      <g transform="translate(156 396) scale(.48)">
        <Piece d={pants} fill={c.fill} id={id} edge={c.edge} />
        <path d="M186 100 L414 100 L416 132 L184 132 Z" fill={c.rib} stroke={c.edge} strokeWidth="1" />
        <path d="M176 134 Q172 420 150 686" {...pipe} strokeWidth="8" />
        <path d="M424 134 Q428 420 450 686" {...pipe} strokeWidth="8" />
        <path d="M144 680 L276 680 L276 704 L142 704 Z" fill={c.rib} stroke={c.edge} strokeWidth="1.4" />
        <path d="M324 680 L456 680 L458 704 L324 704 Z" fill={c.rib} stroke={c.edge} strokeWidth="1.4" />
        {front ? (
          <>
            <path d="M300 132 L300 250" {...seamProps(c)} />
            <path d="M284 130 Q282 190 270 236 M316 130 Q318 190 330 236" fill="none" stroke={WHITE} strokeWidth="5" strokeLinecap="round" />
            <circle cx="270" cy="240" r="6" fill={SILVER} />
            <circle cx="330" cy="240" r="6" fill={SILVER} />
          </>
        ) : (
          <path d="M300 132 L300 342" {...seamProps(c)} />
        )}
      </g>
    </g>
  )
}

/* ---------- SWEATPANTS ---------- */
function Sweatpants({ c, id, view }) {
  const front = view === 'front'
  const body = 'M184 100 L416 100 L436 270 L452 690 L330 690 L306 340 L294 340 L270 690 L148 690 L164 270 Z'
  return (
    <g>
      <Piece d={body} fill={c.fill} id={id} edge={c.edge} />
      <path d="M184 100 L416 100 L418 140 L182 140 Z" fill={c.rib} stroke={c.edge} strokeWidth="1" />
      <path d="M150 662 L270 662 L270 690 L148 690 Z" fill={c.rib} stroke={c.edge} strokeWidth="1.2" />
      <path d="M330 662 L450 662 L452 690 L330 690 Z" fill={c.rib} stroke={c.edge} strokeWidth="1.2" />
      {front ? (
        <>
          <path d="M300 140 L300 260" {...seamProps(c)} />
          <path d="M284 138 Q280 200 266 252 M316 138 Q320 200 334 252" fill="none" stroke={SILVER} strokeWidth="3" strokeLinecap="round" />
          <path d="M190 150 Q226 190 220 250" {...seamProps(c)} />
          <path d="M410 150 Q374 190 380 250" {...seamProps(c)} />
          <Logo x={226} y={176} w={34} size={8} ink={c.ink} opacity=".9" />
        </>
      ) : (
        <>
          <path d="M300 140 L300 340" {...seamProps(c)} />
          <path d="M210 230 H286 M314 230 H390" {...seamProps(c, true)} />
        </>
      )}
    </g>
  )
}

const BoxyTee = (p) => <Tee {...p} boxy />
const WashedHoodie = (p) => <Hoodie {...p} washed />
const MAP = { tees: Tee, 'tee-boxy': BoxyTee, hoodies: Hoodie, 'hoodie-washed': WashedHoodie, zip: ZipHoodie, bottoms: Cargo, tracksuit: Tracksuit, sweatpants: Sweatpants }

/**
 * Full studio render of a garment. `type` is one of tees | hoodies | zip | bottoms.
 * The garment fill always follows `color` (hex).
 */
export default function GarmentRender({ type, color = '#242424', view = 'front', title, bare = false }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const id = `g${uid}`
  const c = ctx(color)
  if (type === 'hoodie-washed') c.ink = WHITE
  const Comp = MAP[type] || Tee
  return (
    <svg
      viewBox="0 0 600 750"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title}
      preserveAspectRatio="xMidYMid slice"
      className="block h-full w-full"
    >
      <Defs id={id} />
      {!bare && <rect width="600" height="750" fill={`url(#${id}-spot)`} />}
      {!bare && <ellipse cx="300" cy="700" rx="230" ry="26" fill={`url(#${id}-floor)`} />}
      <g filter={`url(#${id}-soft)`}>
        <Comp c={c} id={id} view={view} />
      </g>
    </svg>
  )
}
