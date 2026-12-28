const paths={
 home:'M3 5Q8 3 12 6Q16 3 21 5V20Q16 18 12 21Q8 18 3 20Z M12 6V21',
 review:'M3 5V11H9M3 11A9 9 0 1 1 5 18M12 7V12L16 14',
 star:'M6 3H18Q19 3 19 4V21L12 16L5 21V4Q5 3 6 3Z',
 me:'M4 20V15M12 20V4M20 20V10',
 next:'M5 12H19M13 6L19 12L13 18',
 back:'M19 12H5M11 6L5 12L11 18',
 more:'M9 6L15 12L9 18',check:'M4 12L10 18L20 6',
 clock:'M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12M12 7V12L15 14',
 close:'M6 6L18 18M6 18L18 6',reset:'M4 5V11H10M4 11A8 8 0 1 1 6 18',
 save:'M12 3V16M7 11L12 16L17 11M4 16V21H20V16',
 upload:'M12 16V3M7 8L12 3L17 8M4 16V21H20V16',
 M01:'M12 3V21M6 21H18M2 7L22 5M5 7L1 15Q5 19 9 15L5 7M19 6L15 14Q19 18 23 14L19 6M1 15H9M15 14H23',
 M02:'M3 7H21L17 3M21 17H3L7 21M7 11V13M12 11V13M17 11V13',
 M03:'M3 3V21H22M6 6L21 18M6 18L21 4M13 12V21',
 M04:'M4 4L20 20M4 10V4H10M14 20H20V14M5 19L9 15M15 9L19 5',
 M05:'M2 9H22L12 3ZM5 12V18M12 12V18M19 12V18M3 21H21',
 M06:'M4 20C7 12 17 16 20 3C8 3 1 9 6 17M6 17L15 9',
 M07:'M3 21V9L10 13V9L16 13V3H20L21 21ZM7 17H8M12 17H13',
 M08:'M3 21V13H8V21M10 21V3H15V21M17 21V9H21V21M2 21H22',
 M09:'M3 4H6L9 16H19L22 8H7M10 20H11M18 20H19',
 M10:'M3 8H21V21H3ZM8 8V4H16V8M3 12Q12 17 21 12M12 13V16',
 M11:'M12 2L21 6Q21 18 12 22Q3 18 3 6ZM8 12L11 15L16 9',
 M12:'M3 6H21M3 12H21M3 18H21M7 4V8M16 10V14M11 16V20'
}
export const icon=(id,size=21,fill=false)=>`<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill?'currentColor':'none'}" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[id.replace(/^A/,"M")]||paths.home}"/></svg>`
export const logo=`<svg aria-hidden="true" width="36" height="36" viewBox="0 0 36 36"><rect width="36" height="36" rx="11" fill="#104c41"/><circle cx="22" cy="10" r="3" fill="#ffc165"/><path d="M6 17Q19 18 30 9M6 22Q19 23 30 14M6 27Q19 28 30 19" fill="none" stroke="#fffced" stroke-width="2.4"/></svg>`
function forest(x,y,n,scale,col,tilt){
 return Array.from({length:n},(_,i)=>{
 let h=scale*(.45+.56*Math.sin(52*i+1)**2)
 return `<use href="#tree" transform="translate(${x+i*scale*.195},${y+i*tilt+Math.sin(i*.34)*6}) scale(${h/100})" fill="${col}"/>`
 }).join('')
}
export function landscape(){
 return `<svg aria-hidden="true" viewBox="0 0 720 348" class="art" preserveAspectRatio="xMaxYMax meet">
 <defs>
 <path id="tree" d="M0 -100L-6 -76L-3 -77L-11 -61L-6 -63L-15 -43L-10 -45L-20 -24L-14 -27L-24 -5L-2 -9L-2 1H2L2 -9L22 -4L12 -27L19 -23L10 -46L15 -44L6 -63L11 -60L4 -78L6 -75Z"/>
 <linearGradient id="fade"><stop stop-color="#edf2e6"/><stop offset=".31" stop-color="#edf2e6" stop-opacity="0"/></linearGradient>
 <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#d0e7e1"/><stop offset=".57" stop-color="#f9f1d7"/></linearGradient>
 <filter id="paper"><feTurbulence baseFrequency=".57" numOctaves="3" stitchTiles="stitch"/></filter>
 </defs>
 <rect width="720" height="348" fill="url(#sky)"/>
 <circle cx="387" cy="119" r="65" fill="#f7bc62"/>
 <g fill="#fff9e7" opacity=".88">
 <path d="M143 118Q158 110 185 110Q215 93 240 99Q265 87 294 105Q339 106 364 118Z"/>
 <path d="M403 89Q448 79 472 80Q530 60 552 76Q575 69 606 89Z"/>
 <path d="M223 144H508L431 136L337 141L310 134Z"/></g>
 <path fill="#b2cfbe" d="M0 231L131 168L176 184L255 131L324 168L348 155L381 173L453 132L502 150L610 84L720 111V348H0Z"/>
 <path fill="#83afa4" d="M0 251L198 190L254 203L328 153L388 187L435 164L471 122L481 125L514 92L547 123L562 117L626 173L720 123V348H0Z"/>
 <path fill="#fff9e7" d="M426 172L471 122L481 125L514 92L547 123L562 117L597 149L563 130L568 142L532 123L513 103L497 134L500 118L480 143L472 132Z"/>
 <path fill="#63948b" d="M515 104L534 132L554 142L572 168L632 193L600 220L463 192L498 158L473 168Z"/>
 <path fill="#709e8b" d="M0 302L126 215L207 183L242 199L251 195L364 231L461 205L498 183L580 167L720 121V348H0Z"/>
 <path fill="#c7dcb6" d="M0 251Q193 204 340 238T720 206V348H0Z"/>
 <path fill="#fff3cc" d="M299 232Q494 251 366 259T410 284T356 310L306 348H142Q207 299 354 296T343 271T380 251Z"/>
 <path fill="#478477" d="M720 155Q632 180 575 226T401 278L638 348H720Z"/>
 ${forest(485,274,38,40,'#478477',-2.7)}
 <path fill="#286659" d="M720 202L423 317L237 348H720Z"/>
 ${forest(363,349,35,70,'#286659',-3.4)}
 <path fill="#124d45" d="M720 250L452 348H720Z"/>
 ${forest(519,364,15,105,'#124d45',-5)}
 ${forest(0,272,30,57,'#669781',3.4)}
 <path fill="#669781" d="M0 255L326 348H0Z"/>
 <g fill="none" stroke="#244f47" stroke-width="1.8"><path d="M252 0Q470 75 720 71M322 0Q533 59 720 55"/><path d="M249 71q7 -2 11 4q2 -7 10 -8M290 53q5 0 8 4q2 -5 8 -6M310 81q4 -1 8 3q1 -5 7 -6"/></g>
 <g transform="translate(406 43) rotate(10)" stroke="#1a4943" stroke-width="3" stroke-linejoin="round">
 <rect x="-21" y="-5" width="42" height="9" rx="4" fill="#244a41"/>
 <path fill="none" stroke-width="5" d="M4 2V22L16 33L18 47"/>
 <g transform="translate(17 49) rotate(-10)">
 <path fill="#ed6939" d="M-39 4Q-38 -4 -32 -5H31Q38 -4 40 4L46 41L40 64Q39 69 32 70H-29Q-38 70 -40 64L-46 41Z"/>
 <path fill="#be4827" stroke="none" d="M21 5L35 6L44 42L37 65L18 68L24 40Z"/>
 <path fill="#ffecc7" d="M-36 7H18L21 38H-41ZM25 7H35L41 38H28Z"/>
 <path fill="#36645c" stroke="none" d="M-36 32l14 -12l7 7l8 -10l23 19h-54Z"/>
 <path d="M-16 8V38M1 8V38M23 40L19 68M-17 41V69M1 41V69M-30 -5V-10H28V-5" fill="none"/>
 <path d="M-43 46H41" stroke="#ffdfa6" stroke-width="4"/></g></g>
 <rect width="720" height="348" filter="url(#paper)" opacity=".105" style="mix-blend-mode:multiply"/>
 <rect width="720" height="348" fill="url(#fade)"/></svg>`
}
