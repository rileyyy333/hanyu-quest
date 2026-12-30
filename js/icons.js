// icons.js — 全套圆润 2px SVG 图标 + 可爱矢量角色 + 8 枚专属徽章 + 4 枚专属称号纹章
(function (root) {
  function svg(body, cls, size, vb) {
    size = size || 22; vb = vb || '0 0 24 24';
    return '<svg class="ico ' + (cls || '') + '" width="' + size + '" height="' + size + '" viewBox="' + vb + '" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + '</svg>';
  }

  const I = {
    home: function (s) { return svg('<path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V19a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9.5"/><path d="M9.5 21v-6a2.5 2.5 0 0 1 5 0v6"/>', '', s); },
    map: function (s) { return svg('<path d="M3 6.5l6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5V6.5z"/><path d="M9 4v13.5M15 6.5V20"/>', '', s); },
    user: function (s) { return svg('<circle cx="12" cy="8.5" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/>', '', s); },
    gift: function (s) { return svg('<rect x="3" y="8" width="18" height="4" rx="1.5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/><path d="M12 8v13"/><path d="M12 8H8.5a2 2 0 1 1 0-4C11 4 12 8 12 8z"/><path d="M12 8h3.5a2 2 0 1 0 0-4C13 4 12 8 12 8z"/>', '', s); },
    volume: function (s) { return svg('<path d="M11 5L6.5 9H3.5A1.5 1.5 0 0 0 2 10.5v3A1.5 1.5 0 0 0 3.5 15h3L11 19V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 6a8.5 8.5 0 0 1 0 12"/>', '', s); },
    volumeOff: function (s) { return svg('<path d="M11 5L6.5 9H3.5A1.5 1.5 0 0 0 2 10.5v3A1.5 1.5 0 0 0 3.5 15h3L11 19V5z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>', '', s); },
    mic: function (s) { return svg('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0"/><path d="M12 17.5V21M8.5 21h7"/>', '', s); },
    eye: function (s) { return svg('<path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="2.8"/>', '', s); },
    check: function (s) { return svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>', '', s); },
    x: function (s) { return svg('<path d="M6 6l12 12M18 6L6 18"/>', '', s); },
    minus: function (s) { return svg('<path d="M5 12h14"/>', '', s); },
    plus: function (s) { return svg('<path d="M12 5v14M5 12h14"/>', '', s); },
    lock: function (s) { return svg('<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/>', '', s); },
    star: function (s) { return '<svg class="ico star-on" width="' + (s || 18) + '" height="' + (s || 18) + '" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.7 5.6 6.2.9-4.5 4.3 1.1 6.2L12 17l-5.5 3 1.1-6.2-4.5-4.3 6.2-.9L12 3z"/></svg>'; },
    starOff: function (s) { return '<svg class="ico star-off" width="' + (s || 18) + '" height="' + (s || 18) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.7 5.6 6.2.9-4.5 4.3 1.1 6.2L12 17l-5.5 3 1.1-6.2-4.5-4.3 6.2-.9L12 3z"/></svg>'; },
    flame: function (s) { return '<svg class="ico" width="' + (s || 20) + '" height="' + (s || 20) + '" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.5 2.5c.4 3.4-2 5.3-3.1 6.8-1 1.3-1.4 2.5-1.4 3.7a4 4 0 0 0 8 0c0-1.6-.8-2.9-1.6-4.1.2 1.4-.4 2.3-1.2 2.6.5-2.6-.1-5.8-.7-9zM12 21a6.5 6.5 0 0 1-6.5-6.5c0-3 1.8-5.3 3.4-7.1C10.5 5.6 11.8 4 12.1 2c2.5 1.8 4.1 4.4 4.4 6.5.9.8 2 2.5 2 5.5A6.5 6.5 0 0 1 12 21z"/></svg>'; },
    coin: function (s) { return '<svg class="ico" width="' + (s || 18) + '" height="' + (s || 18) + '" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="#FFD166" stroke="#D99116" stroke-width="2"/><circle cx="12" cy="12" r="5.5" stroke="#D99116" stroke-width="1.6" stroke-dasharray="2 2"/><path d="M12 8.5v7M9.8 10.2h4.4" stroke="#A66500" stroke-width="1.8" stroke-linecap="round"/></svg>'; },
    sparkle: function (s) { return svg('<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z"/>', '', s); },
    chat: function (s) { return svg('<path d="M4 11.5C4 7.4 7.6 4 12 4s8 3.4 8 7.5-3.6 7.5-8 7.5c-1.2 0-2.4-.3-3.5-.7L4.5 20l1.1-3.3A7.2 7.2 0 0 1 4 11.5z"/><circle cx="9.5" cy="11.5" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="11.5" r="1" fill="currentColor" stroke="none"/><circle cx="14.5" cy="11.5" r="1" fill="currentColor" stroke="none"/>', '', s); },
    target: function (s) { return svg('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/>', '', s); },
    refresh: function (s) { return svg('<path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v5h-5"/>', '', s); },
    ticket: function (s) { return svg('<path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2.2a2 2 0 0 0 0 3.6V16a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2.2a2 2 0 0 0 0-3.6V8z"/><path d="M9.5 6v12" stroke-dasharray="2.5 2.5"/>', '', s); },
    award: function (s) { return svg('<circle cx="12" cy="9" r="5.5"/><path d="M8.5 13.8L7 21l5-2.5L17 21l-1.5-7.2"/>', '', s); },
    book: function (s) { return svg('<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21V5.5z"/><path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20"/>', '', s); },
    trash: function (s) { return svg('<path d="M4 7h16"/><path d="M9 7V4.5A1.5 1.5 0 0 1 10.5 3h3A1.5 1.5 0 0 1 15 4.5V7"/><path d="M6.5 7l1 12.5A2 2 0 0 0 9.5 21h5a2 2 0 0 0 2-1.5L17.5 7"/>', '', s); },
    chevron: function (s) { return svg('<path d="M9 6l6 6-6 6"/>', '', s); },
    download: function (s) { return svg('<path d="M12 4v11"/><path d="M7.5 11.5L12 16l4.5-4.5"/><path d="M4 19.5h16"/>', '', s); },
    upload: function (s) { return svg('<path d="M12 16V5"/><path d="M7.5 9.5L12 5l4.5 4.5"/><path d="M4 19.5h16"/>', '', s); },
    moon: function (s) { return svg('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>', '', s); },
    sun: function (s) { return svg('<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"/>', '', s); },
    info: function (s) { return svg('<circle cx="12" cy="12" r="9"/><path d="M12 16v-4.5"/><circle cx="12" cy="8.2" r="1" fill="currentColor" stroke="none"/>', '', s); },
    clock: function (s) { return svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>', '', s); }
  };

  function starsSvg(n, size) {
    let out = '<span class="stars-row" aria-label="' + n + ' / 3 sao">';
    for (let i = 0; i < 3; i++) out += i < n ? I.star(size || 18) : I.starOff(size || 18);
    return out + '</span>';
  }

  let clipSeq = 0;
  // 可爱矢量角色纸娃娃（角色 + 服装 + 帽子按角色头型精准适配，避免龙角/熊猫耳/丸子头穿模）
  function mascot(charId, hatId, topId, size) {
    size = size || 88;
    const isBoy = charId === 'char_boy', isGirl = charId === 'char_girl', isDragon = charId === 'char_dragon', isPanda = charId === 'char_panda';

    let body = '<path d="M28 95 C28 74, 72 74, 72 95 Z" fill="#FFB5C5" stroke="#3E2D28" stroke-width="2.6"/>';
    if (isBoy && !topId) body = '<path d="M28 95 C28 74, 72 74, 72 95 Z" fill="#89C2F5" stroke="#3E2D28" stroke-width="2.6"/><path d="M44 79 L50 86 L56 79" fill="none" stroke="#FFF" stroke-width="2.4" stroke-linecap="round"/>';
    if (isDragon && !topId) body = '<path d="M28 95 C28 74, 72 74, 72 95 Z" fill="#7ED9A4" stroke="#3E2D28" stroke-width="2.6"/><ellipse cx="50" cy="89" rx="11" ry="7" fill="#FFF3C4"/>';
    if (isPanda && !topId) body = '<path d="M28 95 C28 74, 72 74, 72 95 Z" fill="#3E2D28" stroke="#3E2D28" stroke-width="2.6"/><ellipse cx="50" cy="90" rx="12" ry="7" fill="#FFFDF8"/>';
    if (topId === 'top_tang') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#E65265" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M50 75 V95" stroke="#FFD166" stroke-width="2.6"/><circle cx="50" cy="82" r="2.2" fill="#FFD166"/><circle cx="50" cy="89" r="2.2" fill="#FFD166"/>';
    } else if (topId === 'top_cheong') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#4DA8A9" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M44 76 Q56 79 62 94" fill="none" stroke="#FFF3C4" stroke-width="2.4" stroke-linecap="round"/><circle cx="55" cy="83" r="2" fill="#FFF3C4"/>';
    } else if (topId === 'top_chef') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M35 80 H65 V95 H35 Z" fill="#FF7F9B" stroke="#3E2D28" stroke-width="2"/><path d="M42 86 H58" stroke="#FFF" stroke-width="2" stroke-linecap="round"/>';
    } else if (topId === 'top_hanfu') {
      body = '<path d="M25 95 C25 72, 75 72, 75 95 Z" fill="#FFF4DC" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M38 76 L58 95 M62 76 L46 91" stroke="#5FB894" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M34 89 H66" stroke="#E6A12E" stroke-width="2.4"/>';
    } else if (topId === 'top_hoodie') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#7ED9B8" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M44 78 V88 M56 78 V88" stroke="#FFFDF8" stroke-width="2.4" stroke-linecap="round"/><circle cx="44" cy="89" r="1.8" fill="#FFD166"/><circle cx="56" cy="89" r="1.8" fill="#FFD166"/>';
    } else if (topId === 'top_barista') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#FFF3E4" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M34 79 H66 V95 H34 Z" fill="#8C593A" stroke="#3E2D28" stroke-width="2"/>' +
        '<path d="M50 85c1-1.6 3-1.6 3.5 0 .4 1.5-1.5 3-3.5 4.2-2-1.2-3.9-2.7-3.5-4.2.5-1.6 2.5-1.6 3.5 0z" fill="#FFD166"/>';
    } else if (topId === 'top_date') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#FF8FAB" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M40 76 L50 83 L60 76" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2" stroke-linejoin="round"/>' +
        '<circle cx="50" cy="84" r="3" fill="#D44D73"/>';
    } else if (topId === 'top_blazer') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#C490E4" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M42 75 L50 89 L58 75" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2"/><circle cx="50" cy="90" r="2.2" fill="#FFD166"/>';
    } else if (topId === 'top_travel') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#E8B87D" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M44 76 V95 M56 76 V95" stroke="#FFFDF8" stroke-width="2"/><circle cx="44" cy="84" r="1.8" fill="#3E2D28"/><circle cx="56" cy="84" r="1.8" fill="#3E2D28"/>';
    } else if (topId === 'top_doctor') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#FFFFFF" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M43 75 L50 87 L57 75" fill="#7ED9B8" stroke="#3E2D28" stroke-width="2"/><path d="M36 86 H43 M39.5 82.5 V89.5" stroke="#E85D75" stroke-width="2.2" stroke-linecap="round"/>';
    } else if (topId === 'top_suit') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#5BA4E6" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M43 75 L50 84 L57 75" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2"/><path d="M50 81 L48 93 L50 95 L52 93 Z" fill="#E65265"/>';
    } else if (topId === 'top_pajama') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#FFE0A3" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<circle cx="38" cy="85" r="2.2" fill="#FFFDF8"/><circle cx="50" cy="88" r="2.2" fill="#FFFDF8"/><circle cx="62" cy="85" r="2.2" fill="#FFFDF8"/>';
    } else if (topId === 'top_uniform') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#4E6BA6" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M41 75 L50 86 L59 75" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2"/><path d="M35 89 H65" stroke="#FFD166" stroke-width="2.2"/>';
    } else if (topId === 'top_vest') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#3E4B5B" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M43 75 L50 87 L57 75" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2"/><circle cx="50" cy="91" r="2" fill="#FFD166"/>';
    } else if (topId === 'top_jersey') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#FF7B54" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M36 77 V95 M64 77 V95" stroke="#FFFDF8" stroke-width="2.6"/><circle cx="50" cy="86" r="4" fill="#FFD166"/>';
    } else if (topId === 'top_apron') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#FFF8E8" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M35 79 H65 V95 H35 Z" fill="#82C98A" stroke="#3E2D28" stroke-width="2"/><circle cx="50" cy="87" r="3.2" fill="#FFD166"/>';
    } else if (topId === 'top_cardigan') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#F8BBD0" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M45 75 V95 M55 75 V95" stroke="#FFFDF8" stroke-width="2.2"/><circle cx="50" cy="83" r="1.9" fill="#D44D73"/><circle cx="50" cy="90" r="1.9" fill="#D44D73"/>';
    } else if (topId === 'top_popcorn') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#7E6BC4" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M42 75 V95 M58 75 V95" stroke="#FFD166" stroke-width="2.4"/><path d="M42 84 H58" stroke="#FFFDF8" stroke-width="2"/>';
    } else if (topId === 'top_paw') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#A8E6CF" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<circle cx="50" cy="88" r="3.4" fill="#FF8B94"/><circle cx="45" cy="83" r="1.6" fill="#FF8B94"/><circle cx="50" cy="81" r="1.6" fill="#FF8B94"/><circle cx="55" cy="83" r="1.6" fill="#FF8B94"/>';
    } else if (topId === 'top_qipao') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#D93848" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M42 76 Q56 80 62 94" fill="none" stroke="#FFD166" stroke-width="2.6" stroke-linecap="round"/><circle cx="54" cy="84" r="2.2" fill="#FFD166"/>';
    } else if (topId === 'top_tech') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#2F3B52" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M50 75 V95" stroke="#48CAE4" stroke-width="2.4"/><path d="M35 86 H44 M56 86 H65" stroke="#48CAE4" stroke-width="2"/>';
    } else if (topId === 'top_cape') {
      body = '<path d="M24 95 C24 72, 76 72, 76 95 Z" fill="#6D5BD0" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M36 76 L50 86 L64 76" fill="#FFD166" stroke="#3E2D28" stroke-width="2"/><circle cx="50" cy="88" r="3" fill="#FFFDF8"/>';
    } else if (topId === 'top_tea') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#8CC5A8" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M40 76 L58 94" stroke="#FFFDF8" stroke-width="2.6" stroke-linecap="round"/><circle cx="52" cy="85" r="2.2" fill="#FFD166"/>';
    } else if (topId === 'top_train') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#3A639C" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M43 75 L50 85 L57 75" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2"/><path d="M35 89 H65" stroke="#FFD166" stroke-width="2.4"/>';
    } else if (topId === 'top_rider') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#FFB84C" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M50 75 V95" stroke="#3E2D28" stroke-width="2.2"/><path d="M34 86 H66" stroke="#FFFDF8" stroke-width="2.4"/>';
    } else if (topId === 'top_library') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#A47551" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M42 75 L50 87 L58 75" fill="#FFF8E8" stroke="#3E2D28" stroke-width="2"/><circle cx="50" cy="91" r="2" fill="#FFD166"/>';
    } else if (topId === 'top_raincoat') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#FFE169" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M50 75 V95" stroke="#5BA4E6" stroke-width="2.4"/><circle cx="42" cy="86" r="2.2" fill="#FFFDF8"/><circle cx="58" cy="86" r="2.2" fill="#FFFDF8"/>';
    } else if (topId === 'top_formal') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#FFE5EC" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M41 75 L50 84 L59 75" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2"/><circle cx="50" cy="87" r="3" fill="#FF6B93"/>';
    } else if (topId === 'top_ceo') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#2D3A4B" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M42 75 L50 88 L58 75" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2"/><path d="M50 80 L48 93 L50 95 L52 93 Z" fill="#FFD166"/>';
    } else if (topId === 'top_linen') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#E9DFCE" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M40 76 L56 94" stroke="#689F77" stroke-width="3" stroke-linecap="round"/><circle cx="49" cy="86" r="2" fill="#3E2D28"/>';
    } else if (topId === 'top_camera') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#89B4FA" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M38 76 V95 M62 76 V95" stroke="#3E2D28" stroke-width="2.4"/><rect x="44" y="83" width="12" height="9" rx="2" fill="#3E2D28"/><circle cx="50" cy="87.5" r="2.6" fill="#FFD166"/>';
    } else if (topId === 'top_globe') {
      body = '<path d="M25 95 C25 72, 75 72, 75 95 Z" fill="#4E5BA6" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<circle cx="40" cy="85" r="2" fill="#FFD166"/><circle cx="50" cy="88" r="2.4" fill="#FFFDF8"/><circle cx="60" cy="84" r="2" fill="#FFD166"/>';
    } else if (topId === 'top_street') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#FF6B5B" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M36 82 H64 M38 89 H62" stroke="#FFD166" stroke-width="2.4" stroke-linecap="round"/>';
    } else if (topId === 'top_robe') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#FFF8F0" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M40 76 L54 95 M60 76 L46 95" stroke="#89C2F5" stroke-width="2.4"/><path d="M35 88 H65" stroke="#89C2F5" stroke-width="2.6"/>';
    } else if (topId === 'top_museum') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#8D6E63" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M42 75 L50 86 L58 75" fill="#F5E6D3" stroke="#3E2D28" stroke-width="2"/><circle cx="50" cy="90" r="2.4" fill="#FFD166"/>';
    } else if (topId === 'top_spa') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#D8F3DC" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M41 76 L56 95" stroke="#74C69D" stroke-width="2.8" stroke-linecap="round"/><circle cx="48" cy="86" r="2.2" fill="#FFFDF8"/>';
    } else if (topId === 'top_baker') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#FFF5E4" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M35 79 H65 V95 H35 Z" fill="#FFB3C6" stroke="#3E2D28" stroke-width="2"/><circle cx="50" cy="87" r="3" fill="#FFFDF8"/>';
    } else if (topId === 'top_camp') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#52B788" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M50 75 V95" stroke="#3E2D28" stroke-width="2.2"/><path d="M35 86 H44 M56 86 H65" stroke="#FFD166" stroke-width="2.4"/>';
    } else if (topId === 'top_driver') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#2A9D8F" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M34 84 H66" stroke="#FFFDF8" stroke-width="3"/><path d="M50 75 V95" stroke="#FFD166" stroke-width="2.2"/>';
    } else if (topId === 'top_creator') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#F472B6" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M44 78 V88 M56 78 V88" stroke="#FFFDF8" stroke-width="2.4" stroke-linecap="round"/><circle cx="50" cy="89" r="2.6" fill="#FFD166"/>';
    } else if (topId === 'top_gamer') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#4C1D95" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M36 80 L50 88 L64 80" fill="none" stroke="#38BDF8" stroke-width="2.8" stroke-linecap="round"/>';
    } else if (topId === 'top_volunteer') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#F59E0B" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M43 75 L50 86 L57 75" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2"/><path d="M50 88c1-1.4 2.8-1.4 3.2 0 .4 1.4-1.4 2.8-3.2 3.8-1.8-1-3.6-2.4-3.2-3.8.4-1.4 2.2-1.4 3.2 0z" fill="#FFFDF8"/>';
    } else if (topId === 'top_campus') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#3B82F6" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M35 77 V95 M65 77 V95" stroke="#FFFDF8" stroke-width="3"/><circle cx="50" cy="86" r="3" fill="#FFD166"/>';
    } else if (topId === 'top_decor') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#FDE68A" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M36 78 V95 M64 78 V95" stroke="#92400E" stroke-width="2.6"/><rect x="43" y="84" width="14" height="8" rx="2" fill="#92400E"/>';
    } else if (topId === 'top_medic') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#EF4444" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M46 86 H54 M50 82 V90" stroke="#FFFDF8" stroke-width="2.8" stroke-linecap="round"/>';
    } else if (topId === 'top_mindful') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#C4B5FD" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M38 85 Q50 91 62 85" fill="none" stroke="#FFFDF8" stroke-width="2.4" stroke-linecap="round"/>';
    } else if (topId === 'top_expo') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#1E3A5F" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M42 75 L50 87 L58 75" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2"/><rect x="55" y="85" width="7" height="5" rx="1" fill="#FFD166"/>';
    } else if (topId === 'top_law') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#475569" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M43 75 L50 88 L57 75" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2"/><circle cx="50" cy="91" r="2.2" fill="#FFD166"/>';
    } else if (topId === 'top_craft') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#E07A5F" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M40 76 Q54 81 60 95" fill="none" stroke="#F4F1DE" stroke-width="2.6" stroke-linecap="round"/><circle cx="52" cy="84" r="2.2" fill="#FFD166"/>';
    } else if (topId === 'top_astro') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#F8FAFC" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<rect x="42" y="82" width="16" height="9" rx="2.5" fill="#38BDF8" stroke="#3E2D28" stroke-width="1.8"/>';
    } else if (topId === 'top_growth') {
      body = '<path d="M26 95 C26 73, 74 73, 74 95 Z" fill="#0F766E" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M42 75 L50 86 L58 75" fill="#FEF3C7" stroke="#3E2D28" stroke-width="2"/><path d="M36 90 H64" stroke="#FFD166" stroke-width="2.2"/>';
    } else if (topId === 'top_legend') {
      body = '<path d="M24 95 C24 72, 76 72, 76 95 Z" fill="#7C3AED" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M36 76 L50 88 L64 76" fill="#FFD166" stroke="#3E2D28" stroke-width="2"/><circle cx="50" cy="89" r="3.2" fill="#FF6B93"/>';
    }

    let head = '';
    const hasHat = !!hatId;
    const enclosesSides = hatId === 'hat_astro' || hatId === 'hat_towel' || hatId === 'hat_gamer' || hatId === 'hat_headphones';
    if (isBoy) {
      head = '<circle cx="50" cy="54" r="25" fill="#FFE6D4" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M25 50 C25 27, 75 27, 75 50 C68 41, 58 39, 50 42 C42 39, 32 41, 25 50 Z" fill="#4A352F" stroke="#3E2D28" stroke-width="2.4" stroke-linejoin="round"/>';
    } else if (isGirl) {
      // 戴宇航盔/毛巾帽/电竞耳机时自动收起外侧丸子头，彻底避免穿模
      const bunY = hasHat ? 45 : 40;
      const buns = enclosesSides ? '' :
        '<circle cx="22" cy="' + bunY + '" r="8.5" fill="#4A352F" stroke="#3E2D28" stroke-width="2.4"/><circle cx="78" cy="' + bunY + '" r="8.5" fill="#4A352F" stroke="#3E2D28" stroke-width="2.4"/>' +
        '<circle cx="23" cy="' + (bunY + 3) + '" r="2.8" fill="#FF8FA3"/><circle cx="77" cy="' + (bunY + 3) + '" r="2.8" fill="#FF8FA3"/>';
      head = buns +
        '<circle cx="50" cy="54" r="25" fill="#FFE6D4" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<path d="M26 49 C28 28, 72 28, 74 49 C64 40, 36 40, 26 49 Z" fill="#4A352F" stroke="#3E2D28" stroke-width="2.4"/>';
    } else if (isDragon) {
      // 戴宇航盔/毛巾帽时小龙角收入头盔内或避让，避免穿透帽檐
      const horns = (hatId === 'hat_astro' || hatId === 'hat_towel')
        ? '<path d="M35 34 L31 27 L41 31 Z" fill="#FFD166" stroke="#3E2D28" stroke-width="2" stroke-linejoin="round"/><path d="M65 34 L69 27 L59 31 Z" fill="#FFD166" stroke="#3E2D28" stroke-width="2" stroke-linejoin="round"/>'
        : hasHat
          ? '<path d="M26 40 L17 29 L33 34 Z" fill="#FFD166" stroke="#3E2D28" stroke-width="2.2" stroke-linejoin="round"/><path d="M74 40 L83 29 L67 34 Z" fill="#FFD166" stroke="#3E2D28" stroke-width="2.2" stroke-linejoin="round"/>'
          : '<path d="M31 35 L25 22 L39 30 Z" fill="#FFD166" stroke="#3E2D28" stroke-width="2.2" stroke-linejoin="round"/><path d="M69 35 L75 22 L61 30 Z" fill="#FFD166" stroke="#3E2D28" stroke-width="2.2" stroke-linejoin="round"/>';
      head = horns +
        '<circle cx="50" cy="54" r="25" fill="#9AE6B4" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<ellipse cx="50" cy="64" rx="14" ry="8" fill="#FFF7D6" opacity=".85"/>';
    } else {
      // 戴宇航盔/毛巾帽时熊猫圆耳略微内收，完整置于头盔内不穿模
      const ex = (hatId === 'hat_astro' || hatId === 'hat_towel') ? 32 : (hasHat ? 24 : 28);
      const ey = (hatId === 'hat_astro' || hatId === 'hat_towel') ? 34 : (hasHat ? 38 : 34);
      const er = (hatId === 'hat_astro' || hatId === 'hat_towel') ? 6.5 : 8.5;
      head = '<circle cx="' + ex + '" cy="' + ey + '" r="' + er + '" fill="#3E2D28"/><circle cx="' + (100 - ex) + '" cy="' + ey + '" r="' + er + '" fill="#3E2D28"/>' +
        '<circle cx="50" cy="54" r="25" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2.6"/>' +
        '<ellipse cx="39" cy="54" rx="6.5" ry="5.5" transform="rotate(-14 39 54)" fill="#3E2D28"/>' +
        '<ellipse cx="61" cy="54" rx="6.5" ry="5.5" transform="rotate(14 61 54)" fill="#3E2D28"/>';
    }

    const eyes = isPanda
      ? '<circle cx="40" cy="53.5" r="2.2" fill="#FFF"/><circle cx="60" cy="53.5" r="2.2" fill="#FFF"/>'
      : '<circle cx="40" cy="54" r="3" fill="#3E2D28"/><circle cx="60" cy="54" r="3" fill="#3E2D28"/><circle cx="41" cy="53" r="1" fill="#FFF"/><circle cx="61" cy="53" r="1" fill="#FFF"/>';
    const face = eyes +
      '<ellipse cx="33" cy="60" rx="4.2" ry="2.6" fill="#FF9AA2" opacity=".75"/><ellipse cx="67" cy="60" rx="4.2" ry="2.6" fill="#FF9AA2" opacity=".75"/>' +
      '<path d="M45 62 Q50 67 55 62" fill="none" stroke="#3E2D28" stroke-width="2.3" stroke-linecap="round"/>';

    let hat = '';
    if (hatId === 'hat_cap') {
      hat = '<path d="M26 35 C28 18, 72 18, 74 35 Z" fill="#5BA4E6" stroke="#3E2D28" stroke-width="2.4"/>' +
        '<path d="M23 35 Q50 30 82 37" fill="none" stroke="#3E2D28" stroke-width="3.4" stroke-linecap="round"/>' +
        '<circle cx="50" cy="21" r="3" fill="#FFD166" stroke="#3E2D28" stroke-width="1.8"/>';
    } else if (hatId === 'hat_crown') {
      hat = '<path d="M33 32 L30 15 L42 23 L50 11 L58 23 L70 15 L67 32 Z" fill="#FFD166" stroke="#3E2D28" stroke-width="2.3" stroke-linejoin="round"/>' +
        '<circle cx="50" cy="24" r="2.6" fill="#FF6B8B"/>';
    } else if (hatId === 'hat_chef') {
      hat = '<path d="M30 34 C24 22, 36 14, 42 20 C46 11, 54 11, 58 20 C64 14, 76 22, 70 34 Z" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2.3" stroke-linejoin="round"/>' +
        '<rect x="31" y="30" width="38" height="6" rx="2.5" fill="#FF7F9B" stroke="#3E2D28" stroke-width="2"/>';
    } else if (hatId === 'hat_lantern') {
      hat = '<path d="M28 34 C30 18, 70 18, 72 34 Z" fill="#D94A38" stroke="#3E2D28" stroke-width="2.4"/>' +
        '<path d="M27 34 Q50 30 73 34" fill="none" stroke="#FFD166" stroke-width="3.4" stroke-linecap="round"/>' +
        '<circle cx="50" cy="20" r="3.6" fill="#FFD166" stroke="#3E2D28" stroke-width="1.8"/>';
    } else if (hatId === 'hat_headphones') {
      hat = '<path d="M23 50 C23 22, 77 22, 77 50" fill="none" stroke="#3E2D28" stroke-width="3.6" stroke-linecap="round"/>' +
        '<path d="M25 48 C25 24, 75 24, 75 48" fill="none" stroke="#7ED9B8" stroke-width="2" stroke-linecap="round"/>' +
        '<rect x="18" y="45" width="9" height="16" rx="4.5" fill="#5BA4E6" stroke="#3E2D28" stroke-width="2.2"/>' +
        '<rect x="73" y="45" width="9" height="16" rx="4.5" fill="#5BA4E6" stroke="#3E2D28" stroke-width="2.2"/>';
    } else if (hatId === 'hat_beret') {
      hat = '<ellipse cx="50" cy="27" rx="25" ry="10" transform="rotate(-8 50 27)" fill="#A66E4E" stroke="#3E2D28" stroke-width="2.4"/>' +
        '<path d="M49 17 L52 12" stroke="#3E2D28" stroke-width="2.6" stroke-linecap="round"/>' +
        '<path d="M31 33 Q50 29 69 32" fill="none" stroke="#6E442C" stroke-width="2.6" stroke-linecap="round"/>';
    } else if (hatId === 'hat_heart') {
      hat = '<path d="M27 40 C30 22, 70 22, 73 40" fill="none" stroke="#FF799F" stroke-width="3.2" stroke-linecap="round"/>' +
        '<path d="M38 24 L35 16 M62 24 L65 16" stroke="#3E2D28" stroke-width="2"/>' +
        '<path d="M35 14c1.2-2 3.8-2 4.4 0 .5 2-2 4-4.4 5.4-2.4-1.4-4.9-3.4-4.4-5.4.6-2 3.2-2 4.4 0z" fill="#FF6B93" stroke="#3E2D28" stroke-width="1.6"/>' +
        '<path d="M65 14c1.2-2 3.8-2 4.4 0 .5 2-2 4-4.4 5.4-2.4-1.4-4.9-3.4-4.4-5.4.6-2 3.2-2 4.4 0z" fill="#FF6B93" stroke="#3E2D28" stroke-width="1.6"/>';
    } else if (hatId === 'hat_visor') {
      hat = '<path d="M24 34 C28 20, 72 20, 76 34 Z" fill="#C490E4" stroke="#3E2D28" stroke-width="2.3"/>' +
        '<ellipse cx="50" cy="35" rx="29" ry="5" fill="#FF8FAB" stroke="#3E2D28" stroke-width="2.2"/>';
    } else if (hatId === 'hat_pilot') {
      hat = '<path d="M25 33 L29 19 H71 L75 33 Z" fill="#375A8C" stroke="#3E2D28" stroke-width="2.4" stroke-linejoin="round"/>' +
        '<path d="M24 33 Q50 29 76 33" fill="none" stroke="#FFD166" stroke-width="3.2" stroke-linecap="round"/>' +
        '<circle cx="50" cy="25" r="3.4" fill="#FFD166" stroke="#3E2D28" stroke-width="1.6"/>';
    } else if (hatId === 'hat_nurse') {
      hat = '<path d="M30 33 L34 18 H66 L70 33 Z" fill="#FFFFFF" stroke="#3E2D28" stroke-width="2.3" stroke-linejoin="round"/>' +
        '<path d="M46 25.5 H54 M50 21.5 V29.5" stroke="#E85D75" stroke-width="2.6" stroke-linecap="round"/>';
    } else if (hatId === 'hat_glasses') {
      hat = '<circle cx="39" cy="54" r="8.5" fill="rgba(255,255,255,0.28)" stroke="#3E2D28" stroke-width="2.4"/>' +
        '<circle cx="61" cy="54" r="8.5" fill="rgba(255,255,255,0.28)" stroke="#3E2D28" stroke-width="2.4"/>' +
        '<path d="M47.5 54 H52.5 M25 52 L30.5 53 M69.5 53 L75 52" stroke="#3E2D28" stroke-width="2.2"/>';
    } else if (hatId === 'hat_bandana') {
      hat = '<path d="M25 38 Q50 26 75 38" fill="none" stroke="#FF9F68" stroke-width="6.5" stroke-linecap="round"/>' +
        '<path d="M25 38 Q50 26 75 38" fill="none" stroke="#3E2D28" stroke-width="1.6" stroke-linecap="round"/>' +
        '<circle cx="50" cy="28" r="4.5" fill="#FFD166" stroke="#3E2D28" stroke-width="1.8"/>';
    } else if (hatId === 'hat_grad') {
      hat = '<path d="M22 28 L50 18 L78 28 L50 37 Z" fill="#374151" stroke="#3E2D28" stroke-width="2.3" stroke-linejoin="round"/>' +
        '<path d="M72 30 V41" stroke="#FFD166" stroke-width="2.4" stroke-linecap="round"/><circle cx="72" cy="42" r="2.6" fill="#FFD166"/>';
    } else if (hatId === 'hat_bowtie') {
      hat = '<path d="M58 28 L72 22 L70 35 Z M58 28 L46 21 L49 34 Z" fill="#FFD166" stroke="#3E2D28" stroke-width="2" stroke-linejoin="round"/>' +
        '<circle cx="58" cy="28" r="3" fill="#FF8FAB" stroke="#3E2D28" stroke-width="1.6"/>';
    } else if (hatId === 'hat_sweatband') {
      hat = '<path d="M25 40 Q50 32 75 40" fill="none" stroke="#FF7B54" stroke-width="7.5" stroke-linecap="round"/>' +
        '<path d="M27 40 Q50 34 73 40" fill="none" stroke="#FFFDF8" stroke-width="2" stroke-linecap="round"/>';
    } else if (hatId === 'hat_straw') {
      hat = '<ellipse cx="50" cy="34" rx="31" ry="6.5" fill="#F6D07C" stroke="#3E2D28" stroke-width="2.3"/>' +
        '<path d="M31 33 C33 17, 67 17, 69 33 Z" fill="#F6D07C" stroke="#3E2D28" stroke-width="2.3"/>' +
        '<path d="M31 31 Q50 28 69 31" fill="none" stroke="#82C98A" stroke-width="3.2"/>';
    } else if (hatId === 'hat_ribbon') {
      hat = '<path d="M50 28 C40 16, 26 22, 34 32 C40 34, 46 31, 50 28 Z M50 28 C60 16, 74 22, 66 32 C60 34, 54 31, 50 28 Z" fill="#FF8FAB" stroke="#3E2D28" stroke-width="2.1"/>' +
        '<circle cx="50" cy="28" r="3.8" fill="#FFE0EB" stroke="#3E2D28" stroke-width="1.8"/>';
    } else if (hatId === 'hat_3d') {
      hat = '<rect x="29" y="47" width="18" height="12" rx="3" fill="#FF6B8B" opacity=".82" stroke="#3E2D28" stroke-width="2.2"/>' +
        '<rect x="53" y="47" width="18" height="12" rx="3" fill="#48CAE4" opacity=".82" stroke="#3E2D28" stroke-width="2.2"/>' +
        '<path d="M47 52 H53" stroke="#3E2D28" stroke-width="2.4"/>';
    } else if (hatId === 'hat_cat') {
      hat = '<path d="M27 38 C31 23, 69 23, 73 38" fill="none" stroke="#3E2D28" stroke-width="2.8" stroke-linecap="round"/>' +
        '<path d="M30 33 L27 16 L41 25 Z" fill="#FFE5EC" stroke="#3E2D28" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<path d="M70 33 L73 16 L59 25 Z" fill="#FFE5EC" stroke="#3E2D28" stroke-width="2.2" stroke-linejoin="round"/>';
    } else if (hatId === 'hat_lion') {
      hat = '<path d="M25 36 C27 16, 73 16, 75 36 Z" fill="#E63946" stroke="#3E2D28" stroke-width="2.4"/>' +
        '<circle cx="38" cy="26" r="4" fill="#FFFDF8" stroke="#3E2D28" stroke-width="1.8"/><circle cx="62" cy="26" r="4" fill="#FFFDF8" stroke="#3E2D28" stroke-width="1.8"/>' +
        '<circle cx="50" cy="18" r="4.2" fill="#FFD166" stroke="#3E2D28" stroke-width="1.8"/>';
    } else if (hatId === 'hat_vr') {
      hat = '<rect x="26" y="45" width="48" height="16" rx="7" fill="#2F3B52" stroke="#3E2D28" stroke-width="2.4"/>' +
        '<rect x="31" y="49" width="38" height="8" rx="4" fill="#48CAE4"/>';
    } else if (hatId === 'hat_star') {
      hat = '<path d="M30 33 L28 19 L41 26 L50 12 L59 26 L72 19 L70 33 Z" fill="#9D8DF1" stroke="#3E2D28" stroke-width="2.3" stroke-linejoin="round"/>' +
        '<path d="M50 18 l1.8 4 4.2.5-3.1 2.8.8 4.2-3.7-2-3.7 2 .8-4.2-3.1-2.8 4.2-.5z" fill="#FFD166"/>';
    } else if (hatId === 'hat_bamboo') {
      hat = '<path d="M16 36 L50 17 L84 36 Z" fill="#E8D2A6" stroke="#3E2D28" stroke-width="2.3" stroke-linejoin="round"/>' +
        '<path d="M34 32 Q50 28 66 32" fill="none" stroke="#689F77" stroke-width="3"/>';
    } else if (hatId === 'hat_conductor') {
      hat = '<path d="M26 33 L30 19 H70 L74 33 Z" fill="#3A639C" stroke="#3E2D28" stroke-width="2.3" stroke-linejoin="round"/>' +
        '<path d="M24 33 Q50 29 76 33" fill="none" stroke="#FFD166" stroke-width="3.2"/><rect x="45" y="23" width="10" height="5" rx="2" fill="#FFD166"/>';
    } else if (hatId === 'hat_helmet') {
      hat = '<path d="M23 42 C24 18, 76 18, 77 42 Z" fill="#FFB84C" stroke="#3E2D28" stroke-width="2.4"/>' +
        '<rect x="33" y="29" width="34" height="8" rx="4" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2"/>';
    } else if (hatId === 'hat_monocle') {
      hat = '<circle cx="39" cy="54" r="8" fill="rgba(255,255,255,0.28)" stroke="#A47551" stroke-width="2.4"/>' +
        '<circle cx="61" cy="54" r="8" fill="rgba(255,255,255,0.28)" stroke="#A47551" stroke-width="2.4"/>' +
        '<path d="M47 54 H53" stroke="#A47551" stroke-width="2.2"/>';
    } else if (hatId === 'hat_rain') {
      hat = '<path d="M22 36 C25 18, 75 18, 78 36 Q50 32 22 36 Z" fill="#FFE169" stroke="#3E2D28" stroke-width="2.3"/>' +
        '<path d="M28 33 Q50 29 72 33" fill="none" stroke="#5BA4E6" stroke-width="3"/>';
    } else if (hatId === 'hat_veil') {
      hat = '<path d="M30 34 C35 20, 65 20, 70 34" fill="none" stroke="#FFD166" stroke-width="3" stroke-linecap="round"/>' +
        '<circle cx="38" cy="26" r="3" fill="#FFFDF8" stroke="#3E2D28" stroke-width="1.6"/>' +
        '<circle cx="50" cy="22" r="3.6" fill="#FFFDF8" stroke="#3E2D28" stroke-width="1.6"/>' +
        '<circle cx="62" cy="26" r="3" fill="#FFFDF8" stroke="#3E2D28" stroke-width="1.6"/>';
    } else if (hatId === 'hat_fedora') {
      hat = '<ellipse cx="50" cy="34" rx="30" ry="5.5" fill="#2D3A4B" stroke="#3E2D28" stroke-width="2.2"/>' +
        '<path d="M30 33 L35 19 H65 L70 33 Z" fill="#2D3A4B" stroke="#3E2D28" stroke-width="2.2"/>' +
        '<path d="M32 30 H68" stroke="#FFD166" stroke-width="3"/>';
    } else if (hatId === 'hat_herb') {
      hat = '<path d="M28 30 L72 24" stroke="#689F77" stroke-width="3.2" stroke-linecap="round"/>' +
        '<circle cx="66" cy="24" r="5" fill="#8CC5A8" stroke="#3E2D28" stroke-width="1.8"/><circle cx="72" cy="20" r="3.2" fill="#FFD166" stroke="#3E2D28" stroke-width="1.5"/>';
    } else if (hatId === 'hat_artist') {
      hat = '<ellipse cx="50" cy="27" rx="25" ry="10" transform="rotate(8 50 27)" fill="#7E6BC4" stroke="#3E2D28" stroke-width="2.4"/>' +
        '<path d="M51 17 L48 12" stroke="#3E2D28" stroke-width="2.6" stroke-linecap="round"/>' +
        '<circle cx="60" cy="27" r="3" fill="#FFD166"/>';
    } else if (hatId === 'hat_explorer') {
      hat = '<ellipse cx="50" cy="34" rx="30" ry="6" fill="#D9A760" stroke="#3E2D28" stroke-width="2.3"/>' +
        '<path d="M30 33 C32 17, 68 17, 70 33 Z" fill="#D9A760" stroke="#3E2D28" stroke-width="2.3"/>' +
        '<circle cx="50" cy="25" r="4" fill="#5BA4E6" stroke="#3E2D28" stroke-width="1.6"/>';
    } else if (hatId === 'hat_skewer') {
      hat = '<path d="M28 34 C30 18, 70 18, 72 34 Z" fill="#FF6B5B" stroke="#3E2D28" stroke-width="2.3"/>' +
        '<path d="M27 34 Q50 30 73 34" fill="none" stroke="#FFD166" stroke-width="3.2"/><circle cx="50" cy="21" r="3.5" fill="#FFD166" stroke="#3E2D28" stroke-width="1.6"/>';
    } else if (hatId === 'hat_sleepmask') {
      hat = '<rect x="27" y="25" width="46" height="14" rx="7" fill="#BFDBFE" stroke="#3E2D28" stroke-width="2.2"/>' +
        '<path d="M36 32 Q40 35 44 32 M56 32 Q60 35 64 32" fill="none" stroke="#3E2D28" stroke-width="2" stroke-linecap="round"/>';
    } else if (hatId === 'hat_scholar') {
      hat = '<ellipse cx="50" cy="34" rx="29" ry="5.5" fill="#8D6E63" stroke="#3E2D28" stroke-width="2.2"/>' +
        '<path d="M31 33 L35 19 H65 L69 33 Z" fill="#8D6E63" stroke="#3E2D28" stroke-width="2.2"/><path d="M33 30 H67" stroke="#FFD166" stroke-width="2.8"/>';
    } else if (hatId === 'hat_towel') {
      hat = '<circle cx="24" cy="32" r="8" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2.2"/><circle cx="76" cy="32" r="8" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2.2"/>' +
        '<path d="M27 35 C31 20, 69 20, 73 35 Z" fill="#D8F3DC" stroke="#3E2D28" stroke-width="2.2"/>';
    } else if (hatId === 'hat_cupcake') {
      hat = '<path d="M28 34 C28 17, 72 17, 72 34 Z" fill="#FFF5E4" stroke="#3E2D28" stroke-width="2.3"/>' +
        '<circle cx="50" cy="17" r="4.5" fill="#FF6B8B" stroke="#3E2D28" stroke-width="1.8"/><path d="M30 33 H70" stroke="#FFB3C6" stroke-width="3.2"/>';
    } else if (hatId === 'hat_bucket') {
      hat = '<path d="M22 36 L29 21 H71 L78 36 Q50 32 22 36 Z" fill="#52B788" stroke="#3E2D28" stroke-width="2.3"/>' +
        '<path d="M28 31 H72" stroke="#FFD166" stroke-width="2.8"/>';
    } else if (hatId === 'hat_racing') {
      hat = '<path d="M26 35 C28 18, 72 18, 74 35 Z" fill="#2A9D8F" stroke="#3E2D28" stroke-width="2.3"/>' +
        '<path d="M23 35 Q50 30 81 37" fill="none" stroke="#3E2D28" stroke-width="3.4" stroke-linecap="round"/><path d="M46 21 L54 21 L49 30" fill="none" stroke="#FFD166" stroke-width="2.4" stroke-linecap="round"/>';
    } else if (hatId === 'hat_ringlight') {
      hat = '<path d="M27 39 C31 23, 69 23, 73 39" fill="none" stroke="#F472B6" stroke-width="3.2" stroke-linecap="round"/>' +
        '<circle cx="50" cy="18" r="7" fill="none" stroke="#FFD166" stroke-width="3"/>';
    } else if (hatId === 'hat_gamer') {
      hat = '<path d="M23 50 C23 22, 77 22, 77 50" fill="none" stroke="#4C1D95" stroke-width="3.8" stroke-linecap="round"/>' +
        '<rect x="17" y="45" width="9" height="16" rx="4.5" fill="#38BDF8" stroke="#3E2D28" stroke-width="2.2"/>' +
        '<rect x="74" y="45" width="9" height="16" rx="4.5" fill="#38BDF8" stroke="#3E2D28" stroke-width="2.2"/>';
    } else if (hatId === 'hat_sunflower') {
      hat = '<ellipse cx="50" cy="34" rx="29" ry="6" fill="#FDE047" stroke="#3E2D28" stroke-width="2.2"/>' +
        '<path d="M31 33 C33 18, 67 18, 69 33 Z" fill="#F59E0B" stroke="#3E2D28" stroke-width="2.2"/><circle cx="50" cy="25" r="4" fill="#78350F"/>';
    } else if (hatId === 'hat_oxford') {
      hat = '<path d="M23 29 L50 18 L77 29 L50 38 Z" fill="#1D4ED8" stroke="#3E2D28" stroke-width="2.3" stroke-linejoin="round"/>' +
        '<path d="M71 31 V41" stroke="#FFD166" stroke-width="2.4" stroke-linecap="round"/>';
    } else if (hatId === 'hat_painter') {
      hat = '<ellipse cx="50" cy="27" rx="25" ry="10" transform="rotate(-7 50 27)" fill="#F59E0B" stroke="#3E2D28" stroke-width="2.3"/>' +
        '<circle cx="42" cy="27" r="2.5" fill="#EF4444"/><circle cx="54" cy="25" r="2.5" fill="#3B82F6"/>';
    } else if (hatId === 'hat_medic') {
      hat = '<path d="M27 34 C29 18, 71 18, 73 34 Z" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2.3"/>' +
        '<path d="M46 26 H54 M50 22 V30" stroke="#EF4444" stroke-width="2.8" stroke-linecap="round"/>';
    } else if (hatId === 'hat_cloud') {
      hat = '<path d="M28 38 C32 24, 68 24, 72 38" fill="none" stroke="#A78BFA" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M38 27a6 6 0 0 1 11-2 6 6 0 0 1 11 2 5 5 0 0 1 0 9H38a5 5 0 0 1 0-9z" fill="#FFFDF8" stroke="#3E2D28" stroke-width="1.8"/>';
    } else if (hatId === 'hat_badgehat') {
      hat = '<path d="M26 34 L30 20 H70 L74 34 Z" fill="#1E3A5F" stroke="#3E2D28" stroke-width="2.3"/>' +
        '<path d="M25 34 Q50 30 75 34" fill="none" stroke="#38BDF8" stroke-width="3"/><circle cx="50" cy="26" r="3.5" fill="#FFD166"/>';
    } else if (hatId === 'hat_scales') {
      hat = '<path d="M27 34 C29 18, 71 18, 73 34 Z" fill="#475569" stroke="#3E2D28" stroke-width="2.3"/>' +
        '<path d="M42 26 H58 M50 22 V30" stroke="#FFD166" stroke-width="2.4" stroke-linecap="round"/>';
    } else if (hatId === 'hat_embroidery') {
      hat = '<path d="M28 34 C30 18, 70 18, 72 34 Z" fill="#E07A5F" stroke="#3E2D28" stroke-width="2.3"/>' +
        '<path d="M31 32 Q50 27 69 32" fill="none" stroke="#FFD166" stroke-width="3.2"/><circle cx="50" cy="24" r="3.5" fill="#81B29A" stroke="#3E2D28" stroke-width="1.5"/>';
    } else if (hatId === 'hat_astro') {
      hat = '<circle cx="50" cy="50" r="30" fill="rgba(186,230,253,0.22)" stroke="#38BDF8" stroke-width="2.8"/>' +
        '<path d="M34 28 Q50 22 66 28" fill="none" stroke="#FFFDF8" stroke-width="2.6" stroke-linecap="round"/>';
    } else if (hatId === 'hat_clock') {
      hat = '<path d="M30 34 L34 18 H66 L70 34 Z" fill="#0F766E" stroke="#3E2D28" stroke-width="2.3"/>' +
        '<circle cx="50" cy="26" r="5" fill="#FEF3C7" stroke="#3E2D28" stroke-width="1.6"/><path d="M50 23 V26 H53" stroke="#3E2D28" stroke-width="1.6" stroke-linecap="round"/>';
    } else if (hatId === 'hat_legend') {
      hat = '<path d="M29 33 L26 16 L40 24 L50 10 L60 24 L74 16 L71 33 Z" fill="#FFD166" stroke="#3E2D28" stroke-width="2.3" stroke-linejoin="round"/>' +
        '<circle cx="38" cy="26" r="2.4" fill="#38BDF8"/><circle cx="50" cy="23" r="3.2" fill="#EC4899"/><circle cx="62" cy="26" r="2.4" fill="#A855F7"/>';
    }

    const clipId = 'mc_' + (++clipSeq);
    return '<svg class="mascot-svg" width="' + size + '" height="' + size + '" viewBox="0 0 100 100" aria-hidden="true">' +
      '<defs><clipPath id="' + clipId + '"><circle cx="50" cy="54" r="44"/></clipPath></defs>' +
      '<circle cx="50" cy="54" r="44" fill="var(--primary-soft)"/>' +
      '<circle cx="20" cy="24" r="3" fill="#FFD166" opacity=".8"/><circle cx="82" cy="28" r="2.2" fill="#FF9EBB" opacity=".8"/>' +
      '<g clip-path="url(#' + clipId + ')">' + body + '</g>' + head + face + hat + '</svg>';
  }

  // NPC 专属可爱头像（50 张地图各有专属角色）
  function npcAvatar(mapIdx, size) {
    size = size || 58;
    const bg = ['#FFE8EE', '#E8F4FD', '#EDF8F0', '#F5EAE2', '#FFE6F0', '#F4EAFF', '#E6F3FF', '#E8FAF3', '#EEF2FF', '#FFF3E4',
      '#EAF0FF', '#FFF4DE', '#FFEBE3', '#E8F9EC', '#FFE8F2', '#EFE8FF', '#E8FAF5', '#FFEAE8', '#E5F7FF', '#F3EBFF',
      '#E8F7EE', '#E6F0FF', '#FFF2DF', '#F5EFE6', '#EAF6FF', '#FFEBF2', '#EDF1F8', '#EDF7ED', '#F1ECFF', '#E8F4FF',
      '#FFECE8', '#EAF4FF', '#F4EFE8', '#E8F8EE', '#FFF0F5', '#E8F7EE', '#E6F8F5', '#FFEBF4', '#EFEAFF', '#FFF6E0',
      '#EAF2FF', '#FFF5E4', '#FFEBEA', '#F2EEFF', '#EAF0F8', '#EDF1F5', '#FFF0E8', '#E8F2FF', '#E8F7F4', '#F5EBFF'][mapIdx] || '#FFF4E6';
    const hats = [
      '<path d="M28 36 C24 22, 38 18, 42 24 C46 15, 54 15, 58 24 C62 18, 76 22, 72 36 Z" fill="#FFF" stroke="#3E2D28" stroke-width="2.4"/>',
      '<circle cx="50" cy="23" r="9" fill="#9E8B84" stroke="#3E2D28" stroke-width="2.3"/><path d="M26 48 C28 28, 72 28, 74 48 C62 40, 38 40, 26 48 Z" fill="#9E8B84" stroke="#3E2D28" stroke-width="2.3"/>',
      '<path d="M26 52 C26 26, 74 26, 74 52 C64 41, 36 41, 26 52 Z" fill="#6B4C3B" stroke="#3E2D28" stroke-width="2.3"/>',
      '<path d="M27 42 C28 24, 72 24, 73 42 Z" fill="#7A523B" stroke="#3E2D28" stroke-width="2.3"/><path d="M23 42 Q50 37 78 44" fill="none" stroke="#3E2D28" stroke-width="3" stroke-linecap="round"/>',
      '<path d="M25 53 C25 25, 75 25, 75 53 C64 41, 36 41, 25 53 Z" fill="#5A3A31" stroke="#3E2D28" stroke-width="2.3"/><path d="M74 24c2-3 6-3 7 0 1 3-3 6-7 9-4-3-8-6-7-9 1-3 5-3 7 0z" fill="#FF6B93" stroke="#3E2D28" stroke-width="1.6"/>',
      '<path d="M26 52 C26 26, 74 26, 74 52 C64 41, 36 41, 26 52 Z" fill="#5A3A31" stroke="#3E2D28" stroke-width="2.3"/><circle cx="71" cy="31" r="6" fill="#C490E4" stroke="#3E2D28" stroke-width="2"/>',
      '<path d="M27 39 L31 25 H69 L73 39 Z" fill="#375A8C" stroke="#3E2D28" stroke-width="2.3"/><path d="M26 39 Q50 35 74 39" stroke="#FFD166" stroke-width="3" fill="none"/>',
      '<path d="M31 38 L35 23 H65 L69 38 Z" fill="#FFFFFF" stroke="#3E2D28" stroke-width="2.3"/><path d="M46 30.5 H54 M50 26.5 V34.5" stroke="#E85D75" stroke-width="2.6" stroke-linecap="round"/>',
      '<path d="M26 50 C26 27, 74 27, 74 50 C64 40, 36 40, 26 50 Z" fill="#3E2D28" stroke="#3E2D28" stroke-width="2.3"/><circle cx="41" cy="56" r="6.5" fill="none" stroke="#3E2D28" stroke-width="2"/><circle cx="59" cy="56" r="6.5" fill="none" stroke="#3E2D28" stroke-width="2"/><path d="M47.5 56 H52.5" stroke="#3E2D28" stroke-width="2"/>',
      '<circle cx="50" cy="24" r="8.5" fill="#6B4C3B" stroke="#3E2D28" stroke-width="2.2"/><path d="M26 50 C28 29, 72 29, 74 50 C62 41, 38 41, 26 50 Z" fill="#6B4C3B" stroke="#3E2D28" stroke-width="2.3"/>',
      '<path d="M22 33 L50 22 L78 33 L50 42 Z" fill="#374151" stroke="#3E2D28" stroke-width="2.2"/><path d="M72 35 V45" stroke="#FFD166" stroke-width="2.4" stroke-linecap="round"/>',
      '<path d="M26 50 C26 27, 74 27, 74 50 C64 40, 36 40, 26 50 Z" fill="#4A352F" stroke="#3E2D28" stroke-width="2.3"/><circle cx="67" cy="34" r="4.5" fill="#FFD166" stroke="#3E2D28" stroke-width="1.8"/>',
      '<path d="M27 42 Q50 35 73 42" fill="none" stroke="#FF7B54" stroke-width="7" stroke-linecap="round"/><path d="M28 42 Q50 37 72 42" fill="none" stroke="#FFFDF8" stroke-width="2" stroke-linecap="round"/>',
      '<ellipse cx="50" cy="36" rx="28" ry="6" fill="#F6D07C" stroke="#3E2D28" stroke-width="2.2"/><path d="M32 35 C34 21, 66 21, 68 35 Z" fill="#F6D07C" stroke="#3E2D28" stroke-width="2.2"/>',
      '<path d="M26 52 C26 26, 74 26, 74 52 C64 41, 36 41, 26 52 Z" fill="#9D6B53" stroke="#3E2D28" stroke-width="2.3"/><path d="M40 30 L50 24 L60 30" fill="#FF8FAB" stroke="#3E2D28" stroke-width="2"/>',
      '<path d="M26 50 C26 27, 74 27, 74 50 C64 40, 36 40, 26 50 Z" fill="#4A352F" stroke="#3E2D28" stroke-width="2.3"/><rect x="33" y="50" width="14" height="10" rx="2.5" fill="#FF6B8B" opacity=".8" stroke="#3E2D28" stroke-width="1.8"/><rect x="53" y="50" width="14" height="10" rx="2.5" fill="#48CAE4" opacity=".8" stroke="#3E2D28" stroke-width="1.8"/>',
      '<path d="M31 38 L28 21 L42 30 Z" fill="#FFE5EC" stroke="#3E2D28" stroke-width="2.2"/><path d="M69 38 L72 21 L58 30 Z" fill="#FFE5EC" stroke="#3E2D28" stroke-width="2.2"/><path d="M26 50 C28 30, 72 30, 74 50 C62 41, 38 41, 26 50 Z" fill="#6B4C3B" stroke="#3E2D28" stroke-width="2.3"/>',
      '<circle cx="50" cy="24" r="9" fill="#B8B0AC" stroke="#3E2D28" stroke-width="2.2"/><path d="M26 50 C28 29, 72 29, 74 50 C62 41, 38 41, 26 50 Z" fill="#B8B0AC" stroke="#3E2D28" stroke-width="2.3"/><circle cx="62" cy="28" r="3.5" fill="#E63946"/>',
      '<path d="M26 48 C26 26, 74 26, 74 48 C64 39, 36 39, 26 48 Z" fill="#2F3B52" stroke="#3E2D28" stroke-width="2.3"/><rect x="31" y="49" width="38" height="12" rx="6" fill="#48CAE4" stroke="#3E2D28" stroke-width="2"/>',
      '<path d="M25 53 C25 25, 75 25, 75 53 C64 41, 36 41, 25 53 Z" fill="#5A3A31" stroke="#3E2D28" stroke-width="2.3"/><path d="M50 18 l2.4 5 5.4.7-4 3.6 1 5.4-4.8-2.6-4.8 2.6 1-5.4-4-3.6 5.4-.7z" fill="#FFD166" stroke="#3E2D28" stroke-width="1.6"/>',
      '<path d="M26 52 C26 26, 74 26, 74 52 C64 41, 36 41, 26 52 Z" fill="#4A352F" stroke="#3E2D28" stroke-width="2.3"/><path d="M30 28 L72 22" stroke="#689F77" stroke-width="3" stroke-linecap="round"/><circle cx="68" cy="22" r="4.5" fill="#8CC5A8" stroke="#3E2D28" stroke-width="1.6"/>',
      '<path d="M27 39 L31 25 H69 L73 39 Z" fill="#3A639C" stroke="#3E2D28" stroke-width="2.3"/><path d="M26 39 Q50 35 74 39" stroke="#FFD166" stroke-width="3" fill="none"/>',
      '<path d="M25 44 C26 21, 74 21, 75 44 Z" fill="#FFB84C" stroke="#3E2D28" stroke-width="2.3"/><rect x="35" y="32" width="30" height="7" rx="3.5" fill="#FFFDF8" stroke="#3E2D28" stroke-width="1.8"/>',
      '<circle cx="50" cy="24" r="8.5" fill="#7D6B62" stroke="#3E2D28" stroke-width="2.2"/><path d="M26 50 C28 29, 72 29, 74 50 C62 41, 38 41, 26 50 Z" fill="#7D6B62" stroke="#3E2D28" stroke-width="2.3"/><circle cx="41" cy="56" r="6" fill="none" stroke="#A47551" stroke-width="2"/><circle cx="59" cy="56" r="6" fill="none" stroke="#A47551" stroke-width="2"/>',
      '<path d="M24 39 C27 21, 73 21, 76 39 Q50 35 24 39 Z" fill="#FFE169" stroke="#3E2D28" stroke-width="2.3"/>',
      '<path d="M26 52 C26 26, 74 26, 74 52 C64 41, 36 41, 26 52 Z" fill="#5A3A31" stroke="#3E2D28" stroke-width="2.3"/><circle cx="50" cy="23" r="4" fill="#FFFDF8" stroke="#FFD166" stroke-width="2.2"/>',
      '<ellipse cx="50" cy="36" rx="28" ry="5" fill="#2D3A4B" stroke="#3E2D28" stroke-width="2.2"/><path d="M32 35 L36 22 H64 L68 35 Z" fill="#2D3A4B" stroke="#3E2D28" stroke-width="2.2"/>',
      '<circle cx="50" cy="24" r="9" fill="#C4BCB8" stroke="#3E2D28" stroke-width="2.2"/><path d="M26 50 C28 29, 72 29, 74 50 C62 41, 38 41, 26 50 Z" fill="#C4BCB8" stroke="#3E2D28" stroke-width="2.3"/>',
      '<ellipse cx="50" cy="30" rx="24" ry="9" transform="rotate(8 50 30)" fill="#7E6BC4" stroke="#3E2D28" stroke-width="2.3"/>',
      '<ellipse cx="50" cy="36" rx="28" ry="5.5" fill="#D9A760" stroke="#3E2D28" stroke-width="2.2"/><path d="M32 35 C34 21, 66 21, 68 35 Z" fill="#D9A760" stroke="#3E2D28" stroke-width="2.2"/><circle cx="50" cy="27" r="3.5" fill="#5BA4E6"/>',
      '<path d="M27 38 C29 22, 71 22, 73 38 Z" fill="#FF6B5B" stroke="#3E2D28" stroke-width="2.2"/><path d="M26 38 Q50 34 74 38" stroke="#FFD166" stroke-width="3" fill="none"/>',
      '<path d="M26 50 C26 28, 74 28, 74 50 C64 41, 36 41, 26 50 Z" fill="#5A3A31" stroke="#3E2D28" stroke-width="2.2"/><rect x="30" y="29" width="40" height="10" rx="5" fill="#BFDBFE" stroke="#3E2D28" stroke-width="1.8"/>',
      '<ellipse cx="50" cy="36" rx="27" ry="5" fill="#8D6E63" stroke="#3E2D28" stroke-width="2.2"/><path d="M33 35 L37 22 H63 L67 35 Z" fill="#8D6E63" stroke="#3E2D28" stroke-width="2.2"/>',
      '<circle cx="26" cy="35" r="7" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2"/><circle cx="74" cy="35" r="7" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2"/><path d="M29 38 C33 24, 67 24, 71 38 Z" fill="#D8F3DC" stroke="#3E2D28" stroke-width="2.2"/>',
      '<path d="M28 38 C28 21, 72 21, 72 38 Z" fill="#FFF5E4" stroke="#3E2D28" stroke-width="2.2"/><circle cx="50" cy="21" r="4" fill="#FF6B8B" stroke="#3E2D28" stroke-width="1.6"/>',
      '<path d="M24 39 L30 25 H70 L76 39 Q50 35 24 39 Z" fill="#52B788" stroke="#3E2D28" stroke-width="2.2"/>',
      '<path d="M26 39 C28 23, 72 23, 74 39 Z" fill="#2A9D8F" stroke="#3E2D28" stroke-width="2.2"/><path d="M23 39 Q50 34 79 41" stroke="#3E2D28" stroke-width="3" fill="none"/>',
      '<path d="M26 52 C26 26, 74 26, 74 52 C64 41, 36 41, 26 52 Z" fill="#4A352F" stroke="#3E2D28" stroke-width="2.2"/><circle cx="50" cy="22" r="6" fill="none" stroke="#FFD166" stroke-width="2.8"/>',
      '<path d="M26 50 C26 28, 74 28, 74 50 C64 41, 36 41, 26 50 Z" fill="#3E2D28" stroke="#3E2D28" stroke-width="2.2"/><path d="M24 50 C24 24, 76 24, 76 50" fill="none" stroke="#4C1D95" stroke-width="3.6"/><rect x="18" y="45" width="8" height="14" rx="4" fill="#38BDF8" stroke="#3E2D28" stroke-width="2"/><rect x="74" y="45" width="8" height="14" rx="4" fill="#38BDF8" stroke="#3E2D28" stroke-width="2"/>',
      '<ellipse cx="50" cy="36" rx="27" ry="5.5" fill="#FDE047" stroke="#3E2D28" stroke-width="2.2"/><path d="M32 35 C34 22, 66 22, 68 35 Z" fill="#F59E0B" stroke="#3E2D28" stroke-width="2.2"/>',
      '<path d="M23 33 L50 22 L77 33 L50 42 Z" fill="#1D4ED8" stroke="#3E2D28" stroke-width="2.2"/><path d="M71 35 V44" stroke="#FFD166" stroke-width="2.4"/>',
      '<ellipse cx="50" cy="30" rx="24" ry="9" transform="rotate(-7 50 30)" fill="#F59E0B" stroke="#3E2D28" stroke-width="2.2"/>',
      '<path d="M28 38 C30 22, 70 22, 72 38 Z" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2.2"/><path d="M46 30 H54 M50 26 V34" stroke="#EF4444" stroke-width="2.6" stroke-linecap="round"/>',
      '<path d="M26 52 C26 26, 74 26, 74 52 C64 41, 36 41, 26 52 Z" fill="#6B4C3B" stroke="#3E2D28" stroke-width="2.2"/><path d="M40 28a5 5 0 0 1 10-2 5 5 0 0 1 10 2 4 4 0 0 1 0 8H40a4 4 0 0 1 0-8z" fill="#FFFDF8" stroke="#3E2D28" stroke-width="1.6"/>',
      '<path d="M27 38 L31 24 H69 L73 38 Z" fill="#1E3A5F" stroke="#3E2D28" stroke-width="2.2"/><circle cx="50" cy="30" r="3.5" fill="#FFD166"/>',
      '<path d="M26 50 C26 27, 74 27, 74 50 C64 40, 36 40, 26 50 Z" fill="#334155" stroke="#3E2D28" stroke-width="2.2"/><path d="M43 28 H57 M50 24 V32" stroke="#FFD166" stroke-width="2.4"/>',
      '<path d="M28 38 C30 22, 70 22, 72 38 Z" fill="#E07A5F" stroke="#3E2D28" stroke-width="2.2"/><path d="M30 35 Q50 31 70 35" stroke="#FFD166" stroke-width="3" fill="none"/>',
      '<path d="M27 50 C28 30, 72 30, 73 50 C63 42, 37 42, 27 50 Z" fill="#4A352F" stroke="#3E2D28" stroke-width="2.1"/><circle cx="50" cy="54" r="29" fill="rgba(186,230,253,0.22)" stroke="#38BDF8" stroke-width="2.6"/>',
      '<path d="M30 38 L34 22 H66 L70 38 Z" fill="#0F766E" stroke="#3E2D28" stroke-width="2.2"/><circle cx="50" cy="30" r="4.5" fill="#FEF3C7" stroke="#3E2D28" stroke-width="1.6"/>',
      '<path d="M30 36 L27 20 L40 28 L50 14 L60 28 L73 20 L70 36 Z" fill="#FFD166" stroke="#3E2D28" stroke-width="2.2" stroke-linejoin="round"/><circle cx="50" cy="27" r="3" fill="#EC4899"/>'
    ];
    return '<svg class="npc-svg" width="' + size + '" height="' + size + '" viewBox="0 0 100 100" aria-hidden="true">' +
      '<circle cx="50" cy="50" r="46" fill="' + bg + '" stroke="var(--border)" stroke-width="2"/>' +
      '<circle cx="50" cy="56" r="23" fill="#FFE6D4" stroke="#3E2D28" stroke-width="2.5"/>' + (hats[mapIdx] || hats[0]) +
      '<circle cx="41" cy="56" r="2.8" fill="#3E2D28"/><circle cx="59" cy="56" r="2.8" fill="#3E2D28"/>' +
      '<ellipse cx="34" cy="61" rx="3.8" ry="2.4" fill="#FF9AA2" opacity=".75"/><ellipse cx="66" cy="61" rx="3.8" ry="2.4" fill="#FF9AA2" opacity=".75"/>' +
      '<path d="M45 63 Q50 68 55 63" fill="none" stroke="#3E2D28" stroke-width="2.2" stroke-linecap="round"/></svg>';
  }

  // 地图主题插画徽标（50 张地图：锁定态也展示剪影预览 + 角标锁）
  function mapArt(mapIdx, locked) {
    const svgs = [
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#FFE8EE"/><path d="M16 32h32c0 10-7 16-16 16s-16-6-16-16z" fill="#F2799B" stroke="#3E2D28" stroke-width="2.4"/><path d="M22 26c0-4 3-5 3-8M32 25c0-4 3-5 3-8M42 26c0-4 3-5 3-8" fill="none" stroke="#D44D73" stroke-width="2.2" stroke-linecap="round"/><path d="M24 48h16" stroke="#3E2D28" stroke-width="2.6" stroke-linecap="round"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#FFF3D6"/><ellipse cx="32" cy="33" rx="15" ry="13" fill="#FF6B5B" stroke="#3E2D28" stroke-width="2.4"/><path d="M25 20h14M25 46h14M32 14v6M32 46v6" stroke="#3E2D28" stroke-width="2.4" stroke-linecap="round"/><path d="M32 20v26" stroke="#FFD166" stroke-width="2.2"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#E6F5EE"/><path d="M16 29c0-7 7-12 16-12s16 5 16 12-7 12-16 12c-2.5 0-5-.5-7-1.4L18 43l1.8-5.5C17.4 35.8 16 32.6 16 29z" fill="#5BC495" stroke="#3E2D28" stroke-width="2.4"/><circle cx="26" cy="29" r="2.2" fill="#FFF"/><circle cx="32" cy="29" r="2.2" fill="#FFF"/><circle cx="38" cy="29" r="2.2" fill="#FFF"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#F5E6D8"/><path d="M17 28h24v11a10 10 0 0 1-10 10h-4a10 10 0 0 1-10-10V28z" fill="#B57B56" stroke="#3E2D28" stroke-width="2.4"/><path d="M41 31h4a4 4 0 0 1 0 8h-4" fill="none" stroke="#3E2D28" stroke-width="2.4"/><path d="M14 49h30" stroke="#3E2D28" stroke-width="2.4" stroke-linecap="round"/><path d="M24 22c0-3 2-4 2-6M32 22c0-3 2-4 2-6" fill="none" stroke="#8C593A" stroke-width="2.2" stroke-linecap="round"/><path d="M29 35c1.3-2 4-2 4.5 0 .5 2-2 4-4.5 5.5-2.5-1.5-5-3.5-4.5-5.5.5-2 3.2-2 4.5 0z" fill="#FFF4E8"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#FFE3EE"/><path d="M32 47C21 40 16 33 16 26a9 9 0 0 1 16-5.5A9 9 0 0 1 48 26c0 7-5 14-16 21z" fill="#FF799F" stroke="#3E2D28" stroke-width="2.4" stroke-linejoin="round"/><circle cx="24" cy="24" r="2.6" fill="#FFF" opacity=".8"/><path d="M46 16l1.2 3.2L50.5 20.5l-3.3 1.2L46 25l-1.2-3.3-3.3-1.2 3.3-1.3z" fill="#FFD166"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#F3E8FF"/><rect x="18" y="25" width="28" height="23" rx="5" fill="#C490E4" stroke="#3E2D28" stroke-width="2.4"/><path d="M25 25v-3a7 7 0 0 1 14 0v3" fill="none" stroke="#3E2D28" stroke-width="2.4"/><path d="M26 35h12" stroke="#FFF" stroke-width="2.4" stroke-linecap="round"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#E6F3FF"/><path d="M47 19L16 31l11 4 4 11 16-27z" fill="#5BA4E6" stroke="#3E2D28" stroke-width="2.4" stroke-linejoin="round"/><path d="M27 35l11-10" stroke="#FFF" stroke-width="2.2" stroke-linecap="round"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#E6FAF1"/><rect x="16" y="21" width="32" height="26" rx="6" fill="#FFFFFF" stroke="#3E2D28" stroke-width="2.4"/><path d="M26 21v-4h12v4" fill="none" stroke="#3E2D28" stroke-width="2.4"/><path d="M26 34h12M32 28v12" stroke="#E85D75" stroke-width="3.6" stroke-linecap="round"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#EBF0FF"/><rect x="16" y="24" width="32" height="23" rx="5" fill="#6C8CE6" stroke="#3E2D28" stroke-width="2.4"/><path d="M25 24v-4a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v4" fill="none" stroke="#3E2D28" stroke-width="2.4"/><path d="M16 34h32" stroke="#3E2D28" stroke-width="2.2"/><rect x="29" y="31" width="6" height="6" rx="1.5" fill="#FFD166" stroke="#3E2D28" stroke-width="1.8"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#FFF0E0"/><path d="M16 32L32 18l16 14v16H16V32z" fill="#FF9F68" stroke="#3E2D28" stroke-width="2.4" stroke-linejoin="round"/><rect x="27" y="36" width="10" height="12" rx="2" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2.2"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#EAF0FF"/><path d="M13 28L32 19l19 9-19 9-19-9z" fill="#4E6BA6" stroke="#3E2D28" stroke-width="2.4" stroke-linejoin="round"/><path d="M21 33v10c0 3 5 5 11 5s11-2 11-5V33" fill="#7C98D6" stroke="#3E2D28" stroke-width="2.2"/><path d="M49 30v12" stroke="#FFD166" stroke-width="2.6" stroke-linecap="round"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#FFF4DE"/><rect x="14" y="21" width="36" height="24" rx="5" fill="#FFD166" stroke="#3E2D28" stroke-width="2.4"/><path d="M14 29h36" stroke="#3E2D28" stroke-width="2.4"/><rect x="20" y="35" width="10" height="5" rx="1.5" fill="#FFFDF8" stroke="#3E2D28" stroke-width="1.6"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#FFEBE3"/><path d="M19 32h26" stroke="#3E2D28" stroke-width="4" stroke-linecap="round"/><rect x="14" y="23" width="7" height="18" rx="3" fill="#FF7B54" stroke="#3E2D28" stroke-width="2.4"/><rect x="43" y="23" width="7" height="18" rx="3" fill="#FF7B54" stroke="#3E2D28" stroke-width="2.4"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#E8F9EC"/><path d="M18 33h28c0 9-6 15-14 15s-14-6-14-15z" fill="#82C98A" stroke="#3E2D28" stroke-width="2.4"/><path d="M14 33h36M26 24c0-3 2-4 2-6M36 24c0-3 2-4 2-6" stroke="#3E2D28" stroke-width="2.3" stroke-linecap="round"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#FFE8F2"/><path d="M32 32C22 20 12 28 20 38c6 4 10 0 12-6zM32 32c10-12 20-4 12 6-6 4-10 0-12-6z" fill="#FF8FAB" stroke="#3E2D28" stroke-width="2.4"/><circle cx="32" cy="32" r="4.5" fill="#FFE0EB" stroke="#3E2D28" stroke-width="2.2"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#EFE8FF"/><rect x="15" y="23" width="34" height="23" rx="5" fill="#8B78E6" stroke="#3E2D28" stroke-width="2.4"/><path d="M15 29h34M23 23l4 6M35 23l4 6" stroke="#3E2D28" stroke-width="2.2"/><path d="M29 33l8 4.5-8 4.5z" fill="#FFD166" stroke="#3E2D28" stroke-width="1.8" stroke-linejoin="round"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#E8FAF5"/><ellipse cx="32" cy="39" rx="10" ry="8" fill="#FF9AA2" stroke="#3E2D28" stroke-width="2.4"/><circle cx="21" cy="28" r="4.5" fill="#FF9AA2" stroke="#3E2D28" stroke-width="2.2"/><circle cx="32" cy="24" r="4.5" fill="#FF9AA2" stroke="#3E2D28" stroke-width="2.2"/><circle cx="43" cy="28" r="4.5" fill="#FF9AA2" stroke="#3E2D28" stroke-width="2.2"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#FFEAE8"/><rect x="20" y="16" width="24" height="32" rx="5" fill="#E63946" stroke="#3E2D28" stroke-width="2.4"/><path d="M20 26l12 7 12-7" fill="none" stroke="#FFD166" stroke-width="2.4"/><circle cx="32" cy="33" r="4.5" fill="#FFD166" stroke="#3E2D28" stroke-width="1.8"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#E5F7FF"/><rect x="19" y="16" width="26" height="32" rx="6" fill="#48CAE4" stroke="#3E2D28" stroke-width="2.4"/><rect x="24" y="21" width="16" height="18" rx="3" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2"/><circle cx="32" cy="43.5" r="2" fill="#3E2D28"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#F3EBFF"/><path d="M32 14l4.8 11.4L49 27l-9.2 8.2 2.6 12.2L32 41.2 21.6 47.4l2.6-12.2L15 27l12.2-1.6z" fill="#FFD166" stroke="#3E2D28" stroke-width="2.4" stroke-linejoin="round"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#E8F7EE"/><ellipse cx="32" cy="36" rx="14" ry="11" fill="#8CC5A8" stroke="#3E2D28" stroke-width="2.4"/><path d="M45 33h4a4 4 0 0 1 0 8h-4M18 34l-4-3" fill="none" stroke="#3E2D28" stroke-width="2.4" stroke-linecap="round"/><circle cx="32" cy="23" r="3" fill="#FFD166" stroke="#3E2D28" stroke-width="2"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#E6F0FF"/><rect x="18" y="17" width="28" height="27" rx="8" fill="#5BA4E6" stroke="#3E2D28" stroke-width="2.4"/><rect x="23" y="23" width="18" height="10" rx="3" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2"/><path d="M22 48l4-4M42 48l-4-4" stroke="#3E2D28" stroke-width="2.6" stroke-linecap="round"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#FFF2DF"/><rect x="17" y="22" width="30" height="24" rx="5" fill="#FFB84C" stroke="#3E2D28" stroke-width="2.4"/><path d="M17 31h30M32 22v24" stroke="#3E2D28" stroke-width="2.2"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#F5EFE6"/><path d="M16 20h14a4 4 0 0 1 4 4v22H16V20zM48 20H34a4 4 0 0 0-4 4v22h18V20z" fill="#A47551" stroke="#3E2D28" stroke-width="2.4"/><path d="M21 27h6M37 27h6" stroke="#FFFDF8" stroke-width="2.2" stroke-linecap="round"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#EAF6FF"/><circle cx="37" cy="24" r="7" fill="#FFD166" stroke="#3E2D28" stroke-width="2.2"/><path d="M20 42h24a7 7 0 0 0 0-14 9 9 0 0 0-17-2 7 7 0 0 0-7 16z" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2.4"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#FFEBF2"/><circle cx="27" cy="36" r="10" fill="none" stroke="#FFD166" stroke-width="3.6"/><circle cx="37" cy="36" r="10" fill="none" stroke="#FF799F" stroke-width="3.6"/><circle cx="32" cy="22" r="4" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#EDF1F8"/><path d="M18 44V30M28 44V24M38 44V28M48 44V18" stroke="#4E6BA6" stroke-width="5.5" stroke-linecap="round"/><path d="M16 46h32" stroke="#3E2D28" stroke-width="2.4" stroke-linecap="round"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#EDF7ED"/><path d="M32 46V26M32 34c-11 0-14-7-14-14 9 0 14 4 14 14zM32 38c10 0 13-6 13-13-8 0-13 4-13 13z" fill="#82C98A" stroke="#3E2D28" stroke-width="2.4" stroke-linejoin="round"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#F1ECFF"/><rect x="15" y="23" width="34" height="23" rx="6" fill="#7E6BC4" stroke="#3E2D28" stroke-width="2.4"/><circle cx="32" cy="34.5" r="7" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2.2"/><circle cx="32" cy="34.5" r="3" fill="#FFD166"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#E8F4FF"/><circle cx="32" cy="32" r="16" fill="#5BA4E6" stroke="#3E2D28" stroke-width="2.4"/><ellipse cx="32" cy="32" rx="8" ry="16" fill="none" stroke="#FFFDF8" stroke-width="2"/><path d="M16 32h32" stroke="#FFFDF8" stroke-width="2"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#FFECE8"/><path d="M18 46L44 20" stroke="#3E2D28" stroke-width="2.6" stroke-linecap="round"/><circle cx="28" cy="36" r="5" fill="#FF6B5B" stroke="#3E2D28" stroke-width="2.2"/><circle cx="35" cy="29" r="5" fill="#FFD166" stroke="#3E2D28" stroke-width="2.2"/><circle cx="42" cy="22" r="5" fill="#FF8FAB" stroke="#3E2D28" stroke-width="2.2"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#EAF4FF"/><rect x="14" y="30" width="36" height="14" rx="4" fill="#89C2F5" stroke="#3E2D28" stroke-width="2.4"/><rect x="18" y="23" width="12" height="7" rx="3" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2"/><path d="M16 44v4M48 44v4" stroke="#3E2D28" stroke-width="2.6" stroke-linecap="round"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#F4EFE8"/><path d="M14 26L32 16l18 10H14z" fill="#A47551" stroke="#3E2D28" stroke-width="2.4" stroke-linejoin="round"/><path d="M20 26v16M32 26v16M44 26v16M14 44h36" stroke="#3E2D28" stroke-width="2.6" stroke-linecap="round"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#E8F8EE"/><path d="M32 18c8 7 12 14 12 20a12 12 0 0 1-24 0c0-6 4-13 12-20z" fill="#74C69D" stroke="#3E2D28" stroke-width="2.4"/><circle cx="32" cy="36" r="4" fill="#FFFDF8"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#FFF0F5"/><path d="M19 34h26l-4 13H23l-4-13z" fill="#FFB3C6" stroke="#3E2D28" stroke-width="2.4"/><path d="M18 34c0-8 6-13 14-13s14 5 14 13H18z" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2.4"/><circle cx="32" cy="18" r="3.8" fill="#FF6B8B" stroke="#3E2D28" stroke-width="1.8"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#E8F7EE"/><path d="M14 45L32 18l18 27H14z" fill="#52B788" stroke="#3E2D28" stroke-width="2.4" stroke-linejoin="round"/><path d="M27 45l5-10 5 10" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2.2"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#E6F8F5"/><rect x="15" y="28" width="34" height="14" rx="6" fill="#2A9D8F" stroke="#3E2D28" stroke-width="2.4"/><circle cx="23" cy="43" r="4" fill="#3E2D28"/><circle cx="41" cy="43" r="4" fill="#3E2D28"/><path d="M33 21l-4 8h6l-4 7" fill="none" stroke="#FFD166" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#FFEBF4"/><rect x="15" y="21" width="34" height="22" rx="6" fill="#F472B6" stroke="#3E2D28" stroke-width="2.4"/><path d="M28 27l10 5-10 5V27z" fill="#FFFDF8" stroke="#3E2D28" stroke-width="1.8" stroke-linejoin="round"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#EFEAFF"/><rect x="14" y="24" width="36" height="18" rx="9" fill="#6D28D9" stroke="#3E2D28" stroke-width="2.4"/><path d="M22 33h6M25 30v6" stroke="#FFFDF8" stroke-width="2.4" stroke-linecap="round"/><circle cx="40" cy="31" r="2.2" fill="#38BDF8"/><circle cx="44" cy="35" r="2.2" fill="#FFD166"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#FFF6E0"/><circle cx="32" cy="32" r="14" fill="#FDE047" stroke="#3E2D28" stroke-width="2.4"/><circle cx="32" cy="32" r="7" fill="#F59E0B" stroke="#3E2D28" stroke-width="2"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#EAF2FF"/><rect x="18" y="16" width="28" height="32" rx="5" fill="#3B82F6" stroke="#3E2D28" stroke-width="2.4"/><circle cx="32" cy="30" r="6" fill="#FFD166" stroke="#3E2D28" stroke-width="1.8"/><path d="M24 41h16" stroke="#FFFDF8" stroke-width="2.2" stroke-linecap="round"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#FFF5E4"/><rect x="17" y="20" width="30" height="26" rx="4" fill="#FDE68A" stroke="#3E2D28" stroke-width="2.4"/><path d="M17 30h30M27 30v16" stroke="#3E2D28" stroke-width="2.2"/><circle cx="39" cy="25" r="2.5" fill="#E07A5F"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#FFEBEA"/><path d="M32 16l14 6v10c0 9-6 14-14 17-8-3-14-8-14-17V22l14-6z" fill="#EF4444" stroke="#3E2D28" stroke-width="2.4"/><path d="M26 32h12M32 26v12" stroke="#FFFDF8" stroke-width="3.2" stroke-linecap="round"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#F2EEFF"/><path d="M18 39h28a7 7 0 0 0 0-14 10 10 0 0 0-19-2 7 7 0 0 0-9 16z" fill="#C4B5FD" stroke="#3E2D28" stroke-width="2.4"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#EAF0F8"/><rect x="18" y="20" width="28" height="28" rx="4" fill="#1E3A5F" stroke="#3E2D28" stroke-width="2.4"/><path d="M26 20v-4h12v4" fill="none" stroke="#3E2D28" stroke-width="2.2"/><circle cx="32" cy="31" r="4.5" fill="#FFD166"/><path d="M24 41h16" stroke="#FFFDF8" stroke-width="2.2" stroke-linecap="round"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#EDF1F5"/><path d="M32 16v30M18 24h28M22 46h20" stroke="#3E2D28" stroke-width="2.6" stroke-linecap="round"/><path d="M18 24l-4 10h8l-4-10zM46 24l-4 10h8l-4-10z" fill="#FFD166" stroke="#3E2D28" stroke-width="2"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#FFF0E8"/><path d="M18 32c0-8 6-14 14-14s14 6 14 14-6 14-14 14-14-6-14-14z" fill="#E07A5F" stroke="#3E2D28" stroke-width="2.4"/><path d="M24 32l8-8 8 8-8 8-8-8z" fill="#FFD166" stroke="#3E2D28" stroke-width="2"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#E8F2FF"/><circle cx="32" cy="32" r="11" fill="#38BDF8" stroke="#3E2D28" stroke-width="2.4"/><ellipse cx="32" cy="32" rx="22" ry="7" transform="rotate(-20 32 32)" fill="none" stroke="#FFD166" stroke-width="3"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#E8F7F4"/><circle cx="32" cy="32" r="15" fill="#FEF3C7" stroke="#3E2D28" stroke-width="2.4"/><path d="M32 23v10l7 4" fill="none" stroke="#0F766E" stroke-width="2.8" stroke-linecap="round"/></svg>',
      '<svg class="art-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#F5EBFF"/><path d="M16 42l-2-16 10 8 8-16 8 16 10-8-2 16z" fill="#FFD166" stroke="#3E2D28" stroke-width="2.4" stroke-linejoin="round"/><circle cx="32" cy="34" r="3.8" fill="#EC4899"/></svg>'
    ];
    return '<div class="map-art' + (locked ? ' locked-art' : '') + '">' + (svgs[mapIdx] || svgs[0]) +
      (locked ? '<span class="lock-pin" aria-hidden="true">' + I.lock(12) + '</span>' : '') + '</div>';
  }

  // 8 枚专属可爱收集徽章 SVG
  function badgeArt(id, size) {
    size = size || 46;
    const map = {
      b1: ['#E8F7EE', '#63C79A', '<path d="M32 44V30"/><path d="M32 32c-8 0-11-5-11-11 7 0 11 3 11 11z" fill="#63C79A"/><path d="M32 35c7 0 10-4 10-9-6 0-10 3-10 9z" fill="#9AE6B4"/>'],
      b3: ['#FFEAEF', '#F2799B', '<path d="M32 17c5 7 11 12 11 20a11 11 0 0 1-22 0c0-6 4-11 7-15 0 4 2 6 4 6 0-4 0-7 0-11z" fill="#FF85A1"/>'],
      b7: ['#FFF5D6', '#F5B041', '<path d="M32 16l4.6 9.5 10.4 1.5-7.5 7.3 1.8 10.3L32 39.7 22.7 44.6l1.8-10.3-7.5-7.3 10.4-1.5z" fill="#FFD166"/>'],
      b15: ['#EAF3FC', '#5BA4E6', '<path d="M39 41a13 13 0 1 1-9-23 10 10 0 0 0 9 23z" fill="#89C2F5"/><circle cx="40" cy="23" r="3" fill="#FFD166"/>'],
      b30: ['#FFF2D6', '#E6A12E', '<path d="M22 20h20v11a10 10 0 0 1-20 0V20z" fill="#FFD166"/><path d="M22 23h-5v4a5 5 0 0 0 5 5M42 23h5v4a5 5 0 0 1-5 5" fill="none"/><path d="M32 41v6M25 47h14"/>'],
      b90: ['#ECEBFF', '#8C7AE6', '<path d="M22 22h20l6 9-16 17-16-17 6-9z" fill="#B8B2FF"/><path d="M16 31h32M27 22l5 26 5-26" fill="none"/>'],
      b180: ['#FFEAF3', '#D44D73', '<circle cx="32" cy="32" r="14" fill="#FFA6C1"/><path d="M32 21l2.8 7.5L42 31l-7.2 2.5L32 41l-2.8-7.5L22 31l7.2-2.5z" fill="#FFF7FA"/>'],
      b365: ['#FFF3C4', '#D99116', '<path d="M18 42l-2-18 10 8 6-14 6 14 10-8-2 18z" fill="#FFD166"/><circle cx="32" cy="34" r="3.5" fill="#E84C6F"/>']
    };
    const c = map[id] || map.b1;
    return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true">' +
      '<circle cx="32" cy="32" r="28" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2.6"/>' +
      '<g stroke="#3E2D28" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' + c[2] + '</g></svg>';
  }

  // 4 枚专属称号纹章 SVG
  function titleArt(id, size) {
    size = size || 44;
    const map = {
      t3: ['#FFE8EE', '#E85D7F', '<path d="M14 26h36l-4 14H18z" fill="#FF8FA8"/><path d="M32 16c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z" fill="#FFD166"/>'],
      t15: ['#E8F3FC', '#4A8BD1', '<path d="M32 14l14 6v12c0 9-6 15-14 18-8-3-14-9-14-18V20l14-6z" fill="#89C2F5"/><path d="M32 22v18M24 30h16" stroke="#FFF"/>'],
      t90: ['#E6F7EE', '#2F9E6D', '<circle cx="32" cy="32" r="15" fill="#7ED9A4"/><path d="M38 26l-4 9-9 4 4-9 9-4z" fill="#FFD166"/>'],
      t365: ['#FFF3C4', '#D99116', '<path d="M16 42l-2-16 10 7 8-15 8 15 10-7-2 16z" fill="#FFD166"/><path d="M20 46h24" stroke="#D99116" stroke-width="3"/>']
    };
    const c = map[id] || map.t3;
    return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true">' +
      '<rect x="6" y="6" width="52" height="52" rx="18" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2.4"/>' +
      '<g stroke="#3E2D28" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' + c[2] + '</g></svg>';
  }

  // 电子证书专属小图
  function certArt(id, size) {
    size = size || 40;
    const gold = id === 'c365';
    return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true">' +
      '<rect x="10" y="14" width="44" height="36" rx="8" fill="' + (gold ? '#FFF3C4' : '#FFEBF1') + '" stroke="' + (gold ? '#D99116' : '#D44D73') + '" stroke-width="2.6"/>' +
      '<path d="M18 25h20M18 32h14" stroke="#3E2D28" stroke-width="2.4" stroke-linecap="round"/>' +
      '<circle cx="42" cy="37" r="6" fill="#FFD166" stroke="#3E2D28" stroke-width="2"/></svg>';
  }

  // 统一道具美术分发（按传入 size 渲染，不再强制放大撑破里程碑芯片）
  function itemArt(id, size) {
    size = size || 46;
    if (id === 'char_nhu') {
      return '<span class="chibi-thumb-wrap" style="width:' + size + 'px;height:' + size + 'px"><img class="chibi-thumb" src="assets/idle.png" alt="">' +
        '<span class="chibi-sp-tag" aria-hidden="true">' + I.sparkle(10) + '</span></span>';
    }
    if (id.indexOf('fx_') === 0) {
      const pal = {
        fx_spark: ['#FFF7DC', '#FFD166', '#FF8FAB'],
        fx_sakura: ['#FFE4EC', '#FF85A1', '#F472B6'],
        fx_gold: ['#FFF6DD', '#F59E0B', '#FFD166'],
        fx_rainbow: ['#F3E8FF', '#EC4899', '#3B82F6'],
        fx_cafe: ['#F5EAE2', '#B57B56', '#E9C46A']
      }[id] || ['#FFEBF1', '#EC4899', '#F59E0B'];
      return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true">' +
        '<circle cx="32" cy="32" r="27" fill="' + pal[0] + '" stroke="' + pal[1] + '" stroke-width="2.6"/>' +
        '<path d="M32 45C23 39 19 33 19 27a7 7 0 0 1 13-3.8A7 7 0 0 1 45 27c0 6-4 12-13 18z" fill="' + pal[1] + '" stroke="#3E2D28" stroke-width="2"/>' +
        '<path d="M46 16l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z" fill="' + pal[2] + '"/></svg>';
    }
    if (id.indexOf('char_') === 0) return mascot(id, null, null, size);
    if (id.indexOf('b') === 0) return badgeArt(id, size);
    if (id.indexOf('t') === 0 && id.indexOf('top_') !== 0) return titleArt(id, size);
    if (id.indexOf('c') === 0) return certArt(id, size);
    if (id === 'hat_cap') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M12 40 C14 18, 50 18, 52 40 Z" fill="#5BA4E6" stroke="#3E2D28" stroke-width="2.8"/><path d="M8 40 Q32 34 58 42" fill="none" stroke="#3E2D28" stroke-width="3.6" stroke-linecap="round"/><circle cx="32" cy="20" r="3.5" fill="#FFD166" stroke="#3E2D28" stroke-width="2"/></svg>';
    if (id === 'hat_crown') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 44 L10 20 L24 31 L32 14 L40 31 L54 20 L50 44 Z" fill="#FFD166" stroke="#3E2D28" stroke-width="2.8" stroke-linejoin="round"/><circle cx="32" cy="33" r="3.5" fill="#FF6B8B"/></svg>';
    if (id === 'hat_chef') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M16 42 C10 28, 22 18, 28 24 C32 13, 38 13, 42 24 C48 18, 56 28, 48 42 Z" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2.6" stroke-linejoin="round"/><rect x="17" y="38" width="30" height="8" rx="3" fill="#FF7F9B" stroke="#3E2D28" stroke-width="2.4"/></svg>';
    if (id === 'hat_lantern') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M12 42 C14 22, 50 22, 52 42 Z" fill="#D94A38" stroke="#3E2D28" stroke-width="2.8"/><path d="M11 42 Q32 37 53 42" fill="none" stroke="#FFD166" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="23" r="4.2" fill="#FFD166" stroke="#3E2D28" stroke-width="2"/></svg>';
    if (id === 'hat_headphones') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 38 C14 14, 50 14, 50 38" fill="none" stroke="#3E2D28" stroke-width="4" stroke-linecap="round"/><path d="M16 37 C16 17, 48 17, 48 37" fill="none" stroke="#7ED9B8" stroke-width="2" stroke-linecap="round"/><rect x="9" y="32" width="10" height="18" rx="5" fill="#5BA4E6" stroke="#3E2D28" stroke-width="2.4"/><rect x="45" y="32" width="10" height="18" rx="5" fill="#5BA4E6" stroke="#3E2D28" stroke-width="2.4"/></svg>';
    if (id === 'hat_beret') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="32" cy="34" rx="23" ry="11" transform="rotate(-9 32 34)" fill="#A66E4E" stroke="#3E2D28" stroke-width="2.8"/><path d="M31 22 L35 16" stroke="#3E2D28" stroke-width="3" stroke-linecap="round"/><path d="M16 42 Q32 38 48 41" fill="none" stroke="#6E442C" stroke-width="3" stroke-linecap="round"/></svg>';
    if (id === 'hat_heart') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 48 C16 26, 48 26, 50 48" fill="none" stroke="#FF799F" stroke-width="3.6" stroke-linecap="round"/><path d="M23 30 L20 22 M41 30 L44 22" stroke="#3E2D28" stroke-width="2.4"/><path d="M20 18c1.5-2.5 5-2.5 5.8 0 .7 2.5-2.5 5-5.8 6.8-3.3-1.8-6.5-4.3-5.8-6.8.8-2.5 4.3-2.5 5.8 0z" fill="#FF6B93" stroke="#3E2D28" stroke-width="2"/><path d="M44 18c1.5-2.5 5-2.5 5.8 0 .7 2.5-2.5 5-5.8 6.8-3.3-1.8-6.5-4.3-5.8-6.8.8-2.5 4.3-2.5 5.8 0z" fill="#FF6B93" stroke="#3E2D28" stroke-width="2"/></svg>';
    if (id === 'hat_visor') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M12 38 C16 20, 48 20, 52 38 Z" fill="#C490E4" stroke="#3E2D28" stroke-width="2.8"/><ellipse cx="32" cy="40" rx="24" ry="6" fill="#FF8FAB" stroke="#3E2D28" stroke-width="2.6"/></svg>';
    if (id === 'hat_pilot') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M12 40 L17 20 H47 L52 40 Z" fill="#375A8C" stroke="#3E2D28" stroke-width="2.8" stroke-linejoin="round"/><path d="M11 40 Q32 35 53 40" fill="none" stroke="#FFD166" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="28" r="4.5" fill="#FFD166" stroke="#3E2D28" stroke-width="2"/></svg>';
    if (id === 'hat_nurse') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 42 L20 20 H44 L50 42 Z" fill="#FFFFFF" stroke="#3E2D28" stroke-width="2.8" stroke-linejoin="round"/><path d="M26 31 H38 M32 25 V37" stroke="#E85D75" stroke-width="3.6" stroke-linecap="round"/></svg>';
    if (id === 'hat_glasses') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><circle cx="21" cy="34" r="10" fill="#ECF4FD" stroke="#3E2D28" stroke-width="3"/><circle cx="43" cy="34" r="10" fill="#ECF4FD" stroke="#3E2D28" stroke-width="3"/><path d="M31 34 H33 M8 31 L11 33 M53 33 L56 31" stroke="#3E2D28" stroke-width="2.8" stroke-linecap="round"/></svg>';
    if (id === 'hat_bandana') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M12 40 Q32 22 52 40" fill="none" stroke="#FF9F68" stroke-width="9" stroke-linecap="round"/><path d="M12 40 Q32 22 52 40" fill="none" stroke="#3E2D28" stroke-width="2.4" stroke-linecap="round"/><circle cx="32" cy="27" r="6" fill="#FFD166" stroke="#3E2D28" stroke-width="2.2"/></svg>';
    if (id === 'hat_grad') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M8 29 L32 17 L56 29 L32 41 Z" fill="#374151" stroke="#3E2D28" stroke-width="2.6" stroke-linejoin="round"/><path d="M50 32 V46" stroke="#FFD166" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="48" r="3.5" fill="#FFD166"/></svg>';
    if (id === 'hat_bowtie') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 32 L12 20 L15 44 Z M32 32 L52 20 L49 44 Z" fill="#FFD166" stroke="#3E2D28" stroke-width="2.6" stroke-linejoin="round"/><circle cx="32" cy="32" r="5" fill="#FF8FAB" stroke="#3E2D28" stroke-width="2.2"/></svg>';
    if (id === 'hat_sweatband') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><rect x="10" y="25" width="44" height="14" rx="7" fill="#FF7B54" stroke="#3E2D28" stroke-width="2.6"/><path d="M14 32 H50" stroke="#FFFDF8" stroke-width="3" stroke-linecap="round"/></svg>';
    if (id === 'hat_straw') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="32" cy="40" rx="25" ry="7" fill="#F6D07C" stroke="#3E2D28" stroke-width="2.6"/><path d="M18 39 C20 20, 44 20, 46 39 Z" fill="#F6D07C" stroke="#3E2D28" stroke-width="2.6"/><path d="M18 36 Q32 33 46 36" fill="none" stroke="#82C98A" stroke-width="4"/></svg>';
    if (id === 'hat_ribbon') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 32 C20 16, 6 24, 15 39 C22 43, 28 38, 32 32 Z M32 32 C44 16, 58 24, 49 39 C42 43, 36 38, 32 32 Z" fill="#FF8FAB" stroke="#3E2D28" stroke-width="2.6"/><circle cx="32" cy="32" r="5.5" fill="#FFE0EB" stroke="#3E2D28" stroke-width="2.2"/></svg>';
    if (id === 'hat_3d') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><rect x="10" y="24" width="19" height="15" rx="3.5" fill="#FF6B8B" stroke="#3E2D28" stroke-width="2.6"/><rect x="35" y="24" width="19" height="15" rx="3.5" fill="#48CAE4" stroke="#3E2D28" stroke-width="2.6"/><path d="M29 31 H35" stroke="#3E2D28" stroke-width="3"/></svg>';
    if (id === 'hat_cat') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 44 C18 26, 46 26, 50 44" fill="none" stroke="#3E2D28" stroke-width="3.2" stroke-linecap="round"/><path d="M18 35 L14 14 L30 26 Z" fill="#FFE5EC" stroke="#3E2D28" stroke-width="2.6" stroke-linejoin="round"/><path d="M46 35 L50 14 L34 26 Z" fill="#FFE5EC" stroke="#3E2D28" stroke-width="2.6" stroke-linejoin="round"/></svg>';
    if (id === 'hat_lion') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M12 42 C14 18, 50 18, 52 42 Z" fill="#E63946" stroke="#3E2D28" stroke-width="2.8"/><circle cx="24" cy="32" r="4.5" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2"/><circle cx="40" cy="32" r="4.5" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2"/><circle cx="32" cy="21" r="5" fill="#FFD166" stroke="#3E2D28" stroke-width="2"/></svg>';
    if (id === 'hat_vr') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><rect x="10" y="22" width="44" height="20" rx="8" fill="#2F3B52" stroke="#3E2D28" stroke-width="2.8"/><rect x="16" y="27" width="32" height="10" rx="5" fill="#48CAE4"/></svg>';
    if (id === 'hat_star') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 44 L10 22 L24 31 L32 14 L40 31 L54 22 L50 44 Z" fill="#9D8DF1" stroke="#3E2D28" stroke-width="2.6" stroke-linejoin="round"/><circle cx="32" cy="33" r="4" fill="#FFD166"/></svg>';
    if (id === 'hat_bamboo') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M6 42 L32 18 L58 42 Z" fill="#E8D2A6" stroke="#3E2D28" stroke-width="2.6" stroke-linejoin="round"/><path d="M18 37 Q32 33 46 37" fill="none" stroke="#689F77" stroke-width="3.6"/></svg>';
    if (id === 'hat_conductor') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M12 40 L17 20 H47 L52 40 Z" fill="#3A639C" stroke="#3E2D28" stroke-width="2.6"/><path d="M11 40 Q32 35 53 40" fill="none" stroke="#FFD166" stroke-width="4"/><rect x="26" y="26" width="12" height="6" rx="2" fill="#FFD166"/></svg>';
    if (id === 'hat_helmet') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M12 44 C14 16, 50 16, 52 44 Z" fill="#FFB84C" stroke="#3E2D28" stroke-width="2.8"/><rect x="20" y="30" width="24" height="9" rx="4.5" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2.2"/></svg>';
    if (id === 'hat_monocle') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><circle cx="21" cy="34" r="10" fill="#FFF8E8" stroke="#A47551" stroke-width="3"/><circle cx="43" cy="34" r="10" fill="#FFF8E8" stroke="#A47551" stroke-width="3"/><path d="M31 34 H33" stroke="#A47551" stroke-width="3"/></svg>';
    if (id === 'hat_rain') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M10 42 C14 18, 50 18, 54 42 Q32 37 10 42 Z" fill="#FFE169" stroke="#3E2D28" stroke-width="2.6"/><path d="M16 38 Q32 33 48 38" fill="none" stroke="#5BA4E6" stroke-width="3.6"/></svg>';
    if (id === 'hat_veil') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 42 C20 22, 44 22, 50 42" fill="none" stroke="#FFD166" stroke-width="3.8" stroke-linecap="round"/><circle cx="22" cy="30" r="4" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2"/><circle cx="32" cy="25" r="5" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2"/><circle cx="42" cy="30" r="4" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2"/></svg>';
    if (id === 'hat_fedora') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="32" cy="40" rx="24" ry="6" fill="#2D3A4B" stroke="#3E2D28" stroke-width="2.6"/><path d="M18 39 L22 20 H42 L46 39 Z" fill="#2D3A4B" stroke="#3E2D28" stroke-width="2.6"/><path d="M20 35 H44" stroke="#FFD166" stroke-width="3.6"/></svg>';
    if (id === 'hat_herb') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M12 40 L52 24" stroke="#689F77" stroke-width="4" stroke-linecap="round"/><circle cx="44" cy="27" r="7" fill="#8CC5A8" stroke="#3E2D28" stroke-width="2.2"/><circle cx="52" cy="22" r="4.5" fill="#FFD166" stroke="#3E2D28" stroke-width="2"/></svg>';
    if (id === 'hat_artist') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="32" cy="34" rx="23" ry="11" transform="rotate(9 32 34)" fill="#7E6BC4" stroke="#3E2D28" stroke-width="2.8"/><path d="M33 22 L29 16" stroke="#3E2D28" stroke-width="3" stroke-linecap="round"/><circle cx="42" cy="34" r="3.5" fill="#FFD166"/></svg>';
    if (id === 'hat_explorer') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="32" cy="40" rx="25" ry="7" fill="#D9A760" stroke="#3E2D28" stroke-width="2.6"/><path d="M18 39 C20 20, 44 20, 46 39 Z" fill="#D9A760" stroke="#3E2D28" stroke-width="2.6"/><circle cx="32" cy="29" r="5" fill="#5BA4E6" stroke="#3E2D28" stroke-width="2"/></svg>';
    if (id === 'hat_skewer') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M12 42 C14 22, 50 22, 52 42 Z" fill="#FF6B5B" stroke="#3E2D28" stroke-width="2.6"/><path d="M11 42 Q32 37 53 42" fill="none" stroke="#FFD166" stroke-width="3.6"/><circle cx="32" cy="24" r="4" fill="#FFD166" stroke="#3E2D28" stroke-width="2"/></svg>';
    if (id === 'hat_sleepmask') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><rect x="10" y="24" width="44" height="18" rx="9" fill="#BFDBFE" stroke="#3E2D28" stroke-width="2.6"/><path d="M19 33 Q24 37 29 33 M35 33 Q40 37 45 33" fill="none" stroke="#3E2D28" stroke-width="2.4" stroke-linecap="round"/></svg>';
    if (id === 'hat_scholar') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="32" cy="40" rx="24" ry="6" fill="#8D6E63" stroke="#3E2D28" stroke-width="2.6"/><path d="M18 39 L22 20 H42 L46 39 Z" fill="#8D6E63" stroke="#3E2D28" stroke-width="2.6"/><path d="M20 35 H44" stroke="#FFD166" stroke-width="3.4"/></svg>';
    if (id === 'hat_towel') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><circle cx="14" cy="34" r="9" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2.4"/><circle cx="50" cy="34" r="9" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2.4"/><path d="M16 40 C20 20, 44 20, 48 40 Z" fill="#D8F3DC" stroke="#3E2D28" stroke-width="2.6"/></svg>';
    if (id === 'hat_cupcake') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 42 C14 22, 50 22, 50 42 Z" fill="#FFF5E4" stroke="#3E2D28" stroke-width="2.6"/><circle cx="32" cy="20" r="5" fill="#FF6B8B" stroke="#3E2D28" stroke-width="2"/><path d="M16 40 H48" stroke="#FFB3C6" stroke-width="4"/></svg>';
    if (id === 'hat_bucket') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M10 42 L18 22 H46 L54 42 Q32 37 10 42 Z" fill="#52B788" stroke="#3E2D28" stroke-width="2.6"/><path d="M17 36 H47" stroke="#FFD166" stroke-width="3.4"/></svg>';
    if (id === 'hat_racing') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M12 40 C14 18, 50 18, 52 40 Z" fill="#2A9D8F" stroke="#3E2D28" stroke-width="2.6"/><path d="M8 40 Q32 34 58 42" fill="none" stroke="#3E2D28" stroke-width="3.6" stroke-linecap="round"/><path d="M29 24 L36 24 L31 34" fill="none" stroke="#FFD166" stroke-width="2.8" stroke-linecap="round"/></svg>';
    if (id === 'hat_ringlight') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 46 C18 28, 46 28, 50 46" fill="none" stroke="#F472B6" stroke-width="3.6" stroke-linecap="round"/><circle cx="32" cy="22" r="9" fill="none" stroke="#FFD166" stroke-width="3.8"/></svg>';
    if (id === 'hat_gamer') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 38 C14 14, 50 14, 50 38" fill="none" stroke="#4C1D95" stroke-width="4.2" stroke-linecap="round"/><rect x="9" y="32" width="10" height="18" rx="5" fill="#38BDF8" stroke="#3E2D28" stroke-width="2.4"/><rect x="45" y="32" width="10" height="18" rx="5" fill="#38BDF8" stroke="#3E2D28" stroke-width="2.4"/></svg>';
    if (id === 'hat_sunflower') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="32" cy="40" rx="25" ry="7" fill="#FDE047" stroke="#3E2D28" stroke-width="2.6"/><path d="M18 39 C20 20, 44 20, 46 39 Z" fill="#F59E0B" stroke="#3E2D28" stroke-width="2.6"/><circle cx="32" cy="29" r="5" fill="#78350F"/></svg>';
    if (id === 'hat_oxford') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M8 29 L32 17 L56 29 L32 41 Z" fill="#1D4ED8" stroke="#3E2D28" stroke-width="2.6" stroke-linejoin="round"/><path d="M50 32 V46" stroke="#FFD166" stroke-width="3" stroke-linecap="round"/></svg>';
    if (id === 'hat_painter') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="32" cy="34" rx="23" ry="11" transform="rotate(-8 32 34)" fill="#F59E0B" stroke="#3E2D28" stroke-width="2.6"/><circle cx="24" cy="34" r="3" fill="#EF4444"/><circle cx="36" cy="31" r="3" fill="#3B82F6"/></svg>';
    if (id === 'hat_medic') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 42 C16 20, 48 20, 50 42 Z" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2.6"/><path d="M26 32 H38 M32 26 V38" stroke="#EF4444" stroke-width="3.6" stroke-linecap="round"/></svg>';
    if (id === 'hat_cloud') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 46 C18 30, 46 30, 50 46" fill="none" stroke="#A78BFA" stroke-width="3.4" stroke-linecap="round"/><path d="M20 28a8 8 0 0 1 14-3 8 8 0 0 1 14 3 6 6 0 0 1 0 11H20a6 6 0 0 1 0-11z" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2.2"/></svg>';
    if (id === 'hat_badgehat') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M12 40 L17 20 H47 L52 40 Z" fill="#1E3A5F" stroke="#3E2D28" stroke-width="2.6"/><path d="M11 40 Q32 35 53 40" fill="none" stroke="#38BDF8" stroke-width="3.8"/><circle cx="32" cy="29" r="4.5" fill="#FFD166"/></svg>';
    if (id === 'hat_scales') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 42 C16 20, 48 20, 50 42 Z" fill="#475569" stroke="#3E2D28" stroke-width="2.6"/><path d="M22 31 H42 M32 25 V37" stroke="#FFD166" stroke-width="3.2" stroke-linecap="round"/></svg>';
    if (id === 'hat_embroidery') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 42 C16 20, 48 20, 50 42 Z" fill="#E07A5F" stroke="#3E2D28" stroke-width="2.6"/><path d="M16 38 Q32 33 48 38" fill="none" stroke="#FFD166" stroke-width="3.8"/><circle cx="32" cy="28" r="4.5" fill="#81B29A" stroke="#3E2D28" stroke-width="2"/></svg>';
    if (id === 'hat_astro') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="34" r="20" fill="#E0F2FE" stroke="#38BDF8" stroke-width="3"/><path d="M20 26 Q32 20 44 26" fill="none" stroke="#FFFDF8" stroke-width="3" stroke-linecap="round"/></svg>';
    if (id === 'hat_clock') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M16 42 L20 20 H44 L48 42 Z" fill="#0F766E" stroke="#3E2D28" stroke-width="2.6"/><circle cx="32" cy="31" r="7" fill="#FEF3C7" stroke="#3E2D28" stroke-width="2"/><path d="M32 27 V31 H36" stroke="#3E2D28" stroke-width="2" stroke-linecap="round"/></svg>';
    if (id === 'hat_legend') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M12 44 L8 20 L23 30 L32 12 L41 30 L56 20 L52 44 Z" fill="#FFD166" stroke="#3E2D28" stroke-width="2.6" stroke-linejoin="round"/><circle cx="22" cy="35" r="3" fill="#38BDF8"/><circle cx="32" cy="32" r="4" fill="#EC4899"/><circle cx="42" cy="35" r="3" fill="#A855F7"/></svg>';
    if (id === 'top_tang') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#E65265" stroke="#3E2D28" stroke-width="2.8"/><path d="M32 24 V52" stroke="#FFD166" stroke-width="2.8"/><circle cx="32" cy="34" r="2.5" fill="#FFD166"/><circle cx="32" cy="43" r="2.5" fill="#FFD166"/></svg>';
    if (id === 'top_cheong') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#4DA8A9" stroke="#3E2D28" stroke-width="2.8"/><path d="M26 26 Q38 30 44 50" fill="none" stroke="#FFF3C4" stroke-width="2.6" stroke-linecap="round"/></svg>';
    if (id === 'top_chef') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2.8"/><rect x="21" y="31" width="22" height="21" rx="2" fill="#FF7F9B" stroke="#3E2D28" stroke-width="2.2"/><path d="M26 40 H38" stroke="#FFF" stroke-width="2.4" stroke-linecap="round"/></svg>';
    if (id === 'top_hanfu') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M13 52 C13 21, 51 21, 51 52 Z" fill="#FFF4DC" stroke="#3E2D28" stroke-width="2.8"/><path d="M24 25 L39 51 M40 25 L29 44" stroke="#5FB894" stroke-width="4.2" stroke-linecap="round"/><path d="M19 45 H45" stroke="#E6A12E" stroke-width="2.8"/></svg>';
    if (id === 'top_hoodie') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#7ED9B8" stroke="#3E2D28" stroke-width="2.8"/><path d="M26 28 V42 M38 28 V42" stroke="#FFFDF8" stroke-width="2.8" stroke-linecap="round"/><circle cx="26" cy="43" r="2.4" fill="#FFD166"/><circle cx="38" cy="43" r="2.4" fill="#FFD166"/></svg>';
    if (id === 'top_barista') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#FFF3E4" stroke="#3E2D28" stroke-width="2.8"/><rect x="20" y="30" width="24" height="22" rx="2" fill="#8C593A" stroke="#3E2D28" stroke-width="2.2"/><path d="M32 37c1.3-2 4-2 4.5 0 .5 2-2 4-4.5 5.5-2.5-1.5-5-3.5-4.5-5.5.5-2 3.2-2 4.5 0z" fill="#FFD166"/></svg>';
    if (id === 'top_date') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#FF8FAB" stroke="#3E2D28" stroke-width="2.8"/><path d="M23 26 L32 35 L41 26" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2.2" stroke-linejoin="round"/><circle cx="32" cy="36" r="3.8" fill="#D44D73"/></svg>';
    if (id === 'top_blazer') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#C490E4" stroke="#3E2D28" stroke-width="2.8"/><path d="M24 25 L32 42 L40 25" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2.2"/><circle cx="32" cy="45" r="2.6" fill="#FFD166"/></svg>';
    if (id === 'top_travel') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#E8B87D" stroke="#3E2D28" stroke-width="2.8"/><path d="M26 26 V51 M38 26 V51" stroke="#FFFDF8" stroke-width="2.4"/><circle cx="26" cy="36" r="2.2" fill="#3E2D28"/><circle cx="38" cy="36" r="2.2" fill="#3E2D28"/></svg>';
    if (id === 'top_doctor') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#FFFFFF" stroke="#3E2D28" stroke-width="2.8"/><path d="M25 25 L32 40 L39 25" fill="#7ED9B8" stroke="#3E2D28" stroke-width="2.2"/><path d="M21 41 H29 M25 37 V45" stroke="#E85D75" stroke-width="2.6" stroke-linecap="round"/></svg>';
    if (id === 'top_suit') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#5BA4E6" stroke="#3E2D28" stroke-width="2.8"/><path d="M25 25 L32 36 L39 25" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2.2"/><path d="M32 33 L29 49 L32 52 L35 49 Z" fill="#E65265"/></svg>';
    if (id === 'top_pajama') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#FFE0A3" stroke="#3E2D28" stroke-width="2.8"/><circle cx="24" cy="38" r="2.8" fill="#FFFDF8"/><circle cx="32" cy="43" r="2.8" fill="#FFFDF8"/><circle cx="40" cy="38" r="2.8" fill="#FFFDF8"/></svg>';
    if (id === 'top_uniform') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#4E6BA6" stroke="#3E2D28" stroke-width="2.8"/><path d="M24 25 L32 39 L40 25" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2.2"/><path d="M20 45 H44" stroke="#FFD166" stroke-width="2.8"/></svg>';
    if (id === 'top_vest') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#3E4B5B" stroke="#3E2D28" stroke-width="2.8"/><path d="M25 25 L32 40 L39 25" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2.2"/><circle cx="32" cy="46" r="2.6" fill="#FFD166"/></svg>';
    if (id === 'top_jersey') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#FF7B54" stroke="#3E2D28" stroke-width="2.8"/><path d="M22 27 V51 M42 27 V51" stroke="#FFFDF8" stroke-width="3"/><circle cx="32" cy="40" r="5" fill="#FFD166"/></svg>';
    if (id === 'top_apron') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#FFF8E8" stroke="#3E2D28" stroke-width="2.8"/><rect x="21" y="30" width="22" height="22" rx="2" fill="#82C98A" stroke="#3E2D28" stroke-width="2.2"/><circle cx="32" cy="41" r="4" fill="#FFD166"/></svg>';
    if (id === 'top_cardigan') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#F8BBD0" stroke="#3E2D28" stroke-width="2.8"/><path d="M27 25 V52 M37 25 V52" stroke="#FFFDF8" stroke-width="2.6"/><circle cx="32" cy="36" r="2.4" fill="#D44D73"/><circle cx="32" cy="45" r="2.4" fill="#D44D73"/></svg>';
    if (id === 'top_popcorn') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#7E6BC4" stroke="#3E2D28" stroke-width="2.8"/><path d="M25 25 V52 M39 25 V52" stroke="#FFD166" stroke-width="2.8"/><path d="M25 38 H39" stroke="#FFFDF8" stroke-width="2.4"/></svg>';
    if (id === 'top_paw') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#A8E6CF" stroke="#3E2D28" stroke-width="2.8"/><circle cx="32" cy="43" r="4.5" fill="#FF8B94"/><circle cx="26" cy="36" r="2" fill="#FF8B94"/><circle cx="32" cy="34" r="2" fill="#FF8B94"/><circle cx="38" cy="36" r="2" fill="#FF8B94"/></svg>';
    if (id === 'top_qipao') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#D93848" stroke="#3E2D28" stroke-width="2.8"/><path d="M25 26 Q38 31 44 50" fill="none" stroke="#FFD166" stroke-width="3" stroke-linecap="round"/><circle cx="36" cy="36" r="2.6" fill="#FFD166"/></svg>';
    if (id === 'top_tech') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#2F3B52" stroke="#3E2D28" stroke-width="2.8"/><path d="M32 25 V52" stroke="#48CAE4" stroke-width="2.8"/><path d="M20 40 H28 M36 40 H44" stroke="#48CAE4" stroke-width="2.4"/></svg>';
    if (id === 'top_cape') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M12 52 C12 21, 52 21, 52 52 Z" fill="#6D5BD0" stroke="#3E2D28" stroke-width="2.8"/><path d="M21 26 L32 39 L43 26" fill="#FFD166" stroke="#3E2D28" stroke-width="2.2"/><circle cx="32" cy="43" r="3.6" fill="#FFFDF8"/></svg>';
    if (id === 'top_tea') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#8CC5A8" stroke="#3E2D28" stroke-width="2.8"/><path d="M24 26 L42 50" stroke="#FFFDF8" stroke-width="3" stroke-linecap="round"/><circle cx="35" cy="38" r="2.8" fill="#FFD166"/></svg>';
    if (id === 'top_train') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#3A639C" stroke="#3E2D28" stroke-width="2.8"/><path d="M25 25 L32 38 L39 25" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2.2"/><path d="M19 45 H45" stroke="#FFD166" stroke-width="3"/></svg>';
    if (id === 'top_rider') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#FFB84C" stroke="#3E2D28" stroke-width="2.8"/><path d="M32 25 V52" stroke="#3E2D28" stroke-width="2.4"/><path d="M18 40 H46" stroke="#FFFDF8" stroke-width="3"/></svg>';
    if (id === 'top_library') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#A47551" stroke="#3E2D28" stroke-width="2.8"/><path d="M24 25 L32 40 L40 25" fill="#FFF8E8" stroke="#3E2D28" stroke-width="2.2"/><circle cx="32" cy="46" r="2.6" fill="#FFD166"/></svg>';
    if (id === 'top_raincoat') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#FFE169" stroke="#3E2D28" stroke-width="2.8"/><path d="M32 25 V52" stroke="#5BA4E6" stroke-width="2.8"/><circle cx="24" cy="40" r="2.8" fill="#FFFDF8"/><circle cx="40" cy="40" r="2.8" fill="#FFFDF8"/></svg>';
    if (id === 'top_formal') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#FFE5EC" stroke="#3E2D28" stroke-width="2.8"/><path d="M24 25 L32 36 L40 25" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2.2"/><circle cx="32" cy="41" r="4" fill="#FF6B93"/></svg>';
    if (id === 'top_ceo') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#2D3A4B" stroke="#3E2D28" stroke-width="2.8"/><path d="M24 25 L32 40 L40 25" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2.2"/><path d="M32 33 L29 49 L32 52 L35 49 Z" fill="#FFD166"/></svg>';
    if (id === 'top_linen') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#E9DFCE" stroke="#3E2D28" stroke-width="2.8"/><path d="M23 26 L40 50" stroke="#689F77" stroke-width="3.4" stroke-linecap="round"/></svg>';
    if (id === 'top_camera') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#89B4FA" stroke="#3E2D28" stroke-width="2.8"/><rect x="24" y="34" width="16" height="12" rx="2.5" fill="#3E2D28"/><circle cx="32" cy="40" r="3.5" fill="#FFD166"/></svg>';
    if (id === 'top_globe') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M13 52 C13 21, 51 21, 51 52 Z" fill="#4E5BA6" stroke="#3E2D28" stroke-width="2.8"/><circle cx="24" cy="39" r="2.6" fill="#FFD166"/><circle cx="32" cy="43" r="3" fill="#FFFDF8"/><circle cx="40" cy="38" r="2.6" fill="#FFD166"/></svg>';
    if (id === 'top_street') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#FF6B5B" stroke="#3E2D28" stroke-width="2.8"/><path d="M22 36 H42 M24 44 H40" stroke="#FFD166" stroke-width="3" stroke-linecap="round"/></svg>';
    if (id === 'top_robe') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#FFF8F0" stroke="#3E2D28" stroke-width="2.8"/><path d="M24 26 L36 50 M40 26 L28 50" stroke="#89C2F5" stroke-width="2.8"/><path d="M20 42 H44" stroke="#89C2F5" stroke-width="3"/></svg>';
    if (id === 'top_museum') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#8D6E63" stroke="#3E2D28" stroke-width="2.8"/><path d="M24 25 L32 39 L40 25" fill="#F5E6D3" stroke="#3E2D28" stroke-width="2.2"/><circle cx="32" cy="45" r="3" fill="#FFD166"/></svg>';
    if (id === 'top_spa') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#D8F3DC" stroke="#3E2D28" stroke-width="2.8"/><path d="M24 26 L40 50" stroke="#74C69D" stroke-width="3.4" stroke-linecap="round"/></svg>';
    if (id === 'top_baker') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#FFF5E4" stroke="#3E2D28" stroke-width="2.8"/><rect x="21" y="30" width="22" height="22" rx="2" fill="#FFB3C6" stroke="#3E2D28" stroke-width="2.2"/><circle cx="32" cy="41" r="3.8" fill="#FFFDF8"/></svg>';
    if (id === 'top_camp') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#52B788" stroke="#3E2D28" stroke-width="2.8"/><path d="M32 25 V52" stroke="#3E2D28" stroke-width="2.4"/><path d="M20 40 H28 M36 40 H44" stroke="#FFD166" stroke-width="2.8"/></svg>';
    if (id === 'top_driver') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#2A9D8F" stroke="#3E2D28" stroke-width="2.8"/><path d="M18 39 H46" stroke="#FFFDF8" stroke-width="3.6"/><path d="M32 25 V52" stroke="#FFD166" stroke-width="2.4"/></svg>';
    if (id === 'top_creator') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#F472B6" stroke="#3E2D28" stroke-width="2.8"/><path d="M26 28 V42 M38 28 V42" stroke="#FFFDF8" stroke-width="2.8" stroke-linecap="round"/><circle cx="32" cy="44" r="3.2" fill="#FFD166"/></svg>';
    if (id === 'top_gamer') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#4C1D95" stroke="#3E2D28" stroke-width="2.8"/><path d="M21 32 L32 42 L43 32" fill="none" stroke="#38BDF8" stroke-width="3.4" stroke-linecap="round"/></svg>';
    if (id === 'top_volunteer') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#F59E0B" stroke="#3E2D28" stroke-width="2.8"/><path d="M25 25 L32 38 L39 25" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2.2"/><circle cx="32" cy="44" r="3.5" fill="#FFFDF8"/></svg>';
    if (id === 'top_campus') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#3B82F6" stroke="#3E2D28" stroke-width="2.8"/><path d="M22 27 V51 M42 27 V51" stroke="#FFFDF8" stroke-width="3.2"/><circle cx="32" cy="40" r="3.8" fill="#FFD166"/></svg>';
    if (id === 'top_decor') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#FDE68A" stroke="#3E2D28" stroke-width="2.8"/><rect x="24" y="36" width="16" height="10" rx="2" fill="#92400E"/></svg>';
    if (id === 'top_medic') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#EF4444" stroke="#3E2D28" stroke-width="2.8"/><path d="M26 39 H38 M32 33 V45" stroke="#FFFDF8" stroke-width="3.4" stroke-linecap="round"/></svg>';
    if (id === 'top_mindful') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#C4B5FD" stroke="#3E2D28" stroke-width="2.8"/><path d="M22 39 Q32 46 42 39" fill="none" stroke="#FFFDF8" stroke-width="3" stroke-linecap="round"/></svg>';
    if (id === 'top_expo') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#1E3A5F" stroke="#3E2D28" stroke-width="2.8"/><path d="M24 25 L32 40 L40 25" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2.2"/><rect x="37" y="38" width="8" height="6" rx="1.5" fill="#FFD166"/></svg>';
    if (id === 'top_law') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#475569" stroke="#3E2D28" stroke-width="2.8"/><path d="M25 25 L32 41 L39 25" fill="#FFFDF8" stroke="#3E2D28" stroke-width="2.2"/><circle cx="32" cy="46" r="2.8" fill="#FFD166"/></svg>';
    if (id === 'top_craft') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#E07A5F" stroke="#3E2D28" stroke-width="2.8"/><path d="M24 26 Q38 31 44 50" fill="none" stroke="#F4F1DE" stroke-width="3" stroke-linecap="round"/><circle cx="35" cy="36" r="2.8" fill="#FFD166"/></svg>';
    if (id === 'top_astro') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#F8FAFC" stroke="#3E2D28" stroke-width="2.8"/><rect x="23" y="34" width="18" height="11" rx="3" fill="#38BDF8" stroke="#3E2D28" stroke-width="2"/></svg>';
    if (id === 'top_growth') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52 C14 22, 50 22, 50 52 Z" fill="#0F766E" stroke="#3E2D28" stroke-width="2.8"/><path d="M24 25 L32 39 L40 25" fill="#FEF3C7" stroke="#3E2D28" stroke-width="2.2"/><path d="M20 45 H44" stroke="#FFD166" stroke-width="2.8"/></svg>';
    if (id === 'top_legend') return '<svg class="art-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><path d="M12 52 C12 21, 52 21, 52 52 Z" fill="#7C3AED" stroke="#3E2D28" stroke-width="2.8"/><path d="M21 26 L32 40 L43 26" fill="#FFD166" stroke="#3E2D28" stroke-width="2.2"/><circle cx="32" cy="43" r="4" fill="#FF6B93"/></svg>';
    return I.award(size * 0.65);
  }

  root.Icons = { I: I, starsSvg: starsSvg, mascot: mascot, npcAvatar: npcAvatar, mapArt: mapArt, badgeArt: badgeArt, titleArt: titleArt, certArt: certArt, itemArt: itemArt };
})(typeof window !== 'undefined' ? window : this);
