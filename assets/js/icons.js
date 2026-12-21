/* Simple original SVG icons for suit parts (48x48, stroke=currentColor). */
window.PW_ICONS={
 gyro:'<circle cx="24" cy="24" r="15"/><circle cx="24" cy="24" r="4" fill="currentColor"/><path d="M24 9v30M9 24h30" opacity=".55"/><ellipse cx="24" cy="24" rx="21" ry="7"/><path d="M24 2v5M24 41v5"/>',
 lens:'<path d="M24 6q9 18 0 36q-9-18 0-36z"/><path d="M3 14l21 10M3 34l21-10M24 24l21-10M24 24l21 10" opacity=".6"/><circle cx="24" cy="24" r="2.5" fill="currentColor"/>',
 sound:'<circle cx="12" cy="24" r="4" fill="currentColor"/><path d="M21 14a14 14 0 0 1 0 20M29 8a22 22 0 0 1 0 32M37 3a30 30 0 0 1 0 42"/>',
 wave:'<circle cx="24" cy="14" r="9"/><path d="M15 14h18"/><path d="M3 30q5.5-6 11 0t11 0 11 0 11 0M3 40q5.5-6 11 0t11 0 11 0 11 0"/>',
 target:'<circle cx="24" cy="24" r="14"/><circle cx="24" cy="24" r="4" fill="currentColor"/><path d="M24 3v10M24 35v10M3 24h10M35 24h10"/>',
 rocket:'<path d="M24 3c8 8 8 22 5 31H19c-3-9-3-23 5-31z"/><circle cx="24" cy="17" r="3.5"/><path d="M20 38l4 8 4-8M19 28l-7 8M29 28l7 8"/>',
 heat:'<path d="M20 6h8v22a9 9 0 1 1-8 0z"/><path d="M24 14v20" stroke-width="3"/><circle cx="24" cy="36" r="4" fill="currentColor"/>',
 clock:'<circle cx="24" cy="24" r="19"/><path d="M24 11v14l9 6"/><path d="M24 5v3M24 40v3M5 24h3M40 24h3"/>',
 chip:'<rect x="12" y="12" width="24" height="24" rx="3"/><rect x="18" y="18" width="12" height="12" fill="currentColor"/><path d="M18 5v7M24 5v7M30 5v7M18 36v7M24 36v7M30 36v7M5 18h7M5 24h7M5 30h7M36 18h7M36 24h7M36 30h7"/>',
 atom:'<circle cx="24" cy="24" r="3.5" fill="currentColor"/><ellipse cx="24" cy="24" rx="20" ry="8"/><ellipse cx="24" cy="24" rx="20" ry="8" transform="rotate(60 24 24)"/><ellipse cx="24" cy="24" rx="20" ry="8" transform="rotate(120 24 24)"/>',
 charge:'<path d="M27 4L12 27h10l-4 17 17-24H25l2-16z"/>',
 power:'<rect x="8" y="14" width="28" height="20" rx="3"/><path d="M36 20h4v8h-4"/><path d="M14 24h6M17 21v6M26 24h5"/>',
 regen:'<path d="M10 30a14 14 0 0 1 24-14"/><path d="M34 8v8h-8"/><path d="M38 18a14 14 0 0 1-24 14"/><path d="M14 40v-8h8"/><path d="M25 17l-5 8h6l-3 7"/>',
 radio:'<path d="M24 22v22"/><path d="M18 44h12"/><circle cx="24" cy="18" r="3" fill="currentColor"/><path d="M16 10a11 11 0 0 0 0 16"/><path d="M32 10a11 11 0 0 1 0 16"/><path d="M10 5a18 18 0 0 0 0 26"/><path d="M38 5a18 18 0 0 1 0 26"/>',
 coil:'<path d="M6 24h6"/><path d="M12 24c0-8 6-8 6 0s6 8 6 0 6-8 6 0 6 8 6 0"/><path d="M36 24h6"/><circle cx="6" cy="24" r="2" fill="currentColor"/><circle cx="42" cy="24" r="2" fill="currentColor"/>',
 core:'<rect x="19" y="4" width="10" height="40" rx="5"/><path d="M24 10v28" stroke-width="3"/><path d="M14 14h5M14 24h5M14 34h5M29 14h5M29 24h5M29 34h5"/>',
 lock:'<rect x="10" y="20" width="28" height="22" rx="4" fill="currentColor"/><path d="M16 20v-6a8 8 0 0 1 16 0v6"/>'
};
window.PW_ICON=function(name,cls){return '<svg class="ic '+(cls||'')+'" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+PW_ICONS[name]+'</svg>'};
