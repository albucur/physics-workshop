/* v30 (owner t116u, Dec 13 2026): PREFLIGHT CHECK. The conceptual (no numeric answer) items that used to sit in the Jupiter pool now open the checkride as tier 'preflight'
   (content, explanations and heavy/heavyNote flags untouched; ids keep their original J numbers so the review PDFs still match). Jupiter is LOCKED for now:
   its numeric items stay banked below with tier 'jupiter' (vera-config.js tiers[jupiter].locked) so nothing is lost when it unlocks. */
/* VERA ASKS · Chapter VII question pool (tests Chapters I–VII; owner-approved grade 9–10 rebalance, t32u–t33u: ~50/50 clean scaling numericals + conceptuals). 30 items: 8 Moon / 8 Mars / 8 Earth / 6 Jupiter.
   Handy forms: E (eV) = 1240 ÷ λ (nm); K = E − φ; hydrogen Eₙ = −13.6/n² eV; λ = h/p scaling; Δx·Δv ≈ const. No calculus.
   ⚠️ HEAVIER MATH: C7E5 (two-step: λ → E → stopping, then solve backwards for φ), C7J2 (1/n² differences with fractions, then λ = 1240/E), C7J4 (scientific notation division: lamp energy ÷ pair energy). Gravity tiers as always (vera-config.js): Moon 0.17 g, Mars 0.38 g, Earth 1.00 g, Jupiter 2.53 g; Ch VII items mostly don’t need g. Sims: photogate (C7M3), bohrjump (C7R2), uncert (C7E3), pair (C7J1). */
(function(){
const F=(x,dp)=>PW_VERA.fmt(x,dp);
const SPLIT_PUSH='That’s a lot of hedging. Sure you don’t want to just agree with me?';
function T(o){o.fmt='tools';o.review=o.review||o.cards;return o}
function A(o){o.fmt='argue';return o}
function C(o){o.fmt='commit';return o}
const arg=(id,tier,title,text,opts,sol,insight,review,snark)=>A({id,tier,title,tags:'Ch VII',text:()=>text,vera:'Pick a side. Bring evidence.',opts,sol:()=>sol,insight,wrong:insight,hint:'What would the experiment actually show?',snark,review});
const items=[
/* ============ MOON ============ */
T({id:'C7M1',tier:'moon',title:'Packet size on the Moon dock',tags:'Ch VII',gen:R=>({l:R.pick([400,500,620])}),text:p=>'The Moon dock’s signal lamp shines at '+p.l+' nm. How much energy is in one packet? (E in eV = 1240 ÷ λ in nm.)',vera:'One packet. Not the lamp.',cards:['planck'],ask:{q:'Packet energy:',val:p=>1240/p.l,unit:'eV',units:['eV','nm','Hz','V'],dp:2},sol:p=>['E = 1240 ÷ '+p.l+' = '+F(1240/p.l,2)+' eV.'],insight:'Shorter wavelength, bigger packet.',wrong:'Divide 1240 by the wavelength.',hint:'Which formula turns nm into eV?',snark:'The lamp is not impressed either.'}),
T({id:'C7M2',tier:'moon',title:'Frequency of a red beacon',tags:'Ch VII',gen:R=>({l:R.pick([600,750])}),text:p=>'A beacon emits '+p.l+' nm light. Light speed 3×10⁸ m/s. What is its frequency, in units of 10¹⁴ Hz?',vera:'c = f·λ. Watch the nanometres.',cards:['wavespeed'],ask:{q:'Frequency:',val:p=>3e8/(p.l*1e-9)/1e14,unit:'× 10¹⁴ Hz',units:['× 10¹⁴ Hz','nm','eV','m/s'],dp:1},sol:p=>['f = c ÷ λ = 3×10⁸ ÷ '+p.l+'×10⁻⁹ = '+F(3e8/(p.l*1e-9)/1e14,1)+'×10¹⁴ Hz.'],insight:'nm = 10⁻⁹ m.',wrong:'Convert nm to m first.',hint:'Divide speed by wavelength.',snark:'Hertz. Not hurts.'}),
C({id:'C7M3',tier:'moon',title:'Bright red vs dim violet',tags:'Ch VII',sim:'photogate',gen:R=>({}),text:()=>'Torque floods a sodium plate (exit fee 2.36 eV) with a blinding red 700 nm searchlight. Fen points a dim violet 400 nm pen-light at it. Which one knocks out electrons? Give the kick energy of the winner.',vera:'Commit. Then I turn the lights on.',predict:{q:'Electrons come out with…',opts:[{t:'the red searchlight: it carries far more energy.'},{t:'both: the red just gives slower electrons.'},{t:'only the violet pen-light.',ok:1}],reveal:'Red packets are 1.77 eV: each is below the 2.36 eV fee, however many arrive. Violet packets are 3.10 eV.'},ask:{q:'Kick energy of the winner:',val:()=>0.74,unit:'eV',units:['eV','nm','V','J'],dp:2},sol:()=>['Violet: 1240 ÷ 400 = 3.10 eV.','K = 3.10 − 2.36 = 0.74 eV. Red: 1.77 eV < 2.36 eV, nothing.'],insight:'Brightness = how many packets; colour = how big.',wrong:'Each electron gets one packet.',hint:'Compare one packet with the fee.',snark:'Torque has never lost to a pen-light before.',review:['photoelectric','planck']}),
T({id:'C7M4',tier:'moon',title:'Half-wavelength packets',tags:'Ch VII',gen:R=>({e:R.pick([1.5,2,2.5])}),text:p=>'A packet of light carries '+p.e+' eV. If the wavelength is halved, how big is the new packet?',vera:'Scaling. No formula needed.',cards:['planck'],ask:{q:'New packet:',val:p=>2*p.e,unit:'eV',units:['eV','nm','Hz','J'],dp:1},sol:p=>['E ∝ 1/λ: half λ → double E = '+F(2*p.e,1)+' eV.'],insight:'E and λ are inversely proportional.',wrong:'Half the wavelength doubles the energy.',hint:'E = hc/λ.',snark:'Shrink the wave, grow the punch.'}),
arg('C7M5','moon','Why not keep cutting?','Vera: “Democritus said atoms are uncuttable. Thomson’s tube proved him right: the beam is just atoms flying.” Defend or concede?',[{t:'Defend: the beam is whole atoms.',push:'Same charge-to-mass for every gas: whole atoms of different gases would differ.'},{t:'Concede: the beam is a piece of every atom, 1,840 times lighter than hydrogen.',ok:1,push:'You’re agreeing with me too easily. Say why.'},{t:'Split: some atoms, some electrons.',push:SPLIT_PUSH},{t:'Dodge: it depends on the voltage.',push:'Thomson changed the voltage. Same ratio.'}],['Same e/m for every gas and voltage.','Mass 1/1,840 of hydrogen: a piece, not an atom.'],'Atoms have insides.',['electron','watermelon'],'Uncuttable, cut.'),
T({id:'C7M6',tier:'moon',title:'Jump down the stairs',tags:'Ch VII',gen:R=>R.pick([{a:-3.40,b:-13.6},{a:-1.51,b:-3.40}]),text:p=>'A hydrogen electron drops from '+p.a+' eV to '+p.b+' eV. What packet energy comes out?',vera:'Top step minus bottom step.',cards:['bohr'],ask:{q:'Packet:',val:p=>p.a-p.b,unit:'eV',units:['eV','nm','V','Hz'],dp:2},sol:p=>['E = '+p.a+' − ('+p.b+') = '+F(p.a-p.b,2)+' eV.'],insight:'The packet is exactly the step.',wrong:'Subtract the lower from the higher (careful with minus signs).',hint:'Difference between the two steps.',snark:'Exact change only.'}),
arg('C7M7','moon','A blurry microscope?','Vera: “Uncertainty just means our microscopes are bad. Build a better one and you’ll know where and how fast exactly.” Defend or concede?',[{t:'Defend: better gear fixes it.',push:'Sharper light (short λ) kicks harder. Gentler light blurs. The product doesn’t shrink.'},{t:'Concede: it’s a law. Seeing needs light, light kicks, and Δx·Δp has a floor.',ok:1,push:'You’re agreeing with me too easily. Say why.'},{t:'Split: only cheap microscopes.',push:SPLIT_PUSH},{t:'Dodge: electrons are too small to matter.',push:'They’re exactly what matters.'}],['Δx ≈ λ; kick ∝ 1/λ.','Product fixed: a feature of nature.'],'Uncertainty is nature, not equipment.',['uncertainty'],'No refunds on the microscope.'),
T({id:'C7M8',tier:'moon',title:'Isotope average',tags:'Ch VII',gen:R=>R.pick([{f:0.25},{f:0.5}]),text:p=>'An element is '+(100-p.f*100)+'% mass 10 and '+(p.f*100)+'% mass 11. Average atomic mass?',vera:'Weighted average.',cards:['isotopes'],ask:{q:'Average:',val:p=>10+p.f,unit:'u',units:['u','g','kg','eV'],dp:2},sol:p=>['10 × '+(1-p.f)+' + 11 × '+p.f+' = '+F(10+p.f,2)+'.'],insight:'Fractions are the weights.',wrong:'Multiply each mass by its fraction and add.',hint:'Which fraction goes with 11?',snark:'Boron says hi.'}),
/* ============ MARS ============ */
T({id:'C7R1',tier:'mars',title:'Exit fee from a reading',tags:'Ch VII',gen:R=>R.pick([{l:310,k:1.5},{l:400,k:0.65}]),text:p=>'Light of '+p.l+' nm knocks out electrons with '+p.k+' eV each. What is the metal’s exit fee?',vera:'Packet minus kick.',cards:['photoelectric','planck'],ask:{q:'Work function:',val:p=>1240/p.l-p.k,unit:'eV',units:['eV','nm','V','J'],dp:2},sol:p=>['E = 1240 ÷ '+p.l+' = '+F(1240/p.l,2)+' eV.','φ = E − K = '+F(1240/p.l-p.k,2)+' eV.'],insight:'Run Einstein’s law backwards.',wrong:'φ = E − K.',hint:'Find the packet first.',snark:'The metal charges a cover fee.'}),
C({id:'C7R2',tier:'mars',title:'Big jump or two small ones',tags:'Ch VII',sim:'bohrjump',gen:R=>({}),text:()=>'A hydrogen electron sits on step 3 (−1.51 eV). It can drop straight to step 1 (−13.6) or stop at step 2 (−3.40) on the way. Compare the energy of the direct packet with the two smaller packets together. Give the direct packet.',vera:'Commit, then watch the stairs.',predict:{q:'The two small packets together carry…',opts:[{t:'more than the big one.'},{t:'exactly the same as the big one.',ok:1},{t:'less than the big one.'}],reveal:'12.09 = 10.2 + 1.89: energy is conserved, the lines add up (Rydberg-Ritz).'},ask:{q:'Direct packet:',val:()=>12.09,unit:'eV',units:['eV','nm','V','Hz'],dp:2},sol:()=>['−1.51 − (−13.6) = 12.09 eV.','= 1.89 + 10.2.'],insight:'One big jump = two small ones.',wrong:'Subtract the step energies.',hint:'Top minus bottom.',snark:'The stairs do their own accounting.',review:['bohr']}),
T({id:'C7R3',tier:'mars',title:'Faster electron, shorter wave',tags:'Ch VII',gen:R=>({k:R.pick([2,3,4])}),text:p=>'An electron has a de Broglie wavelength of 0.6 nm. Its speed is multiplied by '+p.k+' (well below light speed). New wavelength?',vera:'λ = h/p. Scale it.',cards:['debroglie'],ask:{q:'New λ:',val:p=>0.6/p.k,unit:'nm',units:['nm','eV','m/s','Hz'],dp:2},sol:p=>['λ ∝ 1/v: 0.6 ÷ '+p.k+' = '+F(0.6/p.k,2)+' nm.'],insight:'Momentum up, wavelength down.',wrong:'Divide, don’t multiply.',hint:'p = mv.',snark:'Speed shrinks waves. Not people.'}),
arg('C7R4','mars','Why don’t electrons spiral in?','Vera: “Rutherford’s atom is fine as it is: electrons orbit the nucleus like planets, forever.” Defend or concede?',[{t:'Defend: planets do it, so can electrons.',push:'Charges that circle radiate light and lose energy. By classical rules the atom collapses in about a hundred-millionth of a second.'},{t:'Concede: classically it collapses; Bohr’s rule allows only certain steps, and the lowest step has nowhere lower to go.',ok:1,push:'You’re agreeing with me too easily. Say why.'},{t:'Split: only heavy atoms collapse.',push:SPLIT_PUSH},{t:'Dodge: nobody has watched it long enough.',push:'Atoms last billions of years. We’d notice.'}],['Accelerating charge radiates.','Bohr: only allowed steps; ground step is stable.'],'Quantised steps keep atoms alive.',['bohr','nucleus'],'Planets don’t carry charge. Mostly.'),
T({id:'C7R5',tier:'mars',title:'Mostly empty',tags:'Ch VII',gen:R=>({a:R.pick([100,200])}),text:p=>'In a model, an atom is a stadium '+p.a+' m across and the nucleus is 1/10,000 of the atom’s width. How wide is the nucleus, in mm?',vera:'Scale it.',cards:['nucleus'],ask:{q:'Nucleus:',val:p=>p.a/10000*1000,unit:'mm',units:['mm','m','cm','nm'],dp:0},sol:p=>[p.a+' m ÷ 10,000 = '+F(p.a/10000,3)+' m = '+F(p.a/10,0)+' mm.'],insight:'A pea in a stadium.',wrong:'Divide by 10,000, then convert to mm.',hint:'1 m = 1,000 mm.',snark:'Plenty of parking.'}),
T({id:'C7R6',tier:'mars',title:'Threshold colour',tags:'Ch VII',gen:R=>R.pick([{w:2.48},{w:3.1}]),text:p=>'A metal’s exit fee is '+p.w+' eV. What is the longest wavelength that can still eject electrons?',vera:'Set the kick to zero.',cards:['photoelectric','planck'],ask:{q:'Threshold λ:',val:p=>1240/p.w,unit:'nm',units:['nm','eV','Hz','m/s'],dp:0},sol:p=>['K = 0 when E = φ.','λ₀ = 1240 ÷ '+p.w+' = '+F(1240/p.w,0)+' nm.'],insight:'Longer than λ₀: nothing, ever.',wrong:'λ₀ = 1240 ÷ φ.',hint:'Packet just equal to the fee.',snark:'The door has a dress code.'}),
arg('C7R7','mars','Wave or particle?','Vera: “Electrons are particles. Light is a wave. Chapter III settled it.” Defend or concede?',[{t:'Defend: Newton vs Huygens is closed.',push:'Light kicks electrons out one packet at a time; electrons diffract off crystals like waves.'},{t:'Concede: both behave as both. Which side shows depends on the experiment.',ok:1,push:'You’re agreeing with me too easily. Say why.'},{t:'Split: light is both, electrons only particles.',push:SPLIT_PUSH},{t:'Dodge: it’s philosophy.',push:'Davisson, Germer and G. P. Thomson measured it.'}],['Photoelectric: light as packets.','Electron diffraction: matter as waves.'],'Newton and Huygens were both right.',['debroglie','photoelectric'],'Everybody wins. Nobody’s happy.'),
T({id:'C7R8',tier:'mars',title:'Tighter position, bigger kick',tags:'Ch VII',gen:R=>({k:R.pick([2,4,5])}),text:p=>'You squeeze an electron’s position blur to 1/'+p.k+' of what it was. By what factor does the minimum speed blur grow?',vera:'Product stays fixed.',cards:['uncertainty'],ask:{q:'Factor:',val:p=>p.k,unit:'×',units:['×','nm','eV','m/s'],dp:0},sol:p=>['Δx·Δv fixed: Δx ÷ '+p.k+' → Δv × '+p.k+'.'],insight:'Inverse proportion.',wrong:'If one shrinks by k, the other grows by k.',hint:'Keep the product constant.',snark:'Squeeze here, bulge there.'}),
/* ============ EARTH ============ */
arg('C7E1','earth','Discrete lines','Vera: “Hot hydrogen glows in a few sharp colours because the gas is impure.” Defend or concede?',[{t:'Defend: pure gas would glow a smooth rainbow.',push:'Purer hydrogen gives sharper lines, not a rainbow.'},{t:'Concede: only certain steps exist, so only certain packet sizes come out: sharp lines are the staircase’s fingerprint.',ok:1,push:'You’re agreeing with me too easily. Say why.'},{t:'Split: half impurity, half stairs.',push:SPLIT_PUSH},{t:'Dodge: our spectroscope is cheap.',push:'Balmer fitted them with one formula.'}],['Allowed steps → allowed packets.','Every element its own barcode.'],'Line spectra are steps made visible.',['bohr'],'Barcodes, not rainbows.'),
T({id:'C7E2',tier:'earth',title:'Wavelength from a jump',tags:'Ch VII',gen:R=>R.pick([{e:1.89},{e:2.55}]),text:p=>'A hydrogen jump releases '+p.e+' eV. What wavelength does the line have, and is it visible (380–750 nm)? Give λ.',vera:'Back to nanometres.',cards:['bohr','planck'],ask:{q:'Line wavelength:',val:p=>1240/p.e,unit:'nm',units:['nm','eV','Hz','m'],dp:0},sol:p=>['λ = 1240 ÷ '+p.e+' = '+F(1240/p.e,0)+' nm: visible.'],insight:'Balmer’s lines are the visible ones.',wrong:'λ = 1240 ÷ E.',hint:'Same handy formula, the other way.',snark:'Red for 1.89, blue-green for 2.55.'}),
C({id:'C7E3',tier:'earth',title:'The impossible spec',tags:'Ch VII',sim:'uncert',gen:R=>({}),text:()=>'The suit’s microscope can pin an electron to Δx = 0.5 nm with speed blur 1.46×10⁶ m/s. The client wants Δx = 0.1 nm. What is the smallest possible speed blur now (in 10⁶ m/s)?',vera:'Commit. Then slide.',predict:{q:'At 0.1 nm the speed blur…',opts:[{t:'stays the same with a better microscope.'},{t:'gets 5 times bigger.',ok:1},{t:'gets 5 times smaller.'}],reveal:'Δx·Δv is fixed: one-fifth the position blur, five times the speed blur.'},ask:{q:'Speed blur:',val:()=>7.3,unit:'× 10⁶ m/s',units:['× 10⁶ m/s','nm','eV','Hz'],dp:1},sol:()=>['0.5 ÷ 0.1 = 5.','1.46 × 5 = 7.3 × 10⁶ m/s.'],insight:'Forbidden zone: you can’t beat the product.',wrong:'Multiply by the squeeze factor.',hint:'Keep Δx·Δv constant.',snark:'Tell the client: physics said no.',review:['uncertainty']}),
T({id:'C7E4',tier:'earth',title:'Isotope detective',tags:'Ch VII',gen:R=>R.pick([{m:35.45},{m:35.65}]),text:p=>'Chlorine-35 (35.0) and chlorine-37 (37.0) mix to an average of '+p.m+'. What fraction (%) is chlorine-37?',vera:'Run the average backwards.',cards:['isotopes'],ask:{q:'Heavy fraction:',val:p=>(p.m-35)/2*100,unit:'%',units:['%','u','g','eV'],dp:1},sol:p=>['m = 35 + 2f.','f = ('+p.m+' − 35) ÷ 2 = '+F((p.m-35)/2*100,1)+'%.'],insight:'Averages encode mixtures.',wrong:'Each 1% of heavy adds 0.02.',hint:'Average = 35 + 2 × f.',snark:'Customs approves.'}),
T({id:'C7E5',heavy:1,heavyNote:'two equations',tier:'earth',title:'Mystery metal',tags:'Ch VII',gen:R=>({}),text:()=>'Violet 400 nm gives stopping voltage 0.65 V; UV 300 nm gives 1.68 V on the same metal. Show both readings agree, and give the metal’s exit fee.',vera:'Two readings, one fee.',cards:['photoelectric','planck'],ask:{q:'Exit fee:',val:()=>2.45,unit:'eV',units:['eV','nm','V','Hz'],dp:2},sol:()=>['400 nm: 3.10 eV − 0.65 = 2.45 eV.','300 nm: 4.13 − 1.68 = 2.45 eV. Same: Einstein’s line has slope 1.'],insight:'Two points pin Einstein’s line.',wrong:'φ = E − eV_stop for each.',hint:'Packet energy for each colour first.',snark:'Millikan did this for a living.'}),
arg('C7E6','earth','Pauli and the chip','Vera: “If electrons could all pile into the lowest shell, chemistry would barely change.” Defend or concede?',[{t:'Defend: lower energy is all that matters.',push:'Then every atom would hold its electrons the same way: no reactive sodium, no calm neon, no shells to trade.'},{t:'Concede: one electron per state forces shells; shells make the periodic table, bonds and semiconductor chips.',ok:1,push:'You’re agreeing with me too easily. Say why.'},{t:'Split: only big atoms care.',push:SPLIT_PUSH},{t:'Dodge: Pauli breaks equipment anyway.',push:'The Pauli effect is a legend. The principle isn’t.'}],['Exclusion → shells.','Shells → chemistry, semiconductors.'],'No exclusion, no chemistry, no chips.',['pauli'],'The Avi effect is still unexplained.'),
T({id:'C7E7',tier:'earth',title:'Bragg first bright angle',tags:'Ch VII',gen:R=>R.pick([{d:0.2,l:0.1}]),text:p=>'X-rays of '+p.l+' nm hit crystal layers '+p.d+' nm apart. First bright angle: 2d·sinθ = λ. What is sinθ? (Then θ = 14.5°.)',vera:'Just sinθ, no calculator angles needed.',cards:['bragg'],ask:{q:'sin θ:',val:p=>p.l/(2*p.d),unit:'ratio',units:['ratio','°','nm','eV'],dp:2},sol:p=>['sinθ = λ ÷ 2d = '+p.l+' ÷ '+2*p.d+' = '+F(p.l/(2*p.d),2)+'.'],insight:'Crystals are rulers.',wrong:'sinθ = λ ÷ (2d).',hint:'Rearrange 2d sinθ = λ.',snark:'Trig optional. Ratios mandatory.'}),
T({id:'C7E8',booster:'b1',tier:'earth',title:'Pair threshold',tags:'Ch VII',gen:R=>R.pick([{e:1.33},{e:2.61}]),text:p=>'A '+p.e+' MeV gamma makes an electron-positron pair (rest energy 0.511 MeV each). How much energy goes into their motion?',vera:'Budget it.',cards:['antimatter'],ask:{q:'Motion energy:',val:p=>p.e-1.022,unit:'MeV',units:['MeV','eV','J','nm'],dp:2},sol:p=>['Rest cost 2 × 0.511 = 1.022 MeV.','Motion = '+p.e+' − 1.022 = '+F(p.e-1.022,2)+' MeV.'],insight:'Mass is a cost; the change is motion.',wrong:'Two electrons’ worth, not one.',hint:'Subtract the rest cost.',snark:'Light doesn’t do instalments.'}),
/* ============ JUPITER ============ */
C({id:'C7J1',booster:'b1',tier:'jupiter',title:'The Glare’s gamma gun',tags:'Ch VII',sim:'pair',gen:R=>({}),text:()=>'The Glare fires 0.9 MeV gammas at the Ferrum shield, hoping to make antimatter. Can a single gamma make an electron-positron pair? How far short of the pair threshold is it (0 if it isn’t short)?',vera:'Jupiter. Commit first.',predict:{q:'A 0.9 MeV gamma…',opts:[{t:'makes a pair: it has more than one electron’s mass-energy.'},{t:'can’t: it needs 1.022 MeV for two particles.',ok:1},{t:'makes a single positron.'}],reveal:'Charge must balance, so particles come in pairs: 2 × 0.511 MeV minimum.'},ask:{q:'Shortfall:',val:()=>0.122,unit:'MeV',units:['MeV','eV','J','nm'],dp:3},sol:()=>['Threshold 1.022 MeV.','1.022 − 0.9 = 0.122 MeV short: no pair.'],insight:'Pairs, or nothing.',wrong:'Two rest masses, and charge balance.',hint:'What must come out together?',snark:'The Glare is out of luck and ideas.',review:['antimatter']}),
arg('C7J3','preflight','Einstein’s box','Vera: “Einstein’s box beats uncertainty: weigh the box before and after one photon leaves and you know both its energy and its exit time exactly.” Defend or concede?',[{t:'Defend: a scale and a clock, both perfect.',push:'Bohr used Einstein’s own gravity: weighing moves the box, and a moving clock in gravity changes its rate.'},{t:'Concede: weighing the box shakes it in a gravity field, which blurs the clock reading by just enough. Uncertainty survives.',ok:1,push:'You’re agreeing with me too easily. Say why.'},{t:'Split: Einstein won on energy, Bohr on time.',push:SPLIT_PUSH},{t:'Dodge: Brussels was 1930; it’s old news.',push:'Old, settled and still a beautiful argument.'}],['Weighing needs motion; motion in gravity changes clock rate (VI.5).','ΔE·Δt floor holds.'],'Bohr used relativity to rescue quantum theory.',['uncertainty'],'Einstein didn’t sleep either.'),
arg('C7J5','preflight','Probability clouds','Vera: “The electron really does go round a neat orbit; the cloud just shows we don’t know which orbit.” Defend or concede?',[{t:'Defend: it’s just our ignorance.',push:'Electrons through two slits interfere with themselves: no single path explains the pattern.'},{t:'Concede: there is no hidden track; the wave gives only probabilities, and the pattern proves it.',ok:1,push:'You’re agreeing with me too easily. Say why.'},{t:'Split: orbits for hydrogen, clouds for the rest.',push:SPLIT_PUSH},{t:'Dodge: Einstein agreed with me.',push:'He did. He also lost that argument.'}],['Interference needs both paths at once.','Born: |ψ|² is a chance.'],'The cloud is the electron’s address, not our ignorance.',['schrodinger','uncertainty'],'God may play dice. You may not.'),
T({id:'C7J6',tier:'jupiter',title:'Proton microscope',tags:'Ch VII',gen:R=>({}),text:()=>'For an electron Δx·Δv ≈ 7.3×10⁻⁴ m²/s. A proton is 1,840 times heavier. For a proton pinned to the same Δx, how many times smaller is its speed blur?',vera:'h/m.',cards:['uncertainty','debroglie'],ask:{q:'Factor:',val:()=>1840,unit:'×',units:['×','nm','eV','m/s'],dp:0},sol:()=>['Δv ≈ h/(mΔx): m × 1,840 → Δv ÷ 1,840.'],insight:'Heavy things are less fuzzy.',wrong:'Mass is in the denominator.',hint:'Δv = h ÷ (m Δx).',snark:'This is why your drumsticks aren’t blurry.'})
];

/* v35: 4 new Core Jupiter items for Ch VII (replacing heavy C7J2 & heavy booster C7J4; keeping C7J6 + booster C7J1) */
items.push(
 {id:'C7J2',tier:'jupiter',fmt:'argue',title:'Bright Red vs Dim Violet',tags:'Ch VII',
  gen:()=>({}),
  text:()=>'Avi tests the suit’s photoelectric optical sensor. A tiny 1-milliwatt violet UV pointer immediately knocks electrons off the metal plate, while a blazing 1,000-watt red floodlight produces ZERO current.',
  vera:'Easy fix: just crank the red floodlight up to 10,000 watts. Ten times more wave energy hitting the metal will pile up and knock electrons loose. Defend or concede.',
  opts:[
    {t:'Concede — each red photon carries less energy than the metal’s threshold, so even a million watts of red light still gives ZERO current',ok:true,
     push:'Ten thousand watts of heat and light can melt solder — how can it fail to pop a single electron when a 1-milliwatt UV pointer succeeds?'},
    {t:'Defend — enough intensity always adds up to overcome the threshold',ok:false,
     push:'That’s exactly what classical wave physics predicted — and exactly what the photoelectric experiment proved wrong.'},
    {t:'Concede — red light never carries any energy at all',ok:false,
     push:'Red light definitely carries energy (it warms the plate!). The issue is energy PER PHOTON, not total energy.'}
  ],
  sol:()=>[
    'Light arrives in individual packets (photons) of energy E = h·f.',
    'One electron absorbs one photon: if h·f is below the metal’s work function, the electron cannot escape — no matter how many red photons arrive.',
    'Only higher frequency (shorter wavelength, like violet/UV) crosses the energy-per-photon threshold.'
  ],
  insight:'Brightness counts HOW MANY photons arrive; color (frequency) sets HOW HARD each single photon hits.',
  wrong:'More watts of red light only sends more weak photons — none of them can individually cross the threshold. You need higher frequency.',
  hint:'Think of a vending machine that only takes quarters: will ten thousand pennies ever buy the snack?',
  snark:'Einstein won his Nobel Prize for this — not for relativity. Respect the photon.',
  review:['photoelectric','planck']},

 {id:'C7J7',tier:'jupiter',fmt:'tools',title:'Electron Microscope Shortcut',tags:'Ch VII',
  gen:R=>R.pick([
    {k:3},{k:2},{k:4}
  ]),
  text:p=>'Avi’s quantum chip inspector uses an electron beam with de Broglie wavelength λ = h ÷ (m v). To resolve a circuit feature '+p.k+' times SMALLER, the beam needs a wavelength '+p.k+' times SHORTER. By what factor must the electrons’ KINETIC ENERGY (½ m v²) increase?',
  vera:'Chain de Broglie’s wavelength to kinetic energy. Don’t stop one step too early.',
  cards:['debroglie','ke'],
  ask:{q:'Factor by which kinetic energy must increase?',val:p=>p.k*p.k,unit:'×',units:['×','eV','nm','m/s'],dp:0},
  follow:{q:'Why does shrinking the electron wavelength by a factor of k cost k² times the accelerating voltage?',
    opts:[
      {t:'Cutting λ by k requires k× the speed (momentum), and kinetic energy scales as speed SQUARED (½ m v²)',ok:true},
      {t:'Electrons get k times heavier at low speeds'},
      {t:'Planck’s constant doubles when you zoom in'}
    ],
    why:'λ ∝ 1/v means v → k·v, so KE = ½ m v² → k² × KE.'},
  sol:p=>[
    'De Broglie wavelength: λ = h / (m v). To make λ '+p.k+'× shorter, speed v must become '+p.k+'× larger.',
    'Kinetic energy scales as v²: KE = ½ m v² → ('+p.k+')² = '+(p.k*p.k)+'× larger.',
    'So resolving '+p.k+'× finer details requires '+(p.k*p.k)+'× the beam energy!'
  ],
  insight:'Shorter quantum wavelengths demand higher momentum — and because kinetic energy goes as momentum squared, finer microscopes cost squared energy.',
  wrong:p=>'To make λ '+p.k+'× shorter, v must be '+p.k+'× higher, so KE = ½mv² becomes '+p.k+'² = '+(p.k*p.k)+'× higher.',
  hint:'First find how much faster v must be to cut λ by that factor. Then plug that new v into KE = ½ m v².',
  snark:'Want to see smaller things? Bring a bigger accelerator. That’s why CERN is 27 km wide.',
  review:['debroglie','ke','wavespeed']},

 {id:'C7J4',tier:'jupiter',fmt:'tools',title:'Two-Step Cascade Photon',tags:'Ch VII',
  gen:R=>R.pick([
    {e1:1.9,e2:10.2},{e1:2.1,e2:8.4},{e1:1.5,e2:9.5}
  ]),
  text:p=>'An excited gas atom in Avi’s visor HUD drops from level 3 to level 2, emitting a '+PW_VERA.fmt(p.e1,1)+' eV visible photon, and then drops from level 2 to level 1, emitting a '+PW_VERA.fmt(p.e2,1)+' eV ultraviolet photon. If a different atom jumps STRAIGHT from level 3 to level 1 in a single leap, what is the energy of the one photon it emits?',
  vera:'Energy conservation on a quantum ladder. No 1/n² fractions required.',
  cards:['bohr','planck'],
  ask:{q:'Energy of the single direct-leap photon?',val:p=>p.e1+p.e2,unit:'eV',units:['eV','nm','Hz','J'],dp:1},
  follow:{q:'How does the WAVELENGTH of that single direct-leap photon compare to the two step photons?',
    opts:[
      {t:'Shorter than BOTH — more energy per photon means higher frequency and shorter wavelength',ok:true},
      {t:'Longer than both — adding energies stretches the wave'},
      {t:'Halfway between the two wavelengths'}
    ],
    why:'Photon energy is E = hc/λ: higher energy ALWAYS means shorter wavelength.'},
  sol:p=>[
    'Total energy drop from level 3 to level 1 is the same whether taken in two steps or one direct leap.',
    'E_{3→1} = E_{3→2} + E_{2→1} = '+PW_VERA.fmt(p.e1,1)+' + '+PW_VERA.fmt(p.e2,1)+' = '+PW_VERA.fmt(p.e1+p.e2,1)+' eV.'
  ],
  insight:'Ritz’s combination principle: spectral energies add cleanly like stair steps — while wavelengths do NOT add, because λ ∝ 1/E.',
  wrong:'Energies along a quantum ladder simply add: E(3→1) = E(3→2) + E(2→1).',
  hint:'Think of climbing down a 3-floor staircase: two short hops drop the exact same total height as one big leap.',
  snark:'Energies add. Wavelengths don’t. Remember that and you’ll pass half of spectroscopy.',
  review:['bohr','planck','wavespeed']},

 {id:'C7J8',tier:'jupiter',fmt:'mc',title:'Quantum Barrier Thinning',tags:'Ch VII',
  gen:()=>({}),
  text:()=>'A flash-memory gate in Avi’s suit leaks 1% (0.01) of its stored electrons by quantum tunneling through a thin oxide barrier. An engineer suggests making the barrier TWICE as thick so each half blocks all but 1% of what reaches it.',
  vera:'Tunneling isn’t linear. Apply the 1% rule twice in a row and tell me what leaks through.',
  opts:[
    {t:'0.01% (100× less leakage) — passing two identical 1% barriers multiplies 0.01 × 0.01 = 0.0001',ok:true,
     trap:'Correct! Exponential decay means doubling thickness SQUARES the tiny transmission probability.'},
    {t:'0.5% (half as much leakage) — twice the wall blocks twice the electrons',
     trap:'Linear intuition fails here: a second identical wall cuts the remaining 1% by ANOTHER factor of 100.'},
    {t:'0% — electrons can never tunnel past a thicker wall',
     trap:'The wavefunction decays exponentially, never strictly to zero.'},
    {t:'1% — quantum tunneling ignores barrier thickness',
     trap:'Tunneling is famously hypersensitive to thickness!'}
  ],
  follow:{q:'Why does that exact same exponential sensitivity let a Scanning Tunneling Microscope image single atoms?',
    opts:[
      {t:'Even a single-atom bump changes the tip-to-surface gap slightly, causing a huge, easily measured jump in tunneling current',ok:true},
      {t:'The microscope smashes atoms flat with a mechanical needle'},
      {t:'Tunneling current stays constant no matter how high the tip is'}
    ],
    why:'Because tunneling probability drops exponentially with gap width, tiny atomic height changes produce dramatic current swings.'},
  sol:()=>[
    'Treat the double-thick barrier as two identical 1% barriers back-to-back.',
    'First half lets 0.01 (1%) through; second half lets 0.01 of THAT through: 0.01 × 0.01 = 0.0001 = 0.01%.',
    'Doubling thickness slashed leakage by 100×, not 2×!'
  ],
  insight:'Applying a constant-fraction filter recursively produces exponential decay — the reason both flash memory and atomic microscopes work.',
  wrong:'Two identical 1% barriers in series multiply: 0.01 × 0.01 = 0.0001 = 0.01% (100× less leakage).',
  hint:'Picture the doubled wall as two separate walls, each letting only 1% (0.01) of electrons through.',
  snark:'Recursive multiplication beats linear guessing every time.',
  review:['tunneling','schrodinger']}
);

window.PW_VERA_DATA={ch:7,part:'Imaging Suite · Quantum Chips',items,
 homeLine:'I’m the examiner. Somewhere between a wave and a particle, you’re late. Chapter VII: electrons, X-rays, the nucleus, light packets, Bohr’s stairs, uncertainty and antimatter, plus anything from Chapters I to VI. Pick a planet.',
 certLine:'Glasses off. Imaging Suite and Quantum Chips certified. I’d say I’m impressed, but then you’d know my state exactly.',
 topLine:'Cleared Jupiter. Exact change, every jump. Even the Professor stopped glitching for that one.'};
})();
