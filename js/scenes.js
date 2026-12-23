document.getElementById('journeyOverlay').innerHTML = `
<svg viewBox="0 0 900 480" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="jSkyGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#4fc3f7" /><stop offset="100%" stop-color="#b3e5fc" /></linearGradient>
    <linearGradient id="planeFuseGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff" /><stop offset="100%" stop-color="#cfd8dc" /></linearGradient>
    <linearGradient id="planeNoseGrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#ffffff" /><stop offset="100%" stop-color="#90a4ae" /></linearGradient>
    <linearGradient id="wingGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ef5350" /><stop offset="100%" stop-color="#b71c1c" /></linearGradient>
  </defs>
  <rect width="900" height="480" fill="url(#jSkyGrad)" />
  <g class="j-clouds-fly" fill="#ffffff" opacity="0.9">
    <g><ellipse cx="150" cy="90" rx="70" ry="26" /><ellipse cx="200" cy="80" rx="50" ry="20" /><ellipse cx="110" cy="100" rx="55" ry="18" /></g>
    <g><ellipse cx="520" cy="130" rx="80" ry="28" /><ellipse cx="590" cy="120" rx="55" ry="22" /><ellipse cx="470" cy="140" rx="60" ry="20" /></g>
    <g><ellipse cx="820" cy="70" rx="70" ry="24" /><ellipse cx="880" cy="62" rx="50" ry="20" /></g>
  </g>

  <!-- САМОЛЁТ -->
  <g id="jPlaneScene">
    <g class="j-plane" id="jPlane">
      <g class="j-plane-bob">
        <g class="j-contrail" fill="#ffffff">
          <rect x="-420" y="-10" width="200" height="8" rx="4" opacity="0.8" />
          <rect x="-400" y="8" width="180" height="6" rx="3" opacity="0.65" />
          <rect x="-430" y="0" width="160" height="5" rx="2.5" opacity="0.5" />
        </g>
        <polygon points="-200,-34 -130,-34 -175,-105 -220,-105" fill="#c62828" stroke="#8e0000" stroke-width="2" stroke-linejoin="round" />
        <circle cx="-190" cy="-70" r="10" fill="#ffffff" opacity="0.9" />
        <polygon points="-215,-10 -115,-10 -140,18 -230,18" fill="#c62828" stroke="#8e0000" stroke-width="1.5" stroke-linejoin="round" />
        <ellipse cx="0" cy="0" rx="195" ry="34" fill="url(#planeFuseGrad)" stroke="#90a4ae" stroke-width="2" />
        <path d="M-195 8 Q 0 18, 195 8 L 195 14 Q 0 24, -195 14 Z" fill="#c62828" opacity="0.85" />
        <path d="M 175,-24 Q 232,0 175,24 Z" fill="url(#planeNoseGrad)" stroke="#90a4ae" stroke-width="2" />
        <path d="M 132,-16 Q 168,-6 170,0 Q 168,6 132,16 Z" fill="#4fc3f7" opacity="0.9" />
        <g fill="#4fc3f7" stroke="#0288d1" stroke-width="1.4">
          <rect x="-160" y="-10" width="16" height="18" rx="4" /><rect x="-130" y="-10" width="16" height="18" rx="4" />
          <rect x="-100" y="-10" width="16" height="18" rx="4" /><rect x="-70" y="-10" width="16" height="18" rx="4" />
          <rect x="-40" y="-10" width="16" height="18" rx="4" /><rect x="-10" y="-10" width="16" height="18" rx="4" />
          <rect x="20" y="-10" width="16" height="18" rx="4" /><rect x="50" y="-10" width="16" height="18" rx="4" />
          <rect x="80" y="-10" width="16" height="18" rx="4" /><rect x="110" y="-10" width="16" height="18" rx="4" />
        </g>
        <text x="-100" y="16" font-size="12" font-weight="900" fill="#ffffff" letter-spacing="1.5">КЛИМОВСК AIR</text>
        <polygon points="-75,34 55,34 130,88 -140,88" fill="url(#wingGrad)" stroke="#8e0000" stroke-width="2" stroke-linejoin="round" />
        <g>
          <ellipse cx="-15" cy="58" rx="30" ry="15" fill="#37474f" stroke="#1c2529" stroke-width="2" /><ellipse cx="-15" cy="58" rx="14" ry="5" fill="#263238" />
          <ellipse cx="42" cy="58" rx="30" ry="15" fill="#37474f" stroke="#1c2529" stroke-width="2" /><ellipse cx="42" cy="58" rx="14" ry="5" fill="#263238" />
        </g>
      </g>
    </g>
    <text x="450" y="440" text-anchor="middle" font-size="28" font-weight="900" fill="#0d47a1" letter-spacing="1">✈ Летим в Климовск…</text>
  </g>

  <!-- ШКОЛА -->
  <g id="jSchoolScene" style="display:none;">
    <rect width="900" height="480" fill="url(#jSkyGrad)" />
    <circle cx="820" cy="70" r="34" fill="#ffca28" /><circle cx="820" cy="70" r="24" fill="#ffe082" opacity="0.7" />
    <g fill="#66bb6a"><circle cx="120" cy="370" r="55" /><circle cx="90" cy="390" r="40" fill="#4caf50" /><circle cx="155" cy="390" r="42" fill="#81c784" /><rect x="116" y="410" width="10" height="40" fill="#6d4c41" /></g>
    <g fill="#66bb6a"><circle cx="790" cy="360" r="60" /><circle cx="750" cy="385" r="42" fill="#4caf50" /><circle cx="830" cy="385" r="42" fill="#81c784" /><rect x="786" y="410" width="10" height="40" fill="#6d4c41" /></g>
    <rect y="400" width="900" height="80" fill="#8bc34a" />
    <rect y="398" width="900" height="4" fill="#689f38" />
    <rect x="250" y="150" width="400" height="250" fill="#efe1c0" stroke="#8d6e63" stroke-width="3" />
    <rect x="245" y="385" width="410" height="15" fill="#a1887f" stroke="#6d4c41" stroke-width="2" />
    <polygon points="225,150 450,65 675,150" fill="#c62828" stroke="#8e0000" stroke-width="3" stroke-linejoin="round" />
    <rect x="440" y="58" width="20" height="14" fill="#8e0000" rx="2" />
    <g>
      <g fill="#bbdefb" stroke="#5d4037" stroke-width="3">
        <rect x="275" y="170" width="58" height="58" /><rect x="355" y="170" width="58" height="58" />
        <rect x="487" y="170" width="58" height="58" /><rect x="567" y="170" width="58" height="58" />
      </g>
      <g stroke="#5d4037" stroke-width="2">
        <line x1="304" y1="170" x2="304" y2="228" /><line x1="275" y1="199" x2="333" y2="199" />
        <line x1="384" y1="170" x2="384" y2="228" /><line x1="355" y1="199" x2="413" y2="199" />
        <line x1="516" y1="170" x2="516" y2="228" /><line x1="487" y1="199" x2="545" y2="199" />
        <line x1="596" y1="170" x2="596" y2="228" /><line x1="567" y1="199" x2="625" y2="199" />
      </g>
    </g>
    <g>
      <g fill="#bbdefb" stroke="#5d4037" stroke-width="3">
        <rect x="275" y="290" width="58" height="58" /><rect x="567" y="290" width="58" height="58" />
      </g>
      <g stroke="#5d4037" stroke-width="2">
        <line x1="304" y1="290" x2="304" y2="348" /><line x1="275" y1="319" x2="333" y2="319" />
        <line x1="596" y1="290" x2="596" y2="348" /><line x1="567" y1="319" x2="625" y2="319" />
      </g>
    </g>
    <g><circle cx="450" cy="185" r="20" fill="#ffffff" stroke="#4e342e" stroke-width="3.5" /><line x1="450" y1="185" x2="450" y2="174" stroke="#1c2529" stroke-width="2.5" stroke-linecap="round" /><line x1="450" y1="185" x2="459" y2="191" stroke="#1c2529" stroke-width="2.2" stroke-linecap="round" /><circle cx="450" cy="185" r="2" fill="#1c2529" /></g>
    <rect x="385" y="222" width="130" height="30" rx="5" fill="#fff8e1" stroke="#8d6e63" stroke-width="2" />
    <text x="450" y="244" text-anchor="middle" font-size="22" font-weight="900" fill="#c62828" letter-spacing="2">ШКОЛА</text>
    <rect x="395" y="262" width="110" height="12" fill="#8d6e63" rx="3" />
    <rect x="405" y="274" width="90" height="111" fill="#6d4c41" stroke="#4e342e" stroke-width="3" />
    <rect x="411" y="280" width="38" height="105" fill="#5d4037" /><rect x="451" y="280" width="38" height="105" fill="#5d4037" />
    <rect x="413" y="283" width="34" height="34" fill="#bbdefb" opacity="0.8" /><rect x="453" y="283" width="34" height="34" fill="#bbdefb" opacity="0.8" />
    <circle cx="447" cy="340" r="3.5" fill="#ffd54f" /><circle cx="453" cy="340" r="3.5" fill="#ffd54f" />
    <rect x="390" y="385" width="120" height="8" fill="#bdbdbd" stroke="#757575" stroke-width="1" />
    <rect x="382" y="393" width="136" height="8" fill="#9e9e9e" stroke="#616161" stroke-width="1" />
    <rect x="374" y="401" width="152" height="8" fill="#8d8d8d" stroke="#424242" stroke-width="1" />
    <path d="M 380,409 Q 390,440 360,480 L 540,480 Q 510,440 520,409 Z" fill="#bcaaa4" opacity="0.85" />
    <rect x="715" y="255" width="5" height="155" fill="#9e9e9e" stroke="#616161" stroke-width="1" />
    <circle cx="717.5" cy="252" r="5" fill="#ffd54f" stroke="#c8a415" stroke-width="1" />
    <rect x="720" y="258" width="52" height="11" fill="#ffffff" stroke="#bdbdbd" stroke-width="1" />
    <rect x="720" y="269" width="52" height="11" fill="#1565c0" /><rect x="720" y="280" width="52" height="11" fill="#d32f2f" />
    <g fill="#4caf50" stroke="#2e7d32" stroke-width="1.5">
      <ellipse cx="270" cy="392" rx="34" ry="16" /><ellipse cx="295" cy="386" rx="22" ry="14" />
      <ellipse cx="630" cy="392" rx="34" ry="16" /><ellipse cx="605" cy="386" rx="22" ry="14" />
    </g>
    <g id="jVitya" class="j-vitya-walk">
      <g class="j-leg-a"><rect x="-16" y="0" width="13" height="26" fill="#1c1c1c" /><rect x="-18" y="26" width="17" height="6" rx="2" fill="#0d0d0d" /></g>
      <g class="j-leg-b"><rect x="3" y="0" width="13" height="26" fill="#1c1c1c" /><rect x="1" y="26" width="17" height="6" rx="2" fill="#0d0d0d" /></g>
      <rect x="-16" y="-32" width="32" height="34" rx="6" fill="#0288d1" />
      <path d="M-6 -30 L0 -22 L6 -30" fill="none" stroke="#01579b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="0" cy="-16" r="1.5" fill="#01579b" /><circle cx="0" cy="-9" r="1.5" fill="#01579b" /><circle cx="0" cy="-2" r="1.5" fill="#01579b" />
      <g class="j-arm-a"><rect x="-25" y="-30" width="10" height="26" rx="5" fill="#7a4a2a" /></g>
      <g class="j-arm-b"><rect x="15" y="-30" width="10" height="26" rx="5" fill="#7a4a2a" /></g>
      <circle cx="0" cy="-52" r="15" fill="#7a4a2a" /><circle cx="13" cy="-50" r="3" fill="#5d3520" />
      <path d="M-15 -62 Q -8 -78, 15 -74 Q 18 -62, 15 -54 Q 0 -66, -15 -62 Z" fill="#ffe95c" stroke="#f9a825" stroke-width="1.2" />
      <circle cx="-5" cy="-53" r="2.2" fill="#1c2529" /><circle cx="5" cy="-53" r="2.2" fill="#1c2529" />
      <path d="M-5 -46 Q 0 -41, 5 -46" fill="none" stroke="#3e1a1a" stroke-width="1.8" stroke-linecap="round" />
    </g>
    <text x="450" y="470" text-anchor="middle" font-size="20" font-weight="800" fill="#1c2529" opacity="0.9">Витя вернулся в школу полностью загорелым ☀️</text>
    <g id="goldaBubble" style="display:none;">
      <rect x="210" y="140" width="230" height="60" rx="16" fill="#ffffff" stroke="#ff3d00" stroke-width="3" />
      <polygon points="340,200 370,200 385,228" fill="#ffffff" stroke="#ff3d00" stroke-width="3" stroke-linejoin="round" />
      <line x1="342" y1="200" x2="368" y2="200" stroke="#ffffff" stroke-width="4" />
      <text x="325" y="177" text-anchor="middle" font-size="17" font-weight="900" fill="#d84315">ГОЛДА КОЧ ПАНТЕРА!</text>
    </g>
  </g>

  <!-- КОРИДОР -->
  <g id="jStairsScene" style="display:none;">
    <rect width="900" height="480" fill="#d7ccc8" />
    <rect y="330" width="900" height="150" fill="#8d6e63" /><rect y="330" width="900" height="12" fill="#6d4c41" /><rect y="380" width="900" height="100" fill="#a1887f" />
    <g stroke="#6d4c41" stroke-width="2"><line x1="0" y1="405" x2="900" y2="405" /><line x1="0" y1="430" x2="900" y2="430" /><line x1="0" y1="455" x2="900" y2="455" /></g>
    <rect x="410" y="70" width="120" height="60" rx="6" fill="#ffffff" stroke="#c62828" stroke-width="3" />
    <text x="470" y="106" text-anchor="middle" font-size="22" font-weight="900" fill="#c62828">2 ЭТАЖ</text>
    <g fill="#fff59d"><rect x="80" y="40" width="80" height="12" rx="4" /><rect x="290" y="40" width="80" height="12" rx="4" /><rect x="500" y="40" width="80" height="12" rx="4" /><rect x="710" y="40" width="80" height="12" rx="4" /></g>
    <g><rect x="120" y="180" width="100" height="200" fill="#6d4c41" stroke="#4e342e" stroke-width="3" /><rect x="130" y="190" width="80" height="180" fill="#5d4037" /><rect x="140" y="200" width="60" height="50" fill="#bbdefb" stroke="#4e342e" stroke-width="2" /><circle cx="205" cy="290" r="4" fill="#ffd54f" /><text x="170" y="172" text-anchor="middle" font-size="14" font-weight="800" fill="#3e2723">10 А</text></g>
    <g><rect x="370" y="180" width="100" height="200" fill="#455a64" stroke="#263238" stroke-width="3" /><rect x="380" y="190" width="80" height="180" fill="#37474f" /><rect x="385" y="200" width="70" height="28" rx="4" fill="#ffffff" stroke="#263238" stroke-width="2" /><text x="420" y="221" text-anchor="middle" font-size="14" font-weight="900" fill="#263238">ТУАЛЕТ</text><circle cx="450" cy="290" r="4" fill="#ffd54f" /></g>
    <g><rect x="620" y="180" width="100" height="200" fill="#6d4c41" stroke="#4e342e" stroke-width="3" /><rect x="630" y="190" width="80" height="180" fill="#5d4037" /><rect x="640" y="200" width="60" height="50" fill="#bbdefb" stroke="#4e342e" stroke-width="2" /><circle cx="705" cy="290" r="4" fill="#ffd54f" /><text x="670" y="172" text-anchor="middle" font-size="14" font-weight="800" fill="#3e2723">11 Б</text></g>
    <g id="jStairsVitya" class="j-corridor-vitya">
      <rect x="-14" y="0" width="11" height="26" fill="#1c1c1c" /><rect x="3" y="0" width="11" height="26" fill="#1c1c1c" />
      <rect x="-16" y="26" width="15" height="5" rx="2" fill="#0d0d0d" /><rect x="1" y="26" width="15" height="5" rx="2" fill="#0d0d0d" />
      <rect x="-14" y="-30" width="28" height="32" rx="6" fill="#0288d1" />
      <path d="M-6 -28 L0 -20 L6 -28" fill="none" stroke="#01579b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="0" cy="-14" r="1.3" fill="#01579b" /><circle cx="0" cy="-7" r="1.3" fill="#01579b" />
      <rect x="-22" y="-28" width="9" height="24" rx="4.5" fill="#7a4a2a" /><rect x="13" y="-28" width="9" height="24" rx="4.5" fill="#7a4a2a" />
      <circle cx="0" cy="-48" r="14" fill="#7a4a2a" />
      <path d="M-14 -57 Q -8 -72, 14 -68 Q 17 -58, 14 -50 Q 0 -62, -14 -57 Z" fill="#ffe95c" stroke="#f9a825" stroke-width="1" />
      <circle cx="-5" cy="-49" r="2" fill="#1c2529" /><circle cx="5" cy="-49" r="2" fill="#1c2529" />
      <path d="M-5 -42 Q 0 -38, 5 -42" fill="none" stroke="#3e1a1a" stroke-width="1.8" stroke-linecap="round" />
    </g>
    <text x="450" y="470" text-anchor="middle" font-size="18" font-weight="800" fill="#3e2723" opacity="0.9">Второй этаж. Витя идёт в туалет…</text>
  </g>

  <!-- ТУАЛЕТ -->
  <g id="jToiletScene" style="display:none;">
    <rect width="900" height="480" fill="#cfd8dc" />
    <g stroke="#90a4ae" stroke-width="1.5" opacity="0.8">
      <line x1="0" y1="60" x2="900" y2="60" /><line x1="0" y1="120" x2="900" y2="120" /><line x1="0" y1="180" x2="900" y2="180" />
      <line x1="0" y1="240" x2="900" y2="240" /><line x1="0" y1="300" x2="900" y2="300" /><line x1="0" y1="360" x2="900" y2="360" /><line x1="0" y1="420" x2="900" y2="420" />
      <line x1="60" y1="0" x2="60" y2="480" /><line x1="120" y1="0" x2="120" y2="480" /><line x1="180" y1="0" x2="180" y2="480" />
      <line x1="240" y1="0" x2="240" y2="480" /><line x1="300" y1="0" x2="300" y2="480" /><line x1="360" y1="0" x2="360" y2="480" />
      <line x1="420" y1="0" x2="420" y2="480" /><line x1="480" y1="0" x2="480" y2="480" /><line x1="540" y1="0" x2="540" y2="480" />
      <line x1="600" y1="0" x2="600" y2="480" /><line x1="660" y1="0" x2="660" y2="480" /><line x1="720" y1="0" x2="720" y2="480" />
      <line x1="780" y1="0" x2="780" y2="480" /><line x1="840" y1="0" x2="840" y2="480" />
    </g>
    <rect y="420" width="900" height="60" fill="#78909c" /><rect y="420" width="900" height="6" fill="#546e7a" />
    <g><rect x="40" y="300" width="130" height="20" rx="4" fill="#eceff1" stroke="#546e7a" stroke-width="2" /><ellipse cx="105" cy="318" rx="35" ry="10" fill="#ffffff" stroke="#546e7a" stroke-width="2" /><rect x="95" y="270" width="20" height="30" fill="#b0bec5" /><rect x="60" y="320" width="90" height="80" fill="#eceff1" stroke="#546e7a" stroke-width="2" /><rect x="180" y="300" width="130" height="20" rx="4" fill="#eceff1" stroke="#546e7a" stroke-width="2" /><ellipse cx="245" cy="318" rx="35" ry="10" fill="#ffffff" stroke="#546e7a" stroke-width="2" /><rect x="235" y="270" width="20" height="30" fill="#b0bec5" /><rect x="200" y="320" width="90" height="80" fill="#eceff1" stroke="#546e7a" stroke-width="2" /></g>
    <rect x="40" y="100" width="270" height="150" rx="4" fill="#b3e5fc" opacity="0.7" stroke="#546e7a" stroke-width="3" />
    <g id="jFriend1"><rect x="513" y="380" width="14" height="60" fill="#1c1c1c" /><rect x="527" y="380" width="14" height="60" fill="#1c1c1c" /><rect x="505" y="320" width="44" height="62" rx="8" fill="#37474f" /><circle cx="527" cy="296" r="22" fill="#f5cfa0" /><path d="M505 292 Q 508 272, 527 270 Q 549 272, 551 292 Q 542 285, 527 283 Q 512 285, 505 292 Z" fill="#c62828" /><circle cx="520" cy="296" r="2.2" fill="#1c2529" /><circle cx="534" cy="296" r="2.2" fill="#1c2529" /><path d="M518 305 Q 527 312, 536 305" fill="none" stroke="#6d2b2b" stroke-width="2" stroke-linecap="round" /><g id="jFriend1Arm"><rect x="530" y="345" width="32" height="14" rx="7" fill="#f5cfa0" /><circle cx="562" cy="352" r="8" fill="#f5cfa0" stroke="#c8a07a" stroke-width="1" /></g></g>
    <g id="jFriend2"><rect x="603" y="375" width="14" height="65" fill="#1c1c1c" /><rect x="617" y="375" width="14" height="65" fill="#1c1c1c" /><rect x="595" y="315" width="44" height="62" rx="8" fill="#558b2f" /><circle cx="617" cy="291" r="22" fill="#e8c49a" /><path d="M595 287 Q 598 267, 617 265 Q 639 267, 641 287 Q 632 280, 617 278 Q 602 280, 595 287 Z" fill="#1c2529" /><circle cx="610" cy="291" r="2.2" fill="#1c2529" /><circle cx="624" cy="291" r="2.2" fill="#1c2529" /><path d="M609 300 Q 617 305, 625 300" fill="none" stroke="#6d2b2b" stroke-width="2" stroke-linecap="round" /></g>
    <g id="jFriend3"><rect x="683" y="370" width="14" height="70" fill="#1c1c1c" /><rect x="697" y="370" width="14" height="70" fill="#1c1c1c" /><rect x="675" y="310" width="44" height="62" rx="8" fill="#6a1b9a" /><circle cx="697" cy="286" r="22" fill="#d4a373" /><path d="M675 282 Q 678 262, 697 260 Q 719 262, 721 282 Q 712 275, 697 273 Q 682 275, 675 282 Z" fill="#ffd54f" /><circle cx="690" cy="286" r="2.2" fill="#1c2529" /><circle cx="704" cy="286" r="2.2" fill="#1c2529" /><path d="M689 295 Q 697 300, 705 295" fill="none" stroke="#6d2b2b" stroke-width="2" stroke-linecap="round" /></g>
    <g id="jToiletVitya">
      <rect x="263" y="380" width="16" height="60" fill="#1c1c1c" /><rect x="281" y="380" width="16" height="60" fill="#1c1c1c" />
      <rect x="260" y="440" width="22" height="7" rx="2" fill="#0d0d0d" /><rect x="278" y="440" width="22" height="7" rx="2" fill="#0d0d0d" />
      <rect x="255" y="320" width="50" height="62" rx="10" fill="#0288d1" />
      <path d="M265 322 L275 332 L285 322" fill="none" stroke="#01579b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="275" cy="340" r="1.5" fill="#01579b" /><circle cx="275" cy="350" r="1.5" fill="#01579b" /><circle cx="275" cy="360" r="1.5" fill="#01579b" />
      <rect x="245" y="330" width="14" height="45" rx="7" class="toilet-skin" fill="#7a4a2a" />
      <g id="jToiletVityaArm"><rect x="296" y="325" width="16" height="45" rx="8" class="toilet-skin" fill="#7a4a2a" /></g>
      <circle cx="280" cy="296" r="26" fill="#7a4a2a" class="toilet-skin" id="jToiletVityaFace" />
      <path d="M255 285 Q 258 260, 280 258 Q 305 260, 307 285 Q 296 275, 280 273 Q 264 275, 255 285 Z" fill="#ffe95c" stroke="#f9a825" stroke-width="1.2" />
      <circle cx="271" cy="296" r="2.5" fill="#1c2529" /><circle cx="289" cy="296" r="2.5" fill="#1c2529" />
      <path d="M272 306 Q 280 312, 288 306" fill="none" stroke="#3e1a1a" stroke-width="2" stroke-linecap="round" />
    </g>
    <g id="jStick" transform="translate(520, 340)">
      <rect x="0" y="0" width="46" height="14" rx="3" fill="#ffffff" stroke="#1c2529" stroke-width="1.5" />
      <rect x="40" y="2" width="6" height="10" rx="1" fill="#ff6d00" />
      <text x="22" y="10.5" text-anchor="middle" font-size="9" font-weight="900" fill="#c62828" letter-spacing="0.3">ХРОС</text>
    </g>
    <text x="450" y="40" text-anchor="middle" font-size="22" font-weight="900" fill="#1c2529" opacity="0.9">Школьный туалет. Друзья уже здесь…</text>
  </g>

  <!-- ПОЛИЦИЯ -->
  <g id="jPoliceScene" style="display:none;">
    <rect width="900" height="480" fill="#0a0a0a" /><rect y="400" width="900" height="80" fill="#1a1a1a" />
    <g stroke="#2a2a2a" stroke-width="1.5"><line x1="0" y1="410" x2="900" y2="410" /><line x1="0" y1="430" x2="900" y2="430" /><line x1="0" y1="450" x2="900" y2="450" /></g>
    <g id="jPoliceVitya">
      <rect x="480" y="368" width="90" height="35" rx="4" fill="#1c1c1c" /><rect x="380" y="365" width="105" height="45" rx="8" fill="#0288d1" /><rect x="360" y="405" width="35" height="12" rx="6" fill="#7a4a2a" />
      <circle cx="360" cy="385" r="22" fill="#7a4a2a" />
      <path d="M340 373 Q 355 358, 380 370 Q 385 380, 375 388 Q 360 378, 340 373 Z" fill="#ffe95c" stroke="#f9a825" stroke-width="1" />
      <g stroke="#1c2529" stroke-width="2.2" stroke-linecap="round"><line x1="350" y1="384" x2="358" y2="392" /><line x1="358" y1="384" x2="350" y2="392" /><line x1="364" y1="384" x2="372" y2="392" /><line x1="372" y1="384" x2="364" y2="392" /></g>
      <ellipse cx="360" cy="398" rx="5" ry="4" fill="#3e1a1a" />
    </g>
    <g transform="translate(430, 415) rotate(15)"><rect x="0" y="0" width="40" height="12" rx="3" fill="#c9c9c9" stroke="#1c2529" stroke-width="1.2" opacity="0.8" /><text x="19" y="9" text-anchor="middle" font-size="8" font-weight="900" fill="#5a0000" letter-spacing="0.3">ХРОС</text></g>
    <g class="police-red"><rect x="0" y="0" width="900" height="480" fill="none" stroke="#ff0033" stroke-width="120" opacity="0.22"/><rect x="0" y="0" width="900" height="480" fill="none" stroke="#ff0033" stroke-width="70" opacity="0.35"/><rect x="0" y="0" width="900" height="480" fill="none" stroke="#ff0033" stroke-width="35" opacity="0.55"/></g>
    <g class="police-blue"><rect x="0" y="0" width="900" height="480" fill="none" stroke="#0066ff" stroke-width="120" opacity="0.22"/><rect x="0" y="0" width="900" height="480" fill="none" stroke="#0066ff" stroke-width="70" opacity="0.35"/><rect x="0" y="0" width="900" height="480" fill="none" stroke="#0066ff" stroke-width="35" opacity="0.55"/></g>
    <text x="450" y="60" text-anchor="middle" font-size="24" font-weight="900" fill="#ffffff" opacity="0.85">…Витя без сознания…</text>
  </g>

  <!-- ЗАЦЕПЕР — ИНТРО -->
  <g id="jZatseperScene" style="display:none;">
    <rect width="900" height="480" fill="#b0c4cc" /><rect width="900" height="240" fill="#cfd8dc" opacity="0.5" />
    <g fill="#5d7a5d" opacity="0.6"><circle cx="80" cy="200" r="60" /><circle cx="180" cy="190" r="45" /><circle cx="800" cy="200" r="55" /><circle cx="720" cy="195" r="40" /></g>
    <g stroke="#455a64" stroke-width="3"><line x1="100" y1="60" x2="100" y2="440" /><line x1="780" y1="60" x2="780" y2="440" /><line x1="0" y1="100" x2="900" y2="100" stroke-width="1" stroke="#37474f" /><line x1="0" y1="120" x2="900" y2="120" stroke-width="1" stroke="#37474f" /></g>
    <rect y="400" width="900" height="80" fill="#8fa3a8" /><rect y="400" width="900" height="6" fill="#607d8b" /><rect x="0" y="432" width="900" height="5" fill="#455a64" /><rect x="0" y="444" width="900" height="5" fill="#455a64" />
    <g stroke="#37474f" stroke-width="2" opacity="0.7"><line x1="40" y1="432" x2="40" y2="450" /><line x1="100" y1="432" x2="100" y2="450" /><line x1="160" y1="432" x2="160" y2="450" /><line x1="220" y1="432" x2="220" y2="450" /><line x1="280" y1="432" x2="280" y2="450" /><line x1="340" y1="432" x2="340" y2="450" /><line x1="400" y1="432" x2="400" y2="450" /><line x1="460" y1="432" x2="460" y2="450" /><line x1="520" y1="432" x2="520" y2="450" /><line x1="580" y1="432" x2="580" y2="450" /><line x1="640" y1="432" x2="640" y2="450" /><line x1="700" y1="432" x2="700" y2="450" /><line x1="760" y1="432" x2="760" y2="450" /><line x1="820" y1="432" x2="820" y2="450" /></g>
    <g id="ep2dIntro">
      <rect x="790" y="290" width="280" height="105" fill="#e8e8e8" /><path d="M 790,290 L 1070,290 L 1050,270 L 810,270 Z" fill="#555" /><rect x="790" y="378" width="280" height="17" fill="#555" /><rect x="790" y="338" width="280" height="12" fill="#ff9800" />
      <g fill="#1a3a5a"><rect x="820" y="305" width="40" height="32" rx="3" /><rect x="880" y="305" width="40" height="32" rx="3" /><rect x="940" y="305" width="40" height="32" rx="3" /><rect x="1000" y="305" width="40" height="32" rx="3" /></g>
      <rect x="420" y="290" width="380" height="105" fill="#e8e8e8" /><path d="M 420,290 L 800,290 L 780,270 L 440,270 Z" fill="#555" /><rect x="420" y="378" width="380" height="17" fill="#555" /><rect x="420" y="338" width="380" height="12" fill="#ff9800" />
      <path d="M 580,270 L 590,245 L 620,245 L 630,270" fill="none" stroke="#666" stroke-width="3" /><line x1="590" y1="245" x2="620" y2="245" stroke="#666" stroke-width="2" />
      <g fill="#1a3a5a"><rect x="470" y="305" width="42" height="32" rx="3" /><rect x="525" y="305" width="42" height="32" rx="3" /><rect x="580" y="305" width="42" height="32" rx="3" /><rect x="635" y="305" width="42" height="32" rx="3" /><rect x="690" y="305" width="42" height="32" rx="3" /><rect x="745" y="305" width="42" height="32" rx="3" /></g>
      <rect x="450" y="295" width="32" height="85" fill="#d0d0d0" stroke="#999" stroke-width="1" /><line x1="466" y1="295" x2="466" y2="380" stroke="#999" stroke-width="1" />
      <rect x="640" y="295" width="32" height="85" fill="#d0d0d0" stroke="#999" stroke-width="1" /><line x1="656" y1="295" x2="656" y2="380" stroke="#999" stroke-width="1" />
      <path d="M 420,290 L 365,296 Q 322,312 308,344 Q 296,376 310,402 L 420,402 Z" fill="#c62828" />
      <path d="M 365,296 L 420,290 L 420,318 Q 368,320 344,330 Q 336,308 365,296 Z" fill="#e8e8e8" />
      <path d="M 336,330 Q 356,318 388,314 L 416,311 L 416,348 Q 370,348 336,330 Z" fill="#1a3a5a" />
      <path d="M 310,402 L 420,402 L 420,380 Q 360,376 316,370 Q 300,382 310,402 Z" fill="#b71c1c" />
      <rect x="296" y="390" width="22" height="10" fill="#333" /><rect x="292" y="392" width="6" height="6" fill="#555" />
      <circle cx="320" cy="372" r="7" fill="#fff8e1" stroke="#333" stroke-width="1.5" /><circle cx="342" cy="382" r="7" fill="#fff8e1" stroke="#333" stroke-width="1.5" />
      <text x="332" y="362" font-size="11" font-weight="900" fill="#fff">РЖД</text><text x="332" y="390" font-size="9" font-weight="900" fill="#fff">0002</text>
      <circle cx="460" cy="399" r="12" fill="#222" /><circle cx="495" cy="399" r="12" fill="#222" /><circle cx="620" cy="399" r="12" fill="#222" /><circle cx="655" cy="399" r="12" fill="#222" /><circle cx="760" cy="399" r="12" fill="#222" /><circle cx="795" cy="399" r="12" fill="#222" />
    </g>
    <g id="jRunVitya" class="j-vitya-run appear">
      <g class="leg-a"><rect x="-6" y="0" width="10" height="22" fill="#1c1c1c" /><rect x="-8" y="22" width="14" height="5" rx="2" fill="#0d0d0d" /></g>
      <g class="leg-b"><rect x="4" y="0" width="10" height="22" fill="#1c1c1c" /><rect x="2" y="22" width="14" height="5" rx="2" fill="#0d0d0d" /></g>
      <rect x="-12" y="-28" width="26" height="30" rx="6" fill="#0288d1" />
      <path d="M-5 -26 L0 -19 L5 -26" fill="none" stroke="#01579b" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="0" cy="-12" r="1.2" fill="#01579b" />
      <rect x="-20" y="-26" width="9" height="22" rx="4.5" fill="#7a4a2a" /><rect x="11" y="-26" width="9" height="22" rx="4.5" fill="#7a4a2a" />
      <circle cx="0" cy="-44" r="14" fill="#7a4a2a" />
      <path d="M-14 -53 Q -8 -68, 14 -64 Q 17 -54, 14 -46 Q 0 -58, -14 -53 Z" fill="#ffe95c" stroke="#f9a825" stroke-width="1" />
      <circle cx="-5" cy="-44" r="2" fill="#1c2529" /><circle cx="5" cy="-44" r="2" fill="#1c2529" />
      <path d="M-4 -38 Q 0 -34, 4 -38" fill="none" stroke="#3e1a1a" stroke-width="1.6" stroke-linecap="round" />
    </g>
    <g class="j-title"><text x="450" y="60" text-anchor="middle" font-size="34" font-weight="900" fill="#1c2529" stroke="#fff" stroke-width="4" paint-order="stroke">+1 ГОД СПУСТЯ</text><text x="450" y="90" text-anchor="middle" font-size="16" font-weight="700" fill="#455a64">Депо Климовск. ЭП2Д-0002 готовится к рейсу…</text></g>
    <text id="decisionText" x="450" y="150" text-anchor="middle" font-size="28" font-weight="900" fill="#ffeb3b" stroke="#1c2529" stroke-width="5" paint-order="stroke" style="display:none;">🎲</text>
  </g>

  <!-- GRAB -->
  <g id="jGrabScene" style="display:none;">
    <rect width="900" height="480" fill="#90caf9" /><rect width="900" height="150" fill="#b3e5fc" opacity="0.5" />
    <g class="bg-scroll" id="grabBg" opacity="0.7">
      <g fill="#5d7a5d"><circle cx="60" cy="170" r="40" /><circle cx="180" cy="165" r="35" /><circle cx="300" cy="170" r="40" /><circle cx="420" cy="165" r="35" /><circle cx="540" cy="170" r="40" /><circle cx="660" cy="165" r="35" /><circle cx="780" cy="170" r="40" /><circle cx="900" cy="165" r="35" /><circle cx="1020" cy="170" r="40" /></g>
      <g stroke="#455a64" stroke-width="3"><line x1="120" y1="60" x2="120" y2="280" /><line x1="360" y1="60" x2="360" y2="280" /><line x1="600" y1="60" x2="600" y2="280" /><line x1="840" y1="60" x2="840" y2="280" /></g>
    </g>
    <rect y="400" width="900" height="80" fill="#8fa3a8" /><rect y="400" width="900" height="6" fill="#607d8b" /><rect x="0" y="432" width="900" height="5" fill="#455a64" /><rect x="0" y="444" width="900" height="5" fill="#455a64" />
    <text x="880" y="30" text-anchor="end" font-size="13" font-weight="700" fill="#1c2529" opacity="0.85">♪ На куски — Лепестки</text>
    <g id="grabTrainGroup">
      <g id="grabVitya" transform="translate(180, 370)">
        <rect x="-6" y="0" width="10" height="26" fill="#1c1c1c" /><rect x="4" y="0" width="10" height="26" fill="#1c1c1c" />
        <rect x="-12" y="-30" width="26" height="32" rx="6" fill="#0288d1" />
        <path d="M-5 -28 L0 -21 L5 -28" fill="none" stroke="#01579b" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
        <circle cx="0" cy="-14" r="1.2" fill="#01579b" />
        <rect x="-22" y="-28" width="10" height="24" rx="5" fill="#7a4a2a" /><rect x="12" y="-28" width="10" height="24" rx="5" fill="#7a4a2a" />
        <circle cx="0" cy="-48" r="15" fill="#7a4a2a" />
        <path d="M-15 -57 Q -8 -74, 15 -70 Q 18 -58, 15 -50 Q 0 -62, -15 -57 Z" fill="#ffe95c" stroke="#f9a825" stroke-width="1" />
        <circle cx="-5" cy="-48" r="2.2" fill="#1c2529" /><circle cx="5" cy="-48" r="2.2" fill="#1c2529" />
        <ellipse cx="0" cy="-38" rx="3" ry="2.5" fill="#3e1a1a" />
      </g>
      <g id="grabTrain" transform="translate(150, 280)">
        <rect x="50" y="20" width="600" height="110" fill="#e8e8e8" /><path d="M 50,20 L 650,20 L 630,0 L 70,0 Z" fill="#555" /><rect x="50" y="110" width="600" height="20" fill="#555" /><rect x="50" y="70" width="600" height="12" fill="#ff9800" />
        <g fill="#1a3a5a"><rect x="120" y="32" width="42" height="36" rx="3" /><rect x="180" y="32" width="42" height="36" rx="3" /><rect x="240" y="32" width="42" height="36" rx="3" /><rect x="300" y="32" width="42" height="36" rx="3" /><rect x="360" y="32" width="42" height="36" rx="3" /><rect x="420" y="32" width="42" height="36" rx="3" /><rect x="480" y="32" width="42" height="36" rx="3" /><rect x="540" y="32" width="42" height="36" rx="3" /></g>
        <path d="M 50,20 L -10,26 Q -50,44 -60,80 Q -70,112 -50,140 L 50,140 Z" fill="#c62828" />
        <path d="M -10,26 L 50,20 L 50,48 Q -10,52 -30,60 Q -30,40 -10,26 Z" fill="#e8e8e8" />
        <path d="M -50,62 Q -32,50 2,44 L 46,40 L 46,78 Q -10,78 -50,62 Z" fill="#1a3a5a" />
        <path d="M -50,140 L 50,140 L 50,118 Q -20,114 -54,108 Q -66,124 -50,140 Z" fill="#b71c1c" />
        <rect x="-68" y="128" width="22" height="10" fill="#333" />
        <circle cx="-56" cy="100" r="7" fill="#fff8e1" stroke="#333" stroke-width="1.5" /><circle cx="-38" cy="112" r="7" fill="#fff8e1" stroke="#333" stroke-width="1.5" />
        <text x="-18" y="90" font-size="11" font-weight="900" fill="#fff">РЖД</text><text x="-18" y="122" font-size="9" font-weight="900" fill="#fff">0002</text>
        <circle cx="110" cy="130" r="12" fill="#222" /><circle cx="145" cy="130" r="12" fill="#222" /><circle cx="320" cy="130" r="12" fill="#222" /><circle cx="355" cy="130" r="12" fill="#222" /><circle cx="530" cy="130" r="12" fill="#222" /><circle cx="565" cy="130" r="12" fill="#222" />
      </g>
    </g>
    <g id="grabUI">
      <rect x="230" y="16" width="440" height="44" rx="8" fill="rgba(13,31,36,0.85)" />
      <text x="260" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">Скорость:</text>
      <rect x="290" y="32" width="340" height="18" rx="4" fill="#455a64" />
      <rect x="290" y="32" width="340" height="18" rx="4" fill="none" stroke="#4caf50" stroke-width="3" />
      <rect x="290" y="32" width="340" height="18" rx="4" fill="#4caf50" opacity="0.25" />
      <rect id="grabSpeedFill" x="290" y="32" width="0" height="18" rx="4" fill="#4caf50" />
      <g font-size="9" fill="#cfd8dc"><text x="290" y="58" text-anchor="middle">0</text><text x="403" y="58" text-anchor="middle">40</text><text x="488" y="58" text-anchor="middle">70</text><text x="630" y="58" text-anchor="middle">120</text></g>
      <text x="260" y="82" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">До станции:</text>
      <rect x="290" y="72" width="340" height="14" rx="4" fill="#455a64" />
      <rect id="grabProgress" x="290" y="72" width="0" height="14" rx="4" fill="#ff9800" />
      <text id="grabSpeedLabel" x="450" y="104" text-anchor="middle" font-size="14" font-weight="900" fill="#fff">0 км/ч</text>
    </g>
    <g id="grabResult" style="display:none;">
      <rect x="200" y="180" width="500" height="140" rx="16" fill="rgba(13,31,36,0.95)" stroke="#fff" stroke-width="3" />
      <text id="grabResultText" x="450" y="240" text-anchor="middle" font-size="28" font-weight="900" fill="#fff">…</text>
      <text id="grabResultHint" x="450" y="280" text-anchor="middle" font-size="16" fill="#cfd8dc">…</text>
    </g>
  </g>

  <!-- CHASE -->
  <g id="jChaseScene" style="display:none;">
    <rect width="900" height="480" fill="#90caf9" /><rect width="900" height="200" fill="#b3e5fc" opacity="0.5" />
    <g class="bg-scroll" id="chaseBg">
      <g fill="#5d7a5d"><circle cx="60" cy="240" r="45" /><circle cx="200" cy="235" r="40" /><circle cx="340" cy="240" r="45" /><circle cx="480" cy="235" r="40" /><circle cx="620" cy="240" r="45" /><circle cx="760" cy="235" r="40" /><circle cx="900" cy="240" r="45" /><circle cx="1040" cy="235" r="40" /></g>
      <g stroke="#455a64" stroke-width="3"><line x1="120" y1="80" x2="120" y2="380" /><line x1="380" y1="80" x2="380" y2="380" /><line x1="640" y1="80" x2="640" y2="380" /><line x1="900" y1="80" x2="900" y2="380" /></g>
    </g>
    <rect y="400" width="900" height="80" fill="#8fa3a8" /><rect y="400" width="900" height="8" fill="#607d8b" /><rect x="0" y="408" width="900" height="4" fill="#455a64" />
    <text x="880" y="30" text-anchor="end" font-size="13" font-weight="700" fill="#1c2529" opacity="0.85">♪ На куски — Лепестки</text>
    <g id="chaseVitya" transform="translate(500, 370)">
      <g class="leg-a" id="chaseLegA"><rect x="-6" y="0" width="10" height="22" fill="#1c1c1c" /><rect x="-8" y="22" width="14" height="5" rx="2" fill="#0d0d0d" /></g>
      <g class="leg-b" id="chaseLegB"><rect x="4" y="0" width="10" height="22" fill="#1c1c1c" /><rect x="2" y="22" width="14" height="5" rx="2" fill="#0d0d0d" /></g>
      <rect x="-12" y="-28" width="26" height="30" rx="6" fill="#0288d1" />
      <path d="M-5 -26 L0 -19 L5 -26" fill="none" stroke="#01579b" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="0" cy="-12" r="1.2" fill="#01579b" />
      <rect x="-20" y="-26" width="9" height="22" rx="4.5" fill="#7a4a2a" /><rect x="11" y="-26" width="9" height="22" rx="4.5" fill="#7a4a2a" />
      <circle cx="0" cy="-44" r="14" fill="#7a4a2a" />
      <path d="M-14 -53 Q -8 -68, 14 -64 Q 17 -54, 14 -46 Q 0 -58, -14 -53 Z" fill="#ffe95c" stroke="#f9a825" stroke-width="1" />
      <circle cx="-5" cy="-44" r="2" fill="#1c2529" /><circle cx="5" cy="-44" r="2" fill="#1c2529" />
      <ellipse cx="0" cy="-36" rx="3" ry="3" fill="#3e1a1a" />
    </g>
    <g id="chaseTBGuards">
      <g id="tb1" transform="translate(160, 370)">
        <rect x="-8" y="0" width="12" height="26" fill="#1c2a3a" /><rect x="4" y="0" width="12" height="26" fill="#1c2a3a" />
        <rect x="-18" y="-36" width="38" height="36" rx="6" fill="#1c2a3a" /><rect x="-12" y="-34" width="20" height="6" fill="#ffd54f" />
        <circle cx="0" cy="-58" r="16" fill="#e8c49a" /><path d="M-16 -64 Q 0 -76, 16 -64 L 16 -58 Q 0 -66, -16 -58 Z" fill="#1c2a3a" />
        <circle cx="-5" cy="-58" r="2.5" fill="#1c2529" /><circle cx="5" cy="-58" r="2.5" fill="#1c2529" />
        <rect x="-14" y="-46" width="28" height="6" fill="#ffd54f" />
      </g>
      <g id="tb2" transform="translate(90, 370)">
        <rect x="-8" y="0" width="12" height="26" fill="#1c2a3a" /><rect x="4" y="0" width="12" height="26" fill="#1c2a3a" />
        <rect x="-18" y="-36" width="38" height="36" rx="6" fill="#1c2a3a" /><rect x="-12" y="-34" width="20" height="6" fill="#ffd54f" />
        <circle cx="0" cy="-58" r="16" fill="#e8c49a" /><path d="M-16 -64 Q 0 -76, 16 -64 L 16 -58 Q 0 -66, -16 -58 Z" fill="#1c2a3a" />
        <circle cx="-5" cy="-58" r="2.5" fill="#1c2529" /><circle cx="5" cy="-58" r="2.5" fill="#1c2529" />
        <rect x="-14" y="-46" width="28" height="6" fill="#ffd54f" />
      </g>
    </g>
    <g id="chaseObstacles"></g>
    <g id="chaseUI">
      <rect x="230" y="16" width="440" height="60" rx="8" fill="rgba(13,31,36,0.85)" />
      <text x="260" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">Дистанция:</text>
      <rect x="290" y="32" width="340" height="18" rx="4" fill="#455a64" />
      <rect id="chaseDistFill" x="290" y="32" width="340" height="18" rx="4" fill="#4caf50" />
      <text x="260" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">Держись:</text>
      <rect x="290" y="62" width="340" height="12" rx="4" fill="#455a64" />
      <rect id="chaseProgress" x="290" y="62" width="0" height="12" rx="4" fill="#ff9800" />
    </g>
    <g id="chaseResult" style="display:none;">
      <rect x="200" y="180" width="500" height="140" rx="16" fill="rgba(13,31,36,0.95)" stroke="#fff" stroke-width="3" />
      <text id="chaseResultText" x="450" y="240" text-anchor="middle" font-size="28" font-weight="900" fill="#fff">…</text>
      <text id="chaseResultHint" x="450" y="280" text-anchor="middle" font-size="16" fill="#cfd8dc">…</text>
    </g>
  </g>

  <!-- ROOF -->
  <g id="jRoofScene" style="display:none;">
    <rect width="900" height="480" fill="#0a1a2a" />
    <g fill="#ffffff" opacity="0.8"><circle cx="100" cy="50" r="2" /><circle cx="250" cy="80" r="1.5" /><circle cx="400" cy="30" r="2" /><circle cx="550" cy="70" r="1.5" /><circle cx="700" cy="40" r="2" /><circle cx="820" cy="90" r="1.5" /></g>
    <rect y="420" width="900" height="60" fill="#1a2a3a" />
    <g stroke="#ffeb3b" stroke-width="2" opacity="0.7"><line x1="0" y1="120" x2="900" y2="120" /><line x1="0" y1="140" x2="900" y2="140" /></g>
    <text x="880" y="30" text-anchor="end" font-size="13" font-weight="700" fill="#ffffff" opacity="0.85">♪ На куски — Лепестки</text>
    <g id="roofVitya" transform="translate(250, 320)">
      <rect x="-6" y="0" width="10" height="22" fill="#1c1c1c" /><rect x="4" y="0" width="10" height="22" fill="#1c1c1c" />
      <rect x="-12" y="-28" width="26" height="30" rx="6" fill="#0288d1" />
      <path d="M-5 -26 L0 -19 L5 -26" fill="none" stroke="#01579b" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="0" cy="-12" r="1.2" fill="#01579b" />
      <rect x="-20" y="-26" width="9" height="22" rx="4.5" fill="#7a4a2a" /><rect x="11" y="-26" width="9" height="22" rx="4.5" fill="#7a4a2a" />
      <circle cx="0" cy="-44" r="14" fill="#7a4a2a" />
      <path d="M-14 -53 Q -8 -68, 14 -64 Q 17 -54, 14 -46 Q 0 -58, -14 -53 Z" fill="#ffe95c" stroke="#f9a825" stroke-width="1" />
      <circle cx="-5" cy="-44" r="2" fill="#1c2529" /><circle cx="5" cy="-44" r="2" fill="#1c2529" />
      <ellipse cx="0" cy="-36" rx="3" ry="3" fill="#3e1a1a" />
    </g>
    <g id="roofPlatforms"></g>
    <g id="roofUI">
      <rect x="230" y="16" width="440" height="44" rx="8" fill="rgba(13,31,36,0.85)" />
      <text x="260" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">Прыжки по крышам:</text>
      <rect x="380" y="32" width="260" height="18" rx="4" fill="#455a64" />
      <rect id="roofProgress" x="380" y="32" width="0" height="18" rx="4" fill="#4caf50" />
    </g>
    <g id="roofResult" style="display:none;">
      <rect x="200" y="180" width="500" height="140" rx="16" fill="rgba(13,31,36,0.95)" stroke="#fff" stroke-width="3" />
      <text id="roofResultText" x="450" y="240" text-anchor="middle" font-size="28" font-weight="900" fill="#fff">…</text>
      <text id="roofResultHint" x="450" y="280" text-anchor="middle" font-size="16" fill="#cfd8dc">…</text>
    </g>
  </g>

  <!-- ПОБЕГ ПО КРЫШАМ -->
  <g id="jRoofEscapeScene" style="display:none;">
    <rect width="900" height="480" fill="#0a1a2a" />
    <g fill="#ffffff" opacity="0.8"><circle cx="100" cy="50" r="2" /><circle cx="250" cy="80" r="1.5" /><circle cx="400" cy="30" r="2" /><circle cx="550" cy="70" r="1.5" /><circle cx="700" cy="40" r="2" /><circle cx="820" cy="90" r="1.5" /></g>
    <rect y="420" width="900" height="60" fill="#1a2a3a" />
    <g stroke="#ffeb3b" stroke-width="2" opacity="0.7"><line x1="0" y1="120" x2="900" y2="120" /><line x1="0" y1="140" x2="900" y2="140" /></g>
    <text x="880" y="30" text-anchor="end" font-size="13" font-weight="700" fill="#ffffff" opacity="0.85">♪ На куски — Лепестки</text>
    <g id="escapeVitya" transform="translate(120, 360)">
      <rect x="-6" y="0" width="10" height="22" fill="#1c1c1c" /><rect x="4" y="0" width="10" height="22" fill="#1c1c1c" />
      <rect x="-12" y="-28" width="26" height="30" rx="6" fill="#0288d1" />
      <path d="M-5 -26 L0 -19 L5 -26" fill="none" stroke="#01579b" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="0" cy="-12" r="1.2" fill="#01579b" />
      <rect x="-20" y="-26" width="9" height="22" rx="4.5" fill="#7a4a2a" /><rect x="11" y="-26" width="9" height="22" rx="4.5" fill="#7a4a2a" />
      <circle cx="0" cy="-44" r="14" fill="#7a4a2a" />
      <path d="M-14 -53 Q -8 -68, 14 -64 Q 17 -54, 14 -46 Q 0 -58, -14 -53 Z" fill="#ffe95c" stroke="#f9a825" stroke-width="1" />
      <circle cx="-5" cy="-44" r="2" fill="#1c2529" /><circle cx="5" cy="-44" r="2" fill="#1c2529" />
    </g>
    <g id="escapeTB" transform="translate(60, 360)">
      <rect x="-8" y="0" width="12" height="26" fill="#1c2a3a" /><rect x="4" y="0" width="12" height="26" fill="#1c2a3a" />
      <rect x="-18" y="-36" width="38" height="36" rx="6" fill="#1c2a3a" /><rect x="-12" y="-34" width="20" height="6" fill="#ffd54f" />
      <circle cx="0" cy="-58" r="16" fill="#e8c49a" /><path d="M-16 -64 Q 0 -76, 16 -64 L 16 -58 Q 0 -66, -16 -58 Z" fill="#1c2a3a" />
      <circle cx="-5" cy="-58" r="2.5" fill="#1c2529" /><circle cx="5" cy="-58" r="2.5" fill="#1c2529" />
      <rect x="-14" y="-46" width="28" height="6" fill="#ffd54f" />
    </g>
    <g id="escapePlatforms"></g>
    <g id="escapeUI">
      <rect x="230" y="16" width="440" height="44" rx="8" fill="rgba(13,31,36,0.85)" />
      <text x="260" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">Побег от ТБ:</text>
      <rect x="380" y="32" width="260" height="18" rx="4" fill="#455a64" />
      <rect id="escapeProgress" x="380" y="32" width="0" height="18" rx="4" fill="#4caf50" />
    </g>
    <g id="escapeResult" style="display:none;">
      <rect x="200" y="180" width="500" height="140" rx="16" fill="rgba(13,31,36,0.95)" stroke="#fff" stroke-width="3" />
      <text id="escapeResultText" x="450" y="240" text-anchor="middle" font-size="28" font-weight="900" fill="#fff">…</text>
      <text id="escapeResultHint" x="450" y="280" text-anchor="middle" font-size="16" fill="#cfd8dc">…</text>
    </g>
  </g>

  <!-- ДИСПЕТЧЕР -->
  <g id="jDispatcherScene" style="display:none;">
    <rect width="900" height="480" fill="#1a2a3a" /><rect y="420" width="900" height="60" fill="#0f1f2f" />
    <g stroke="#455a64" stroke-width="2"><line x1="0" y1="360" x2="900" y2="360" /></g>
    <g stroke="#607d8b" stroke-width="4"><line x1="0" y1="360" x2="900" y2="360" /><line x1="0" y1="380" x2="900" y2="380" /></g>
    <text x="880" y="30" text-anchor="end" font-size="13" font-weight="700" fill="#ffffff" opacity="0.85">♪ На куски — Лепестки</text>
    <text x="450" y="80" text-anchor="middle" font-size="22" font-weight="900" fill="#ffffff">🚂 Диспетчер</text>
    <text x="450" y="110" text-anchor="middle" font-size="14" fill="#cfd8dc">Стрелки переключают путь поезда. Не дай ему врезаться!</text>
    <g id="dispatcherTrain" transform="translate(100, 360)">
      <rect x="0" y="-40" width="120" height="40" fill="#e8e8e8" /><path d="M 0,-40 L 120,-40 L 100,-60 L 20,-60 Z" fill="#555" /><rect x="0" y="-25" width="120" height="8" fill="#ff9800" /><rect x="40" y="-60" width="30" height="15" fill="#1a3a5a" /><circle cx="20" cy="0" r="8" fill="#222" /><circle cx="80" cy="0" r="8" fill="#222" />
    </g>
    <g id="dispatcherSwitches"></g>
    <g id="dispatcherUI"><text x="450" y="140" text-anchor="middle" font-size="16" font-weight="700" fill="#fff">Путь:</text><text id="dispatcherPath" x="450" y="170" text-anchor="middle" font-size="28" font-weight="900" fill="#ffeb3b">?</text></g>
    <g id="dispatcherResult" style="display:none;">
      <rect x="200" y="180" width="500" height="140" rx="16" fill="rgba(13,31,36,0.95)" stroke="#fff" stroke-width="3" />
      <text id="dispatcherResultText" x="450" y="240" text-anchor="middle" font-size="28" font-weight="900" fill="#fff">…</text>
      <text id="dispatcherResultHint" x="450" y="280" text-anchor="middle" font-size="16" fill="#cfd8dc">…</text>
    </g>
  </g>

  <!-- БОМБОУБЕЖИЩЕ -->
  <g id="jBombScene" style="display:none;">
    <rect width="900" height="480" fill="#1a1a1a" /><rect width="900" height="360" fill="#3a3a3a" />
    <g stroke="#555" stroke-width="2" opacity="0.7"><line x1="0" y1="60" x2="900" y2="60" /><line x1="0" y1="120" x2="900" y2="120" /><line x1="0" y1="180" x2="900" y2="180" /><line x1="0" y1="240" x2="900" y2="240" /><line x1="0" y1="300" x2="900" y2="300" /></g>
    <rect y="360" width="900" height="120" fill="#1a1a1a" />
    <rect x="700" y="120" width="150" height="240" rx="8" fill="#555" stroke="#222" stroke-width="4" />
    <circle cx="775" cy="240" r="70" fill="#666" stroke="#222" stroke-width="4" /><circle cx="775" cy="240" r="10" fill="#222" />
    <g stroke="#444" stroke-width="3"><line x1="775" y1="180" x2="775" y2="300" /><line x1="715" y1="240" x2="835" y2="240" /></g>
    <text x="775" y="390" text-anchor="middle" font-size="16" font-weight="800" fill="#ffca28">БОМБОУБЕЖИЩЕ</text>
    <circle id="bombRedLamp" cx="450" cy="30" r="14" fill="#444" />
    <g id="bombVitya" transform="translate(220, 340)">
      <rect x="-8" y="0" width="12" height="26" fill="#1c1c1c" /><rect x="4" y="0" width="12" height="26" fill="#1c1c1c" />
      <rect x="-16" y="-34" width="34" height="36" rx="6" fill="#0288d1" />
      <path d="M-6 -32 L0 -25 L6 -32" fill="none" stroke="#01579b" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="0" cy="-18" r="1.4" fill="#01579b" /><circle cx="0" cy="-10" r="1.4" fill="#01579b" />
      <circle cx="0" cy="-54" r="16" fill="#7a4a2a" />
      <path d="M-16 -64 Q -8 -80, 16 -76 Q 19 -64, 16 -56 Q 0 -68, -16 -64 Z" fill="#ffe95c" stroke="#f9a825" />
      <circle cx="-5" cy="-54" r="2.4" fill="#1c2529" /><circle cx="5" cy="-54" r="2.4" fill="#1c2529" />
    </g>
    <g id="bombFriend1" transform="translate(360, 340)">
      <rect x="-8" y="0" width="12" height="26" fill="#1c1c1c" /><rect x="4" y="0" width="12" height="26" fill="#1c1c1c" />
      <rect x="-16" y="-34" width="34" height="36" rx="6" fill="#558b2f" /><circle cx="0" cy="-54" r="16" fill="#f5cfa0" />
      <path d="M-16 -64 Q -8 -80, 16 -76 Q 19 -64, 16 -56 Q 0 -68, -16 -64 Z" fill="#1c2529" />
      <circle cx="-5" cy="-54" r="2.4" fill="#1c2529" /><circle cx="5" cy="-54" r="2.4" fill="#1c2529" />
    </g>
    <g id="bombFriend2" transform="translate(500, 340)">
      <rect x="-8" y="0" width="12" height="26" fill="#1c1c1c" /><rect x="4" y="0" width="12" height="26" fill="#1c1c1c" />
      <rect x="-16" y="-34" width="34" height="36" rx="6" fill="#6a1b9a" /><circle cx="0" cy="-54" r="16" fill="#d4a373" />
      <path d="M-16 -64 Q -8 -80, 16 -76 Q 19 -64, 16 -56 Q 0 -68, -16 -64 Z" fill="#ffd54f" />
      <circle cx="-5" cy="-54" r="2.4" fill="#1c2529" /><circle cx="5" cy="-54" r="2.4" fill="#1c2529" />
    </g>
    <g id="bombEscapeGroup" style="display:none;">
      <rect width="900" height="480" fill="#0a1a2a" />
      <text x="450" y="60" text-anchor="middle" font-size="26" font-weight="900" fill="#ffeb3b">ШУХЕР! Витя убежал…</text>
      <text x="450" y="95" text-anchor="middle" font-size="15" fill="#cfd8dc">Друзей поймали ЧОПы</text>
      <g id="bombVityaRun" transform="translate(150, 340)">
        <rect x="-8" y="0" width="12" height="26" fill="#1c1c1c" /><rect x="4" y="0" width="12" height="26" fill="#1c1c1c" />
        <rect x="-16" y="-34" width="34" height="36" rx="6" fill="#0288d1" />
        <path d="M-6 -32 L0 -25 L6 -32" fill="none" stroke="#01579b" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
        <circle cx="0" cy="-18" r="1.4" fill="#01579b" /><circle cx="0" cy="-10" r="1.4" fill="#01579b" />
        <circle cx="0" cy="-54" r="16" fill="#7a4a2a" />
        <path d="M-16 -64 Q -8 -80, 16 -76 Q 19 -64, 16 -56 Q 0 -68, -16 -64 Z" fill="#ffe95c" stroke="#f9a825" />
        <circle cx="-5" cy="-54" r="2.4" fill="#1c2529" /><circle cx="5" cy="-54" r="2.4" fill="#1c2529" />
      </g>
    </g>
    <text id="bombText" x="450" y="440" text-anchor="middle" font-size="22" font-weight="800" fill="#fff">Сидим в убежище…</text>
  </g>

  <!-- ПРЯТКИ ПО ШКОЛЕ -->
  <g id="jSchoolHideScene" style="display:none;">
    <rect width="900" height="480" fill="#d7ccc8" />
    <rect y="330" width="900" height="150" fill="#8d6e63" /><rect y="380" width="900" height="100" fill="#a1887f" />
    <g stroke="#6d4c41" stroke-width="2"><line x1="0" y1="405" x2="900" y2="405" /><line x1="0" y1="430" x2="900" y2="430" /></g>
    <g><rect x="120" y="180" width="80" height="220" fill="#455a64" stroke="#263238" stroke-width="3" /><rect x="210" y="180" width="80" height="220" fill="#455a64" stroke="#263238" stroke-width="3" /><rect x="300" y="180" width="80" height="220" fill="#455a64" stroke="#263238" stroke-width="3" /></g>
    <text x="450" y="60" text-anchor="middle" font-size="24" font-weight="900" fill="#1c2529">На следующий день: спрячься от ЧОПов</text>
    <g id="hideVitya" transform="translate(250, 340)">
      <rect x="-8" y="0" width="12" height="26" fill="#1c1c1c" /><rect x="4" y="0" width="12" height="26" fill="#1c1c1c" />
      <rect x="-16" y="-34" width="34" height="36" rx="6" fill="#0288d1" />
      <path d="M-6 -32 L0 -25 L6 -32" fill="none" stroke="#01579b" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="0" cy="-18" r="1.4" fill="#01579b" /><circle cx="0" cy="-10" r="1.4" fill="#01579b" />
      <circle cx="0" cy="-54" r="16" fill="#7a4a2a" />
      <path d="M-16 -64 Q -8 -80, 16 -76 Q 19 -64, 16 -56 Q 0 -68, -16 -64 Z" fill="#ffe95c" stroke="#f9a825" />
      <circle cx="-5" cy="-54" r="2.4" fill="#1c2529" /><circle cx="5" cy="-54" r="2.4" fill="#1c2529" />
    </g>
    <g id="hideChop" transform="translate(700, 340)">
      <rect x="-8" y="0" width="12" height="26" fill="#1c2a3a" /><rect x="4" y="0" width="12" height="26" fill="#1c2a3a" />
      <rect x="-18" y="-36" width="38" height="36" rx="6" fill="#1c2a3a" /><rect x="-12" y="-34" width="20" height="6" fill="#ffd54f" />
      <circle cx="0" cy="-58" r="16" fill="#e8c49a" /><path d="M-16 -64 Q 0 -76, 16 -64 L 16 -58 Q 0 -66, -16 -58 Z" fill="#1c2a3a" />
      <rect x="-14" y="-46" width="28" height="6" fill="#ffd54f" />
    </g>
    <text id="hideText" x="450" y="440" text-anchor="middle" font-size="20" font-weight="800" fill="#fff">Нажми «ПРЯТАТЬСЯ» в нужный момент!</text>
    <g id="hideResult" style="display:none;">
      <rect x="200" y="180" width="500" height="140" rx="16" fill="rgba(13,31,36,0.95)" stroke="#fff" stroke-width="3" />
      <text id="hideResultText" x="450" y="240" text-anchor="middle" font-size="28" font-weight="900" fill="#fff">…</text>
      <text id="hideResultHint" x="450" y="280" text-anchor="middle" font-size="16" fill="#cfd8dc">…</text>
    </g>
  </g>

  <!-- ТИР -->
  <g id="jTirScene" style="display:none;">
    <rect width="900" height="480" fill="#1f2a1a" />
    <text x="450" y="60" text-anchor="middle" font-size="26" font-weight="900" fill="#fff">🎯 Тир — стреляй по мишеням!</text>
    <text id="tirScore" x="450" y="90" text-anchor="middle" font-size="18" font-weight="700" fill="#ffeb3b">Очки: 0 · Осталось: 10 сек</text>
    <g id="tirTargets"></g>
    <g id="tirResult" style="display:none;">
      <rect x="200" y="180" width="500" height="140" rx="16" fill="rgba(13,31,36,0.95)" stroke="#fff" stroke-width="3" />
      <text id="tirResultText" x="450" y="240" text-anchor="middle" font-size="28" font-weight="900" fill="#fff">…</text>
      <text id="tirResultHint" x="450" y="280" text-anchor="middle" font-size="16" fill="#cfd8dc">…</text>
    </g>
  </g>

  <!-- СИМОН -->
  <g id="jSimonScene" style="display:none;">
    <rect width="900" height="480" fill="#1a1f2a" />
    <text x="450" y="60" text-anchor="middle" font-size="26" font-weight="900" fill="#fff">🧩 Повтори последовательность</text>
    <text id="simonInfo" x="450" y="95" text-anchor="middle" font-size="18" font-weight="700" fill="#ffeb3b">Уровень 1</text>
    <g id="simonButtons">
      <rect id="simonBtn0" x="300" y="150" width="120" height="120" rx="12" fill="#4caf50" stroke="#fff" stroke-width="3" style="cursor:pointer; pointer-events: all;" />
      <rect id="simonBtn1" x="480" y="150" width="120" height="120" rx="12" fill="#f44336" stroke="#fff" stroke-width="3" style="cursor:pointer; pointer-events: all;" />
      <rect id="simonBtn2" x="300" y="290" width="120" height="120" rx="12" fill="#2196f3" stroke="#fff" stroke-width="3" style="cursor:pointer; pointer-events: all;" />
      <rect id="simonBtn3" x="480" y="290" width="120" height="120" rx="12" fill="#ffeb3b" stroke="#fff" stroke-width="3" style="cursor:pointer; pointer-events: all;" />
    </g>
    <g id="simonResult" style="display:none;">
      <rect x="200" y="180" width="500" height="140" rx="16" fill="rgba(13,31,36,0.95)" stroke="#fff" stroke-width="3" />
      <text id="simonResultText" x="450" y="240" text-anchor="middle" font-size="28" font-weight="900" fill="#fff">…</text>
      <text id="simonResultHint" x="450" y="280" text-anchor="middle" font-size="16" fill="#cfd8dc">…</text>
    </g>
  </g>

  <!-- ГОНКА НА ТАПКАХ -->
  <g id="jRaceScene" style="display:none;">
    <rect width="900" height="480" fill="#1a3a2a" />
    <text x="450" y="60" text-anchor="middle" font-size="26" font-weight="900" fill="#fff">🏁 Гонка на тапках</text>
    <text id="raceInfo" x="450" y="90" text-anchor="middle" font-size="16" fill="#cfd8dc">Жми «ТАПОК» быстро! Первый до финиша — победа.</text>
    <g id="raceTracks">
      <rect x="100" y="150" width="700" height="60" rx="8" fill="#333" stroke="#fff" stroke-width="2" />
      <rect x="100" y="240" width="700" height="60" rx="8" fill="#333" stroke="#fff" stroke-width="2" />
      <line x1="760" y1="150" x2="760" y2="300" stroke="#ffeb3b" stroke-width="4" stroke-dasharray="8 6" />
    </g>
    <text x="130" y="140" font-size="14" fill="#fff">Ты</text>
    <text x="130" y="230" font-size="14" fill="#fff">Соперник</text>
    <g id="racePlayer" transform="translate(100, 160)">
      <rect x="0" y="0" width="60" height="40" rx="6" fill="#ff5722" />
      <circle cx="15" cy="40" r="6" fill="#222" /><circle cx="45" cy="40" r="6" fill="#222" />
    </g>
    <g id="raceOpponent" transform="translate(100, 250)">
      <rect x="0" y="0" width="60" height="40" rx="6" fill="#2196f3" />
      <circle cx="15" cy="40" r="6" fill="#222" /><circle cx="45" cy="40" r="6" fill="#222" />
    </g>
    <g id="raceResult" style="display:none;">
      <rect x="200" y="180" width="500" height="140" rx="16" fill="rgba(13,31,36,0.95)" stroke="#fff" stroke-width="3" />
      <text id="raceResultText" x="450" y="240" text-anchor="middle" font-size="28" font-weight="900" fill="#fff">…</text>
      <text id="raceResultHint" x="450" y="280" text-anchor="middle" font-size="16" fill="#cfd8dc">…</text>
    </g>
  </g>

  <!-- ПОБЕДА -->
  <g id="jVictoryScene" style="display:none;">
    <rect width="900" height="480" fill="#0d1f24" />
    <g opacity="0.15"><circle cx="200" cy="100" r="60" fill="#ffca28" /><circle cx="700" cy="380" r="80" fill="#ff5722" /><circle cx="750" cy="100" r="50" fill="#4fc3f7" /><circle cx="120" cy="380" r="70" fill="#66bb6a" /></g>
    <text x="450" y="170" text-anchor="middle" font-size="48" font-weight="900" fill="#ffca28">🏆 ПОБЕДА!</text>
    <text x="450" y="220" text-anchor="middle" font-size="24" font-weight="700" fill="#f4f9fa">Все концовки пройдены</text>
    <text x="450" y="270" text-anchor="middle" font-size="18" fill="#cfd8dc">Витя пережил школу, огонь, электричку,</text>
    <text x="450" y="296" text-anchor="middle" font-size="18" fill="#cfd8dc">ТБшников, крыши, побег, диспетчера,</text>
    <text x="450" y="322" text-anchor="middle" font-size="18" fill="#cfd8dc">бомбоубежище, тир, симон и гонку!</text>
  </g>

  <rect id="jFade" x="0" y="0" width="900" height="480" fill="#000" opacity="0" style="transition: opacity 0.35s ease; pointer-events: none;" />
</svg>
`;
