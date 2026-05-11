export default function BotanicalSvg({ className = '' }) {
  return (
    <svg
      viewBox="0 0 500 580"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`botanical-svg w-full h-full ${className}`}
      aria-hidden="true"
    >
      {/* Main root stem */}
      <path
        className="botanical-path"
        d="M250 560 C250 560 248 520 245 490 C242 460 240 430 242 400 C244 370 250 350 250 340"
        stroke="#C4813A"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />

      {/* Left main root branch */}
      <path
        className="botanical-path"
        d="M245 490 C230 480 210 475 190 470 C170 465 145 468 120 460"
        stroke="#C4813A"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />

      {/* Right main root branch */}
      <path
        className="botanical-path"
        d="M242 460 C260 450 280 445 305 435 C325 425 350 420 375 415"
        stroke="#C4813A"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />

      {/* Left sub-root 1 */}
      <path
        className="botanical-path"
        d="M190 470 C178 485 165 495 148 510 C135 522 120 530 100 535"
        stroke="#8B6914"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Left sub-root 2 */}
      <path
        className="botanical-path"
        d="M160 466 C148 475 138 488 128 500 C118 512 108 520 95 528"
        stroke="#8B6914"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* Right sub-root 1 */}
      <path
        className="botanical-path"
        d="M305 435 C315 450 322 465 330 480 C338 495 344 508 350 525"
        stroke="#8B6914"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Right sub-root 2 */}
      <path
        className="botanical-path"
        d="M345 418 C358 430 368 445 376 460 C384 475 388 490 390 508"
        stroke="#8B6914"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* Tiny root hairs left */}
      <path className="botanical-path" d="M120 460 C108 468 100 478 92 490" stroke="#8B6914" strokeWidth="1" strokeLinecap="round" fill="none" />
      <path className="botanical-path" d="M135 464 C124 472 116 480 108 494" stroke="#8B6914" strokeWidth="1" strokeLinecap="round" fill="none" />
      <path className="botanical-path" d="M100 535 C90 542 82 550 72 555" stroke="#8B6914" strokeWidth="1" strokeLinecap="round" fill="none" />
      <path className="botanical-path" d="M95 528 C86 538 78 546 68 552" stroke="#8B6914" strokeWidth="1" strokeLinecap="round" fill="none" />

      {/* Tiny root hairs right */}
      <path className="botanical-path" d="M375 415 C386 420 398 428 408 438" stroke="#8B6914" strokeWidth="1" strokeLinecap="round" fill="none" />
      <path className="botanical-path" d="M350 525 C358 534 364 542 370 552" stroke="#8B6914" strokeWidth="1" strokeLinecap="round" fill="none" />
      <path className="botanical-path" d="M390 508 C398 516 404 524 410 534" stroke="#8B6914" strokeWidth="1" strokeLinecap="round" fill="none" />

      {/* Ground line / soil texture */}
      <path
        className="botanical-path"
        d="M60 450 C80 445 120 448 160 445 C200 442 240 440 280 440 C320 440 360 442 400 445 C430 447 455 450 475 452"
        stroke="#FAF7F0"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeDasharray="4 8"
        fill="none"
        opacity="0.4"
      />

      {/* Above ground: main stem */}
      <path
        className="botanical-path"
        d="M250 340 C250 320 252 295 250 270 C248 245 245 220 246 195 C247 170 250 150 250 120"
        stroke="#FAF7F0"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* Left stem branch 1 */}
      <path
        className="botanical-path"
        d="M248 280 C235 265 218 255 200 248 C182 241 162 238 145 232"
        stroke="#FAF7F0"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* Right stem branch 1 */}
      <path
        className="botanical-path"
        d="M249 240 C265 228 282 220 300 215 C318 210 338 208 358 205"
        stroke="#FAF7F0"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* Left stem branch 2 */}
      <path
        className="botanical-path"
        d="M247 195 C232 182 215 175 196 170 C177 165 158 164 140 160"
        stroke="#FAF7F0"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Right stem branch 2 */}
      <path
        className="botanical-path"
        d="M248 165 C265 155 282 148 302 144 C320 140 340 140 360 138"
        stroke="#FAF7F0"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Leaf left 1 - larger organic leaf */}
      <path
        className="botanical-path"
        d="M145 232 C130 218 118 200 115 182 C112 164 120 148 138 142 C148 138 160 140 168 148 C176 156 175 170 170 184 C165 198 155 212 145 232 Z"
        fill="#3d6b1e"
        opacity="0.8"
      />
      <path className="botanical-path" d="M145 232 C152 210 155 188 150 168 C146 150 140 142 145 232" stroke="#2D5016" strokeWidth="1" fill="none" opacity="0.5" />

      {/* Leaf right 1 */}
      <path
        className="botanical-path"
        d="M358 205 C374 192 385 175 384 158 C383 140 372 126 356 122 C344 118 332 122 326 132 C320 142 322 158 328 172 C334 186 345 196 358 205 Z"
        fill="#3d6b1e"
        opacity="0.8"
      />
      <path className="botanical-path" d="M358 205 C348 184 344 162 348 142 C352 124 360 118 358 205" stroke="#2D5016" strokeWidth="1" fill="none" opacity="0.5" />

      {/* Leaf left 2 - smaller */}
      <path
        className="botanical-path"
        d="M140 160 C126 148 116 132 116 116 C116 100 125 88 140 85 C152 82 162 88 166 100 C170 112 165 126 158 138 C151 150 145 156 140 160 Z"
        fill="#3d6b1e"
        opacity="0.7"
      />

      {/* Leaf right 2 - smaller */}
      <path
        className="botanical-path"
        d="M360 138 C375 126 384 110 382 94 C380 78 368 66 354 65 C342 64 332 72 330 86 C328 100 335 114 344 124 C352 134 356 136 360 138 Z"
        fill="#3d6b1e"
        opacity="0.7"
      />

      {/* Top flower/bud */}
      <circle className="botanical-path" cx="250" cy="112" r="18" fill="#C4813A" opacity="0.9" />
      <circle className="botanical-path" cx="250" cy="112" r="10" fill="#8B6914" opacity="0.8" />
      <circle className="botanical-path" cx="250" cy="112" r="5" fill="#FAF7F0" opacity="0.9" />

      {/* Small decorative dots/buds */}
      <circle className="botanical-path" cx="168" cy="148" r="6" fill="#C4813A" opacity="0.7" />
      <circle className="botanical-path" cx="326" cy="132" r="6" fill="#C4813A" opacity="0.7" />
      <circle className="botanical-path" cx="166" cy="100" r="4" fill="#8B6914" opacity="0.6" />
      <circle className="botanical-path" cx="330" cy="86" r="4" fill="#8B6914" opacity="0.6" />

      {/* Decorative small leaves scattered */}
      <ellipse className="botanical-path" cx="200" cy="248" rx="14" ry="8" fill="#3d6b1e" opacity="0.5" transform="rotate(-30 200 248)" />
      <ellipse className="botanical-path" cx="300" cy="215" rx="14" ry="8" fill="#3d6b1e" opacity="0.5" transform="rotate(25 300 215)" />

      {/* Soil particles */}
      <circle cx="88" cy="456" r="3" fill="#FAF7F0" opacity="0.2" />
      <circle cx="145" cy="448" r="2" fill="#FAF7F0" opacity="0.15" />
      <circle cx="310" cy="442" r="2.5" fill="#FAF7F0" opacity="0.2" />
      <circle cx="420" cy="450" r="3" fill="#FAF7F0" opacity="0.15" />
      <circle cx="185" cy="444" r="2" fill="#FAF7F0" opacity="0.1" />
      <circle cx="378" cy="446" r="2" fill="#FAF7F0" opacity="0.1" />
    </svg>
  )
}
