/**
 * Bespoke inline SVG cover art plates for each game.
 * Rendered whenever a project does not yet specify a `coverImage` screenshot.
 */
window.GAME_ART = {
  "hollow-host": () => `
    <svg viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hollow Host stylized cavern artwork">
      <defs>
        <linearGradient id="hh-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0D141A"/>
          <stop offset="65%" stop-color="#17242E"/>
          <stop offset="100%" stop-color="#22303B"/>
        </linearGradient>
        <radialGradient id="hh-glow" cx="50%" cy="62%" r="48%">
          <stop offset="0%" stop-color="#E8A838" stop-opacity="0.28"/>
          <stop offset="60%" stop-color="#56B4D3" stop-opacity="0.08"/>
          <stop offset="100%" stop-color="#0D141A" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="hh-beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#56B4D3" stop-opacity="0.16"/>
          <stop offset="100%" stop-color="#56B4D3" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#hh-sky)"/>
      <!-- Atmospheric light shafts -->
      <polygon points="150,0 245,0 320,420 110,420" fill="url(#hh-beam)"/>
      <polygon points="520,0 605,0 690,420 470,420" fill="url(#hh-beam)" opacity="0.65"/>
      <!-- Cavern background arches -->
      <path d="M0 0 H800 V190 C720 110 640 85 560 120 C510 50 430 40 370 95 C295 30 180 55 110 140 C65 115 25 135 0 165 Z" fill="#090F14"/>
      <path d="M0 315 L95 280 L175 310 L265 255 L345 305 L465 270 L560 300 L665 250 L800 295 V500 H0 Z" fill="#101920"/>
      <ellipse cx="400" cy="335" rx="330" ry="175" fill="url(#hh-glow)"/>

      <!-- Three Host Totem Silhouettes in the background -->
      <!-- Host 1: The Ran (agile blade runner) -->
      <g transform="translate(215, 222)" opacity="0.9">
        <circle cx="0" cy="-22" r="10" fill="#2A404F" stroke="#56B4D3" stroke-width="1.5"/>
        <path d="M-8 -8 L12 -4 L28 18 L6 16 L-12 52 L-24 46 L-6 14 L-26 24 L-32 14 Z" fill="#1E303C"/>
        <path d="M10 2 L54 -22 L52 -15 L14 9 Z" fill="#56B4D3" opacity="0.85"/>
        <circle cx="3" cy="-23" r="2.2" fill="#9EE0F5"/>
      </g>

      <!-- Host 2: The Giant (heavy brute) -->
      <g transform="translate(405, 190)" opacity="0.92">
        <path d="M-46 18 L-28 -24 L28 -24 L48 18 L38 78 L14 78 L12 42 L-12 42 L-14 78 L-38 78 Z" fill="#1A2832"/>
        <path d="M-22 -24 L-16 -46 L16 -46 L22 -24 Z" fill="#253946" stroke="#E8A838" stroke-width="1.5" stroke-opacity="0.7"/>
        <rect x="-11" y="-37" width="8" height="3.5" fill="#E8A838"/>
        <rect x="3" y="-37" width="8" height="3.5" fill="#E8A838"/>
        <rect x="-64" y="8" width="18" height="58" rx="4" fill="#223542"/>
        <rect x="46" y="8" width="18" height="58" rx="4" fill="#223542"/>
      </g>

      <!-- Host 3: The Javelin (ranged spearman) -->
      <g transform="translate(592, 224)" opacity="0.9">
        <path d="M0 -34 L12 -14 L-12 -14 Z" fill="#2A404F" stroke="#56B4D3" stroke-width="1.2"/>
        <path d="M-12 -12 L10 -12 L16 54 L-14 54 Z" fill="#1D2E3A"/>
        <line x1="-42" y1="30" x2="54" y2="-40" stroke="#E8A838" stroke-width="3"/>
        <polygon points="62,-46 48,-43 55,-32" fill="#E8A838"/>
        <circle cx="-2" cy="-21" r="2.2" fill="#9EE0F5"/>
      </g>

      <!-- Possession link arcs -->
      <path d="M400 385 Q295 340 218 265" fill="none" stroke="#56B4D3" stroke-width="1.5" stroke-dasharray="5 6" opacity="0.55"/>
      <path d="M400 385 Q405 320 405 268" fill="none" stroke="#E8A838" stroke-width="1.5" stroke-dasharray="5 6" opacity="0.6"/>
      <path d="M400 385 Q515 335 588 268" fill="none" stroke="#56B4D3" stroke-width="1.5" stroke-dasharray="5 6" opacity="0.55"/>

      <!-- Main stone arena floor -->
      <path d="M0 405 H160 L195 392 H610 L645 405 H800 V500 H0 Z" fill="#0A1015"/>
      <line x1="160" y1="405" x2="645" y2="405" stroke="#395060" stroke-width="2"/>
      <rect x="235" y="422" width="110" height="12" fill="#15212A"/>
      <rect x="440" y="422" width="140" height="12" fill="#15212A"/>
      <rect x="70" y="445" width="90" height="10" fill="#15212A"/>
      <rect x="640" y="442" width="100" height="10" fill="#15212A"/>

      <!-- Stepped side platforms -->
      <rect x="52" y="318" width="118" height="16" rx="2" fill="#1B2A35" stroke="#395060" stroke-width="1.5"/>
      <rect x="630" y="318" width="118" height="16" rx="2" fill="#1B2A35" stroke="#395060" stroke-width="1.5"/>

      <!-- The Hollow Spirit (center foreground) -->
      <g transform="translate(400, 368)">
        <ellipse cx="0" cy="24" rx="28" ry="6" fill="#000" opacity="0.55"/>
        <path d="M-18 22 C-24 6 -22 -24 0 -30 C22 -24 24 6 18 22 C12 16 6 24 0 18 C-6 24 -12 16 -18 22 Z" fill="#080C10" stroke="#EDF1F3" stroke-width="1.6"/>
        <ellipse cx="-6" cy="-10" rx="3.4" ry="4.6" fill="#EDF1F3"/>
        <ellipse cx="6" cy="-10" rx="3.4" ry="4.6" fill="#EDF1F3"/>
        <circle cx="-26" cy="-22" r="2.2" fill="#E8A838" opacity="0.8"/>
        <circle cx="28" cy="-8" r="1.8" fill="#56B4D3" opacity="0.8"/>
        <circle cx="18" cy="-34" r="1.6" fill="#E8A838" opacity="0.7"/>
      </g>

      <!-- Subtle floating embers -->
      <circle cx="132" cy="180" r="2" fill="#E8A838" opacity="0.65"/>
      <circle cx="315" cy="138" r="1.8" fill="#56B4D3" opacity="0.6"/>
      <circle cx="496" cy="150" r="2.1" fill="#E8A838" opacity="0.5"/>
      <circle cx="688" cy="204" r="1.7" fill="#56B4D3" opacity="0.55"/>
    </svg>
  `,

  "welcome-to-sbu": () => `
    <svg viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" role="img" aria-label="Welcome to SBU top-down pixel art campus artwork">
      <!-- Grass ground -->
      <rect width="800" height="500" fill="#1F3B36"/>
      <!-- Subtle pixel lawn patches -->
      <rect x="40" y="60" width="24" height="24" fill="#254640"/>
      <rect x="120" y="390" width="32" height="24" fill="#254640"/>
      <rect x="650" y="80" width="28" height="28" fill="#254640"/>
      <rect x="600" y="380" width="40" height="24" fill="#254640"/>
      <rect x="260" y="400" width="24" height="24" fill="#254640"/>
      <rect x="520" y="60" width="24" height="24" fill="#254640"/>

      <!-- Main stone walkways -->
      <rect x="0" y="212" width="800" height="76" fill="#3B4D59"/>
      <rect x="348" y="0" width="104" height="500" fill="#3B4D59"/>
      <rect x="280" y="156" width="240" height="188" fill="#465A68"/>
      <!-- Walkway tile border highlights -->
      <rect x="0" y="206" width="800" height="6" fill="#5A7282"/>
      <rect x="0" y="288" width="800" height="6" fill="#2B3942"/>
      <rect x="342" y="0" width="6" height="500" fill="#5A7282"/>
      <rect x="452" y="0" width="6" height="500" fill="#2B3942"/>
      <!-- Tile speckles -->
      <rect x="60" y="232" width="20" height="12" fill="#4A5F6E"/>
      <rect x="150" y="256" width="20" height="12" fill="#4A5F6E"/>
      <rect x="610" y="232" width="24" height="12" fill="#4A5F6E"/>
      <rect x="700" y="252" width="20" height="12" fill="#4A5F6E"/>

      <!-- Top Campus Hall Roof (top-down pixel architecture) -->
      <rect x="210" y="16" width="380" height="96" fill="#263440"/>
      <rect x="210" y="16" width="380" height="20" fill="#3A5061"/>
      <rect x="210" y="96" width="380" height="22" fill="#18222B"/>
      <rect x="364" y="96" width="72" height="28" fill="#E8A838"/>
      <rect x="374" y="102" width="52" height="22" fill="#141E26"/>
      <!-- Roof windows -->
      <rect x="238" y="54" width="24" height="20" fill="#56B4D3"/>
      <rect x="282" y="54" width="24" height="20" fill="#56B4D3"/>
      <rect x="494" y="54" width="24" height="20" fill="#56B4D3"/>
      <rect x="538" y="54" width="24" height="20" fill="#56B4D3"/>

      <!-- Central Pixel Fountain -->
      <rect x="344" y="198" width="112" height="104" fill="#2B3942"/>
      <rect x="352" y="206" width="96" height="88" fill="#6F8999"/>
      <rect x="362" y="216" width="76" height="68" fill="#2D7F9E"/>
      <rect x="370" y="224" width="60" height="52" fill="#439FBE"/>
      <rect x="388" y="238" width="24" height="24" fill="#A6E4F7"/>
      <rect x="394" y="244" width="12" height="12" fill="#EDF1F3"/>
      <!-- Water shimmer pixels -->
      <rect x="374" y="232" width="8" height="4" fill="#C7F1FC"/>
      <rect x="418" y="264" width="10" height="4" fill="#C7F1FC"/>

      <!-- Pixel Autumn & Pine Trees -->
      <g>
        <!-- Left top tree (autumn amber) -->
        <rect x="76" y="138" width="84" height="16" fill="#162825"/>
        <rect x="86" y="64" width="64" height="64" fill="#C47F2A"/>
        <rect x="74" y="76" width="88" height="40" fill="#D99834"/>
        <rect x="94" y="54" width="48" height="24" fill="#E8B24C"/>
        <rect x="110" y="124" width="16" height="20" fill="#5B4030"/>
      </g>
      <g>
        <!-- Right top tree (pine teal) -->
        <rect x="640" y="142" width="84" height="16" fill="#162825"/>
        <rect x="650" y="68" width="64" height="64" fill="#285C4F"/>
        <rect x="638" y="80" width="88" height="40" fill="#327361"/>
        <rect x="658" y="58" width="48" height="24" fill="#438F7A"/>
        <rect x="674" y="128" width="16" height="20" fill="#5B4030"/>
      </g>
      <g>
        <!-- Bottom left tree (pine) -->
        <rect x="108" y="422" width="76" height="14" fill="#162825"/>
        <rect x="118" y="352" width="56" height="58" fill="#285C4F"/>
        <rect x="106" y="366" width="80" height="32" fill="#327361"/>
        <rect x="128" y="340" width="36" height="20" fill="#438F7A"/>
        <rect x="138" y="408" width="16" height="18" fill="#5B4030"/>
      </g>
      <g>
        <!-- Bottom right tree (autumn amber) -->
        <rect x="616" y="420" width="80" height="14" fill="#162825"/>
        <rect x="626" y="352" width="60" height="58" fill="#B86B2F"/>
        <rect x="614" y="364" width="84" height="34" fill="#D4843B"/>
        <rect x="636" y="340" width="40" height="20" fill="#E8A838"/>
        <rect x="648" y="408" width="16" height="18" fill="#5B4030"/>
      </g>

      <!-- Pixel character sprites (new students entering) -->
      <g transform="translate(216, 232)">
        <rect x="0" y="24" width="20" height="8" fill="#222F38"/>
        <rect x="2" y="8" width="16" height="18" fill="#E8A838"/>
        <rect x="4" y="-6" width="12" height="14" fill="#F0C7A8"/>
        <rect x="2" y="-10" width="16" height="6" fill="#202830"/>
      </g>
      <g transform="translate(556, 238)">
        <rect x="0" y="24" width="20" height="8" fill="#222F38"/>
        <rect x="2" y="8" width="16" height="18" fill="#56B4D3"/>
        <rect x="4" y="-6" width="12" height="14" fill="#E3B18C"/>
        <rect x="2" y="-10" width="16" height="6" fill="#3C2B22"/>
      </g>
      <g transform="translate(388, 372)">
        <rect x="0" y="24" width="24" height="8" fill="#222F38"/>
        <rect x="2" y="6" width="20" height="20" fill="#EDF1F3"/>
        <rect x="6" y="-8" width="12" height="14" fill="#F0C7A8"/>
        <rect x="4" y="-12" width="16" height="6" fill="#182028"/>
        <!-- Speech bubble pixel icon -->
        <rect x="22" y="-32" width="28" height="18" fill="#EDF1F3"/>
        <rect x="22" y="-14" width="6" height="6" fill="#EDF1F3"/>
        <rect x="27" y="-26" width="4" height="4" fill="#E8A838"/>
        <rect x="34" y="-26" width="4" height="4" fill="#56B4D3"/>
        <rect x="41" y="-26" width="4" height="4" fill="#E8A838"/>
      </g>
      <!-- Welcome banner sign -->
      <rect x="316" y="318" width="16" height="28" fill="#5B4030"/>
      <rect x="292" y="294" width="64" height="28" fill="#18222B"/>
      <rect x="296" y="298" width="56" height="20" fill="#E8A838"/>
      <rect x="304" y="305" width="40" height="6" fill="#18222B"/>
    </svg>
  `,

  "land-of-khavaran": () => `
    <svg viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Land of Khavaran lantern and acoustic dialogue artwork">
      <defs>
        <linearGradient id="lk-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#191B2C"/>
          <stop offset="55%" stop-color="#2D2433"/>
          <stop offset="100%" stop-color="#4A2E2E"/>
        </linearGradient>
        <radialGradient id="lk-light" cx="50%" cy="46%" r="44%">
          <stop offset="0%" stop-color="#F2B84F" stop-opacity="0.45"/>
          <stop offset="45%" stop-color="#D96B52" stop-opacity="0.18"/>
          <stop offset="100%" stop-color="#191B2C" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="800" height="500" fill="url(#lk-bg)"/>
      <!-- Dusk sun halo behind ridge -->
      <circle cx="400" cy="235" r="240" fill="url(#lk-light)"/>
      <!-- Expanding voice / persuasion wave arcs -->
      <circle cx="400" cy="235" r="88" fill="none" stroke="#E8A838" stroke-width="1.5" opacity="0.42"/>
      <circle cx="400" cy="235" r="132" fill="none" stroke="#E8A838" stroke-width="1.3" stroke-dasharray="10 8" opacity="0.3"/>
      <circle cx="400" cy="235" r="178" fill="none" stroke="#D96B52" stroke-width="1.2" opacity="0.24"/>

      <!-- Archway frame -->
      <path d="M0 0 H800 V500 H675 V260 C675 110 540 50 400 32 C260 50 125 110 125 260 V500 H0 Z" fill="#10131E" opacity="0.92"/>
      <path d="M125 500 V260 C125 110 260 50 400 32 C540 50 675 110 675 260 V500" fill="none" stroke="#6E493F" stroke-width="2" opacity="0.55"/>

      <!-- Layered desert mountains -->
      <path d="M0 375 L155 300 L290 348 L430 278 L585 340 L710 296 L800 330 V500 H0 Z" fill="#2A1D26"/>
      <path d="M0 412 L195 362 L355 405 L535 352 L695 398 L800 370 V500 H0 Z" fill="#16141F"/>

      <!-- Acoustic waveform / voice ribbon across horizon -->
      <path d="M180 235 L235 235 L250 218 L266 254 L282 204 L298 264 L314 224 L330 235 L470 235 L486 220 L502 252 L518 206 L534 260 L550 226 L566 235 L620 235"
            fill="none" stroke="#F2B84F" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" opacity="0.82"/>

      <!-- Hanging Lantern -->
      <line x1="400" y1="32" x2="400" y2="176" stroke="#8C6750" stroke-width="2.5"/>
      <g transform="translate(400, 232)">
        <path d="M-24 -52 L0 -66 L24 -52 Z" fill="#2B1D1B" stroke="#E8A838" stroke-width="1.5"/>
        <rect x="-26" y="-52" width="52" height="8" rx="2" fill="#3B2722"/>
        <polygon points="-22,-44 22,-44 28,28 -28,28" fill="#E8A838" opacity="0.22" stroke="#F2B84F" stroke-width="2"/>
        <!-- Glowing core flame -->
        <path d="M0 -24 C10 -8 12 6 0 18 C-12 6 -10 -8 0 -24 Z" fill="#FFF1C2"/>
        <path d="M0 -14 C6 -2 6 6 0 14 C-6 6 -6 -2 0 -14 Z" fill="#E8A838"/>
        <rect x="-32" y="28" width="64" height="8" rx="2" fill="#3B2722"/>
        <path d="M-22 36 L0 54 L22 36 Z" fill="#2B1D1B" stroke="#E8A838" stroke-width="1.2"/>
      </g>

      <!-- Branching dialogue choice markers at base -->
      <g transform="translate(400, 424)">
        <circle cx="0" cy="0" r="6" fill="#E8A838"/>
        <path d="M-6 0 L-88 26" stroke="#E8A838" stroke-width="1.5" opacity="0.65"/>
        <path d="M0 6 L0 36" stroke="#56B4D3" stroke-width="1.5" opacity="0.65"/>
        <path d="M6 0 L88 26" stroke="#D96B52" stroke-width="1.5" opacity="0.65"/>
        <circle cx="-94" cy="28" r="5" fill="#E8A838" opacity="0.85"/>
        <circle cx="0" cy="42" r="5" fill="#56B4D3" opacity="0.85"/>
        <circle cx="94" cy="28" r="5" fill="#D96B52" opacity="0.85"/>
      </g>
    </svg>
  `,

  "project-eclipse": () => `
    <svg viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Project Eclipse Planet Laminia co-op underground ruins artwork">
      <defs>
        <linearGradient id="pe-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0B161C"/>
          <stop offset="55%" stop-color="#132C33"/>
          <stop offset="100%" stop-color="#1E4448"/>
        </linearGradient>
        <radialGradient id="pe-artifact" cx="50%" cy="46%" r="36%">
          <stop offset="0%" stop-color="#E8A838" stop-opacity="0.5"/>
          <stop offset="50%" stop-color="#56B4D3" stop-opacity="0.2"/>
          <stop offset="100%" stop-color="#0B161C" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="pe-mist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#56B4D3" stop-opacity="0"/>
          <stop offset="100%" stop-color="#56B4D3" stop-opacity="0.26"/>
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#pe-bg)"/>
      <!-- Giant eclipsed planet visible through cavern fissure -->
      <circle cx="400" cy="118" r="105" fill="#1C3D47"/>
      <circle cx="400" cy="118" r="105" fill="none" stroke="#56B4D3" stroke-width="2" opacity="0.45"/>
      <circle cx="422" cy="110" r="88" fill="#0B161C"/>

      <!-- Ruins pillars -->
      <rect x="65" y="0" width="46" height="310" fill="#0D1920"/>
      <rect x="688" y="0" width="52" height="330" fill="#0D1920"/>
      <rect x="195" y="0" width="22" height="190" fill="#10212A"/>
      <rect x="575" y="0" width="26" height="205" fill="#10212A"/>

      <!-- Artifact glow -->
      <circle cx="400" cy="242" r="210" fill="url(#pe-artifact)"/>

      <!-- Toxic mist band near abyss -->
      <rect x="0" y="340" width="800" height="160" fill="url(#pe-mist)"/>

      <!-- Left & Right Mercenary Ledges -->
      <path d="M0 325 H265 L292 348 V500 H0 Z" fill="#0A1318"/>
      <line x1="0" y1="325" x2="265" y2="325" stroke="#56B4D3" stroke-width="2.5" opacity="0.7"/>
      <path d="M800 325 H535 L508 348 V500 H800 Z" fill="#0A1318"/>
      <line x1="535" y1="325" x2="800" y2="325" stroke="#E8A838" stroke-width="2.5" opacity="0.7"/>

      <!-- Central altar pedestal -->
      <rect x="350" y="368" width="100" height="132" fill="#0C171E"/>
      <rect x="334" y="352" width="132" height="18" fill="#192D36" stroke="#395060" stroke-width="1.5"/>

      <!-- Cooperating signal beams linking both mercenaries to the artifact -->
      <line x1="210" y1="276" x2="400" y2="242" stroke="#56B4D3" stroke-width="2" stroke-dasharray="6 5" opacity="0.75"/>
      <line x1="590" y1="276" x2="400" y2="242" stroke="#E8A838" stroke-width="2" stroke-dasharray="6 5" opacity="0.75"/>

      <!-- Mercenary 1 (Left, cerulean visor) -->
      <g transform="translate(198, 286)">
        <rect x="-12" y="-12" width="24" height="32" rx="4" fill="#1B2E3A" stroke="#56B4D3" stroke-width="1.5"/>
        <circle cx="0" cy="-24" r="10" fill="#14232C" stroke="#56B4D3" stroke-width="1.5"/>
        <rect x="2" y="-27" width="8" height="4" fill="#9EE0F5"/>
        <rect x="-10" y="20" width="7" height="18" fill="#14232C"/>
        <rect x="3" y="20" width="7" height="18" fill="#14232C"/>
        <rect x="-18" y="-8" width="6" height="22" rx="2" fill="#2A4452"/>
      </g>

      <!-- Mercenary 2 (Right, amber visor) -->
      <g transform="translate(602, 286)">
        <rect x="-12" y="-12" width="24" height="32" rx="4" fill="#2A2B26" stroke="#E8A838" stroke-width="1.5"/>
        <circle cx="0" cy="-24" r="10" fill="#1F2220" stroke="#E8A838" stroke-width="1.5"/>
        <rect x="-10" y="-27" width="8" height="4" fill="#F2B84F"/>
        <rect x="-10" y="20" width="7" height="18" fill="#1F2220"/>
        <rect x="3" y="20" width="7" height="18" fill="#1F2220"/>
        <rect x="12" y="-8" width="6" height="22" rx="2" fill="#3D382B"/>
      </g>

      <!-- Lost Artifact Crystal -->
      <g transform="translate(400, 242)">
        <polygon points="0,-46 28,0 0,46 -28,0" fill="#1D3E4A" stroke="#56B4D3" stroke-width="2"/>
        <polygon points="0,-30 16,0 0,30 -16,0" fill="#E8A838" opacity="0.9"/>
        <polygon points="0,-18 8,0 0,18 -8,0" fill="#FFF2CE"/>
        <circle cx="0" cy="0" r="56" fill="none" stroke="#E8A838" stroke-width="1" opacity="0.4"/>
      </g>

      <!-- Puzzle bridge nodes -->
      <rect x="304" y="346" width="18" height="8" fill="#56B4D3" opacity="0.8"/>
      <rect x="478" y="346" width="18" height="8" fill="#E8A838" opacity="0.8"/>
    </svg>
  `
};
