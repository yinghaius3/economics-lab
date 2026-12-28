export function harbor(){
 const buildings=Array.from({length:24},(_,i)=>{
 const h=24+Math.round(80*Math.sin(5*i)**2)
 return '<rect x="'+(155+26*i)+'" y="'+(241-h)+'" width="23" height="'+h+'" fill="'+(i%3?'#86aaa9':'#70969b')+'"/>'
 }).join('')
 return `<svg aria-hidden="true" class="art" viewBox="0 0 720 348">
 <defs><linearGradient id="haze"><stop stop-color="#edf2e6"/><stop offset=".34" stop-color="#edf2e6" stop-opacity="0"/></linearGradient>
 <linearGradient id="evening" x2="0" y2="1"><stop stop-color="#c8dfeb"/><stop offset=".64" stop-color="#ffe5b4"/><stop offset="1" stop-color="#9fc4c3"/></linearGradient></defs>
 <rect width="720" height="348" fill="url(#evening)"/>
 <circle cx="396" cy="114" r="60" fill="#ffbb61"/>
 <path fill="#fffae5" d="M130 109q94 -20 153 -10l85 13H130M490 90l110 -19 84 20Z"/>
 <path fill="#a9c6bc" d="M0 189L184 123L315 190L365 160L446 196L610 116L720 134V254H0Z"/>
 ${buildings}
 <path fill="#477581" d="M521 235V138H554V235H560V106L589 94V235H599V159H645V235Z"/>
 <path stroke="#255b67" fill="none" stroke-width="3" d="M576 98V57M230 213Q356 202 460 83Q560 199 726 197M354 170V215M392 146V215M424 119V215M504 126V215M545 153V215M588 174V215M630 187V215M673 194V215"/>
 <path fill="#215462" d="M448 253L455 76H465L472 253ZM0 211H720V221H0Z"/>
 <path fill="#538d9b" d="M0 238H720V348H0Z"/>
 <path fill="#2d6f7c" d="M0 270Q230 311 364 277T728 270V348H0Z"/>
 <path stroke="#a6ccc3" stroke-width="3" d="M302 258h91m-18 28h72m136-36h75m-40 53h94M168 300h116"/>
 <path fill="#eff3e6" d="M309 260v-36h37v10h16v26Z"/>
 <path fill="#1b5058" d="M316 231h22v6h-22zm-22 25h259l-26 29H312Z"/>
 <path fill="#d85e35" d="M305 274H537L525 286H313ZM370 231H411V255H370ZM418 231H459V255H418Z"/>
 <path fill="#f3b451" d="M466 231H507V255H466ZM395 205H436V228H395Z"/>
 <path fill="#164958" d="M0 305Q190 279 365 323T720 309V350H0Z"/>
 <path stroke="#385d60" fill="none" stroke-width="2" d="M269 81q7 -3 12 3q4 -8 12 -7M309 59q7 -2 12 4q4 -7 10 -5"/>
 <rect width="720" height="348" fill="url(#haze)"/></svg>`
}
