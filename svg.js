/* =========================================================
   Sad Spending Club — inline SVG illustration library.
   Every drawing should feel like the same wobbly hand made
   it at 11:47 PM. Not polished. Lovable.

   Usage in HTML:  <span data-svg="sadFace"></span>
   svg.js scans the page on load and injects the markup.
   ========================================================= */

const SVGS = {
  /* core brand mark: sad smiley with a single tear */
  sadFace: `
  <svg viewBox="0 0 120 120" role="img" aria-label="Sad smiley face">
    <circle cx="60" cy="60" r="48" fill="#F9D65C" stroke="#333" stroke-width="5"/>
    <circle cx="44" cy="50" r="5.5" fill="#333"/>
    <circle cx="76" cy="50" r="5.5" fill="#333"/>
    <path d="M42 82 Q60 68 78 82" fill="none" stroke="#333" stroke-width="5" stroke-linecap="round"/>
    <path d="M44 58 Q40 74 47 80 Q53 73 47 58 Z" fill="#65C7E8" stroke="#333" stroke-width="3" stroke-linejoin="round"/>
  </svg>`,

  /* crying shopping cart */
  cart: `
  <svg viewBox="0 0 120 120" role="img" aria-label="Crying shopping cart">
    <path d="M18 30 H34 L44 78 H92" fill="none" stroke="#333" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M37 44 H98 L90 70 H43 Z" fill="#FF7BA7" stroke="#333" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="50" cy="92" r="7" fill="#fff" stroke="#333" stroke-width="5"/>
    <circle cx="84" cy="92" r="7" fill="#fff" stroke="#333" stroke-width="5"/>
    <circle cx="55" cy="55" r="3" fill="#333"/>
    <circle cx="73" cy="55" r="3" fill="#333"/>
    <path d="M55 63 Q64 58 73 63" fill="none" stroke="#333" stroke-width="3" stroke-linecap="round"/>
    <path d="M55 60 Q52 68 57 71 Q61 67 57 60 Z" fill="#65C7E8" stroke="#333" stroke-width="2"/>
  </svg>`,

  /* smiling receipt */
  receipt: `
  <svg viewBox="0 0 120 120" role="img" aria-label="Smiling receipt">
    <path d="M36 18 H84 V100 L76 94 L68 100 L60 94 L52 100 L44 94 L36 100 Z" fill="#fff" stroke="#333" stroke-width="5" stroke-linejoin="round"/>
    <line x1="46" y1="36" x2="74" y2="36" stroke="#333" stroke-width="4" stroke-linecap="round"/>
    <line x1="46" y1="46" x2="74" y2="46" stroke="#79C96B" stroke-width="4" stroke-linecap="round"/>
    <circle cx="50" cy="62" r="3" fill="#333"/>
    <circle cx="70" cy="62" r="3" fill="#333"/>
    <path d="M49 70 Q60 80 71 70" fill="none" stroke="#333" stroke-width="4" stroke-linecap="round"/>
  </svg>`,

  /* t-shirt (with a single tear printed on it) */
  shirt: `
  <svg viewBox="0 0 120 120" role="img" aria-label="Emotional support t-shirt">
    <path d="M40 24 L30 34 L20 46 L32 58 L40 50 V96 H80 V50 L88 58 L100 46 L90 34 L80 24 Q60 38 40 24 Z"
          fill="#FF7BA7" stroke="#333" stroke-width="5" stroke-linejoin="round"/>
    <path d="M40 24 Q60 38 80 24" fill="none" stroke="#333" stroke-width="5" stroke-linecap="round"/>
    <circle cx="54" cy="66" r="3.4" fill="#fff"/>
    <circle cx="68" cy="66" r="3.4" fill="#fff"/>
    <path d="M53 74 Q61 68 69 74" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M53 70 Q50 78 55 81 Q59 77 55 70 Z" fill="#65C7E8" stroke="#fff" stroke-width="2"/>
  </svg>`,

  /* dog holding a dollar bill */
  dog: `
  <svg viewBox="0 0 120 120" role="img" aria-label="Dog holding a dollar bill">
    <ellipse cx="60" cy="62" rx="34" ry="30" fill="#FF9B42" stroke="#333" stroke-width="5"/>
    <path d="M30 44 Q20 38 24 58 Q30 60 34 52 Z" fill="#FF9B42" stroke="#333" stroke-width="5" stroke-linejoin="round"/>
    <path d="M90 44 Q100 38 96 58 Q90 60 86 52 Z" fill="#FF9B42" stroke="#333" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="50" cy="56" r="3.4" fill="#333"/>
    <circle cx="70" cy="56" r="3.4" fill="#333"/>
    <ellipse cx="60" cy="68" rx="6" ry="4.4" fill="#333"/>
    <rect x="40" y="74" width="40" height="18" rx="3" fill="#79C96B" stroke="#333" stroke-width="4"/>
    <text x="60" y="87" font-family="Patrick Hand, cursive" font-size="13" fill="#fff" text-anchor="middle">$1</text>
  </svg>`,

  /* turtle carrying a package */
  turtle: `
  <svg viewBox="0 0 120 120" role="img" aria-label="Turtle carrying a package">
    <ellipse cx="58" cy="78" rx="40" ry="20" fill="#79C96B" stroke="#333" stroke-width="5"/>
    <circle cx="96" cy="74" r="9" fill="#79C96B" stroke="#333" stroke-width="5"/>
    <circle cx="96" cy="73" r="1.8" fill="#333"/>
    <path d="M30 84 l-6 8 M44 88 l-3 9 M72 88 l3 9 M86 84 l6 8" stroke="#333" stroke-width="5" stroke-linecap="round"/>
    <rect x="42" y="40" width="34" height="30" rx="3" fill="#FF9B42" stroke="#333" stroke-width="5"/>
    <path d="M59 40 V70 M42 55 H76" stroke="#333" stroke-width="4"/>
  </svg>`,

  /* sad daisy with a droopy face */
  daisy: `
  <svg viewBox="0 0 120 120" role="img" aria-label="Sad daisy">
    <line x1="60" y1="66" x2="60" y2="108" stroke="#79C96B" stroke-width="6" stroke-linecap="round"/>
    <path d="M60 88 Q44 84 40 96" fill="none" stroke="#79C96B" stroke-width="6" stroke-linecap="round"/>
    <g fill="#FF7BA7" stroke="#333" stroke-width="4">
      <ellipse cx="60" cy="26" rx="9" ry="14"/>
      <ellipse cx="84" cy="38" rx="9" ry="14" transform="rotate(60 84 38)"/>
      <ellipse cx="84" cy="60" rx="9" ry="14" transform="rotate(120 84 60)"/>
      <ellipse cx="60" cy="72" rx="9" ry="14"/>
      <ellipse cx="36" cy="60" rx="9" ry="14" transform="rotate(60 36 60)"/>
      <ellipse cx="36" cy="38" rx="9" ry="14" transform="rotate(120 36 38)"/>
    </g>
    <circle cx="60" cy="49" r="15" fill="#F9D65C" stroke="#333" stroke-width="4"/>
    <circle cx="55" cy="47" r="2.2" fill="#333"/>
    <circle cx="65" cy="47" r="2.2" fill="#333"/>
    <path d="M54 56 Q60 51 66 56" fill="none" stroke="#333" stroke-width="3" stroke-linecap="round"/>
  </svg>`,

  /* teary blue heart */
  heart: `
  <svg viewBox="0 0 120 120" role="img" aria-label="Teary blue heart">
    <path d="M60 96 C20 68 26 36 46 36 C56 36 60 46 60 46 C60 46 64 36 74 36 C94 36 100 68 60 96 Z"
          fill="#65C7E8" stroke="#333" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="52" cy="56" r="3" fill="#333"/>
    <circle cx="68" cy="56" r="3" fill="#333"/>
    <path d="M52 66 Q60 62 68 66" fill="none" stroke="#333" stroke-width="3" stroke-linecap="round"/>
    <path d="M52 62 Q49 70 54 73 Q58 69 54 62 Z" fill="#fff" stroke="#333" stroke-width="2"/>
  </svg>`,

  /* anxious little star */
  star: `
  <svg viewBox="0 0 120 120" role="img" aria-label="Anxious little star">
    <path d="M60 16 L72 46 L104 48 L78 68 L88 100 L60 82 L32 100 L42 68 L16 48 L48 46 Z"
          fill="#F9D65C" stroke="#333" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="52" cy="58" r="3" fill="#333"/>
    <circle cx="68" cy="58" r="3" fill="#333"/>
    <path d="M52 70 Q60 64 68 70" fill="none" stroke="#333" stroke-width="3" stroke-linecap="round"/>
    <path d="M44 50 q4 -3 8 0 M68 50 q4 -3 8 0" fill="none" stroke="#333" stroke-width="2.5" stroke-linecap="round"/>
  </svg>`,

  /* happy garbage can */
  trash: `
  <svg viewBox="0 0 120 120" role="img" aria-label="Happy garbage can">
    <path d="M34 40 H86 L80 100 H40 Z" fill="#65C7E8" stroke="#333" stroke-width="5" stroke-linejoin="round"/>
    <rect x="28" y="30" width="64" height="12" rx="4" fill="#79C96B" stroke="#333" stroke-width="5"/>
    <rect x="52" y="20" width="16" height="10" rx="3" fill="#79C96B" stroke="#333" stroke-width="5"/>
    <line x1="50" y1="52" x2="48" y2="90" stroke="#333" stroke-width="3"/>
    <line x1="60" y1="52" x2="60" y2="90" stroke="#333" stroke-width="3"/>
    <line x1="70" y1="52" x2="72" y2="90" stroke="#333" stroke-width="3"/>
    <circle cx="51" cy="62" r="2.6" fill="#333"/>
    <circle cx="69" cy="62" r="2.6" fill="#333"/>
    <path d="M50 70 Q60 78 70 70" fill="none" stroke="#333" stroke-width="3" stroke-linecap="round"/>
  </svg>`,
};

function injectSVGs(root = document) {
  root.querySelectorAll('[data-svg]').forEach(el => {
    const key = el.getAttribute('data-svg');
    if (SVGS[key]) el.innerHTML = SVGS[key];
  });
}

document.addEventListener('DOMContentLoaded', () => injectSVGs());

// expose for other scripts (cart drawer builds markup dynamically)
window.SVGS = SVGS;
window.injectSVGs = injectSVGs;
