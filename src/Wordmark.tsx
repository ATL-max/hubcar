export function Wordmark({ className, tagline = false }: { className?: string; tagline?: boolean }) {
  return (
    <svg
      role="img"
      aria-label={tagline ? 'CarHub54, выкуп авто и запчасти' : 'CarHub54'}
      viewBox={tagline ? '147 114 2392 730' : '147 114 2392 688'}
      className={className}
      fillRule="evenodd"
    >
      <g fill="currentColor">
        <path d="M154 217l88-26C448 112 581 92 807 162c-150-31-293-34-424 2 7 12 21 20 44 25-31 0-60 4-87 10l123 63h-84c-20-40-46-59-89-59-37 0-65 16-82 46h-44z" />
        <path d="M644 176c176-6 425 32 486 85h-49c-52-39-228-74-437-85" />
      </g>
      <g fill="#fff">
        <path d="M265 226c43-16 79-1 96 30h-18c-14-25-38-35-78-30m155-20c122-13 244-16 395 7-102-5-263-3-347 7 15 15 44 28 70 34-60 0-94-13-118-48m470 20c42-16 86-2 105 30h-16c-16-26-42-35-89-30" />
        <path d="M507 337H311q-109 0-109 108v176q0 109 109 109c69 0 134-4 196-10v-77c-67 5-119 9-176 9q-32 0-32-32V448q0-32 32-32h176z" />
        <path d="M576 436c55-6 114-9 162-9q102 0 102 99v199h-85l-6-28c-24 18-58 33-103 33h-9q-88 0-88-89v-12q0-89 91-89h103v-10q0-33-33-33c-37 0-85 3-134 8zm167 165h-72q-25 0-25 23v4q0 24 24 24c31 0 53-6 73-14z" />
        <path d="M906 432h84l6 36c30-29 64-41 109-41h14v86h-37c-31 0-56 5-79 15v197h-97z" />
        {tagline && (
          <text x="197" y="820" textLength="920" lengthAdjust="spacingAndGlyphs"
            fontFamily="Inter, Arial, sans-serif" fontSize="90" fontWeight="430" letterSpacing="0">
            выкуп авто &bull; запчасти
          </text>
        )}
        <circle cx="2454" cy="287" r="74" fill="#090909" stroke="#fff" strokeWidth="8" />
        <path d="M2421 258h33v11h-24l-1 11c3-2 7-3 11-3 11 0 18 8 18 19 0 12-9 21-23 21-12 0-21-7-22-17h13c1 4 4 7 9 7 6 0 10-4 10-11 0-6-4-10-10-10-4 0-7 2-9 5l-10-2zm65 0h15v35h7v10h-7v13h-12v-13h-28v-10zm3 13-16 22h16z" />
      </g>
      <rect x="1172" y="279" width="1265" height="518" rx="110" fill="currentColor" />
      <g fill="#0a0a0a">
        <path d="M1318 344h96v99c28-7 59-11 98-11h16q87 0 87 90v204h-97V531q0-25-24-25h-12c-25 0-49 2-68 6v214h-96z" />
        <path d="M1663 437h96v194q0 24 25 24c31 0 58-5 79-15V437h96v289h-85l-6-28c-28 21-68 33-104 33h-13q-88 0-88-89z" />
        <path d="M2014 344h97v99c28-7 59-11 98-11h8q89 0 89 90v115q0 89-89 89h-203zm97 168v143h74q24 0 24-25v-99q0-25-24-25c-29 0-55 2-74 6z" />
      </g>
    </svg>
  );
}