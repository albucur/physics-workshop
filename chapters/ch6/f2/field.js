/* VI.2 Field Test (v23 building block via CH6.quiz). */
CH6.quiz('ft-root',{hook:'PW_FT62',missions:[
 {n:'Design the Flight',t:'LOW orbit, 7.7 km/s. For v ≪ c the clock lag is Δ ≈ T·v²/(2c²). How many minutes of flight make the orbiting clock fall 1 µs behind (speed effect only)?',f:[{l:'Mission length',u:'min',a:()=>50.7,tol:5}],ok:'Experiment approved.',v:'Tiny speed, squared, halved. Then multiply by a long time.'},
 {n:'Per-Day Forecast',t:'A navigation satellite moves at 3.87 km/s. How much does its clock lose per day from speed alone? (BONUS: gravity makes it run FASTER by about 45 µs/day; file five explains. Real satellites correct for both.)',f:[{l:'Lag per day',u:'µs',a:()=>7.2,rel:0.1}],ok:'About 7 µs a day. Uncorrected, maps would drift.',v:'Seconds in a day: 86,400. Don’t make me count them.'}],
 win:{msg:'Relativity test designed.',vera:'You designed a relativity test. The funding committee is impressed. I’m cautiously less unimpressed.'}},true);
