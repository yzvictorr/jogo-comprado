/* logo completo do jogo, usado na capa */
const MARCA = `<svg class="marca" role="img" aria-label="Jogo Comprado" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 300"><g transform="rotate(-2 300 150)"><path d="M70 36H470L548 60V120H70Z" fill="#fbf7ea" stroke="#1b1410" stroke-width="5" stroke-linejoin="round"/><path d="M34 64C34 54 40 50 48 50H214C224 50 228 54 233 62L242 78H552C562 78 566 83 566 92V270C566 280 561 285 552 285H48C39 285 34 280 34 270Z" fill="#dcae66" stroke="#1b1410" stroke-width="7" stroke-linejoin="round"/><path d="M40 96H560" stroke="#b98a44" stroke-width="3"/><path d="M40 268H560V270C560 276 557 279 552 279H48C43 279 40 276 40 270Z" fill="#b98a44"/><path d="M54 58H206V84H54Z" fill="#fbf7ea"/><path d="M65 75.2L65 68.1Q64.4 68.1 64.1 67.9Q63.8 67.6 63.8 67.2Q63.8 66.8 64.1 66.6Q64.4 66.3 65.1 66.3L68.8 66.3Q69.7 66.3 70.5 66.7Q71.4 67 71.9 67.5Q72.3 67.9 72.7 68.5Q73.1 69.2 73.3 69.8Q73.5 70.5 73.5 71.4L73.5 72.3Q73.5 73.4 73.1 74.3Q72.8 75.2 72.1 75.8Q71.5 76.3 71 76.6Q70.1 77 68.7 77L65.1 77Q64.4 77 64.1 76.7Q63.8 76.5 63.8 76.1Q63.8 75.7 64.1 75.4Q64.4 75.2 65 75.2ZM66.8 75.2L68.7 75.2Q69.8 75.2 70.3 74.9Q71 74.5 71.4 73.9Q71.7 73.2 71.7 72.2L71.7 71.4Q71.7 70.5 71.4 69.9Q70.9 68.9 70.3 68.5Q69.6 68.1 68.7 68.1L66.8 68.1ZM84.9 71.7Q84.9 74.1 83.3 75.7Q81.8 77.3 79.8 77.3Q78 77.3 76.5 75.9Q74.8 74.3 74.8 71.7Q74.8 69.1 76.5 67.4Q78 66.1 79.8 66.1Q81.8 66.1 83.3 67.7Q84.9 69.3 84.9 71.7ZM83.1 71.7Q83.1 70 82.1 69Q81.1 67.9 79.8 67.9Q78.5 67.9 77.6 69Q76.6 70 76.6 71.7Q76.6 73.3 77.6 74.4Q78.5 75.5 79.8 75.5Q81.1 75.5 82.1 74.4Q83.1 73.3 83.1 71.7ZM88 76.5Q87.7 76.8 87.6 76.9Q87.4 77 87.2 77Q86.8 77 86.6 76.7Q86.3 76.4 86.3 75.8L86.3 74.6Q86.3 73.9 86.6 73.6Q86.8 73.4 87.2 73.4Q87.5 73.4 87.8 73.5Q88 73.7 88.1 74.1Q88.2 74.5 88.3 74.6Q88.6 74.9 89.2 75.2Q89.9 75.5 90.7 75.5Q91.9 75.5 92.6 74.9Q93.1 74.6 93.1 74.1Q93.1 73.7 92.9 73.4Q92.7 73.1 92.1 72.9Q91.8 72.8 90.5 72.6Q89.1 72.3 88.3 71.9Q87.6 71.5 87.1 70.8Q86.7 70.1 86.7 69.3Q86.7 68 87.8 67Q88.8 66.1 90.6 66.1Q91.3 66.1 91.9 66.2Q92.4 66.4 92.9 66.7Q93.3 66.4 93.6 66.4Q94 66.4 94.3 66.6Q94.5 66.9 94.5 67.6L94.5 68.9Q94.5 69.6 94.3 69.8Q94 70.1 93.6 70.1Q93.3 70.1 93.1 69.9Q92.9 69.8 92.8 69.3Q92.7 68.9 92.5 68.7Q92.3 68.3 91.8 68.1Q91.2 67.9 90.6 67.9Q89.6 67.9 89 68.3Q88.5 68.8 88.5 69.3Q88.5 69.6 88.7 69.9Q88.9 70.2 89.4 70.4Q89.7 70.5 91.1 70.8Q92.4 71.1 93.2 71.4Q93.9 71.7 94.4 72.4Q94.9 73.1 94.9 74.1Q94.9 75.4 94 76.2Q92.7 77.3 90.8 77.3Q90 77.3 89.3 77.1Q88.6 76.9 88 76.5ZM98.8 76.5Q98.5 76.8 98.4 76.9Q98.2 77 98 77Q97.6 77 97.4 76.7Q97.1 76.4 97.1 75.8L97.1 74.6Q97.1 73.9 97.4 73.6Q97.6 73.4 98 73.4Q98.3 73.4 98.6 73.5Q98.8 73.7 98.9 74.1Q99 74.5 99.1 74.6Q99.4 74.9 100 75.2Q100.7 75.5 101.5 75.5Q102.7 75.5 103.4 74.9Q103.9 74.6 103.9 74.1Q103.9 73.7 103.7 73.4Q103.5 73.1 102.9 72.9Q102.6 72.8 101.3 72.6Q99.9 72.3 99.1 71.9Q98.4 71.5 97.9 70.8Q97.5 70.1 97.5 69.3Q97.5 68 98.6 67Q99.6 66.1 101.4 66.1Q102.1 66.1 102.7 66.2Q103.3 66.4 103.7 66.7Q104.1 66.4 104.4 66.4Q104.8 66.4 105.1 66.6Q105.3 66.9 105.3 67.6L105.3 68.9Q105.3 69.6 105.1 69.8Q104.8 70.1 104.4 70.1Q104.1 70.1 103.9 69.9Q103.7 69.8 103.6 69.3Q103.5 68.9 103.3 68.7Q103.1 68.3 102.6 68.1Q102 67.9 101.4 67.9Q100.4 67.9 99.8 68.3Q99.3 68.8 99.3 69.3Q99.3 69.6 99.5 69.9Q99.7 70.2 100.2 70.4Q100.5 70.5 101.9 70.8Q103.3 71.1 104 71.4Q104.7 71.7 105.2 72.4Q105.7 73.1 105.7 74.1Q105.7 75.4 104.8 76.2Q103.5 77.3 101.6 77.3Q100.9 77.3 100.1 77.1Q99.4 76.9 98.8 76.5ZM113.1 68.1L113.1 75.2L114.9 75.2Q115.6 75.2 115.9 75.4Q116.1 75.7 116.1 76.1Q116.1 76.5 115.9 76.7Q115.6 77 114.9 77L109.5 77Q108.8 77 108.6 76.7Q108.3 76.5 108.3 76.1Q108.3 75.7 108.6 75.4Q108.8 75.2 109.5 75.2L111.3 75.2L111.3 68.1L109.5 68.1Q108.8 68.1 108.6 67.9Q108.3 67.6 108.3 67.2Q108.3 66.8 108.6 66.6Q108.8 66.3 109.5 66.3L114.9 66.3Q115.6 66.3 115.9 66.6Q116.1 66.8 116.1 67.2Q116.1 67.6 115.9 67.9Q115.6 68.1 114.9 68.1ZM121.2 72.6L121.2 75.2L125.8 75.2L125.8 74.2Q125.8 73.6 126 73.3Q126.3 73 126.7 73Q127.1 73 127.3 73.3Q127.6 73.6 127.6 74.2L127.6 77L119.1 77Q118.4 77 118.1 76.7Q117.9 76.5 117.9 76.1Q117.9 75.7 118.1 75.4Q118.4 75.2 119.1 75.2L119.4 75.2L119.4 68.1L119.1 68.1Q118.4 68.1 118.1 67.9Q117.9 67.6 117.9 67.2Q117.9 66.8 118.1 66.6Q118.4 66.3 119.1 66.3L127.2 66.3L127.2 69.1Q127.2 69.7 126.9 70Q126.7 70.3 126.3 70.3Q125.9 70.3 125.6 70Q125.4 69.7 125.4 69.1L125.4 68.1L121.2 68.1L121.2 70.8L122.7 70.8Q122.7 70 122.9 69.8Q123.1 69.4 123.6 69.4Q124 69.4 124.3 69.7Q124.5 70 124.5 70.6L124.5 72.7Q124.5 73.3 124.4 73.5Q124.1 73.9 123.6 73.9Q123.1 73.9 122.9 73.5Q122.7 73.3 122.7 72.6ZM123 63.8L121.2 65Q120.9 65.2 120.7 65.2Q120.5 65.2 120.3 65.1Q120.1 64.9 120.1 64.6Q120.1 64.3 120.5 64L123 62.4L125.5 64Q125.9 64.3 125.9 64.6Q125.9 64.9 125.7 65.1Q125.5 65.2 125.3 65.2Q125.1 65.2 124.8 65Z" fill="#1b1410"/><path d="M137 63L200 62V78L138 79Z" fill="#1b1410"/><g transform="translate(-172 -8)"><path d="M248.3 170.4Q245.4 170.4 243 169.3Q240.6 168.1 239.2 165.9Q237.8 163.7 237.8 160.5V149.7H246.3V160Q246.3 161.1 246.8 161.8Q247.2 162.5 248.2 162.5Q250.2 162.5 250.2 160.1V127H258.8V159.3Q258.8 162.7 257.5 165.2Q256.1 167.7 253.8 169Q251.4 170.4 248.3 170.4ZM282.4 170.4Q277.2 170.4 274.5 167.3Q271.8 164.2 271.8 158.3V137.9Q271.8 132.4 274.5 129.5Q277.2 126.6 282.4 126.6Q287.6 126.6 290.3 129.5Q293 132.4 293 137.9V158.3Q293 164.2 290.3 167.3Q287.5 170.4 282.4 170.4ZM282.5 162.5Q284.4 162.5 284.4 158.7V137.7Q284.4 134.6 282.5 134.6Q280.4 134.6 280.4 137.8V158.7Q280.4 160.7 280.8 161.6Q281.3 162.5 282.5 162.5ZM315.3 170.4Q306.1 170.4 306.1 157.2V138.7Q306.1 126.6 316.6 126.6Q321 126.6 323.3 128.4Q325.6 130.1 326.5 133.5Q327.4 136.8 327.4 141.6H319V137.8Q319 136.4 318.6 135.5Q318.2 134.6 317 134.6Q315.5 134.6 315.1 135.6Q314.6 136.6 314.6 137.7V158.6Q314.6 160.3 315 161.4Q315.5 162.5 316.8 162.5Q318.2 162.5 318.6 161.4Q319.1 160.3 319.1 158.5V152.4H316.8V145H327.3V170.0H323.8L322.4 166.4Q320.1 170.4 315.3 170.4ZM350.9 170.4Q345.8 170.4 343.1 167.3Q340.3 164.2 340.3 158.3V137.9Q340.3 132.4 343 129.5Q345.7 126.6 350.9 126.6Q356.1 126.6 358.8 129.5Q361.5 132.4 361.5 137.9V158.3Q361.5 164.2 358.8 167.3Q356.1 170.4 350.9 170.4ZM351 162.5Q353 162.5 353 158.7V137.7Q353 134.6 351.1 134.6Q348.9 134.6 348.9 137.8V158.7Q348.9 160.7 349.4 161.6Q349.9 162.5 351 162.5Z" fill="#1b1410"/></g><path d="M100 262.8Q90.3 262.8 84.4 256.8Q78.5 250.7 78.5 239.9V198.6Q78.5 185.6 83.7 178.7Q88.8 171.8 100.4 171.8Q106.8 171.8 111.7 174.1Q116.7 176.5 119.5 181.1Q122.4 185.8 122.4 192.8V208.3H104.6V195.1Q104.6 191.1 103.6 189.7Q102.6 188.3 100.4 188.3Q98 188.3 97.1 190.1Q96.2 191.9 96.2 194.9V239.6Q96.2 243.3 97.3 244.8Q98.4 246.4 100.4 246.4Q102.7 246.4 103.7 244.5Q104.6 242.6 104.6 239.6V223.5H122.6V240.4Q122.6 252.2 116.6 257.5Q110.7 262.8 100 262.8ZM152.9 262.8Q142.1 262.8 136.5 256.3Q130.8 249.9 130.8 237.6V195.2Q130.8 183.7 136.4 177.8Q142 171.8 152.9 171.8Q163.7 171.8 169.3 177.8Q174.9 183.7 174.9 195.2V237.6Q174.9 249.9 169.2 256.3Q163.6 262.8 152.9 262.8ZM153 246.4Q157.1 246.4 157.1 238.5V194.9Q157.1 188.3 153.1 188.3Q148.6 188.3 148.6 195V238.6Q148.6 242.8 149.7 244.6Q150.7 246.4 153 246.4ZM185.1 262.0V172.6H212.3L219.8 227.1L227.3 172.6H254.8V262.0H238.4V197.6L228.2 262.0H212.1L201.3 197.6V262.0ZM265.7 262.0V172.6H289.3Q296.7 172.6 301.1 175.9Q305.4 179.2 307.3 185.3Q309.2 191.4 309.2 199.8Q309.2 208 307.6 214Q306 220 302 223.3Q297.9 226.6 290.5 226.6H283.3V262.0ZM283.3 210.6H284.3Q289.3 210.6 290.4 207.8Q291.5 205 291.5 199.5Q291.5 194.5 290.4 191.7Q289.3 188.9 285.2 188.9H283.3ZM317.8 262.0V172.6H345.2Q352.1 172.6 355.6 175.7Q359.1 178.9 360.3 184.5Q361.5 190.1 361.5 197.7Q361.5 205 359.6 209.3Q357.8 213.7 352.6 215.4Q356.9 216.2 358.6 219.6Q360.3 222.9 360.3 228.2V262.0H342.6V227Q342.6 223.1 341 222.2Q339.4 221.2 335.9 221.2V262.0ZM336 205.7H340.3Q344 205.7 344 197.7Q344 192.4 343.2 190.8Q342.4 189.2 340.1 189.2H336ZM367.9 262.0 376.6 172.6H406.9L415.4 262.0H398.4L397.2 247.6H386.4L385.3 262.0ZM387.7 233.3H395.8L391.9 187.9H391.1ZM423.8 262.0V172.6H448.4Q458.1 172.6 462.9 178Q467.8 183.3 467.8 193.6V235.5Q467.8 248.2 463.4 255.1Q458.9 262.0 447.8 262.0ZM441.8 246.2H444.9Q449.8 246.2 449.8 241.4V195.3Q449.8 190.9 448.6 189.6Q447.5 188.3 443.8 188.3H441.8ZM499.5 262.8Q488.7 262.8 483.1 256.3Q477.4 249.9 477.4 237.6V195.2Q477.4 183.7 483 177.8Q488.6 171.8 499.5 171.8Q510.3 171.8 515.9 177.8Q521.5 183.7 521.5 195.2V237.6Q521.5 249.9 515.8 256.3Q510.2 262.8 499.5 262.8ZM499.6 246.4Q503.7 246.4 503.7 238.5V194.9Q503.7 188.3 499.7 188.3Q495.2 188.3 495.2 195V238.6Q495.2 242.8 496.3 244.6Q497.3 246.4 499.6 246.4Z" fill="#1b1410"/><g transform="translate(470 92) rotate(8)"><rect x="-46" y="-50" width="92" height="108" fill="#fbf7ea" stroke="#1b1410" stroke-width="4"/><rect x="-37" y="-41" width="74" height="74" fill="#b9c4c0"/><g transform="translate(0 -5)"><path d="M-15-22L-34-12L-28 6L-19 2V28H19V2L28 6L34-12L15-22C8-15-8-15-15-22Z" fill="#c4202b" stroke="#1b1410" stroke-width="4" stroke-linejoin="round"/><path d="M-5.3 -1.7L-5.3 16L-9.2 16L-9.2 -1.7ZM7.2 -2Q10 -2 11.6 0.5Q13.2 2.9 13.2 7Q13.2 11.4 11.6 13.8Q10.1 16.2 7.2 16.2Q4.4 16.2 2.7 13.8Q1.1 11.4 1.1 7.1Q1.1 2.8 2.8 0.4Q4.4 -2 7.2 -2ZM7.2 12.9Q8.3 12.9 8.7 11.6Q9.2 10.3 9.2 6.8Q9.2 3.8 8.8 2.6Q8.3 1.4 7.2 1.4Q6.1 1.4 5.6 2.6Q5.1 3.8 5.1 7.3Q5.1 10.3 5.6 11.6Q6.1 12.9 7.2 12.9Z" fill="#fff"/></g><path d="M-26 45H26" stroke="#1b1410" stroke-width="5"/></g><g transform="translate(450 50) rotate(12)"><path d="M0 0V-26A9 9 0 0 1 18-26V8A14 14 0 0 1-10 8V-18" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".0"/><path d="M0 0V-26A9 9 0 0 1 18-26V8A14 14 0 0 1-10 8V-18" fill="none" stroke="#5d6a72" stroke-width="5" stroke-linecap="round"/></g></g><g transform="translate(296 122) rotate(-8) scale(.92)" ><g fill="none" stroke="#c4202b"><rect x="-86" y="-27" width="172" height="54" rx="5" stroke-width="6"/><rect x="-77" y="-19" width="154" height="38" rx="2" stroke-width="2.5"/></g><path d="M-55.1 -10L-64.5 10.8L-66.7 10.8L-76.6 -10L-71.1 -10L-65.7 1.7L-60.6 -10ZM-37.1 6.8L-37.1 10.5L-52.2 10.5L-52.2 -10L-37.3 -10L-37.3 -6.2L-47.1 -6.2L-47.1 -1.9L-37.8 -1.9L-37.8 1.8L-47.1 1.8L-47.1 6.8ZM-12 -10L-12 10.5L-16.3 10.5L-27.6 -2.6L-27.6 10.5L-32.7 10.5L-32.7 -10L-28 -10L-17.1 2.5L-17.1 -10ZM-6.9 -10L2.1 -10Q7.3 -10 10.3 -7.1Q13.4 -4.2 13.4 0.3Q13.4 5.1 10.3 7.8Q7.2 10.5 1.5 10.5L-6.9 10.5ZM-1.8 -6.2L-1.8 6.8L1.5 6.8Q4.7 6.8 6.4 5Q8.1 3.2 8.1 0.3Q8.1 -2.7 6.4 -4.5Q4.7 -6.2 1.4 -6.2ZM22.9 -10L22.9 10.5L17.8 10.5L17.8 -10ZM28.1 -10L37.1 -10Q42.4 -10 45.4 -7.1Q48.4 -4.2 48.4 0.3Q48.4 5.1 45.3 7.8Q42.3 10.5 36.6 10.5L28.1 10.5ZM33.2 -6.2L33.2 6.8L36.5 6.8Q39.8 6.8 41.5 5Q43.2 3.2 43.2 0.3Q43.2 -2.7 41.5 -4.5Q39.7 -6.2 36.5 -6.2ZM63.5 -10.2Q68.8 -10.2 72 -7.1Q75.2 -3.9 75.2 0.3Q75.2 4.5 72 7.6Q68.7 10.8 63.5 10.8Q58.3 10.8 55.1 7.7Q51.8 4.6 51.8 0.3Q51.8 -3.9 55 -7.1Q58.3 -10.2 63.5 -10.2ZM63.5 6.5Q66.4 6.5 68.2 4.8Q70 3.1 70 0.3Q70 -2.5 68.2 -4.3Q66.4 -6 63.5 -6Q60.6 -6 58.8 -4.3Q57.1 -2.5 57.1 0.3Q57.1 3.1 58.8 4.8Q60.6 6.5 63.5 6.5Z" fill="#c4202b"/><g fill="#dcae66"><circle cx="-60" cy="-14" r="2"/><circle cx="-31" cy="8" r="1.8"/><circle cx="12" cy="-9" r="2.2"/><circle cx="44" cy="11" r="1.7"/><circle cx="70" cy="-23" r="2.6"/><circle cx="-84" cy="16" r="2.4"/><circle cx="24" cy="26" r="2.4"/></g></g></svg>`;
/* ---------- ícones desenhados (traço único, 24×24) no lugar dos emojis ---------- */
const ICO = {
  sol: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/>',
  lua: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',
  olho: '<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  olhox: '<path d="M3 3l18 18M10.6 6.1c.5-.1.9-.1 1.4-.1 6.4 0 10 6 10 6a17 17 0 0 1-3 3.6M6.6 6.7A16.6 16.6 0 0 0 2 12s3.6 6.5 10 6.5c1.8 0 3.3-.5 4.6-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  bola: '<circle cx="12" cy="12" r="9"/><path d="M12 7.6l3.5 2.5-1.3 4.1H9.8l-1.3-4.1z"/><path d="M12 7.6V3.2M15.5 10.1l4.2-1.4M14.2 14.2l2.6 3.6M9.8 14.2l-2.6 3.6M8.5 10.1L4.3 8.7"/>',
  chuteira: '<path d="M3 15.5V9.5h4.5l1.5 2h3.5l2-1.5h1.5c2.5 0 5 1.5 5 4v1.5z"/><path d="M3 15.5v1.5h18v-1.5M6.5 17v2.2M10.5 17v2.2M14.5 17v2.2M18.5 17v2.2M10 9.5l1.2-1.8M13 10l1.2-1.8"/>',
  celular: '<rect x="7" y="2.5" width="10" height="19" rx="2.2"/><path d="M10.5 18.2h3"/>',
  dupla: '<circle cx="8" cy="8" r="3"/><circle cx="16.5" cy="9" r="2.6"/><path d="M2.5 20c0-3.3 2.5-5.6 5.5-5.6s5.5 2.3 5.5 5.6M13.2 15c.9-.6 2-.9 3.3-.9 2.8 0 5 2.1 5 5.4"/>',
  moeda: '<circle cx="12" cy="12" r="8.5"/><path d="M14.6 9.4c-.5-.9-1.5-1.4-2.6-1.4-1.5 0-2.6.8-2.6 2s1 1.6 2.6 2 2.6.8 2.6 2-1.1 2-2.6 2c-1.1 0-2.1-.5-2.6-1.4M12 6.4v1.6M12 16v1.6"/>',
  taca: '<path d="M7 3.5h10v4.5a5 5 0 0 1-10 0z"/><path d="M7 5.5H4.2a3 3 0 0 0 3.1 4M17 5.5h2.8a3 3 0 0 1-3.1 4M12 13v3.5M8.5 20.5h7M9.5 16.5h5v4h-5z"/>',
  estrela: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.4 9.4a2.6 2.6 0 1 1 3.7 2.4c-.7.3-1.1.9-1.1 1.6v.6M12 16.9v.2"/>',
  contrato: '<path d="M6 2.5h8.5l4 4v15H6z"/><path d="M14.5 2.5v4h4M9 11h7M9 14.5h4.5M13 19.2l4.2-4.2 1.6 1.6-4.2 4.2H13z"/>',
  lesao: '<path d="M4.4 15.3l10.9-10.9a3.1 3.1 0 0 1 4.3 0l0 0a3.1 3.1 0 0 1 0 4.3L8.7 19.6a3.1 3.1 0 0 1-4.3 0l0 0a3.1 3.1 0 0 1 0-4.3z"/><path d="M9.4 9.4l5.2 5.2M11 12h.01M12.6 10.4h.01M12.6 13.6h.01M14.2 12h.01"/>',
  cartas: '<rect x="4" y="7" width="11" height="14" rx="1.6"/><path d="M8 7V4.6A1.6 1.6 0 0 1 9.6 3h8.8A1.6 1.6 0 0 1 20 4.6v11.8a1.6 1.6 0 0 1-1.6 1.6H15"/>',
  bifurca: '<path d="M12 22v-8.5M12 13.5L6.5 8M12 13.5L17.5 8M6.5 8V3.5M6.5 3.5L4 6M6.5 3.5L9 6M17.5 8V3.5M17.5 3.5L15 6M17.5 3.5L20 6"/>',
  broto: '<path d="M12 21v-9.5"/><path d="M12 11.5c0-4.2-3-6.5-7.5-6.5 0 4.2 3 6.5 7.5 6.5zM12 14c0-3.3 2.6-5.5 6.5-5.5 0 3.3-2.6 5.5-6.5 5.5z"/>',
  guardasol: '<path d="M12 3a9 9 0 0 1 9 9H3a9 9 0 0 1 9-9zM12 3c-2.5 2.5-3.5 5.5-3.5 9M12 3c2.5 2.5 3.5 5.5 3.5 9M12 12v8.5M8.5 21h7"/>',
  estadio: '<path d="M2.5 10c3.2-3.4 15.8-3.4 19 0v7.5c-3.2 3.4-15.8 3.4-19 0z"/><path d="M2.5 10c3.2 3.4 15.8 3.4 19 0M6 7.6V3.5M18 7.6V3.5M4.5 3.5h3M16.5 3.5h3M12 12.5v6"/>',
  escudo: '<path d="M12 2.5l8 3v6c0 5-3.4 8.7-8 10.5-4.6-1.8-8-5.5-8-10.5v-6z"/>',
  alvo: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
  espadas: '<path d="M4 4l10 10M4 4h3.5M4 4v3.5M20 4L10 14M20 4h-3.5M20 4v3.5M8 13l-4 4 3 3 4-4M16 13l4 4-3 3-4-4"/>',
  carrinho: '<path d="M2.5 4h2.6l2.4 11h10.4L20.5 7.5H6.2"/><circle cx="9" cy="19.5" r="1.3"/><circle cx="17" cy="19.5" r="1.3"/>',
  casa: '<path d="M3 11l9-7 9 7v9.5H3z"/><path d="M9.5 20.5V14h5v6.5"/>',
  coroa: '<path d="M3 8l4.5 4.5L12 5l4.5 7.5L21 8l-2 11H5z"/><path d="M5 19h14"/>',
  microfone: '<rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5v4M8.5 21.5h7"/>',
  aviao: '<path d="M21.5 4.5L2.5 11l6.5 2.5L21.5 4.5zM9 13.5l2.5 6.5 3-4.5M21.5 4.5L14.5 16"/>',
  coracao: '<path d="M12 20s-8.5-5.2-8.5-11.2A4.6 4.6 0 0 1 12 6.5a4.6 4.6 0 0 1 8.5 2.3C20.5 14.8 12 20 12 20z"/>',
  nota: '<rect x="2.5" y="6" width="19" height="12" rx="1.8"/><circle cx="12" cy="12" r="3"/><path d="M6 9.5v5M18 9.5v5"/>',
  livro: '<path d="M4 5.2A2.2 2.2 0 0 1 6.2 3H19.5v15.5H6.2A2.2 2.2 0 0 0 4 20.7z"/><path d="M4 20.7A2.2 2.2 0 0 1 6.2 18.5h13.3V21H6.2"/>',
  dado: '<rect x="3.5" y="3.5" width="17" height="17" rx="3.5"/><path d="M8.5 8.5h.01M15.5 8.5h.01M12 12h.01M8.5 15.5h.01M15.5 15.5h.01"/>',
  raio: '<path d="M13.5 2.5L4.5 13.5h6.5l-1 8 9-11h-6.5z"/>',
  apito: '<path d="M3 11.5a5.5 5.5 0 1 0 11 0V9h7.5V5.5H8.5A5.5 5.5 0 0 0 3 11z"/><circle cx="8.5" cy="11.5" r="1.6"/>',
  grupo: '<circle cx="12" cy="7.5" r="3"/><circle cx="5.5" cy="9.5" r="2.2"/><circle cx="18.5" cy="9.5" r="2.2"/><path d="M6.5 20.5c0-3.2 2.4-5.5 5.5-5.5s5.5 2.3 5.5 5.5M1.5 19c0-2.3 1.7-4 4-4M22.5 19c0-2.3-1.7-4-4-4"/>',
  mapa: '<path d="M3 6.5l6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',
  balao: '<path d="M4 5.5h16v10.5H10l-4.5 4v-4H4z"/>',
  relogio: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5.2l3.2 2"/>',
  bandeira: '<path d="M5 21V3.5M5 4h12.5l-2.5 4 2.5 4H5"/>',
  cadeado: '<rect x="5" y="10.5" width="14" height="10.5" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3M12 14.5v2.5"/>',
  setas: '<path d="M4 8h13l-3.5-3.5M20 16H7l3.5 3.5"/>',
  predio: '<path d="M4 21V5.5l8-3v18.5M12 21V9l8 2.5V21M7 8.5h2M7 12h2M7 15.5h2M15 14h2M15 17.5h2M2.5 21h19"/>'
};
function ico(n, cls) { return `<svg class="ico ${cls || ""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[n] || ICO.bola}</svg>`; }
/* não redesenha a tela no meio de um toque/clique (senão o botão some e o clique se perde) */
const HOLD = { down: false, pend: false, at: 0 };
function holdRender(fn) { if (HOLD.down && Date.now() - HOLD.at < 1500) { HOLD.pend = fn; return true; } return false; }
document.addEventListener("pointerdown", () => { HOLD.down = true; HOLD.at = Date.now(); }, true);
["pointerup", "pointercancel"].forEach(ev => document.addEventListener(ev, () => { HOLD.down = false; if (HOLD.pend) { const f = HOLD.pend; HOLD.pend = false; setTimeout(f, 40); } }, true));
/* ================= Jogo Comprado: rede e moldura ================= */
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } };
const MYPID = store("jc_pid") || (() => { const p = "p" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36); store("jc_pid", p); return p; })();
/* ---------- camisas (avatar dos jogadores): padrões de clubes de verdade, sem escudo ---------- */
// [padrão, cor 1, cor 2, cor 3, clube] · v listras verticais, h horizontais, s faixa diagonal, c faixa central, b faixa no peito, m mangas, x metades, p lisa
const AVKITS = [
  // [desenho, cor 1, cor 2, cor 3, clube, detalhes] · detalhes: co = gola, sl = manga, cf = punho, sd = laterais, n = listras, st = estrelas no peito, bd = escudo [cor, cor]
  ["h", "#c8102e", "#111111", "", "Flamengo", { n: 4, co: "#111111", bd: ["#111", "#c8102e"] }],
  ["p", "#ffffff", "#111111", "", "Corinthians", { co: "#111111", cf: "#111111", sd: "#111111", bd: ["#111", "#fff"] }],
  ["p", "#006437", "#ffffff", "", "Palmeiras", { co: "#ffffff", cf: "#ffffff", bd: ["#fff", "#006437"] }],
  ["b", "#ffffff", "#e30613", "#111111", "São Paulo", { co: "#e30613", bd: ["#e30613", "#111"] }],
  ["p", "#ffffff", "#111111", "", "Santos", { co: "#ffffff", cf: "#111111", pin: "#111111", bd: ["#fff", "#111"] }],
  ["s", "#111111", "#ffffff", "", "Vasco", { co: "#ffffff", bd: ["#fff", "#111"] }],
  ["v", "#8a1538", "#00613c", "#ffffff", "Fluminense", { n: 7, co: "#ffffff", bd: ["#8a1538", "#00613c"] }],
  ["v", "#111111", "#ffffff", "", "Botafogo", { n: 7, co: "#111111", st: 1, bd: ["#111", "#fff"] }],
  ["v", "#0d80bf", "#111111", "#ffffff", "Grêmio", { n: 7, co: "#111111", bd: ["#0d80bf", "#111"] }],
  ["p", "#e30613", "#ffffff", "", "Internacional", { co: "#ffffff", cf: "#ffffff", bd: ["#fff", "#e30613"] }],
  ["v", "#ffffff", "#111111", "", "Atlético-MG", { n: 5, co: "#111111", sl: "#111111", bd: ["#111", "#fff"] }],
  ["p", "#0033a0", "#ffffff", "", "Cruzeiro", { co: "#ffffff", st: 5, bd: ["#fff", "#0033a0"] }],
  ["b", "#ffffff", "#0055a4", "#e30613", "Bahia", { co: "#0055a4", cf: "#e30613", bd: ["#0055a4", "#e30613"] }],
  ["h", "#d0101b", "#0b3d91", "#ffffff", "Fortaleza", { n: 3, co: "#0b3d91", bd: ["#0b3d91", "#d0101b"] }],
  ["h", "#d71920", "#111111", "", "Sport", { n: 7, co: "#f2c400", bd: ["#f2c400", "#111"] }],
  ["v", "#c8102e", "#111111", "", "Athletico-PR", { n: 11, co: "#111111", bd: ["#111", "#c8102e"] }],
  ["v", "#111111", "#ffffff", "", "Ceará", { n: 11, co: "#ffffff", sl: "#111111", bd: ["#fff", "#111"] }],
  ["x2", "#cc1010", "#111111", "", "Vitória", { co: "#111111", bd: ["#111", "#cc1010"] }],
  ["p", "#ffffff", "#e8c400", "", "Real Madrid", { co: "#e8c400", cf: "#e8c400", sd: "#e8c400", bd: ["#e8c400", "#1d3c8f"] }],
  ["v", "#a50044", "#004d98", "", "Barcelona", { n: 5, co: "#f2c400", bd: ["#f2c400", "#a50044"] }],
  ["p", "#6cabdd", "#ffffff", "", "Manchester City", { co: "#1c2c5b", cf: "#1c2c5b", bd: ["#1c2c5b", "#6cabdd"] }],
  ["p", "#c8102e", "#ffffff", "", "Liverpool", { co: "#c8102e", cf: "#f2c400", pin: "#f2c400", bd: ["#f2c400", "#c8102e"] }],
  ["p", "#da291c", "#111111", "", "Manchester United", { co: "#111111", sd: "#111111", bd: ["#f2c400", "#111"] }],
  ["m", "#ef0107", "#ffffff", "", "Arsenal", { co: "#ffffff", bd: ["#ffd700", "#ef0107"] }],
  ["p", "#034694", "#ffffff", "", "Chelsea", { co: "#ffffff", sd: "#ffffff", bd: ["#fff", "#034694"] }],
  ["vt", "#dc052d", "#ffffff", "", "Bayern", { n: 13, co: "#ffffff", bd: ["#0066b2", "#fff"] }],
  ["c", "#0a1d4a", "#d0101b", "#ffffff", "PSG", { co: "#d0101b", bd: ["#d0101b", "#0a1d4a"] }],
  ["v", "#ffffff", "#111111", "", "Juventus", { n: 7, co: "#c9a227", cf: "#c9a227", bd: ["#111", "#fff"] }],
  ["v", "#d0101b", "#111111", "", "Milan", { n: 5, co: "#111111", sl: "#111111", bd: ["#111", "#d0101b"] }],
  ["v", "#0a4aa6", "#111111", "", "Inter de Milão", { n: 7, co: "#111111", bd: ["#111", "#0a4aa6"] }],
  ["p", "#fde100", "#111111", "", "Borussia Dortmund", { co: "#111111", sl: "#111111", bd: ["#111", "#fde100"] }],
  ["v", "#d0101b", "#ffffff", "", "Atlético de Madrid", { n: 7, co: "#1d3c8f", bd: ["#1d3c8f", "#d0101b"] }],
  ["p", "#e30613", "#ffffff", "", "Benfica", { co: "#ffffff", sd: "#ffffff", cf: "#ffffff", bd: ["#fff", "#e30613"] }],
  ["v", "#1d4fa8", "#ffffff", "", "Porto", { n: 7, co: "#1d4fa8", bd: ["#fff", "#1d4fa8"] }]
];
const AVKITS_BR = 18; // as 18 primeiras são do Brasil
function kitIdx(av, name) { const m = /^k(\d+)$/.exec(av || ""); if (m && AVKITS[+m[1]]) return +m[1]; let h = 0; for (const c of String(name || av || "?")) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h % AVKITS.length; }
function kitSVG(k, txt) {
  const [pat, c1, c2, c3x, , o0] = AVKITS[k] || AVKITS[0], o = o0 || {}, c3 = c3x || c2, id = "kt" + (kitSVG.n = (kitSVG.n || 0) + 1);
  // corpo e mangas separados: o desenho do corpo não "vaza" de jeito estranho para as mangas
  const BODY = "M30 14 L42 9 Q50 17 58 9 L70 14 L72 38 L72 92 Q50 95 28 92 L28 38 Z";
  const SLL = "M30 14 L10 27 L19 44 L28 39 Z", SLR = "M70 14 L90 27 L81 44 L72 39 Z";
  let d = "";
  const n = o.n || 5, sw = 44 / n;
  if (pat === "v" || pat === "vt") for (let i = 0; i < n; i++) if (i % 2 === 1) d += `<rect x="${(28 + i * sw).toFixed(2)}" y="0" width="${(pat === "vt" ? sw * 0.35 : sw).toFixed(2)}" height="100" fill="${c3x && i % 4 === 3 ? c3 : c2}"/>`;
  if (pat === "h") { const hh = 84 / (n * 2 - 1); for (let i = 0; i < n * 2 - 1; i++) if (i % 2 === 1) d += `<rect x="0" y="${(10 + i * hh).toFixed(2)}" width="100" height="${hh.toFixed(2)}" fill="${c3x && i % 4 === 3 ? c3 : c2}"/>`; }
  if (pat === "s") d = `<path d="M26 22 L40 9 L76 92 L60 92 Z" fill="${c2}"/>`;
  if (pat === "c") d = `<rect x="42" y="0" width="16" height="100" fill="${c2}"/>${c3x ? `<rect x="39" y="0" width="3" height="100" fill="${c3}"/><rect x="58" y="0" width="3" height="100" fill="${c3}"/>` : ""}`;
  if (pat === "b") d = c3x ? `<rect x="0" y="40" width="100" height="7" fill="${c2}"/><rect x="0" y="47" width="100" height="3" fill="#ffffff"/><rect x="0" y="50" width="100" height="7" fill="${c3}"/>` : `<rect x="0" y="42" width="100" height="14" fill="${c2}"/>`;
  if (pat === "x2") d = `<rect x="0" y="9" width="100" height="16" fill="${c2}"/><rect x="0" y="52" width="100" height="16" fill="${c2}"/>`;
  if (o.sd) d += `<rect x="28" y="38" width="4" height="60" fill="${o.sd}"/><rect x="68" y="38" width="4" height="60" fill="${o.sd}"/>`;
  if (o.pin) d += `<path d="M33 30 V92 M67 30 V92" stroke="${o.pin}" stroke-width="1.2"/>`;
  const slc = o.sl || (pat === "m" ? c2 : c1);
  const sleevePat = (pat === "h" || pat === "v" || pat === "vt") && !o.sl ? `<g clip-path="url(#${id}s)">${d}</g>` : "";
  const cuffs = o.cf ? `<path d="M10 27 L19 44 L22.6 42 L13.6 25 Z M90 27 L81 44 L77.4 42 L86.4 25 Z" fill="${o.cf}"/>` : "";
  const stars = o.st ? Array.from({ length: o.st }, (_, i) => { const x = o.st > 1 ? 40 + i * 5 : 62.5, y = o.st > 1 ? 21 - Math.abs(i - 2) * 0.8 : 18.2; return `<path transform="translate(${x} ${y}) scale(.55)" d="M0 -4l1.2 2.5 2.7.4-2 1.9.5 2.7L0 2.2-2.4 3.5l.5-2.7-2-1.9 2.7-.4z" fill="#fff"/>`; }).join("") : "";
  const bd = o.bd ? `<path d="M58 22 h9 v5 q0 4.5 -4.5 6.5 q-4.5 -2 -4.5 -6.5 z" fill="${o.bd[0]}" stroke="${o.bd[1]}" stroke-width="1.2"/>` : "";
  const dark = /^#(0|1|2|3|4|5|6|7|8|9|a|b|c|d)/i.test(c1) && !/^#(c[89a-f]|d[0-9a-f])/i.test(c1) ? true : !/^#(f|e|6c|fd)/i.test(c1);
  const tc = dark ? "#ffffff" : "#111111", ts = dark ? "rgba(0,0,0,.75)" : "rgba(255,255,255,.9)";
  const t = txt ? `<text x="50" y="74" text-anchor="middle" font-family="Archivo, Inter, sans-serif" font-weight="900" font-size="28" fill="${tc}" stroke="${ts}" stroke-width="3.2" paint-order="stroke" stroke-linejoin="round">${String(txt).replace(/[<&]/g, "")}</text>` : "";
  return `<svg class="kit" viewBox="4 4 92 92" aria-hidden="true"><defs><clipPath id="${id}"><path d="${BODY}"/></clipPath><clipPath id="${id}s"><path d="${SLL} ${SLR}"/></clipPath></defs>
    <path d="${SLL} ${SLR}" fill="${slc}"/>${sleevePat}${cuffs}<path d="${BODY}" fill="${c1}"/><g clip-path="url(#${id})">${d}</g>
    <path d="M42 9 Q50 17 58 9 L60.5 10 Q50 23 39.5 10 Z" fill="${o.co || c2}"/>${stars}${bd}
    <path d="${BODY} ${SLL} ${SLR}" fill="none" stroke="rgba(0,0,0,.45)" stroke-width="1.4" stroke-linejoin="round"/><path d="M30 14 L42 9 Q50 17 58 9 L70 14" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="1"/>${t}</svg>`;
}
function kitIni(name) { const w = String(name || "?").trim().split(/\s+/); return ((w[0] || "?")[0] + (w.length > 1 ? w[w.length - 1][0] : "")).toUpperCase(); }
/* camisa de um jogador da sala (p = {av, name}) */
function AV(p) { return p ? kitSVG(kitIdx(p.av, p.name), kitIni(p.name)) : kitSVG(0, "?"); }
/* seletor de camisa da tela inicial: Brasil e Europa */
const KSHORT = { "Manchester City": "Man. City", "Manchester United": "Man. United", "Inter de Milão": "Inter", "Borussia Dortmund": "Dortmund", "Atlético de Madrid": "Atl. Madrid", "Internacional": "Inter-RS", "Athletico-PR": "Athletico" };
function kitPicker(cur, name) {
  const k = /^k\d+$/.test(cur || "") ? kitIdx(cur, name) : -1, ini = kitIni(name || "?");
  const b = i => `<button type="button" class="${i === k ? "on" : ""}" data-a="av" data-k="k${i}" title="${AVKITS[i][4]}" aria-label="Camisa do ${AVKITS[i][4]}">${kitSVG(i, ini)}<small>${KSHORT[AVKITS[i][4]] || AVKITS[i][4]}</small></button>`;
  const all = AVKITS.map((_, i) => i);
  return `<div class="kitg"><span class="kitl">🇧🇷 Brasil</span><div class="kits">${all.slice(0, AVKITS_BR).map(b).join("")}</div><span class="kitl">🇪🇺 Europa</span><div class="kits">${all.slice(AVKITS_BR).map(b).join("")}</div>${k >= 0 ? `<span class="kitsel">Você vai jogar com a camisa do <b>${AVKITS[k][4]}</b></span>` : ""}</div>`;
}
/* ==== KIT3: camisas v2 ==== */
/* ---------- camisas v4: ilustração chapada (traço fino, gola e punho de outra cor, escudo do clube no peito, número no lugar do patrocínio) ---------- */
// modelos clássicos de cada clube; o desenho é o mesmo para todos os jogos
(function () {
  const S = (club, pat, c1, c2, c3, o) => { let r = AVKITS.find(x => x[4] === club); if (!r) { r = [pat, c1, c2, c3 || "", club, {}]; AVKITS.push(r); } r[0] = pat; r[1] = c1; r[2] = c2; r[3] = c3 || ""; r[5] = o || {}; };
  // Brasil
  S("Flamengo", "h", "#d0101b", "#141414", "", { n: 4, sh: "#141414", co: "#141414", cf: "#d0101b", id: 614 });
  S("Corinthians", "pn", "#151515", "#ffffff", "", { co: "#ffffff", cf: "#151515", id: 199, gola: "v" });
  S("Palmeiras", "p", "#0b6b3a", "#ffffff", "", { co: "#ffffff", cf: "#ffffff", id: 1023, gola: "v" });
  S("São Paulo", "b", "#ffffff", "#e30613", "#151515", { co: "#e30613", cf: "#e30613", id: 585, gola: "c" });
  S("Santos", "p", "#ffffff", "#151515", "", { co: "#151515", cf: "#151515", id: 221, gola: "p" });
  S("Vasco", "s", "#151515", "#ffffff", "", { co: "#ffffff", cf: "#151515", id: 978, gola: "c" });
  S("Fluminense", "t", "#7a1430", "#0b6b3a", "#ffffff", { n: 9, co: "#ffffff", cf: "#ffffff", id: 2462, gola: "v" });
  S("Botafogo", "v", "#151515", "#ffffff", "", { n: 9, sl: "#151515", co: "#151515", cf: "#ffffff", st: 1, id: 537, gola: "c" });
  S("Grêmio", "t", "#3aa0dd", "#151515", "#ffffff", { n: 9, sl: "#151515", co: "#3aa0dd", cf: "#3aa0dd", id: 210, gola: "c" });
  S("Internacional", "p", "#d71920", "#ffffff", "", { co: "#ffffff", cf: "#ffffff", sd: "#ffffff", id: 6600, gola: "c" });
  S("Atlético-MG", "v", "#ffffff", "#151515", "", { n: 9, co: "#151515", cf: "#151515", id: 330, gola: "c" });
  S("Cruzeiro", "p", "#1546c2", "#ffffff", "", { co: "#ffffff", cf: "#ffffff", st: 5, id: 609, gola: "c" });
  S("Bahia", "sr", "#ffffff", "#e30613", "#1747a6", { co: "#14707a", cf: "#14707a", id: 10010, gola: "c" });
  S("Fortaleza", "h3", "#d0101b", "#1b3f94", "#ffffff", { n: 3, co: "#1b3f94", cf: "#1b3f94", id: 10870, gola: "c" });
  S("Sport", "h", "#d71920", "#151515", "", { n: 6, co: "#f2c400", cf: "#151515", id: 8718, gola: "v" });
  S("Athletico-PR", "v", "#d0101b", "#151515", "", { n: 11, co: "#151515", cf: "#151515", id: 679, gola: "c" });
  S("Ceará", "v", "#151515", "#ffffff", "", { n: 13, co: "#ffffff", cf: "#151515", id: 2029, gola: "c" });
  S("Vitória", "h", "#d0101b", "#151515", "", { n: 2, co: "#151515", cf: "#151515", id: 2125, gola: "v" });
  // Europa
  S("Real Madrid", "p", "#ffffff", "#e8c400", "", { co: "#1d3c8f", cf: "#e8c400", sd: "#e8c400", id: 418, gola: "p", eu: 1 });
  S("Barcelona", "v", "#a50044", "#004d98", "", { n: 7, co: "#f2c400", cf: "#004d98", id: 131, gola: "c", eu: 1 });
  S("Manchester City", "p", "#6cabdd", "#ffffff", "", { co: "#1c2c5b", cf: "#1c2c5b", id: 281, gola: "c", eu: 1 });
  S("Liverpool", "p", "#c8102e", "#ffffff", "", { co: "#c8102e", cf: "#f2c400", tn: 1, id: 31, gola: "c", eu: 1 });
  S("Manchester United", "p", "#da291c", "#151515", "", { co: "#151515", cf: "#ffffff", sh: "#151515", id: 985, gola: "p", eu: 1 });
  S("Arsenal", "m", "#ef0107", "#ffffff", "", { co: "#ffffff", cf: "#ef0107", id: 11, gola: "c", eu: 1 });
  S("Chelsea", "p", "#034694", "#ffffff", "", { co: "#ffffff", cf: "#ffffff", id: 631, gola: "v", eu: 1 });
  S("Bayern", "pn", "#dc052d", "#ffffff", "", { co: "#0066b2", cf: "#0066b2", id: 27, gola: "c", eu: 1 });
  S("PSG", "c", "#0a1d4a", "#d0101b", "#ffffff", { co: "#d0101b", cf: "#0a1d4a", id: 583, gola: "c", eu: 1 });
  S("Juventus", "v", "#ffffff", "#151515", "", { n: 9, co: "#c9a227", cf: "#151515", id: 506, gola: "v", eu: 1 });
  S("Milan", "v", "#d0101b", "#151515", "", { n: 7, co: "#151515", cf: "#151515", id: 5, gola: "c", eu: 1 });
  S("Inter de Milão", "v", "#0a4aa6", "#151515", "", { n: 7, co: "#151515", cf: "#0a4aa6", id: 46, gola: "v", eu: 1 });
  S("Borussia Dortmund", "p", "#fde100", "#151515", "", { co: "#151515", cf: "#151515", sh: "#151515", id: 16, gola: "v", eu: 1 });
  S("Atlético de Madrid", "v", "#d0101b", "#ffffff", "", { n: 7, sl: "#d0101b", co: "#1d3c8f", cf: "#1d3c8f", id: 13, gola: "c", eu: 1 });
  S("Benfica", "p", "#e30613", "#ffffff", "", { co: "#ffffff", cf: "#ffffff", id: 294, gola: "p", eu: 1 });
  S("Porto", "v", "#ffffff", "#1d4fa8", "", { n: 7, co: "#1d4fa8", cf: "#1d4fa8", id: 720, gola: "c", eu: 1 });
  // novos da Série A 2026 (entram no fim para não mudar a camisa de quem já escolheu)
  S("Bragantino", "p", "#ffffff", "#d0101b", "", { co: "#0c1f4a", cf: "#d0101b", sd: "#d0101b", id: 8793, gola: "v" });
  S("Coritiba", "b", "#ffffff", "#0b6b3a", "", { co: "#0b6b3a", cf: "#0b6b3a", id: 776, gola: "c" });
  S("Mirassol", "p", "#f7d117", "#0b6b3a", "", { co: "#0b6b3a", cf: "#0b6b3a", id: 3876, gola: "p" });
  S("Remo", "p", "#12234d", "#ffffff", "", { co: "#ffffff", cf: "#ffffff", tn: 1, id: 10997, gola: "p" });
  S("Chapecoense", "v", "#0b6b3a", "#ffffff", "", { n: 7, co: "#0b6b3a", cf: "#c98a2b", id: 17776, gola: "v" });
})();
const KIT_ORDER = (() => { const br = [], eu = []; AVKITS.forEach((k, i) => ((k[5] || {}).eu ? eu : br).push(i)); return [br, eu]; })();
function kitLum(h) { h = String(h || "#000").replace("#", ""); if (h.length === 3) h = h.split("").map(c => c + c).join(""); const n = parseInt(h, 16); return (0.299 * (n >> 16 & 255) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255)) / 255; }
function kitDark(h, f) { h = String(h || "#000").replace("#", ""); if (h.length === 3) h = h.split("").map(c => c + c).join(""); const n = parseInt(h, 16), m = x => Math.max(0, Math.min(255, Math.round(x * f))); return `rgb(${m(n >> 16 & 255)},${m(n >> 8 & 255)},${m(n & 255)})`; }
function kitSVG(k, txt, opt) {
  opt = opt || {}; if (typeof k === "string") k = kitIdx(k);
  const K = Array.isArray(k) ? k : (AVKITS[k] || AVKITS[0]), [pat, c1, c2, c3x, club, o0] = K, o = o0 || {}, c3 = c3x || c2;
  const id = "k4" + (kitSVG.n = (kitSVG.n || 0) + 1), back = !!opt.back, gola = back ? "b" : (o.gola || "c"), coC = o.co || c2, cfC = o.cf || coC;
  const INK = "#232129";
  // corte da ilustração: ombro largo, manga curta inclinada, corpo reto com a barra levemente curva
  const BODY = "M37 10 L26 13.4 L24.6 35 L25 91 Q50 94.2 75 91 L75.4 35 L74 13.4 L63 10 Q50 13 37 10 Z";
  const SLL = "M26 13.4 L15.5 18.6 L6.6 33.4 L19.4 40.4 L24.6 35 Z", SLR = "M74 13.4 L84.5 18.6 L93.4 33.4 L80.6 40.4 L75.4 35 Z";
  const CUFF = "M6.6 33.4 L19.4 40.4 L20.9 38.8 L8.3 31.9 Z M93.4 33.4 L80.6 40.4 L79.1 38.8 L91.7 31.9 Z";
  const X0 = 24, W = 52;
  let d = "";
  const n = o.n || 5, sw = W / n;
  if (pat === "v" || pat === "vt") for (let i = 0; i < n; i++) if (i % 2 === 1) { const w = pat === "vt" ? sw * 0.38 : sw; d += `<rect x="${(X0 + i * sw + (pat === "vt" ? (sw - w) / 2 : 0)).toFixed(2)}" y="0" width="${w.toFixed(2)}" height="100" fill="${c3x && i % 4 === 3 ? c3 : c2}"/>`; }
  if (pat === "pn") for (let x = X0 + 2.2; x < X0 + W; x += 4.4) d += `<rect x="${x.toFixed(2)}" y="0" width=".8" height="100" fill="${c2}"/>`;
  if (pat === "t") { const tw = W / n; for (let i = 0; i < n; i++) { d += `<rect x="${(X0 + i * tw).toFixed(2)}" y="0" width="${(tw + .05).toFixed(2)}" height="100" fill="${i % 2 ? c2 : c1}"/>`; if (i) d += `<rect x="${(X0 + i * tw - .55).toFixed(2)}" y="0" width="1.1" height="100" fill="${c3}"/>`; } }
  if (pat === "h") { const hh = 80 / (n * 2 - 1); for (let i = 0; i < n * 2 - 1; i++) if (i % 2 === 1) d += `<rect x="0" y="${(13 + i * hh).toFixed(2)}" width="100" height="${(hh + .05).toFixed(2)}" fill="${c3x && i % 4 === 3 ? c3 : c2}"/>`; }
  if (pat === "h3") { const cs = [c1, c3, c2], hh = 80 / (n * 3); for (let i = 0; i < n * 3; i++) d += `<rect x="0" y="${(13 + i * hh).toFixed(2)}" width="100" height="${(hh + .05).toFixed(2)}" fill="${cs[i % 3]}"/>`; }
  if (pat === "s") d = `<path d="${back ? "M76 13 L62 9 L22 95 L38 95 Z" : "M24 19 L36 9 L78 92 L62 92 Z"}" fill="${c2}"/>`;
  if (pat === "sr") d = `<path d="${back ? "M22 30 L30 22 L80 92 L70 96 Z" : "M78 26 L70 18 L22 86 L28 94 Z"}" fill="${c3}"/><path d="${back ? "M22 37 L22 30 L70 96 L62 96 Z" : "M78 33 L78 26 L28 94 L35 94 Z"}" fill="#ffffff"/><path d="${back ? "M22 44 L22 37 L62 96 L54 96 Z" : "M78 40 L78 33 L35 94 L42 94 Z"}" fill="${c2}"/>`;
  if (pat === "c") d = `<rect x="41" y="0" width="18" height="100" fill="${c2}"/>${c3x ? `<rect x="38.6" y="0" width="2.4" height="100" fill="${c3}"/><rect x="59" y="0" width="2.4" height="100" fill="${c3}"/>` : ""}`;
  if (pat === "b") d = c3x ? `<rect x="0" y="40" width="100" height="6" fill="${c2}"/><rect x="0" y="46" width="100" height="3" fill="${c1}"/><rect x="0" y="49" width="100" height="6" fill="${c3}"/>` : `<rect x="0" y="40" width="100" height="14" fill="${c2}"/>`;
  if (pat === "x2") d = `<rect x="0" y="12" width="100" height="15" fill="${c2}"/><rect x="0" y="52" width="100" height="15" fill="${c2}"/>`;
  if (o.tn) for (let x = X0 + 3; x < X0 + W; x += 6) d += `<rect x="${x.toFixed(1)}" y="0" width="2.6" height="100" fill="#000" opacity=".07"/>`;
  if (o.hb) d += `<path d="M25 84 Q50 87 75 84 L75 96 L25 96 Z" fill="${o.hb}"/>`;
  if (o.sd) d += `<path d="M24.6 35 L25 91 L28 91.4 L27.8 35 Z M75.4 35 L75 91 L72 91.4 L72.2 35 Z" fill="${o.sd}"/>`;
  const slc = o.sl || (pat === "m" ? c2 : c1);
  const slPat = ["h", "v", "vt", "t", "h3", "pn"].includes(pat) && !o.sl ? `<g clip-path="url(#${id}s)">${d}</g>` : "";
  const yoke = o.sh ? `<path d="M37 10 L26 13.4 L25.4 22 Q50 19.6 74.6 22 L74 13.4 L63 10 Q50 13 37 10 Z" fill="${o.sh}"/><path d="${SLL} ${SLR}" fill="${o.sh}"/>` : "";
  // gola: careca (c), em V (v), polo (p) ou vista de costas (b)
  const inner = kitDark(c1, kitLum(c1) > .6 ? .82 : .62);
  let col;
  if (gola === "b") col = `<path d="M37 10 Q50 12.4 63 10 L61.6 8.2 Q50 10.4 38.4 8.2 Z" fill="${coC}" stroke="${INK}" stroke-width=".7"/>`;
  else if (gola === "v") col = `<path d="M37 10 Q50 7 63 10 L50 22.5 Z" fill="${inner}"/><path d="M37 10 L50 22.5 L63 10 L60 9.6 L50 19 L40 9.6 Z" fill="${coC}" stroke="${INK}" stroke-width=".7" stroke-linejoin="round"/>`;
  else if (gola === "p") col = `<path d="M37 10 Q50 7 63 10 Q50 15 37 10 Z" fill="${inner}"/><path d="M47.6 13 h4.8 v8 h-4.8 z" fill="${coC}" stroke="${INK}" stroke-width=".6"/><circle cx="50" cy="16" r=".7" fill="${c1}"/><circle cx="50" cy="19" r=".7" fill="${c1}"/><path d="M37 10 L46 17 L50 13.6 L40.6 7.2 Z M63 10 L54 17 L50 13.6 L59.4 7.2 Z" fill="${coC}" stroke="${INK}" stroke-width=".7" stroke-linejoin="round"/>`;
  else col = `<path d="M37 10 Q50 7 63 10 Q50 15.6 37 10 Z" fill="${inner}"/><path d="M37 10 Q50 15.6 63 10 L61 9.4 Q50 13.6 39 9.4 Z" fill="${coC}" stroke="${INK}" stroke-width=".7" stroke-linejoin="round"/>`;
  const stars = !back && o.st ? Array.from({ length: o.st }, (_, i) => { const x = o.st > 1 ? 57 + (i - 2) * 2.6 : 62.5, y = o.st > 1 ? 20.5 - (2 - Math.abs(i - 2)) * 0.6 : 19.8; return `<path transform="translate(${x} ${y}) scale(.36)" d="M0 -4l1.2 2.5 2.7.4-2 1.9.5 2.7L0 2.2-2.4 3.5l.5-2.7-2-1.9 2.7-.4z" fill="${kitLum(c1) > .6 ? "#e2b007" : "#ffffff"}"/>`; }).join("") : "";
  // escudo: desenho simples por baixo e o escudo de verdade por cima (se a imagem não carregar, fica o desenho)
  const bd = o.bd || [coC, c1];
  const crest = !back ? `<g transform="translate(58.6 ${o.st > 1 ? 22.6 : 22})"><path d="M0 0 h7.4 v4.2 q0 3.9 -3.7 5.8 q-3.7 -1.9 -3.7 -5.8 z" fill="${bd[0]}" stroke="${INK}" stroke-width=".6"/>${o.id && !opt.noimg ? `<image href="https://tmssl.akamaized.net/images/wappen/head/${o.id}.png" x="-.6" y="-.6" width="8.6" height="10.6" preserveAspectRatio="xMidYMid meet"/>` : ""}</g>` : "";
  // número: no lugar do patrocínio (frente) ou grande nas costas, com nome em cima
  const busy = !["p", "m"].includes(pat), mid = pat === "c" ? c2 : c1, lt = !busy && kitLum(mid) > 0.58, tc = lt ? "#18161c" : "#ffffff", ts = lt ? "rgba(255,255,255,.9)" : "#141217", tsw = busy ? 2.8 : 1.8;
  const s = String(txt == null ? "" : txt).replace(/[<&]/g, "");
  let t = "";
  if (back) {
    const nm = String(opt.name || "").toUpperCase().replace(/[<&]/g, "").slice(0, 12);
    t = `${nm ? `<text x="50" y="29" text-anchor="middle" font-family="Archivo, Inter, sans-serif" font-weight="800" font-size="${nm.length > 8 ? 6 : 7.2}" letter-spacing=".5" fill="${tc}" stroke="${ts}" stroke-width="${busy ? 2 : 1.2}" paint-order="stroke">${nm}</text>` : ""}<text x="50" y="69" text-anchor="middle" font-family="'Archivo Black', Archivo, Inter, sans-serif" font-weight="900" font-size="${s.length > 1 ? 30 : 34}" fill="${tc}" stroke="${ts}" stroke-width="${tsw + .6}" paint-order="stroke" stroke-linejoin="round">${s}</text>`;
  } else if (s) t = `<text x="50" y="${gola === "v" ? 57 : 55}" text-anchor="middle" font-family="'Archivo Black', Archivo, Inter, sans-serif" font-weight="900" font-style="italic" font-size="${s.length > 1 ? 23 : 26}" fill="${tc}" stroke="${ts}" stroke-width="${tsw}" paint-order="stroke" stroke-linejoin="round">${s}</text>`;
  const g = `${id}g`, LT = kitLum(c1) > .6;
  // tecido: luz no peito, laterais e barra mais escuras, dobras suaves, costuras e pesponto na barra
  const fabric = `<g clip-path="url(#${id}a)">
    <rect x="0" y="0" width="100" height="100" fill="url(#${g}x)"/><rect x="0" y="0" width="100" height="100" fill="url(#${g}y)"/><ellipse cx="44" cy="34" rx="18" ry="16" fill="url(#${g}r)"/>
    <rect x="0" y="0" width="100" height="100" fill="url(#${g}t)"/>
    <path d="M25 38 Q33 46 31 60" stroke="#000" stroke-opacity="${LT ? .05 : .09}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M75 38 Q67 47 70 62" stroke="#000" stroke-opacity="${LT ? .05 : .08}" stroke-width="6.5" fill="none" stroke-linecap="round"/>
    <path d="M36 78 Q46 72 58 80 Q64 84 70 82" stroke="#000" stroke-opacity="${LT ? .035 : .06}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M30 66 Q38 62 44 70" stroke="#000" stroke-opacity="${LT ? .03 : .05}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M28 30 Q40 26 46 40" stroke="#fff" stroke-opacity="${LT ? .22 : .06}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M54 70 Q62 66 66 74" stroke="#fff" stroke-opacity="${LT ? .18 : .05}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M6.6 33.4 L19.4 40.4 L24.6 35 L26 13.4 L15.5 18.6 Z" fill="url(#${g}sl)"/><path d="M93.4 33.4 L80.6 40.4 L75.4 35 L74 13.4 L84.5 18.6 Z" fill="url(#${g}sr)"/>
    <path d="M25.5 87.6 Q50 90.8 74.5 87.6" stroke="#000" stroke-opacity=".28" stroke-width=".45" stroke-dasharray="1.1 .9" fill="none"/>
    <path d="M9.4 31.4 L21.4 38" stroke="#000" stroke-opacity=".25" stroke-width=".4" stroke-dasharray="1 .8" fill="none"/><path d="M90.6 31.4 L78.6 38" stroke="#000" stroke-opacity=".25" stroke-width=".4" stroke-dasharray="1 .8" fill="none"/>
  </g>`;
  const defs = `<linearGradient id="${g}x" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".32"/><stop offset=".26" stop-color="#000" stop-opacity=".04"/><stop offset=".45" stop-color="#fff" stop-opacity=".06"/><stop offset=".72" stop-color="#000" stop-opacity=".03"/><stop offset="1" stop-color="#000" stop-opacity=".34"/></linearGradient>
    <linearGradient id="${g}y" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".12"/><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset=".86" stop-color="#000" stop-opacity=".05"/><stop offset="1" stop-color="#000" stop-opacity=".24"/></linearGradient>
    <radialGradient id="${g}r"><stop offset="0" stop-color="#fff" stop-opacity="${LT ? .1 : .16}"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <linearGradient id="${g}sl" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></linearGradient>
    <linearGradient id="${g}sr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></linearGradient>
    <pattern id="${g}t" width="1.6" height="1.6" patternUnits="userSpaceOnUse"><circle cx=".8" cy=".8" r=".28" fill="${LT ? "#000" : "#fff"}" opacity="${LT ? .05 : .06}"/></pattern>`;
  return `<svg class="kit kit4" viewBox="2 2 96 96" aria-hidden="true"><defs><clipPath id="${id}"><path d="${BODY}"/></clipPath><clipPath id="${id}s"><path d="${SLL} ${SLR}"/></clipPath><clipPath id="${id}a"><path d="${BODY} ${SLL} ${SLR}"/></clipPath>${defs}</defs>
  <ellipse cx="50" cy="93.2" rx="27" ry="2.3" fill="#000" opacity=".22"/>
  <path d="M37 10 L26 13.4 L15.5 18.6 L6.6 33.4 L19.4 40.4 L24.6 35 L25 91 Q50 94.2 75 91 L75.4 35 L80.6 40.4 L93.4 33.4 L84.5 18.6 L74 13.4 L63 10 Q50 7 37 10 Z" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="3" stroke-linejoin="round"/>
  <path d="${SLL} ${SLR}" fill="${slc}"/>${slPat}
  <path d="${BODY}" fill="${c1}"/><g clip-path="url(#${id})">${d}</g>${yoke}
  <path d="${CUFF}" fill="${cfC}"/><path d="M7.6 32.6 L20.2 39.5 M92.4 32.6 L79.8 39.5" stroke="#000" stroke-opacity=".22" stroke-width=".35" fill="none"/>
  ${fabric}
  <path d="M24.6 35 L26 13.4 M75.4 35 L74 13.4" stroke="${INK}" stroke-width=".55" opacity=".6" fill="none"/>
  ${col}${gola !== "b" ? `<path d="M38.6 10.2 Q50 12.6 61.4 10.2" stroke="#000" stroke-opacity=".25" stroke-width=".35" fill="none"/>` : ""}${stars}${crest}${t}
  <path d="M37 10 L26 13.4 L15.5 18.6 L6.6 33.4 L19.4 40.4 L24.6 35 L25 91 Q50 94.2 75 91 L75.4 35 L80.6 40.4 L93.4 33.4 L84.5 18.6 L74 13.4 L63 10" fill="none" stroke="${INK}" stroke-width="1" stroke-linejoin="round"/></svg>`;
}
function kitIdx(av, name) { const m = /^k(\d+)/.exec(av || ""); if (m && AVKITS[+m[1]]) return +m[1]; let h = 0; for (const c of String(name || av || "?")) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h % AVKITS.length; }
function kitNum(av) { const m = /\.(\d{1,2})$/.exec(av || ""); return m ? Math.max(1, Math.min(99, +m[1])) : 0; }
function AV(p) { if (!p) return kitSVG(0, "?"); const n = kitNum(p.av); return kitSVG(kitIdx(p.av, p.name), n ? String(n) : kitIni(p.name)); }
const KSHORT2 = Object.assign({}, typeof KSHORT !== "undefined" ? KSHORT : {}, { "Chapecoense": "Chape" });
/* seletor de camisa: armário com a camisa de costas (nome e número) + abas Brasil e Europa */
function kitPicker(cur, name) {
  const has = /^k\d+/.test(cur || ""), k = has ? kitIdx(cur, name) : -1, num = kitNum(cur) || 10, kk = k >= 0 ? k : 0;
  const tab = window.KIT_TAB != null ? window.KIT_TAB : (k >= 0 && (AVKITS[k][5] || {}).eu ? 1 : 0);
  const v = (i, n) => `k${i}.${n}`;
  const b = i => `<button type="button" class="${i === k ? "on" : ""}" data-a="av" data-k="${v(i, num)}" title="${AVKITS[i][4]}" aria-label="Camisa do ${AVKITS[i][4]}">${kitSVG(i, String(num))}<small>${KSHORT2[AVKITS[i][4]] || AVKITS[i][4]}</small></button>`;
  const nm = String(name || "").trim();
  return `<div class="kitg2" data-tab="${tab}">
    <div class="kg-locker"><span class="kg-spot"></span><span class="kg-hook"></span><div class="kitbk" data-k="${kk}" data-n="${num}">${kitSVG(kk, String(num), { back: 1, name: nm || "SEU NOME" })}</div>
      <div class="kg-num"><span>Número</span><button type="button" data-a="av" data-k="${v(kk, num > 1 ? num - 1 : 99)}" aria-label="Diminuir número">−</button><input class="kg-in" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="2" value="${num}" data-kk="${kk}" aria-label="Número da camisa (1 a 99)" title="Digite o número"><button type="button" data-a="av" data-k="${v(kk, num < 99 ? num + 1 : 1)}" aria-label="Aumentar número">+</button></div></div>
    <div class="kg-pick"><div class="kg-tabs"><button type="button" class="t0" onclick="window.KIT_TAB=0;this.closest('.kitg2').dataset.tab=0">🇧🇷 Brasil</button><button type="button" class="t1" onclick="window.KIT_TAB=1;this.closest('.kitg2').dataset.tab=1">🇪🇺 Europa</button></div>
      <div class="kits kg0">${KIT_ORDER[0].map(b).join("")}</div><div class="kits kg1">${KIT_ORDER[1].map(b).join("")}</div>
      ${k >= 0 ? `<span class="kitsel">Camisa do <b>${AVKITS[k][4]}</b> · número <b>${num}</b></span>` : `<span class="kitsel">Escolha a camisa que você vai usar.</span>`}</div></div>`;
}
if (!window.__kitIn) { window.__kitIn = 1; // número da camisa digitado direto (1 a 99)
  const kin = el => { const n = Math.max(1, Math.min(99, parseInt(String(el.value).replace(/\D/g, ""), 10) || 0)); return n; };
  document.addEventListener("input", e => { const el = e.target; if (!el || !el.classList || !el.classList.contains("kg-in")) return; el.value = el.value.replace(/\D/g, "").slice(0, 2);
    const bk = document.querySelector(".kitbk"), nm = document.getElementById("nm"); if (bk && el.value) { bk.dataset.n = String(kin(el)); bk.innerHTML = kitSVG(+bk.dataset.k, bk.dataset.n, { back: 1, name: (nm && nm.value.trim()) || "SEU NOME" }); } });
  const commit = el => { if (!el.value) { el.value = el.defaultValue; return; } const n = kin(el); if (String(n) === el.defaultValue) return; const b = document.createElement("button"); b.type = "button"; const sib = el.parentNode.querySelector("button[data-a]"); b.dataset.a = sib ? sib.dataset.a : "av"; b.dataset.k = `k${el.dataset.kk}.${n}`; b.style.display = "none"; el.parentNode.appendChild(b); b.click(); b.remove(); };
  document.addEventListener("change", e => { if (e.target && e.target.classList && e.target.classList.contains("kg-in")) commit(e.target); });
  document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target && e.target.classList && e.target.classList.contains("kg-in")) { e.preventDefault(); e.target.blur(); } });
  document.addEventListener("focusin", e => { if (e.target && e.target.classList && e.target.classList.contains("kg-in")) { try { e.target.select(); } catch (x) {} e.target.__sel = 1; } });
  document.addEventListener("mouseup", e => { if (e.target && e.target.__sel) { e.preventDefault(); e.target.__sel = 0; } });
}
if (!window.__kitNm) { window.__kitNm = 1; document.addEventListener("input", e => { if (!e.target || e.target.id !== "nm") return; const bk = document.querySelector(".kitbk"); if (bk) bk.innerHTML = kitSVG(+bk.dataset.k, bk.dataset.n, { back: 1, name: e.target.value.trim() || "SEU NOME" }); }); }

/* ==== /KIT3 ==== */

/* ---------- troca a tela sem derrubar o campo em que a pessoa está digitando ---------- */
function setApp(html, root) {
  root = root || document.getElementById("app");
  const ae = document.activeElement;
  const typing = ae && ae.id && root.contains(ae) && (ae.tagName === "TEXTAREA" || (ae.tagName === "INPUT" && /^(text|search|email|tel|url|password|)$/.test(ae.type || "")));
  if (!typing) { root.innerHTML = html; return; }
  const tmp = root.cloneNode(false); tmp.innerHTML = html;
  const nw = tmp.querySelector("#" + (window.CSS && CSS.escape ? CSS.escape(ae.id) : ae.id));
  if (!nw || nw.tagName !== ae.tagName) { root.innerHTML = html; return; }
  const sync = (o, n) => { for (const a of [...o.attributes]) if (!n.hasAttribute(a.name) && a.name !== "value") o.removeAttribute(a.name); for (const a of [...n.attributes]) if (a.name !== "value" && o.getAttribute(a.name) !== a.value) o.setAttribute(a.name, a.value); };
  const walk = (o, n) => {
    if (o === ae) { sync(o, n); return true; }
    const nk = [...n.childNodes], ki = nk.findIndex(c => c === nw || (c.contains && c.contains(nw)));
    const ok = [...o.childNodes].find(c => c === ae || (c.contains && c.contains(ae)));
    if (ki < 0 || !ok || ok.nodeName !== nk[ki].nodeName) return false;
    for (const c of [...o.childNodes]) if (c !== ok) o.removeChild(c);
    nk.forEach((c, i) => { if (i < ki) o.insertBefore(c, ok); else if (i > ki) o.appendChild(c); });
    if (o !== root) sync(o, n);
    return walk(ok, nk[ki]);
  };
  if (!walk(root, tmp)) root.innerHTML = html;
}

const MATCH_MS = 16000;
let S = null;
// modo streamer: esconde o código da sala na tela
function codeTxt(c) { return UI.streamer ? "••••" : esc(c); }
const UI = { streamer: !!store("jc_streamer"), name: store("jc_name") || "", err: "", invite: "", rules: false, mute: !!store("jc_mute"), leaveAsk: false, tab: "jogo", fxSeen: 0, pick: [] };
const NET = { ws: null, code: null, seq: Date.now(), queue: [], tries: 0, hb: null, off: 0, joined: false };
function me() { return S ? S.players.find(p => p.pid === MYPID) : null; }
function isHost() { return !!S && S.hostPid === MYPID; }
function now() { return Date.now() + (NET.off || 0); }
function pl(pid) { return (S && S.players.find(p => p.pid === pid)) || { name: "?", color: "#8d9bb4", av: "", club: 0 }; }
function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("on"), 2600); }
function isMobile() { return window.innerWidth < 900; }
function online(pid) { return !S.on || S.on[pid] !== 0; }
function tag(pid, extra) { const p = pl(pid); return `<span class="tagw" style="--c:${p.color}"><i class="av">${AV(p)}</i>${esc(p.name)}${extra || ""}</span>`; }
function dlEl(d) { return d ? `<b class="clock num" data-dl="${d}">–</b>` : ""; }
function animDelay(t0) { return `animation-delay:${-Math.max(0, now() - t0)}ms`; }
function seg(key, cur, opts, dis) { return `<div class="seg">${opts.map(([v, t]) => `<button data-a="set" data-k="${key}" data-v="${v}" class="${String(cur) === String(v) ? "on" : ""}" ${dis ? "disabled" : ""}>${t}</button>`).join("")}</div>`; }
// escudos que vêm com fundo branco: um filtro tira o branco e um disco devolve o branco de dentro (a bola do São Bernardo)
const NOBG = { 16439: "sb" };
(function () { const add = () => { if (document.getElementById("nowhite")) return; document.body.insertAdjacentHTML("beforeend", `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="nowhite" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -4 -4 -4 12 0"/></filter></svg>`); }; if (document.body) add(); else document.addEventListener("DOMContentLoaded", add); })();
function crest(C, cls) { return `<span class="crw ${cls || ""}"><span class="crf" style="--a:${C.a};--b:${C.b}">${esc(C.s)}</span><img src="https://tmssl.akamaized.net/images/wappen/head/${C.id}.png" alt="" loading="lazy" ${NOBG[C.id] ? `class="nobg nobg-${NOBG[C.id]}"` : ""} onerror="this.remove()"></span>`; }

/* ---------- rede ---------- */
function act(a) { if (!S) return; NET.seq++; const it = { s: NET.seq, a }; NET.queue.push(it); srvSend({ t: "in", q: [it] }); return true; }
function srvUrl(code) { return String(window.CG_SERVER).replace(/^http/, "ws").replace(/\/+$/, "") + "/room/" + code; }
function srvSend(o) { try { if (NET.ws && NET.ws.readyState === 1) NET.ws.send(JSON.stringify(o)); } catch (e) { } }
function srvConnect(code, create) {
  NET.code = code; store("jc_last", code);
  let ws; try { ws = new WebSocket(srvUrl(code)); } catch (e) { return srvRetry(); }
  NET.ws = ws;
  ws.onopen = () => { NET.tries = 0; ws.send(JSON.stringify({ t: "hello", pid: MYPID, code, create: create ? { name: UI.name } : undefined })); if (NET.queue.length) srvSend({ t: "in", q: NET.queue }); };
  ws.onmessage = ev => { let m; try { m = JSON.parse(ev.data); } catch (e) { return; } onSrv(m); };
  ws.onclose = () => { if (NET.ws === ws) { NET.ws = null; srvRetry(); } };
  clearInterval(NET.hb); NET.hb = setInterval(() => srvSend({ t: "hb" }), 15000);
}
function srvRetry() { if (!NET.code) return; NET.tries++; setTimeout(() => { if (NET.code && !NET.ws) srvConnect(NET.code, false); }, Math.min(8000, 600 * NET.tries)); }
function onSrv(m) {
  if (m.t === "nf") { UI.err = "Sala não encontrada. Confira o código."; leaveRoom(); return; }
  if (m.t === "taken") { UI.err = "Esse código já está em uso. Tente de novo."; leaveRoom(); return; }
  if (m.t === "S") {
    const prev = S; S = m.S; if (S.now) NET.off = S.now - Date.now();
    NET.queue = NET.queue.filter(it => it.s > (S.seq || 0));
    if (S.phase === "lobby" && !me() && !NET.joined && S.players.length < 16) { NET.joined = true; act({ t: "join", name: UI.name }); }
    if (me() && store("jc_av") && (me().av || "") !== store("jc_av")) act({ t: "avatar", av: store("jc_av") });
    if (prev && prev.phase !== S.phase) window.scrollTo(0, 0);
    if (!prev) UI.fxSeen = Math.max(0, ...(S.fxl || []).map(f => f.id));
    if (S.g && S.g.step !== "pick") UI.pick = [];
    rememberRoom(); render(); effects(prev);
  }
}
function rooms() { try { return JSON.parse(store("jc_rooms") || "[]").filter(r => Date.now() - r.t < 864e5).slice(0, 1); } catch (e) { return []; } }
// só guarda a sala que ainda está rolando; partida encerrada sai da lista de "voltar"
function rememberRoom() { if (!S || !me()) return; if (S.phase === "final") { if (rooms().some(r => r.code === S.code)) store("jc_rooms", JSON.stringify(rooms().filter(r => r.code !== S.code))); return; } store("jc_rooms", JSON.stringify([{ code: S.code, t: Date.now() }])); }
function leaveRoom() { UI.invite = ""; if (NET.ws && S && S.phase === "lobby" && me()) act({ t: "leave" }); if (NET.ws) { srvSend({ t: "bye" }); try { NET.ws.close(); } catch (e) { } } NET.ws = null; NET.code = null; NET.joined = false; NET.queue = []; S = null; store("jc_last", null); history.replaceState(null, "", location.pathname); render(); }
function newCode() { const A = "ABCDEFGHJKLMNPQRSTUVWXYZ"; let c = ""; for (let i = 0; i < 4; i++) c += A[Math.floor(Math.random() * A.length)]; return c; }
function roomLink(code) { return location.origin + location.pathname + "?sala=" + code; }
async function copyLink() { const url = roomLink(S.code); if (navigator.share && isMobile()) { try { await navigator.share({ title: "Jogo Comprado", text: "Bora jogar! Sala " + S.code, url }); return; } catch (e) { } } try { await navigator.clipboard.writeText(url); toast("Link da sala copiado! Manda pros amigos."); } catch (e) { toast(url); } }

/* ---------- ícones ---------- */
const IC = {
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.2 1.2"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.2-1.2"/>',
  sound: '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>', mute: '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="m16 9 5 6M21 9l-5 6"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>', exit: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l-5-5 5-5M5 12h11"/>',
  qr: '<rect x="4" y="4" width="6" height="6"/><rect x="14" y="4" width="6" height="6"/><rect x="4" y="14" width="6" height="6"/><path d="M14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 18v2"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>', trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4a3 3 0 0 0 4 4M16 6h4a3 3 0 0 1-4 4M12 13v4M8 20h8M9 17h6"/>'
};
function ic(n, cls) { return `<svg class="ic ${cls || ""}" viewBox="0 0 24 24" aria-hidden="true">${IC[n] || ""}</svg>`; }
const LOGO = `<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><defs><clipPath id="ijc_c"><rect x="4" y="4" width="112" height="112" rx="26"/></clipPath></defs><g clip-path="url(#ijc_c)"><rect width="120" height="120" fill="#8d1520"/><path d="M14 40C14 34 17 32 21 32H52L60 42H100C104 42 107 45 107 49V130H14Z" fill="#dcae66" stroke="#1b1410" stroke-width="5" stroke-linejoin="round"/><g transform="translate(58 66) rotate(-6) scale(.78)"><rect x="-46" y="-50" width="92" height="108" fill="#fbf7ea" stroke="#1b1410" stroke-width="4"/><rect x="-37" y="-41" width="74" height="74" fill="#b9c4c0"/><g transform="translate(0 -5)"><path d="M-15-22L-34-12L-28 6L-19 2V28H19V2L28 6L34-12L15-22C8-15-8-15-15-22Z" fill="#c4202b" stroke="#1b1410" stroke-width="4" stroke-linejoin="round"/><path d="M-5.3 -1.7L-5.3 16L-9.2 16L-9.2 -1.7ZM7.2 -2Q10 -2 11.6 0.5Q13.2 2.9 13.2 7Q13.2 11.4 11.6 13.8Q10.1 16.2 7.2 16.2Q4.4 16.2 2.7 13.8Q1.1 11.4 1.1 7.1Q1.1 2.8 2.8 0.4Q4.4 -2 7.2 -2ZM7.2 12.9Q8.3 12.9 8.7 11.6Q9.2 10.3 9.2 6.8Q9.2 3.8 8.8 2.6Q8.3 1.4 7.2 1.4Q6.1 1.4 5.6 2.6Q5.1 3.8 5.1 7.3Q5.1 10.3 5.6 11.6Q6.1 12.9 7.2 12.9Z" fill="#fff"/></g><path d="M-26 45H26" stroke="#1b1410" stroke-width="5"/></g><g transform="translate(82 92) rotate(-14)"><circle r="19" fill="#dcae66" opacity=".0"/><path d="M-13-13L13 13M13-13L-13 13" stroke="#1b1410" stroke-width="14" stroke-linecap="round"/><path d="M-13-13L13 13M13-13L-13 13" stroke="#ff4d5e" stroke-width="7" stroke-linecap="round"/></g></g><rect x="4" y="4" width="112" height="112" rx="26" fill="none" stroke="#1b1410" stroke-width="5"/></svg>`;


/* ---------- moldura ---------- */
function render() {
  if (holdRender(render)) return;
  const ae = document.activeElement, keep = ae && ae.id ? { id: ae.id, s: ae.selectionStart } : null;
  const key = S ? S.phase : "home"; const changed = key !== render.key, sy = changed ? 0 : window.scrollY; render.key = key;
  const ch = document.querySelector(".chat .msgs"), atBottom = !ch || ch.scrollHeight - ch.scrollTop - ch.clientHeight < 40;
  setApp(topBar() + `<main class="wrap ${changed ? "enter" : ""}">${window.tipBar ? tipBar() : ""}${S ? room() : homeView()}</main>` + (UI.rules ? rulesModal() : "") + (UI.qr ? qrModal() : "") + "");
  if (UI.qr) drawQR();
  if (keep) { const el = document.getElementById(keep.id); if (el) { el.focus(); if (keep.s != null && el.setSelectionRange) try { el.setSelectionRange(keep.s, keep.s); } catch (e) { } } }
  window.scrollTo(0, sy);
  const ch2 = document.querySelector(".chat .msgs"); if (ch2 && atBottom) ch2.scrollTop = ch2.scrollHeight;
  clocks(); liveMatch();
}
function topBar() {
  const mob = isMobile();
  const code = S ? `<span class="chip">${mob ? "" : "Sala "}<b>${codeTxt(S.code)}</b>${mob ? "" : `<button class="btn sm ghost icb" data-a="copy">${ic("link")} Link</button>`}</span>` : "";
  const rd = S && S.phase === "game" && S.g ? `<span class="chip">Jogo <b class="num">${Math.min(5, S.g.m + 1)}</b> de 5</span>` : "";
  return `<header class="top"><div class="wrap"><div class="brand" data-a="home">${LOGO}${S && mob ? "" : `<span>Jogo <b>Comprado</b></span>`}</div>${centralBt()}${code}${mob ? "" : rd}<span class="spacer"></span>
    ${thmBtn()}<button class="btn sm ghost icb ${UI.streamer ? "on" : ""}" data-a="streamer" title="Modo streamer (esconde o código da sala)">${ico(UI.streamer ? "olhox" : "olho")}</button><button class="btn sm ghost icb" data-a="mute">${ic(UI.mute ? "mute" : "sound")}</button><button class="btn sm ghost icb" data-a="rules">${ic("help")}${mob ? "" : " Regras"}</button>
    ${S ? `<button class="btn sm ${UI.leaveAsk ? "red" : "ghost"} icb" data-a="leave">${ic("exit")}${UI.leaveAsk ? " Sair mesmo?" : mob ? "" : " Sair"}</button>` : ""}</div></header>`;
}
function room() {
  const spect = !me() ? `<div class="flash" style="margin-top:14px">👀 ${S.phase === "lobby" ? "Entrando na sala..." : "A partida já começou: você está assistindo."}</div>` : "";
  if (S.phase === "lobby") return spect + lobbyView();
  if (S.phase === "final") return spect + finalView();
  return spect + gameView();
}
function chatBox() { return `<div class="card chat col"><h3>Resenha</h3><div class="msgs">${(S.chat || []).map(c => `<div><b style="color:${c.c}">${esc(c.n)}:</b> ${esc(c.txt)}</div>`).join("") || `<span class="muted small">Ninguém falou nada ainda.</span>`}</div><div class="row"><input type="text" id="chatin" maxlength="200" placeholder="Mensagem" style="flex:1" autocomplete="off"><button class="btn sm" data-a="chat">Enviar</button></div></div>`; }


function qrModal() { return `<div class="modal" data-a="qrclose"><div class="mbox qrbox" data-stop="1"><button class="btn sm ghost mx" data-a="qrclose">${ic("x")}</button><h3>Aponte a câmera</h3><div id="qrc" class="qrc"><span class="muted">Gerando…</span></div><b class="qrcode num">${codeTxt(S.code)}</b></div></div>`; }
function drawQR() {
  const go = () => { const el = $("#qrc"); if (!el || !window.qrcode) return; const q = qrcode(0, "M"); q.addData(roomLink(S.code)); q.make(); el.innerHTML = q.createSvgTag({ cellSize: 8, margin: 2, scalable: true }); };
  if (window.qrcode) return go();
  if (!drawQR.l) { drawQR.l = 1; const sc = document.createElement("script"); sc.src = "https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js"; sc.onload = go; document.head.appendChild(sc); }
}

/* ---------- relógios, sons, efeitos ---------- */
function clocks() { document.querySelectorAll("[data-dl]").forEach(el => { const s = Math.max(0, Math.ceil((+el.dataset.dl - now()) / 1000)); el.textContent = s; el.classList.toggle("hot", s <= 5); }); }
setInterval(clocks, 250);
function tone(f, d, type, vol, when) { try { if (UI.mute) return; const A = UI.ac || (UI.ac = new (window.AudioContext || window.webkitAudioContext)()); const o = A.createOscillator(), g = A.createGain(), t = A.currentTime + (when || 0); o.type = type || "sine"; o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.15, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g); g.connect(A.destination); o.start(t); o.stop(t + d + 0.05); } catch (e) { } }
const SFX = { goal: () => [392, 523, 659, 784].forEach((f, i) => tone(f, 0.25, "square", 0.07, i * 0.07)), win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.3, "triangle", 0.12, i * 0.09)), bad: () => { tone(220, 0.3, "sawtooth", 0.08); tone(150, 0.4, "sawtooth", 0.08, 0.12); }, whistle: () => { tone(2200, 0.2, "sine", 0.1); tone(2400, 0.35, "sine", 0.1, 0.22); }, turn: () => { tone(660, 0.12, "sine", 0.09); tone(990, 0.2, "sine", 0.09, 0.1); }, tick: () => tone(1200, 0.03, "square", 0.04), coin: () => { tone(988, 0.08, "square", 0.06); tone(1319, 0.2, "square", 0.06, 0.07); } };
function confetti(n) { const box = document.createElement("div"); box.className = "confetti"; const cols = ["#f7c948", "#19c37d", "#3fa9f5", "#ff4d61", "#ffffff"]; box.innerHTML = Array.from({ length: n || 90 }, () => `<i style="left:${Math.random() * 100}%;background:${cols[Math.floor(Math.random() * cols.length)]};--x:${(Math.random() - .5) * 200}px;--r:${Math.random() * 720}deg;animation-delay:${Math.random() * .5}s;animation-duration:${1.8 + Math.random() * 1.4}s"></i>`).join(""); document.body.appendChild(box); setTimeout(() => box.remove(), 4000); }
function banner(html, cls) { const el = document.createElement("div"); el.className = "evb " + (cls || ""); el.innerHTML = html; document.body.appendChild(el); setTimeout(() => el.remove(), 2800); }

/* ---------- efeitos ---------- */
function effects(prev) {
  if (!S || !prev) return;
  rplCheck();
  if (S.phase === "final" && prev.phase !== "final") return; // a cena do fim entra depois do 3-2-1 (TV_WATCH)
  const G = S.g, PG = prev.g; if (!G || !PG) return;
  if (G.step === "pick" && PG.step !== "pick" && amTec()) { SFX.turn(); UI.pick = []; if (isMobile()) { UI.tab = "jogo"; render(); } }
  if (G.step === "cpi" && PG.step !== "cpi") setTimeout(() => { if (S && S.g && S.g.step === "cpi") momento({ k: "cpi", kick: "Última chance do time", t: "CPI das apostas", s: `${esc((tecP() || {}).name || "O técnico")} vai apontar quem estava vendido` }); }, 900);
  if (G.step === "play" && PG.step !== "play" && G.team.includes(MYPID)) { SFX.turn(); if (isMobile()) { UI.tab = "jogo"; render(); } }
  if (G.step === "vote" && PG.step !== "vote") SFX.tick();
  if (G.step === "news" && PG.step !== "news") { SFX.turn(); UI.news = []; if (isMobile()) { UI.tab = "jogo"; render(); } }
  (S.fxl || []).filter(f => f.id > UI.fxSeen).forEach(f => {
    UI.fxSeen = Math.max(UI.fxSeen, f.id);
    if (f.k === "vote") banner(f.ok ? `✅ Escalação aprovada (${f.yes} a ${f.no})` : `❌ Escalação vetada (${f.yes} a ${f.no})`, f.ok ? "gold" : "bad");
  });
}

/* ---------- cliques ---------- */
document.addEventListener("click", e => {
  const stop = e.target.closest("[data-stop]"), el = e.target.closest("[data-a]");
  if (!el) return; if (stop && stop.classList.contains("mbox") && !stop.contains(el)) return;
  if (el.classList.contains("modal") && e.target !== el) return;
  const a = el.dataset.a, k = el.dataset.k;
  if (a !== "leave") UI.leaveAsk = false; if (a !== "endgame") UI.endAsk = false;
  const r = () => render();
  switch (a) {
    case "home": return;
    case "rules": UI.rules = true; return r(); case "rulesclose": UI.rules = false; return r();
    case "qr": UI.qr = true; return r(); case "qrclose": UI.qr = false; return r();
    case "streamer": UI.streamer = !UI.streamer; store("jc_streamer", UI.streamer ? "1" : null); toast(UI.streamer ? "Modo streamer ligado: o código da sala e o seu papel ficam escondidos." : "Modo streamer desligado."); UI.hideRole = UI.streamer; render(); break;
    case "mute": UI.mute = !UI.mute; store("jc_mute", UI.mute ? "1" : null); return r();
    case "copy": return copyLink();
    case "tab": UI.tab = k; window.scrollTo({ top: 0 }); return r();
    case "noinv": UI.invite = ""; UI.err = ""; history.replaceState(null, "", location.pathname); return render();
    case "av": store("jc_av", k); if (S && me()) act({ t: "avatar", av: k }); return r();
    case "create": case "join": case "rejoin": {
      const n = ($("#nm") && $("#nm").value.trim()) || UI.name; if (!n) { UI.err = "Coloque seu nome."; return r(); }
      UI.name = n.slice(0, 16); store("jc_name", UI.name); UI.err = "";
      const code = a === "create" ? newCode() : a === "rejoin" ? k : ($("#code").value || "").trim().toUpperCase();
      if (!/^[A-Z]{4}$/.test(code)) { UI.err = "O código da sala tem 4 letras."; return r(); }
      history.replaceState(null, "", "?sala=" + code); srvConnect(code, a === "create"); return;
    }
    case "leave": if (!UI.leaveAsk && S && S.phase === "game" && me()) { UI.leaveAsk = true; return r(); } UI.leaveAsk = false; return leaveRoom();
    case "endgame": if (!UI.endAsk) { UI.endAsk = true; return r(); } UI.endAsk = false; return act({ t: "endgame" });
    case "set": return act({ t: "set", k, v: el.dataset.v });
    case "kick": return act({ t: "kick", pid: k });
    case "rename": { const v = $("#rn").value.trim(); if (v) { UI.name = v; store("jc_name", v); act({ t: "rename", name: v }); } return; }
    case "start": return act({ t: "start" });
    case "again": return act({ t: "again" });
    case "chat": { const i = $("#chatin"); if (i && i.value.trim()) { act({ t: "chat", txt: i.value }); i.value = ""; } return; }
    case "hiderole": UI.hideRole = !UI.hideRole; return r();
    case "peek": UI.peek = !UI.peek; return r();
    case "ready": SFX.tick(); return act({ t: "ready" });
    case "tpick": { const N = sizes()[S.g.m]; UI.pick = UI.pick || []; const i = UI.pick.indexOf(k), kp = (S.players.find(x => x.pid === k) || {}).pos, same = UI.pick.findIndex(id => id !== k && (S.players.find(x => x.pid === id) || {}).pos === kp); if (i < 0 && same >= 0) { UI.pick[same] = k; SFX.tick(); return r(); } if (i >= 0) UI.pick.splice(i, 1); else if (UI.pick.length < N) UI.pick.push(k); else { UI.pick.shift(); UI.pick.push(k); } SFX.tick(); return r(); }
    case "tconfirm": { const ids = UI.pick.slice(); UI.pick = []; return act({ t: "pick", ids }); }
    case "vote": SFX.tick(); return act({ t: "vote", v: k === "1" ? 1 : 0 });
    case "card": if (k === "entregar") buzz([40, 30, 40]); return act({ t: "card", v: k });
    case "skip": return act({ t: "skip" });
    case "power": SFX.tick(); return act({ t: "power", k });
    case "pmar": if (UI.marAsk !== k) { UI.marAsk = k; toast("Toque de novo em " + pl(k).name + " para marcar"); return; } UI.marAsk = null; return act({ t: "power", k: "mar", pid: k });
    case "plei": { UI.lei = UI.lei || []; const i = UI.lei.indexOf(k); if (i >= 0) UI.lei.splice(i, 1); else { UI.lei.push(k); if (UI.lei.length > 2) UI.lei.shift(); } SFX.tick(); return r(); }
    case "pleigo": { const ids = (UI.lei || []).slice(); UI.lei = []; return act({ t: "power", k: "lei", ids }); }
    case "npick": { UI.news = UI.news || []; const i = UI.news.indexOf(k); if (i >= 0) UI.news.splice(i, 1); else { UI.news.push(k); if (UI.news.length > 2) UI.news.shift(); } SFX.tick(); return r(); }
    case "nsend": { const ids = (UI.news || []).slice(); UI.news = []; SFX.tick(); return act({ t: "news", ids, lie: k === "1" ? 1 : 0 }); }
    case "cpipick": { const nb = nBad(); UI.cpi = UI.cpi || []; const i = UI.cpi.indexOf(k); if (i >= 0) UI.cpi.splice(i, 1); else { UI.cpi.push(k); if (UI.cpi.length > nb) UI.cpi.shift(); } SFX.tick(); return r(); }
    case "cpigo": { const ids = (UI.cpi || []).slice(); UI.cpi = []; return act({ t: "cpi", ids }); }
    case "delata": if (UI.delAsk !== k) { UI.delAsk = k; toast("Toque de novo em " + pl(k).name + " para delatar"); return; } UI.delAsk = null; return act({ t: "delata", pid: k });
  }
}, true);
document.addEventListener("input", e => { if (e.target.id === "nm") UI.name = e.target.value; });
document.addEventListener("keydown", e => {
  if (e.key === "Enter" && e.target.id === "chatin") { e.preventDefault(); document.querySelector('[data-a="chat"]').click(); }
  if (e.key === "Escape") { UI.rules = false; UI.qr = false; render(); }
});
(function boot() {
  if (!/^k\d+/.test(store("jc_av") || "")) store("jc_av", "k" + Math.floor(Math.random() * AVKITS.length) + "." + (1 + Math.floor(Math.random() * 11)));
  const q = new URLSearchParams(location.search).get("sala");
  if (q && /^[A-Za-z]{4}$/.test(q)) { UI.invite = q.toUpperCase(); if (UI.name) srvConnect(UI.invite, false); }
  render();
  if (UI.invite && !NET.code) setTimeout(() => { const el = $("#jogar"); if (el) el.scrollIntoView({ behavior: "smooth", block: "center" }); }, 200);
})();
document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target && e.target.id === "nm" && !S) { e.preventDefault(); const b = document.querySelector(UI.invite ? '[data-a="join"]' : '[data-a="create"]'); if (b) b.click(); } });
document.addEventListener("input", e => { if (e.target && e.target.id === "nm") document.querySelectorAll(".kits text").forEach(x => { x.textContent = kitIni(e.target.value || "?"); }); });

/* ---------- sons de estádio (ruído filtrado: torcida, apito de verdade, rede, dado) ---------- */
const SOM = {
  ctx() { if (UI.mute) return null; try { const A = UI.ac || (UI.ac = new (window.AudioContext || window.webkitAudioContext)()); if (A.state === "suspended") A.resume(); return A; } catch (e) { return null; } },
  buf(A) { if (SOM._b && SOM._b.sampleRate === A.sampleRate) return SOM._b; const n = A.sampleRate * 2, b = A.createBuffer(1, n, A.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; return SOM._b = b; },
  noise(dur, freq, vol, when, q, type, sweep) {
    const A = SOM.ctx(); if (!A) return; const t = A.currentTime + (when || 0);
    const s = A.createBufferSource(); s.buffer = SOM.buf(A); s.loop = true;
    const f = A.createBiquadFilter(); f.type = type || "bandpass"; f.frequency.setValueAtTime(freq, t); if (sweep) f.frequency.exponentialRampToValueAtTime(sweep, t + dur); f.Q.value = q || 1;
    const g = A.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + Math.min(0.25, dur * 0.3)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(A.destination); s.start(t, Math.random()); s.stop(t + dur + 0.05);
  },
  trill(f0, dur, vol, when) { // apito com "pea" vibrando
    const A = SOM.ctx(); if (!A) return; const t = A.currentTime + (when || 0);
    const o = A.createOscillator(), l = A.createOscillator(), lg = A.createGain(), g = A.createGain();
    o.type = "sine"; o.frequency.value = f0; l.frequency.value = 38; lg.gain.value = f0 * 0.06; l.connect(lg); lg.connect(o.frequency);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.03); g.gain.setValueAtTime(vol, t + dur - 0.05); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(A.destination); o.start(t); l.start(t); o.stop(t + dur + 0.02); l.stop(t + dur + 0.02);
    SOM.noise(dur, f0, vol * 0.5, when, 6);
  }
};
if (typeof SFX !== "undefined") {
  const old = Object.assign({}, SFX);
  SFX.whistle = () => { SOM.trill(2650, 0.22, 0.09); SOM.trill(2650, 0.5, 0.09, 0.3); };
  SFX.goal = () => { SOM.noise(0.12, 900, 0.25, 0, 1.5, "lowpass"); SOM.noise(2.4, 700, 0.22, 0.05, 0.6); SOM.noise(2.2, 1600, 0.08, 0.15, 0.8); if (old.goal) old.goal(); };
  SFX.bad = () => { SOM.noise(1.1, 520, 0.16, 0, 1.2, "bandpass", 260); if (old.bad) old.bad(); };
  SFX.dice = () => { for (let k = 0; k < 7; k++) SOM.noise(0.045, 2200 + Math.random() * 1800, 0.22, k * 0.065 + Math.random() * 0.02, 3); };
  SFX.cash = () => { SOM.noise(0.06, 5200, 0.12, 0, 4); if (old.cash) old.cash(); };
  SFX.card = () => { SOM.noise(0.12, 3000, 0.1, 0, 0.8, "highpass", 6000); };
  SFX.turn = () => { SOM.trill(2650, 0.16, 0.06); if (old.turn) setTimeout(old.turn, 120); };
  if (old.win) SFX.win = () => { SOM.noise(3.2, 650, 0.2, 0, 0.5); SOM.trill(2650, 0.25, 0.08, 0.1); SOM.trill(2650, 0.25, 0.08, 0.45); SOM.trill(2650, 0.8, 0.08, 0.8); old.win(); };
}
/* ---------- vibração no celular (segue o botão de som) ---------- */
function buzz(p) { try { if (!UI.mute && navigator.vibrate) navigator.vibrate(p); } catch (e) { } }
(function () {
  if (typeof SFX === "undefined") return;
  const W = { turn: [70, 50, 70], round: [60], win: [120, 60, 120, 60, 240], goal: [90, 40, 90], bad: [180], take: [60, 30, 60] };
  Object.keys(W).forEach(k => { const f = SFX[k]; if (typeof f === "function") SFX[k] = function () { buzz(W[k]); return f.apply(this, arguments); }; });
})();
/* tarja de TV: "sua vez", "começou" */
function tarja(txt, sub) {
  const el = document.createElement("div"); el.className = "tarja";
  el.innerHTML = `<b>${esc(txt)}</b>${sub ? `<span>${esc(sub)}</span>` : ""}`;
  document.body.appendChild(el); setTimeout(() => el.classList.add("out"), 1700); setTimeout(() => el.remove(), 2200);
}
(function () { if (typeof SFX === "undefined" || typeof SFX.turn !== "function") return; const f = SFX.turn; SFX.turn = function () { tarja("Sua vez!", "o jogo está esperando você"); return f.apply(this, arguments); }; })();
const PHW = { last: null };
setInterval(() => { if (typeof S === "undefined" || !S) { PHW.last = null; return; } if (PHW.last === "lobby" && S.phase !== "lobby" && S.phase !== "final") tarja("Bola rolando!", "a partida começou"); PHW.last = S.phase; }, 300);

/* ---------- dicas na sala de espera ---------- */
const DICAS = ["Quem recusa toda escalação pode estar querendo o vestiário rachado.", "Um vendido raramente se escala sozinho: ele quer um comparsa ou um bode expiatório.", "Uma entrega só basta pra perder. Escalações pequenas são mais seguras no começo.", "O técnico sabe tudo, mas se falar demais vira alvo na delação.", "Os votos ficam à mostra: guarde quem aprovou o time que perdeu.", "Vendido esperto às vezes joga pra ganhar pra ganhar confiança.", "Na reunião, pergunte por que cada um escalou quem escalou."];
function dicaTxt() { return DICAS[Math.floor(Date.now() / 7000) % DICAS.length]; }
function dicaBox() { return `<div class="dica" aria-live="polite"><span class="ld"><i></i><i></i><i></i></span><b>Enquanto a galera chega</b><span class="tx">${dicaTxt()}</span></div>`; }
setInterval(() => { const t = document.querySelector(".dica .tx"); if (t && t.textContent !== dicaTxt()) { t.textContent = dicaTxt(); t.classList.remove("in"); void t.offsetWidth; t.classList.add("in"); } }, 1000);

/* ---------- modo claro (guardado no aparelho) ---------- */
(function () { try { if (localStorage.getItem("cg_light") === "1") document.documentElement.classList.add("light"); } catch (e) { } })();
function thmBtn() { const on = document.documentElement.classList.contains("light"); return `<button class="btn sm ghost icb thm" data-a="lighttog" title="${on ? "Modo escuro" : "Modo claro"}">${ico(on ? "lua" : "sol")}</button>`; }
document.addEventListener("click", e => {
  const b = e.target.closest && e.target.closest('[data-a="lighttog"]'); if (!b) return; e.stopPropagation(); e.preventDefault();
  const html = document.documentElement; html.classList.add("thm-anim"); const on = html.classList.toggle("light"); setTimeout(() => html.classList.remove("thm-anim"), 450);
  try { localStorage.setItem("cg_light", on ? "1" : "0"); } catch (_) { }
  document.querySelectorAll('[data-a="lighttog"]').forEach(x => { x.innerHTML = ico(on ? "lua" : "sol"); x.title = on ? "Modo escuro" : "Modo claro"; });
}, true);

/* ---------- transição entre telas: quando a tela muda de verdade, o conteúdo entra deslizando ---------- */
(function () {
  let sig = "", t = 0;
  const calc = () => { const a = document.getElementById("app"); if (!a) return ""; const L = a.querySelectorAll(":scope > main > *, :scope > section, :scope > .wrap > *, :scope > div > main > *"); return Array.from(L).slice(0, 3).map(e => e.tagName + "." + String(e.className || "").split(" ")[0]).join("|") + "|" + (typeof S !== "undefined" && S ? S.phase + (S.g && S.g.kind ? S.g.kind : "") : "home"); };
  const go = () => {
    const a = document.getElementById("app"); if (!a) return;
    new MutationObserver(() => { cancelAnimationFrame(t); t = requestAnimationFrame(() => { const s = calc(); if (s && sig && s !== sig) { a.classList.remove("scr-in"); void a.offsetWidth; a.classList.add("scr-in"); clearTimeout(go.k); go.k = setTimeout(() => a.classList.remove("scr-in"), 700); } sig = s; }); }).observe(a, { childList: true });
    sig = calc();
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
})();
/* ==== SHOWG: ganchos do jogo para o SHOW ==== */
function revealKey() { const G = S && S.g; if (!G || S.phase !== "game") return ""; return G.step === "match" ? "m" + G.m : G.step === "role" ? "r" : G.step === "cpi" ? "c" : ""; }
function vezTxt() {
  const G = S && S.g; if (!G || S.phase !== "game") return null;
  const V = (pid, txt) => { const p = pl(pid); return p && pid !== MYPID ? { who: p.name, txt, av: AV(p), c: p.color, dl: G.dl } : null; };
  const T = tecP();
  if (G.step === "pick") return T ? V(T.pid, "está escalando o time") : null;
  if (G.step === "cpi") return T ? V(T.pid, "comanda a CPI das apostas") : null;
  if (G.step === "play" && !G.team.includes(MYPID)) return { who: "Os titulares", txt: "estão decidindo se jogam ou entregam", c: "#ff3b4a", dl: G.dl };
  if (G.step === "delacao" && myRole() !== "vendido") return { who: "Os vendidos", txt: "estão escolhendo quem delatar", c: "#ff3b4a", dl: G.dl };
  return null;
}
function trofeuDe() { const w = S.win; if (!w) return {}; return w.side === "vendidos" ? { html: maleta(), c: "#ff3b4a" } : { img: crestImg(clubC()), c: clubC().a }; }
function shareData() {
  const w = S.win; if (!w) return null; const bad = w.side === "vendidos";
  return { logo: MARCA, title: "Jogo Comprado", file: "jogo-comprado-resultado", winner: { name: bad ? "A máfia venceu" : w.side === "ninguem" ? "Sem campeão" : clubC().n, av: bad ? maleta() : AV(pl(w.rank[0].pid)) }, reason: w.reason, unit: "quem era quem", head: "Quem era quem", nopos: true, two: w.rank.length > 5, kick: bad ? "Escândalo" : w.side === "ninguem" ? "Fim da temporada" : "Campeão", acc: bad ? "#e02638" : null, trophy: bad ? 0 : 1, line: bad ? "a máfia venceu!" : w.side === "ninguem" ? "temporada sem campeão." : clubC().n + " campeão!", awards: shAwards(), art: shArt(),
    rows: w.rank.map(r => { const p = pl(r.pid); return { name: p.name, v: r.won ? 1 : 0.15, label: ROLE[r.role] ? ROLE[r.role].n : "", color: r.role === "vendido" ? "#ff3b4a" : r.role === "olheiro" ? "#3fa9f5" : r.role === "tecnico" ? "#f7c948" : "#2fd16a", av: AV(p) }; }) };
}
// a temporada jogo a jogo: placar e quantas entregas
function shArt() {
  const R = S.g && S.g.res; if (!R || !R.length) return null;
  return { t: "A temporada", draw(c, b, T) {
    const rh = Math.min(74, b.h / R.length);
    R.forEach((r, i) => { const y = b.y + i * rh, h2 = rh - 8, m = y + h2 / 2, col = r.lost ? "#ff3b4a" : "#1fb95c"; c.fillStyle = T.soft; shRR(c, b.x, y, b.w, h2, 12); c.fill(); c.fillStyle = col; shRR(c, b.x, y, 12, h2, 6); c.fill();
      c.textAlign = "left"; c.fillStyle = T.ink; c.font = `400 ${Math.min(32, h2 * .62)}px ${T.disp}`; c.fillText(`${r.gf} × ${r.ga}`, b.x + 30, m + 11); c.font = `700 ${Math.min(22, h2 * .5)}px ${T.body}`; c.fillText(shClip(c, oppC(r.opp).n, b.w - 330), b.x + 132, m + 8);
      c.textAlign = "right"; c.fillText(r.ent ? `${r.ent} entrega${r.ent > 1 ? "s" : ""}` : "limpo", b.x + b.w - 18, m + 8); });
  } };
}
// prêmios do Jogo Comprado: no fim todo mundo vê as cartas de cada jogo e o histórico de votos
function awardsData() {
  const G = S.g; if (!G || !G.res) return []; const out = [], role = id => (pl(id) || {}).role, cnt = {};
  const add = (k, id, n) => { cnt[k] = cnt[k] || {}; cnt[k][id] = (cnt[k][id] || 0) + (n || 1); };
  G.res.forEach(R => { R.team.forEach(id => { add(R.lost ? "lost" : "won", id); if (R.cards && R.cards[id] === "entregar") add("ent", id); }); });
  (G.vh || []).forEach(V => { const bad = V.team.some(id => role(id) === "vendido"); Object.entries(V.votes).forEach(([id, v]) => { if (v === 0) { add("veto", id); if (bad && role(id) !== "vendido") add("eagle", id); } }); });
  const top = (k, f) => Object.entries(cnt[k] || {}).filter(([id]) => !f || f(id)).sort((a, b) => b[1] - a[1])[0];
  (G.heads || []).forEach(h => { if (h.lie && pl(h.lie)) add("fake", h.lie); });
  let x = top("fake"); if (x) out.push({ ic: "📰", t: "Fonte anônima", pid: x[0], why: `plantou ${x[1]} ${x[1] === 1 ? "manchete falsa" : "manchetes falsas"}` });
  x = top("ent"); if (x) out.push({ ic: "🎭", t: "Ator do ano", pid: x[0], why: `entregou ${x[1]} ${x[1] === 1 ? "jogo" : "jogos"} na cara dura` });
  x = top("eagle"); if (x) out.push({ ic: "🦅", t: "Olho de águia", pid: x[0], why: `vetou ${x[1]} ${x[1] === 1 ? "escalação" : "escalações"} com vendido` });
  x = top("veto"); if (x && x[1] >= 2) out.push({ ic: "🕵️", t: "Mais desconfiado", pid: x[0], why: `vetou ${x[1]} escalações` });
  x = top("won", id => role(id) !== "vendido"); if (x) out.push({ ic: "🍀", t: "Pé-quente", pid: x[0], why: `titular em ${x[1]} ${x[1] === 1 ? "vitória" : "vitórias"}` });
  x = top("lost", id => role(id) !== "vendido"); if (x && x[1] >= 2) out.push({ ic: "🧊", t: "Pé-frio", pid: x[0], why: `honesto, mas titular em ${x[1]} derrotas` });
  return out;
}
/* ==== /SHOWG ==== */
/* ==== SHOW: suspense antes das revelações, "vez de fulano", placar de TV e troféu 3D ==== */
const SHOW = { rk: null, ac: null };
function showMuted() { return typeof UI !== "undefined" && UI && UI.mute; }
function showAC() { try { return SHOW.ac || (SHOW.ac = new (window.AudioContext || window.webkitAudioContext)()); } catch (e) { return null; } }
// rufar de tambor: batidas de caixa cada vez mais rápidas e um prato no fim
function drumroll(ms) {
  if (showMuted()) return; const A = showAC(); if (!A) return;
  try {
    const len = Math.floor(A.sampleRate * 0.12), buf = A.createBuffer(1, len, A.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    const hit = (when, vol, f) => { const s = A.createBufferSource(), bp = A.createBiquadFilter(), g = A.createGain(); s.buffer = buf; bp.type = "bandpass"; bp.frequency.value = f || 1900; bp.Q.value = 0.9; g.gain.value = vol; s.connect(bp); bp.connect(g); g.connect(A.destination); s.start(A.currentTime + when); };
    const T = (ms || 700) / 1000; let t = 0, gap = 0.075;
    while (t < T - 0.05) { hit(t, 0.16 + 0.22 * (t / T)); t += gap; gap = Math.max(0.028, gap * 0.9); }
    hit(T, 0.5, 5200); hit(T + 0.02, 0.32, 3200);
  } catch (e) { }
}
function suspense(ms) {
  ms = ms || 700; if (document.querySelector(".suspense")) return;
  const el = document.createElement("div"); el.className = "suspense";
  el.innerHTML = `<div class="sp-spot"></div><b class="sp-dots"><i></i><i></i><i></i></b>`;
  document.body.appendChild(el); drumroll(ms);
  try { if (typeof buzz === "function") buzz([30, 40, 30, 40, 30]); } catch (e) { }
  setTimeout(() => el.classList.add("out"), ms); setTimeout(() => el.remove(), ms + 450);
}
// cada jogo diz o que é "uma revelação" em revealKey(); quando ela muda, a tela escurece antes de mostrar
(function () {
  try {
    if (typeof render !== "function") return; const R = render;
    render = function () {
      try { if (typeof revealKey === "function") { const k = revealKey() || ""; if (k && SHOW.rk !== null && k !== SHOW.rk) suspense(); SHOW.rk = k; } } catch (e) { }
      return R.apply(this, arguments);
    };
  } catch (e) { }
})();

/* ---- "vez de fulano": no celular, quando não é a sua vez, mostra ao vivo o que o outro está fazendo ---- */
function vezLoop() {
  let el = document.getElementById("vezbar"), v = null;
  try { if (typeof vezTxt === "function" && typeof S !== "undefined" && S && window.innerWidth < 900) v = vezTxt(); } catch (e) { v = null; }
  if (!v) { if (el) el.classList.remove("on"); return; }
  if (!el) { el = document.createElement("div"); el.id = "vezbar"; document.body.appendChild(el); }
  const k = v.who + "|" + v.txt + "|" + (v.av || "");
  if (el.dataset.k !== k) {
    el.dataset.k = k; el.style.setProperty("--c", v.c || "var(--acc)");
    el.innerHTML = `${v.av ? `<i class="vz-av">${v.av}</i>` : ""}<span class="vz-t"><small>agora</small><span><b>${esc(v.who)}</b> ${esc(v.txt)}<em class="vz-dots"><i></i><i></i><i></i></em></span></span>${v.dl ? `<b class="vz-dl num" data-vzdl="${v.dl}"></b>` : ""}`;
  }
  const d = el.querySelector("[data-vzdl]"); if (d) { const s = Math.max(0, Math.ceil((+d.dataset.vzdl - (typeof now === "function" ? now() : Date.now())) / 1000)); d.textContent = s ? s + "s" : ""; }
  el.classList.add("on");
}
setInterval(vezLoop, 300);

/* ---- placar de TV: tarja que desliza com o lance e replay curto do gol ---- */
function tvLower(o) {
  // o: { tag: "GOL", min: "23'", txt: "Fulano", sub: "FLA 1 x 0 VAS", c: cor }
  let box = document.getElementById("tvlow"); if (!box) { box = document.createElement("div"); box.id = "tvlow"; document.body.appendChild(box); }
  const el = document.createElement("div"); el.className = "tvl " + (o.k || ""); el.style.setProperty("--c", o.c || "var(--acc)");
  el.innerHTML = `<span class="tvl-tag">${esc(o.tag || "")}</span>${o.min ? `<span class="tvl-min num">${esc(o.min)}</span>` : ""}<span class="tvl-txt"><b>${esc(o.txt || "")}</b>${o.sub ? `<small>${esc(o.sub)}</small>` : ""}</span>`;
  box.appendChild(el); while (box.children.length > 2) box.firstChild.remove();
  setTimeout(() => el.classList.add("out"), o.ms || 3200); setTimeout(() => el.remove(), (o.ms || 3200) + 500);
}
function tvReplay(o) {
  // replay em miniatura: a jogada sai do campo de defesa e termina na rede (o: { right: ataca pra direita, c: cor, c2: cor do rival, who, sub })
  const old = document.getElementById("tvrep"); if (old) old.remove();
  const R = o.right !== false, X = x => R ? x : 200 - x, rnd = (a, b) => a + Math.random() * (b - a);
  const pts = [[rnd(40, 70), rnd(30, 100)], [rnd(80, 110), rnd(20, 110)], [rnd(120, 145), rnd(25, 105)], [rnd(150, 168), rnd(40, 90)]];
  const gy = rnd(56, 74), path = "M" + pts.map(p => X(p[0]).toFixed(1) + " " + p[1].toFixed(1)).join(" L") + ` L${X(199).toFixed(1)} ${gy.toFixed(1)}`;
  const opp = [[X(178), 64], [X(160), 46], [X(160), 84], [X(132), 64]];
  const el = document.createElement("div"); el.id = "tvrep"; el.style.setProperty("--c", o.c || "#f7c948"); el.style.setProperty("--c2", o.c2 || "#ffffff");
  el.innerHTML = `<div class="tvr-top"><span class="tvr-rec">● REPLAY</span><b>${esc(o.who || "")}</b></div>
    <svg viewBox="0 0 200 130"><rect width="200" height="130" fill="#1c6b3a"/>${[0, 1, 2, 3, 4].map(i => `<rect x="${i * 40}" width="20" height="130" fill="#1f7540"/>`).join("")}
      <g fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1"><rect x="3" y="3" width="194" height="124"/><path d="M100 3V127"/><circle cx="100" cy="65" r="15"/><rect x="3" y="38" width="24" height="54"/><rect x="173" y="38" width="24" height="54"/><rect x="3" y="53" width="8" height="24"/><rect x="189" y="53" width="8" height="24"/></g>
      <rect class="tvr-net" x="${R ? 197 : 0}" y="54" width="3" height="22"/>
      ${opp.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3.4" class="tvr-o"/>`).join("")}
      ${pts.map((p, i) => `<circle cx="${X(p[0]).toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.6" class="tvr-p" style="animation-delay:${(i * 0.42).toFixed(2)}s"/>`).join("")}
      <path d="${path}" class="tvr-trail" pathLength="100"/>
      <circle r="2.4" class="tvr-ball"><animateMotion dur="2.3s" fill="freeze" path="${path}" keyTimes="0;1" keyPoints="0;1" calcMode="spline" keySplines=".35 0 .65 1"/></circle></svg>
    ${o.sub ? `<div class="tvr-sub">${esc(o.sub)}</div>` : ""}`;
  document.body.appendChild(el); setTimeout(() => el.classList.add("gol"), 2300);
  setTimeout(() => el.classList.add("out"), 3900); setTimeout(() => el.remove(), 4400);
  el.onclick = () => el.remove();
}

/* ---- troféu 3D girando na tela de campeão ---- */
function trofeu3d(o) {
  // o: { img: url do escudo, html: camisa/ícone, c: cor }
  o = o || {};
  const cup = `<path d="M24 8H76V36C76 58 64 70 50 72C36 70 24 58 24 36Z"/><path d="M24 16H12C10 34 18 44 28 46" fill="none" stroke-width="7"/><path d="M76 16H88C90 34 82 44 72 46" fill="none" stroke-width="7"/><path d="M45 72H55L57 92H43Z"/><rect x="32" y="91" width="36" height="8" rx="2"/><rect x="26" y="99" width="48" height="17" rx="3"/>`;
  let sl = ""; for (let i = -6; i <= 6; i++) sl += `<svg class="tf-l" viewBox="0 0 100 120" style="transform:translateZ(${i * 1.15}px)"><g fill="#8a6410" stroke="#8a6410">${cup}</g></svg>`;
  const face = (front) => `<div class="tf-f ${front ? "fr" : "bk"}"><svg viewBox="0 0 100 120"><defs><linearGradient id="tfg${front ? 1 : 0}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".35" stop-color="#f7c948"/><stop offset=".7" stop-color="#c8901a"/><stop offset="1" stop-color="#8a6410"/></linearGradient></defs>
    <g fill="url(#tfg${front ? 1 : 0})" stroke="url(#tfg${front ? 1 : 0})">${cup}</g><path d="M32 14C32 40 38 56 46 64" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="3" stroke-linecap="round"/><rect x="34" y="103" width="32" height="9" rx="2" fill="rgba(0,0,0,.28)"/></svg>
    ${front ? `<div class="tf-med">${o.img ? `<img src="${o.img}" alt="">` : o.html || ""}</div>` : ""}</div>`;
  return `<div class="tf" style="--c:${o.c || "var(--acc)"}"><div class="tf-glow"></div><div class="tf-rot">${sl}${face(true)}${face(false)}</div><div class="tf-sh"></div></div>`;
}
/* ---- sala de espera viva: quem chega entra com animação; contagem regressiva quando a partida começa ---- */
SHOW.seenP = new Set(); SHOW.ph = null;
(function () {
  try {
    const mark = () => document.querySelectorAll(".people > *").forEach(el => { const k = (el.textContent || "").trim().slice(0, 24); if (!k || SHOW.seenP.has(k)) return; SHOW.seenP.add(k); if (SHOW.seenP.size > 1 || SHOW.lob) el.classList.add("pin"); });
    new MutationObserver(mark).observe(document.body, { childList: true, subtree: true });
  } catch (e) { }
})();
function countdown() {
  if (document.querySelector(".cdown")) return; const el = document.createElement("div"); el.className = "cdown"; document.body.appendChild(el);
  const seq = ["3", "2", "1", "JÁ!"]; seq.forEach((n, i) => setTimeout(() => { el.innerHTML = `<b class="${i === 3 ? "go" : ""}">${n}</b>`; try { if (!showMuted()) { const A = showAC(); if (A) { const o = A.createOscillator(), g = A.createGain(); o.frequency.value = i === 3 ? 1320 : 660; g.gain.setValueAtTime(.12, A.currentTime); g.gain.exponentialRampToValueAtTime(.0001, A.currentTime + .25); o.connect(g); g.connect(A.destination); o.start(); o.stop(A.currentTime + .3); } } } catch (e) { } }, i * 650));
  setTimeout(() => el.classList.add("out"), seq.length * 650); setTimeout(() => el.remove(), seq.length * 650 + 450);
}
setInterval(() => {
  if (typeof S === "undefined" || !S) { SHOW.ph = null; return; }
  const ph = S.phase; if (ph === "lobby") SHOW.lob = 1;
  if ((SHOW.ph === "lobby" || SHOW.ph === "final") && ph && ph !== "lobby" && ph !== "final" && ph !== "lobbyx") countdown(); // começo e revanche
  SHOW.ph = ph;
}, 150);

/* ---- linha do tempo do fim de jogo: como cada um subiu e caiu ---- */
function timelineHTML(tl, o) {
  o = o || {}; if (!tl || tl.length < 2 || typeof S === "undefined" || !S) return "";
  const P = S.players.filter(p => tl.some(r => r[p.pid] != null)); if (!P.length) return "";
  const W = 720, H = 250, L = 46, R = 96, T = 16, B = 42, n = tl.length;
  let mx = 0; tl.forEach(r => P.forEach(p => { mx = Math.max(mx, r[p.pid] || 0); })); mx = mx || 1;
  const X = i => L + i * (W - L - R) / (n - 1), Y = v => T + (H - T - B) * (1 - (v || 0) / mx);
  const fmt = o.fmt || (v => v);
  const grid = [0, .25, .5, .75, 1].map(f => `<line x1="${L}" x2="${W - R}" y1="${Y(mx * f)}" y2="${Y(mx * f)}" class="tlg"/><text x="${L - 6}" y="${Y(mx * f) + 4}" class="tly">${esc(String(fmt(Math.round(mx * f))))}</text>`).join("");
  const step = Math.max(1, Math.ceil(n / 8)); let xs = ""; for (let i = 0; i < n; i += step) xs += `<text x="${X(i)}" y="${H - 24}" class="tlx">${i + 1}</text>`;
  const fin = P.map(p => ({ p, v: tl[n - 1][p.pid] || 0 })).sort((a, b) => b.v - a.v);
  const lab = fin.map((f, k) => ({ f, y: Y(f.v) })); for (let k = 1; k < lab.length; k++) if (lab[k].y - lab[k - 1].y < 15) lab[k].y = lab[k - 1].y + 15;
  const lines = P.map(p => { const pts = tl.map((r, i) => `${X(i).toFixed(1)},${Y(r[p.pid]).toFixed(1)}`).join(" "); return `<polyline points="${pts}" class="tll" style="--c:${p.color}"/><circle cx="${X(n - 1)}" cy="${Y(tl[n - 1][p.pid])}" r="4.5" fill="${p.color}"/>`; }).join("");
  const labels = lab.map(({ f, y }) => `<text x="${W - R + 10}" y="${y + 4}" class="tln" style="fill:${f.p.color}">${esc(f.p.name.slice(0, 11))}</text>`).join("");
  // o que aconteceu: trocas de liderança e a maior virada
  const leaderAt = r => P.slice().sort((a, b) => (r[b.pid] || 0) - (r[a.pid] || 0))[0].pid;
  let swaps = 0; for (let i = 1; i < n; i++) if (leaderAt(tl[i]) !== leaderAt(tl[i - 1])) swaps++;
  const w = fin[0].p; let worst = 1, wr = 0; tl.forEach((r, i) => { const rk = P.slice().sort((a, b) => (r[b.pid] || 0) - (r[a.pid] || 0)).findIndex(x => x.pid === w.pid) + 1; if (rk > worst) { worst = rk; wr = i; } });
  const notes = [];
  if (worst > 1 && P.length > 2) notes.push(`<b>Virada:</b> ${esc(w.name)} estava em ${worst}º na rodada ${wr + 1} e terminou na frente`);
  else if (worst === 1) notes.push(`<b>De ponta a ponta:</b> ${esc(w.name)} não perdeu a liderança`);
  if (swaps > 1) notes.push(`a liderança trocou de mãos ${swaps} vezes`);
  return `<div class="card col tlcard"><h3>${esc(o.title || "Como foi a partida")}</h3>${notes.length ? `<p class="tlnote">${notes.join(" · ")}</p>` : ""}<svg viewBox="0 0 ${W} ${H}" class="tlsvg">${grid}${xs}${lines}${labels}<text x="${(L + W - R) / 2}" y="${H - 4}" class="tlx" opacity=".6">${esc(o.xl || "rodada")}</text></svg></div>`;
}

// ajusta a altura da tela cheia ao espaço real entre o topo e as abas
function fitFS() {
  const el = document.querySelector(".fsm"); if (!el || window.innerWidth >= 900) return;
  const nav = document.querySelector(".bnav"), nh = nav ? nav.getBoundingClientRect().height : 0, top = el.getBoundingClientRect().top + window.scrollY;
  const h = Math.max(440, Math.round(window.innerHeight - top - nh - 6)); if (el.style.height !== h + "px") el.style.height = h + "px";
}
setInterval(fitFS, 400); window.addEventListener("resize", fitFS);

/* ---- fim de jogo: revanche com um toque + imagem do resultado para compartilhar ---- */
/* prêmios de fim de jogo: além do campeão, quem marcou a partida */
function awFromTL(tl, o) {
  o = o || {}; if (!tl || tl.length < 3 || typeof S === "undefined" || !S) return [];
  const P = S.players.filter(p => tl.some(r => r[p.pid] != null)); if (P.length < 2) return [];
  const f = o.fmt || (v => String(v)), xl = o.xl || "rodada", out = [], val = (r, id) => r[id] == null ? 0 : r[id];
  const rankAt = r => P.slice().sort((a, b) => val(r, b.pid) - val(r, a.pid)).map(p => p.pid);
  const lead = {}, last = {}; tl.forEach(r => { const rk = rankAt(r), top = val(r, rk[0]), bot = val(r, rk[rk.length - 1]); if (rk.length > 1 && top !== val(r, rk[1])) lead[rk[0]] = (lead[rk[0]] || 0) + 1; if (P.length >= 3 && bot !== val(r, rk[rk.length - 2])) last[rk[rk.length - 1]] = (last[rk[rk.length - 1]] || 0) + 1; });
  const best = m => Object.entries(m).sort((a, b) => b[1] - a[1])[0];
  const L = best(lead); if (L) out.push({ ic: "👑", t: "Dono da liderança", pid: L[0], why: `liderou em ${L[1]} de ${tl.length} momentos` });
  let up = null, dn = null; for (let i = 1; i < tl.length; i++) P.forEach(p => { const d = val(tl[i], p.pid) - val(tl[i - 1], p.pid); if (!up || d > up.d) up = { pid: p.pid, d, i }; if (!dn || d < dn.d) dn = { pid: p.pid, d, i }; });
  if (up && up.d > 0) out.push({ ic: "🚀", t: "Arrancada", pid: up.pid, why: `+${f(up.d)} numa ${xl} só` });
  if (dn && dn.d < 0) out.push({ ic: "🎢", t: "Montanha-russa", pid: dn.pid, why: `perdeu ${f(-dn.d)} numa ${xl} só` });
  const mid = rankAt(tl[Math.floor(tl.length / 2)]), end = rankAt(tl[tl.length - 1]); let vir = null; P.forEach(p => { const g = mid.indexOf(p.pid) - end.indexOf(p.pid); if (g >= 2 && (!vir || g > vir.g)) vir = { pid: p.pid, g }; });
  if (vir) out.push({ ic: "🔁", t: "Rei da virada", pid: vir.pid, why: `subiu ${vir.g} posições da metade pro fim` });
  const F = best(last); if (F && F[1] >= 2) out.push({ ic: "🧊", t: "Pé-frio", pid: F[0], why: `ficou em último em ${F[1]} momentos` });
  return out;
}
function awBox(list) {
  if (!list || !list.length || typeof S === "undefined" || !S) return "";
  const pl2 = id => S.players.find(p => p.pid === id);
  return `<div class="card col awards"><h3>Prêmios da partida</h3><div class="awg">${list.filter(a => pl2(a.pid)).slice(0, 6).map((a, i) => { const p = pl2(a.pid); return `<div class="aw" style="--c:${p.color};--d:${i * 120}ms"><span class="aw-ic">${a.ic}</span><b class="aw-t">${esc(a.t)}</b><span class="aw-p">${typeof AV === "function" ? `<i class="av">${AV(p)}</i>` : ""}${esc(p.name)}</span><small>${esc(a.why)}</small></div>`; }).join("")}</div></div>`;
}
function endBar(o) {
  o = o || {}; const h = typeof isHost === "function" && isHost();
  let aw = ""; try { aw = typeof awardsData === "function" ? awBox(awardsData()) : ""; } catch (e) { }
  return aw + `<div class="endbar2">${h ? `<button class="btn gold big" data-a="rematch">${typeof ico === "function" ? ico("setas") : ""} Revanche</button><button class="btn" data-a="again">${esc(o.again || "Mudar as configurações")}</button>` : `<button class="btn gold big" data-a="askrematch">Pedir revanche</button><span class="small muted">o anfitrião começa com um toque</span>`}</div>`;
}
document.addEventListener("click", e => {
  const b = e.target.closest && e.target.closest('[data-a="rematch"],[data-a="askrematch"],[data-a="sharecard"],[data-a="sharedl"],[data-a="sharego"],[data-a="shareclose"],[data-a="sharecopy"]'); if (!b) return;
  const a = b.dataset.a; e.stopPropagation(); e.preventDefault();
  if (a === "rematch" && typeof act === "function") act({ t: "rematch" });
  if (a === "askrematch" && typeof act === "function") { act({ t: "chat", txt: "🔁 Bora revanche!" }); b.disabled = true; b.textContent = "Pedido enviado"; }
  if (a === "sharecard") shareCard();
  if (a === "sharecopy" && SHOW.card) shCopy(b);
  if (a === "shareclose") { const m = document.querySelector(".sharem"); if (m) m.remove(); }
  if (a === "sharedl" && SHOW.card) { const l = document.createElement("a"); l.href = URL.createObjectURL(SHOW.card.blob); l.download = SHOW.card.name; document.body.appendChild(l); l.click(); l.remove(); }
  if (a === "sharego" && SHOW.card) { const f = new File([SHOW.card.blob], SHOW.card.name, { type: "image/png" }); navigator.share({ files: [f], title: SHOW.card.title, text: SHOW.card.text }).then(() => { const m = document.querySelector(".sharem"); if (m) m.remove(); }).catch(() => { }); }
}, true);
function shSvgImg(svg) {
  return new Promise(res => {
    if (!svg) return res(null); let x = String(svg).trim(); if (!/xmlns=/.test(x)) x = x.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"');
    const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(x);
  });
}
function shCssv(n, d) { const v = getComputedStyle(document.documentElement).getPropertyValue(n).trim(); return v || d; }
/* botão de destaque logo abaixo do campeão, em toda tela final */
function shareTop() { return `<div class="shtop"><button class="btn big shwa" data-a="sharecard">${typeof ico === "function" ? ico("balao") : ""} Mandar o resultado no WhatsApp</button></div>`; }
// imagem do resultado (1080 × 1350): campeão, classificação, um painel próprio de cada jogo (D.art), prêmios e o endereço para jogar
async function shareCard() {
  let D; try { D = typeof shareData === "function" ? shareData() : null; } catch (e) { D = null; }
  if (!D) return;
  const W = 1080, H = 1350, X = 70, IW = W - X * 2, cv = document.createElement("canvas"); cv.width = W; cv.height = H; const c = cv.getContext("2d");
  const paper = shCssv("--paper", "#0c0d10"), ink = shCssv("--ink", "#f4f1ea"), acc = D.acc || shCssv("--acc", "#f7c948"), acc2 = shCssv("--acc2", "#3fa9f5"), onAcc = D.acc ? "#fff" : shCssv("--on-acc", "#111");
  const disp = shCssv("--display", "Anton, sans-serif"), body = shCssv("--body", "Archivo, sans-serif"), light = document.documentElement.classList.contains("light");
  try { await Promise.all([document.fonts.load(`90px ${disp}`), document.fonts.load(`700 30px ${body}`)]); } catch (e) { }
  const T = { ink, acc, acc2, disp, body, light, onAcc, soft: light ? "rgba(0,0,0,.09)" : "rgba(255,255,255,.1)", box: light ? "rgba(255,255,255,.78)" : "rgba(0,0,0,.38)" };
  const tx = (t, x, y, font, col, al, a) => { c.font = font; c.fillStyle = col || ink; c.textAlign = al || "left"; c.globalAlpha = a == null ? 1 : a; c.fillText(t, x, y); c.globalAlpha = 1; };
  const panel = (x, y, w, h, t) => { c.fillStyle = T.box; shRR(c, x, y, w, h, 24); c.fill(); if (t) { c.font = `800 21px ${body}`; tx(shClip(c, t.toUpperCase(), w - 56), x + 28, y + 40, `800 21px ${body}`, light ? ink : acc); } };
  // fundo: cor do tema, dois focos de luz, listras e granulado
  c.fillStyle = paper; c.fillRect(0, 0, W, H);
  const g1 = c.createRadialGradient(140, 120, 0, 140, 120, 820); g1.addColorStop(0, shAl(c, acc, .36)); g1.addColorStop(1, shAl(c, acc, 0)); c.fillStyle = g1; c.fillRect(0, 0, W, H);
  const g2 = c.createRadialGradient(W - 80, H - 200, 0, W - 80, H - 200, 760); g2.addColorStop(0, shAl(c, acc2, .28)); g2.addColorStop(1, shAl(c, acc2, 0)); c.fillStyle = g2; c.fillRect(0, 0, W, H);
  c.save(); c.globalAlpha = .045; c.fillStyle = ink; for (let x = -H; x < W; x += 46) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 22, 0); c.lineTo(x + 22 + H, H); c.lineTo(x + H, H); c.fill(); } c.restore();
  c.save(); for (let i = 0; i < 6000; i++) { c.globalAlpha = Math.random() * .06; c.fillStyle = Math.random() < .5 ? "#000" : "#fff"; c.fillRect(Math.random() * W, Math.random() * H, 2, 2); } c.restore();
  c.strokeStyle = acc; c.lineWidth = 6; shRR(c, 26, 26, W - 52, H - 52, 34); c.stroke();
  // topo: logo e data
  const logo = await shSvgImg(D.logo); if (logo) { const r = logo.height / logo.width || .48, lw = Math.min(360, 170 / r); c.drawImage(logo, X, 52, lw, lw * r); }
  tx(new Date().toLocaleDateString("pt-BR"), W - X, 112, `800 28px ${body}`, ink, "right"); if (D.mode) { c.font = `700 24px ${body}`; tx(shClip(c, D.mode, 420), W - X, 148, `700 24px ${body}`, ink, "right", .75); }
  // campeão
  const av = await shSvgImg(D.winner.av), hy = 246;
  if (D.trophy !== 0) shTrophy(c, X + 104, hy, 1.62);
  c.save(); c.beginPath(); c.arc(X + 104, hy + 92, 60, 0, Math.PI * 2); c.fillStyle = "#fffbea"; c.shadowColor = "rgba(0,0,0,.35)"; c.shadowBlur = 18; c.fill(); c.shadowBlur = 0; c.lineWidth = 6; c.strokeStyle = D.trophy === 0 ? acc : "#c8901a"; c.stroke(); c.clip(); if (av) c.drawImage(av, X + 52, hy + 40, 104, 104); c.restore();
  const nx = X + 244, nw = W - X - nx, kick = (D.kick || "Campeão").toUpperCase(); c.font = `800 24px ${body}`; const kw = c.measureText(kick).width + 36;
  c.fillStyle = acc; shRR(c, nx, hy + 4, kw, 42, 21); c.fill(); tx(kick, nx + 18, hy + 34, `800 24px ${body}`, onAcc);
  const nm = D.winner.name.toUpperCase(), ns = shFit(c, nm, disp, 104, nw); c.font = `400 ${ns}px ${disp}`; tx(shClip(c, nm, nw), nx, hy + 152, `400 ${ns}px ${disp}`, ink);
  c.font = `600 28px ${body}`; c.fillStyle = ink; c.textAlign = "left"; c.globalAlpha = .88; shWrap(c, D.reason || "", nx, hy + 200, nw, 36, 2); c.globalAlpha = 1;
  // classificação: linhas com barra até 6 pessoas; duas colunas quando a sala é grande
  const all = D.rows || [], big = all.length > 6 || D.two, y = 508, foot = H - 122;
  const cols = big ? 2 : 1, per = Math.ceil(all.length / cols), roomy = all.length <= 4 && !big, rh = big ? Math.min(56, Math.floor(400 / per)) : roomy ? 66 : all.length > 5 ? 50 : 56, ph = 62 + per * rh + 12;
  panel(X, y, IW, ph, D.unit ? D.head || "Classificação · " + D.unit : "Classificação");
  const mx = Math.max(1, ...all.map(r => +r.v || 0));
  for (let i = 0; i < all.length; i++) {
    const r = all[i], col = Math.floor(i / per), cw = IW / cols, x0 = X + col * cw, ry = y + 58 + (i % per) * rh, cy = ry + rh / 2, isz = Math.min(rh - 8, 50), x1 = x0 + cw - 28;
    if (!D.nopos) tx(String(i + 1), x0 + 46, cy + 12, `400 ${big ? 28 : 36}px ${disp}`, i === 0 ? (light ? ink : acc) : ink, "center");
    const ax = x0 + (D.nopos ? 26 : 72), im = await shSvgImg(r.av); if (im) c.drawImage(im, ax, cy - isz / 2, isz, isz);
    const lb = r.label != null ? String(r.label) : String(r.v), lf = `400 ${big ? 24 : 32}px ${disp}`; c.font = lf; const lw = c.measureText(lb).width;
    if (big) { c.fillStyle = shAl(c, r.color || acc, .24); shRR(c, x1 - lw - 20, cy - 19, lw + 32, 38, 19); c.fill(); tx(lb, x1 - 4, cy + 9, lf, ink, "right"); }
    else tx(lb, x1, cy + 12, lf, ink, "right");
    const nmx = ax + isz + 14, bw = big ? 0 : 240, bx = x1 - Math.max(lw, 120) - 24 - bw; c.font = `700 ${big ? 24 : 29}px ${body}`;
    tx(shClip(c, r.name, (big ? x1 - lw - 30 : bx - 16) - nmx), nmx, cy + 10, `700 ${big ? 24 : 29}px ${body}`, ink);
    if (!big) { c.fillStyle = T.soft; shRR(c, bx, cy - 10, bw, 20, 10); c.fill(); c.fillStyle = r.color || acc; shRR(c, bx, cy - 10, Math.max(20, bw * Math.max(0, +r.v || 0) / mx), 20, 10); c.fill(); }
  }
  // painel do jogo à esquerda, prêmios à direita
  const top = y + ph + 20, h = foot - top; let aw = (D.awards || []).slice(0, Math.max(1, Math.floor((h - 56) / 84)));
  const tl = D.tl && D.tl.length > 1 && D.tl.some(r => Object.values(r).some(v => v > 0)) ? D.tl : null, art = D.art || (tl ? { t: "Como foi a partida", draw: (c, b, T) => shLine(c, b, T, tl) } : null);
  if (h > 150) {
    const aW = art && aw.length ? 390 : IW, gW = aw.length ? IW - aW - 20 : IW;
    if (art) { panel(X, top, gW, h, art.t); c.save(); try { await art.draw(c, { x: X + 28, y: top + 60, w: gW - 56, h: h - 84 }, T); } catch (e) { console.warn("painel da imagem", e); } c.restore(); c.globalAlpha = 1; }
    if (aw.length) {
      const ax = X + IW - aW; panel(ax, top, aW, h, "Prêmios da partida"); const sh = Math.min(104, (h - 64) / aw.length);
      aw.forEach((a, i) => { const ay = top + 58 + i * sh + (sh - 76) / 2; tx(a.ic, ax + 28, ay + 48, `42px ${body}`, ink); c.font = `800 18px ${body}`; tx(shClip(c, a.t.toUpperCase(), aW - 118), ax + 92, ay + 18, `800 18px ${body}`, ink, "left", .72); c.font = `400 30px ${disp}`; tx(shClip(c, a.who, aW - 118), ax + 92, ay + 49, `400 30px ${disp}`, ink); let ws = 18; do { c.font = `600 ${ws}px ${body}`; } while (c.measureText(a.why || "").width > aW - 118 && ws-- > 15); ws = Math.max(15, ws); c.font = `600 ${ws}px ${body}`; tx(shClip(c, a.why || "", aW - 118), ax + 92, ay + 73, `600 ${ws}px ${body}`, ink, "left", .8); });
    }
  }
  // rodapé: convite com o endereço do jogo
  c.fillStyle = acc; shRR(c, X, H - 104, IW, 58, 29); c.fill(); c.font = `800 27px ${body}`; tx(shClip(c, "Bora jogar? " + location.host, IW - 60), W / 2, H - 66, `800 27px ${body}`, onAcc, "center");
  let blob = null; try { blob = await new Promise(r => cv.toBlob(r, "image/png")); } catch (e) { } if (!blob) { if (typeof toast === "function") toast("Não deu para gerar a imagem."); return; }
  shShow(blob, (D.file || "resultado") + ".png", D.title || "Resultado", `🏆 ${D.title}: ${D.line || D.winner.name + " venceu!"}\nBora jogar? ${location.origin}`);
}
// mostra a imagem pronta. No celular abre a lista de apps (WhatsApp); no computador copia para colar na conversa
function shShow(blob, name, title, text) {
  SHOW.card = { blob, name, title, text }; const url = URL.createObjectURL(blob), mob = matchMedia("(pointer:coarse)").matches;
  let can = false; try { can = !!(navigator.canShare && navigator.canShare({ files: [new File([blob], name, { type: "image/png" })] })); } catch (e) { }
  const cp = !mob && !!(navigator.clipboard && window.ClipboardItem), go = can && (mob || !cp);
  const old = document.querySelector(".sharem"); if (old) old.remove();
  const m = document.createElement("div"); m.className = "sharem"; m.innerHTML = `<div class="sharebox"><img src="${url}" alt="Imagem do resultado"><div class="row">${go ? `<button class="btn big shwa" data-a="sharego">Mandar no WhatsApp</button>` : cp ? `<button class="btn big shwa" data-a="sharecopy">Copiar a imagem</button>` : ""}<button class="btn ${go || cp ? "" : "big shwa"}" data-a="sharedl">Baixar</button><button class="btn ghost" data-a="shareclose">Fechar</button></div><p class="shhint" role="status">${go ? "Escolha o WhatsApp na lista e depois o grupo." : cp ? "Depois é só colar na conversa do WhatsApp com Ctrl+V." : "Baixe a imagem e mande no grupo."}</p></div>`;
  m.addEventListener("click", ev => { if (ev.target === m) m.remove(); }); document.body.appendChild(m);
}
async function shCopy(b) {
  const h = document.querySelector(".sharem .shhint");
  try { await navigator.clipboard.write([new ClipboardItem({ "image/png": SHOW.card.blob })]); b.textContent = "Copiada!"; if (h) h.textContent = "Agora abra o WhatsApp e cole na conversa com Ctrl+V."; }
  catch (e) { if (h) h.textContent = "O navegador não deixou copiar. Use o botão Baixar."; }
}
// gráfico de linhas da partida
function shLine(c, b, T, tl) {
  const n = tl.length, R = b.x + b.w - 12, B = b.y + b.h - 10; let m = 1; tl.forEach(r => Object.values(r).forEach(v => m = Math.max(m, v || 0)));
  c.strokeStyle = T.soft; c.lineWidth = 2; for (let k = 0; k <= 3; k++) { const y = b.y + (B - b.y) * k / 3; c.beginPath(); c.moveTo(b.x, y); c.lineTo(R, y); c.stroke(); }
  const Y = v => B - (B - b.y) * Math.max(0, v || 0) / m;
  S.players.forEach(p => { if (!tl.some(r => r[p.pid] != null)) return; c.strokeStyle = c.fillStyle = p.color; c.lineWidth = 6; c.lineJoin = c.lineCap = "round"; c.beginPath(); tl.forEach((r, i) => { const x = b.x + (R - b.x) * i / (n - 1); i ? c.lineTo(x, Y(r[p.pid])) : c.moveTo(x, Y(r[p.pid])); }); c.stroke(); c.beginPath(); c.arc(R, Y(tl[n - 1][p.pid]), 10, 0, Math.PI * 2); c.fill(); });
}
function shAwards() { try { return (typeof awardsData === "function" ? awardsData() : []).map(a => ({ ic: a.ic, t: a.t, why: a.why, who: (S.players.find(p => p.pid === a.pid) || {}).name })).filter(a => a.who); } catch (e) { return []; } }
function shAl(c, col, a) { c.fillStyle = "#000"; c.fillStyle = col; const v = c.fillStyle; if (v[0] === "#") { const n = parseInt(v.slice(1), 16); return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`; } return v.replace(/rgba?\(([^)]*?)(,\s*[\d.]+)?\)/, (m, x) => `rgba(${x.split(",").slice(0, 3).join(",")},${a})`); }
function shRR(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
function shFit(c, t, f, max, w) { let s = max; c.font = `400 ${s}px ${f}`; while (s > 40 && c.measureText(t).width > w) { s -= 4; c.font = `400 ${s}px ${f}`; } return s; }
function shClip(c, t, w) { t = String(t || ""); if (c.measureText(t).width <= w) return t; while (t.length > 1 && c.measureText(t + "…").width > w) t = t.slice(0, -1); return t + "…"; }
function shWrap(c, t, x, y, w, lh, max) { const ws = String(t).split(" "); let line = "", n = 0; for (let i = 0; i < ws.length; i++) { const tt = line ? line + " " + ws[i] : ws[i]; if (c.measureText(tt).width > w && line) { c.fillText(n === max - 1 ? shClip(c, line + " " + ws.slice(i).join(" "), w) : line, x, y + n * lh); n++; line = ws[i]; if (n >= max) return; } else line = tt; } if (line && n < max) c.fillText(line, x, y + n * lh); }
function shTrophy(c, x, y, s) {
  c.save(); c.translate(x - 50 * s, y - 10 * s); c.scale(s, s);
  const g = c.createLinearGradient(0, 0, 100, 120); g.addColorStop(0, "#fff3b0"); g.addColorStop(.35, "#f7c948"); g.addColorStop(.7, "#c8901a"); g.addColorStop(1, "#8a6410");
  c.shadowColor = "rgba(0,0,0,.45)"; c.shadowBlur = 24; c.shadowOffsetY = 10;
  c.fillStyle = g; c.strokeStyle = g; c.lineWidth = 7;
  c.beginPath(); c.moveTo(24, 8); c.lineTo(76, 8); c.lineTo(76, 36); c.bezierCurveTo(76, 58, 64, 70, 50, 72); c.bezierCurveTo(36, 70, 24, 58, 24, 36); c.closePath(); c.fill();
  c.shadowBlur = 0; c.shadowOffsetY = 0;
  c.beginPath(); c.moveTo(24, 16); c.lineTo(12, 16); c.bezierCurveTo(10, 34, 18, 44, 28, 46); c.stroke();
  c.beginPath(); c.moveTo(76, 16); c.lineTo(88, 16); c.bezierCurveTo(90, 34, 82, 44, 72, 46); c.stroke();
  c.beginPath(); c.moveTo(45, 72); c.lineTo(55, 72); c.lineTo(57, 92); c.lineTo(43, 92); c.closePath(); c.fill();
  shRR(c, 32, 91, 36, 8, 2); c.fill(); shRR(c, 26, 99, 48, 17, 3); c.fill();
  c.strokeStyle = "rgba(255,255,255,.55)"; c.lineWidth = 3; c.lineCap = "round"; c.beginPath(); c.moveTo(32, 14); c.bezierCurveTo(32, 40, 38, 56, 46, 64); c.stroke();
  c.restore();
}
/* ==== /SHOW ==== */

/* ==== TUTO START ==== */
const TUTO_CFG = {"key": "tuto1_jc", "name": "Jogo Comprado", "anchor": "[data-a=\"rules\"]", "small": ".icb", "steps": [{"i": "🕵️", "t": "Tem vendido no time", "d": "Todo mundo defende o mesmo clube, mas alguns foram <b>comprados pela máfia das apostas</b>. De 4 a 16 jogadores."}, {"i": "📋", "t": "O técnico escala", "d": "A cada jogo, o técnico escolhe os titulares. O elenco vota para aprovar ou vetar a escalação."}, {"i": "🤫", "t": "Jogar ou entregar", "d": "Cada titular escolhe em segredo: jogar pra ganhar ou entregar. Só os vendidos podem entregar, e <b>uma entrega basta para perder</b>."}, {"i": "🗣️", "t": "Reunião no vestiário", "d": "Depois do jogo, a galera discute quem está suspeito. O lance suspeito mostra só o setor, nunca o nome."}, {"i": "🏆", "t": "Quem leva?", "d": "Ficha limpa ganha se vencer a maioria dos jogos. Os vendidos ganham se o time perder."}]};
// dicas da primeira partida: aparece a primeira que ainda não foi vista e cuja condição vale agora
const TUTO_TIPS = [
  { k: "role", w: S => S.phase === "game" && S.g.step === "role", t: "Este é o seu <b>papel secreto</b>. Não mostre a tela para ninguém. Se você foi comprado, o seu time é a máfia." },
  { k: "pick", w: S => S.phase === "game" && S.g.step === "pick", t: "O técnico escala os titulares. Repare <b>quem ele escolhe e quem reclama</b>: isso é pista." },
  { k: "vote", w: S => S.phase === "game" && S.g.step === "vote", t: "Aprove ou vete a escalação. O voto fica à mostra. Cinco vetos seguidos dão vitória para a máfia." },
  { k: "play", w: S => S.phase === "game" && S.g.step === "play", t: "Só os titulares decidem agora, em segredo. <b>Uma única entrega</b> já derruba o time. Quem é ficha limpa sempre joga para ganhar." },
  { k: "meet", w: S => S.phase === "game" && S.g.step === "meeting", t: "Hora de discutir: quem estava em campo quando o time perdeu? Cruze com as escalações anteriores." },
  { k: "news", w: S => S.phase === "game" && S.g.step === "news", t: "Sugira <b>duas pessoas</b> para o jornal investigar. Depois desconfie: os vendidos podem plantar até 2 manchetes falsas." }
];
/* ==== TUTORIAL RÁPIDO (abre pelo botão "Tutorial") ==== */
(function () {
  const C = TUTO_CFG; let i = 0, el = null;
  const LS = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };
  const e2 = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  function draw() {
    const st = C.steps[i], last = i === C.steps.length - 1;
    el.innerHTML = `<div class="tuto-card" role="dialog" aria-label="Tutorial">
      <button class="tuto-x" data-tu="close" aria-label="Fechar">✕</button>
      <div class="tuto-top"><span class="tuto-kick">${e2(C.name)} · tutorial rápido</span><span class="tuto-n">${i + 1}/${C.steps.length}</span></div>
      <div class="tuto-ic"><span>${st.i}</span></div>
      <h3 class="tuto-h">${e2(st.t)}</h3>
      <p class="tuto-p">${st.d}</p>
      <div class="tuto-dots">${C.steps.map((_, k) => `<i class="${k === i ? "on" : k < i ? "done" : ""}" data-tu="go" data-k="${k}"></i>`).join("")}</div>
      <div class="tuto-bt">${i ? `<button class="tuto-b ghost" data-tu="prev">Voltar</button>` : `<button class="tuto-b ghost" data-tu="close">Pular</button>`}<button class="tuto-b main" data-tu="${last ? "close" : "next"}">${last ? "Bora jogar!" : "Próximo"}</button></div>
    </div>`;
    el.querySelector(".tuto-card").classList.add("in");
  }
  function open() { i = 0; if (!el) { el = document.createElement("div"); el.className = "tuto-bg"; document.body.appendChild(el); } el.style.display = "grid"; draw(); }
  function close() { if (el) el.style.display = "none"; LS.set(C.key, "1"); }
  window.openTuto = open;
  document.addEventListener("click", ev => {
    const t = ev.target.closest && ev.target.closest("[data-tu]");
    if (t) { ev.preventDefault(); ev.stopPropagation(); const a = t.dataset.tu;
      if (a === "tipok" || a === "tipoff") { if (a === "tipoff") LS.set(C.key + "_fim", "1"); else done(cur); cur = null; const b = t.closest(".tipbar"); if (b) b.remove(); return; } if (a === "open") return open(); if (a === "close") return close(); if (a === "next") i = Math.min(C.steps.length - 1, i + 1); if (a === "prev") i = Math.max(0, i - 1); if (a === "go") i = +t.dataset.k; return draw(); }
    if (el && el.style.display !== "none" && ev.target === el) close();
  }, true);
  document.addEventListener("keydown", ev => { if (!el || el.style.display === "none") return; if (ev.key === "Escape") close(); if (ev.key === "ArrowRight" && i < C.steps.length - 1) { i++; draw(); } if (ev.key === "ArrowLeft" && i) { i--; draw(); } });
  // botão "Tutorial" ao lado do botão de regras
  const mark = () => { document.querySelectorAll(C.anchor).forEach(b => { if (b.dataset.tuok) return; b.dataset.tuok = "1"; const n = document.createElement("button"); n.className = b.className + " tuto-open"; n.dataset.tu = "open"; n.type = "button"; n.title = "Tutorial rápido"; n.innerHTML = C.small && b.matches(C.small) ? "🎓" : "🎓 Tutorial"; b.insertAdjacentElement("afterend", n); }); };
  new MutationObserver(mark).observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener("load", mark); // o tutorial só abre pelo botão; quem está começando recebe dicas durante a primeira partida
  if (LS.get(C.key) && !LS.get(C.key + "_v2")) LS.set(C.key + "_fim", "1"); // já conhecia o jogo antes das dicas existirem
  LS.set(C.key + "_v2", "1");
  let cur = null, curAt = 0; const seen = () => { try { return JSON.parse(LS.get(C.key + "_d") || "[]"); } catch (e) { return []; } }, done = k => { const s = seen(); if (k && !s.includes(k)) LS.set(C.key + "_d", JSON.stringify(s.concat(k))); };
  window.tipBar = () => {
    if (LS.get(C.key + "_fim") || typeof S === "undefined" || !S || /[?&]embed/.test(location.search)) return "";
    if (/^(final|done|dmend)$/.test(S.phase)) { if (seen().length) LS.set(C.key + "_fim", "1"); return ""; } // acabou a primeira partida
    const sn = seen(), t = TUTO_TIPS.find(x => { try { return !sn.includes(x.k) && x.w(S, MYPID); } catch (e) { return false; } });
    if (cur && (!t || t.k !== cur) && Date.now() - curAt > 4000) done(cur);
    if (!t) { cur = null; return ""; }
    if (t.k !== cur) { cur = t.k; curAt = Date.now(); }
    return `<aside class="tipbar" aria-label="Dica da primeira partida"><span class="tipi">💡</span><p>${t.t}</p><button data-tu="tipok" type="button">Entendi</button><button data-tu="tipoff" type="button" class="off">Sem dicas</button></aside>`;
  };
})();
/* ==== TUTO END ==== */

/* ==== TV START ==== */
function TV_WATCH() {
  if (!S || S.phase !== "final" || !S.win) return null;
  const W = S.win, vend = W.rank.filter(r => r.role === "vendido").map(r => S.players.find(p => p.pid === r.pid)).filter(Boolean);
  return { key: "fin" + (S.code || "") + (W.t || ""), kick: "Fim do campeonato · os vendidos eram...", title: W.side === "vendidos" ? "A máfia venceu" : "O time venceu", sub: W.reason, tone: W.side === "vendidos" ? "bad" : "", color: W.side === "vendidos" ? "#ff4a3d" : "#2fd47e", items: vend.map(p => ({ n: p.name, s: "vendido", c: p.color })), confetti: 120, mom: itens => W.side === "vendidos" ? (momento({ k: "mafia", kick: "Fim do campeonato", t: "A máfia venceu", s: esc(W.reason), itens }), true) : momTitulo({ kick: "Campeão da temporada", itens }) };
}
/* ==== REVELAÇÃO ESTILO TV: tela escura, suspense 3-2-1 e o resultado entrando grande ==== */
(function () {
  let el = null, shown = {}, busy = false, tmo = [];
  try { shown = JSON.parse(sessionStorage.getItem("tv_seen") || "{}"); } catch (e) { }
  const e2 = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const clear = () => { tmo.forEach(clearTimeout); tmo = []; };
  function close() { clear(); if (el) { el.classList.add("out"); const x = el; setTimeout(() => x.remove(), 350); el = null; } busy = false; }
  function show(D) {
    busy = true; clear(); if (el) el.remove();
    el = document.createElement("div"); el.className = "tvr " + (D.tone || ""); el.style.setProperty("--tc", D.color || "#f7c948");
    const items = (D.items || []).map((it, k) => `<div class="tvi" style="--ic:${it.c || "#fff"};--d:${k}"><span class="tvi-in"><i></i><b>${e2(it.n)}</b>${it.s ? `<small>${e2(it.s)}</small>` : ""}</span></div>`).join("");
    el.innerHTML = `<div class="tv-spot"></div><div class="tv-bars"><i></i><i></i></div><div class="tv-box"><span class="tv-kick">${e2(D.kick || "")}</span><div class="tv-count"><span>3</span></div><h2 class="tv-title">${e2(D.title)}</h2>${D.sub ? `<p class="tv-sub">${e2(D.sub)}</p>` : ""}${items ? `<div class="tv-items">${items}</div>` : ""}<button class="tv-x" type="button">toque para fechar</button></div>`;
    document.body.appendChild(el);
    el.addEventListener("click", close);
    const cnt = el.querySelector(".tv-count span"), noCount = D.count === false;
    const go = () => { if (D.mom && D.mom(D.items)) return close(); /* a cena grande entra no lugar do resultado */ el && el.classList.add("show"); try { if (typeof SFX !== "undefined") { if (D.tone === "bad" && SFX.bad) SFX.bad(); else if (SFX.win) SFX.win(); } } catch (e) { } if (typeof confetti === "function" && D.confetti) try { confetti(D.confetti); } catch (e) { } };
    if (noCount) go(); else { [3, 2, 1].forEach((n, k) => tmo.push(setTimeout(() => { if (!el) return; cnt.textContent = n; cnt.parentNode.classList.remove("pop"); void cnt.offsetWidth; cnt.parentNode.classList.add("pop"); try { if (typeof SFX !== "undefined" && SFX.tick) SFX.tick(); } catch (e) { } }, k * 650))); tmo.push(setTimeout(go, 1950)); }
    tmo.push(setTimeout(close, (noCount ? 0 : 1950) + 3800 + (D.items || []).length * 650));
  }
  window.tvShow = show;
  setInterval(() => { if (busy || MOM.el || typeof TV_WATCH !== "function") return; let D = null; try { D = TV_WATCH(); } catch (e) { D = null; } if (!D || !D.key || shown[D.key]) return; shown[D.key] = 1; try { sessionStorage.setItem("tv_seen", JSON.stringify(shown)); } catch (e) { } show(D); }, 500);
})();
/* ==== TV END ==== */
/* EMO START · troca emojis por ícones desenhados (mesmo traço dos ícones do jogo); bandeiras viram imagem */
(function () {
  const P = {"🏆": "<path d=\"M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2\" /> <path d=\"M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2\" /> <path d=\"M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3\" /> <path d=\"M4 22h16\" /> <path d=\"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z\" /> <path d=\"M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3\" />", "✓": "<path d=\"M20 6 9 17l-5-5\" />", "⚽": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7.6l3.5 2.5-1.3 4.1H9.8l-1.3-4.1z\"/><path d=\"M12 7.6V3.2M15.5 10.1l4.2-1.4M14.2 14.2l2.6 3.6M9.8 14.2l-2.6 3.6M8.5 10.1L4.3 8.7\"/>", "👑": "<path d=\"M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z\" /> <path d=\"M5 21h14\" />", "✕": "<path d=\"M18 6 6 18\" /> <path d=\"m6 6 12 12\" />", "🔁": "<path d=\"m17 2 4 4-4 4\" /> <path d=\"M3 11v-1a4 4 0 0 1 4-4h14\" /> <path d=\"m7 22-4-4 4-4\" /> <path d=\"M21 13v1a4 4 0 0 1-4 4H3\" />", "⚡": "<path d=\"M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z\" />", "💰": "<path d=\"M13.744 17.736a6 6 0 1 1-7.48-7.48\" /> <path d=\"M15 6h1v4\" /> <path d=\"m6.134 14.768.866-.5 2 3.464\" /> <circle cx=\"16\" cy=\"8\" r=\"6\" />", "⭐": "<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z\" />", "🎓": "<path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\" /> <path d=\"M22 10v6\" /> <path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\" />", "🎲": "<rect width=\"12\" height=\"12\" x=\"2\" y=\"10\" rx=\"2\" ry=\"2\" /> <path d=\"m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6\" /> <path d=\"M6 18h.01\" /> <path d=\"M10 14h.01\" /> <path d=\"M15 6h.01\" /> <path d=\"M18 9h.01\" />", "★": "<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z\" />", "🔒": "<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\" /> <path d=\"M7 11V7a5 5 0 0 1 10 0v4\" />", "🧤": "<path d=\"M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2\" /> <path d=\"M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2\" /> <path d=\"M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8\" /> <path d=\"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15\" />", "🩹": "<path d=\"M10 10.01h.01\" /> <path d=\"M10 14.01h.01\" /> <path d=\"M14 10.01h.01\" /> <path d=\"M14 14.01h.01\" /> <path d=\"M18 6v12\" /> <path d=\"M6 6v12\" /> <rect x=\"2\" y=\"6\" width=\"20\" height=\"12\" rx=\"2\" />", "🤝": "<path d=\"m11 17 2 2a1 1 0 1 0 3-3\" /> <path d=\"m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4\" /> <path d=\"m21 3 1 11h-2\" /> <path d=\"M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3\" /> <path d=\"M3 4h8\" />", "🔥": "<path d=\"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4\" />", "🏟": "<path d=\"M2.5 10c3.2-3.4 15.8-3.4 19 0v7.5c-3.2 3.4-15.8 3.4-19 0z\"/><path d=\"M2.5 10c3.2 3.4 15.8 3.4 19 0M6 7.6V3.5M18 7.6V3.5M4.5 3.5h3M16.5 3.5h3M12 12.5v6\"/>", "❤": "<path d=\"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5\" />", "🔎": "<path d=\"m21 21-4.34-4.34\" /> <circle cx=\"11\" cy=\"11\" r=\"8\" />", "👀": "<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\" /> <circle cx=\"12\" cy=\"12\" r=\"3\" />", "📋": "<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\" /> <path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\" /> <path d=\"M12 11h4\" /> <path d=\"M12 16h4\" /> <path d=\"M8 11h.01\" /> <path d=\"M8 16h.01\" />", "🛡": "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" />", "🧊": "<path d=\"m10 20-1.25-2.5L6 18\" /> <path d=\"M10 4 8.75 6.5 6 6\" /> <path d=\"m14 20 1.25-2.5L18 18\" /> <path d=\"m14 4 1.25 2.5L18 6\" /> <path d=\"m17 21-3-6h-4\" /> <path d=\"m17 3-3 6 1.5 3\" /> <path d=\"M2 12h6.5L10 9\" /> <path d=\"m20 10-1.5 2 1.5 2\" /> <path d=\"M22 12h-6.5L14 15\" /> <path d=\"m4 10 1.5 2L4 14\" /> <path d=\"m7 21 3-6-1.5-3\" /> <path d=\"m7 3 3 6h4\" />", "💼": "<path d=\"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\" /> <rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\" />", "✍": "<path d=\"M13 21h8\" /> <path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\" />", "✗": "<path d=\"M18 6 6 18\" /> <path d=\"m6 6 12 12\" />", "👥": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /> <path d=\"M16 3.128a4 4 0 0 1 0 7.744\" /> <path d=\"M22 21v-2a4 4 0 0 0-3-3.87\" /> <circle cx=\"9\" cy=\"7\" r=\"4\" />", "⚔": "<path d=\"m13 19 6-6\" /> <path d=\"M14.5 17.5 3.586 6.586A2 2 0 0 1 3 5.172V3h2.172a2 2 0 0 1 1.414.586L17.5 14.5\" /> <path d=\"m14.828 6.172 2.586-2.586A2 2 0 0 1 18.828 3H21v2.172a2 2 0 0 1-.586 1.414l-2.586 2.586\" /> <path d=\"m16 16 4 4\" /> <path d=\"m19 21 2-2\" /> <path d=\"m5 14 4 4\" /> <path d=\"m5 21-2-2\" /> <path d=\"M7.5 16.5 4 20\" />", "🚀": "<path d=\"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5\" /> <path d=\"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09\" /> <path d=\"M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z\" /> <path d=\"M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05\" />", "🎢": "<path d=\"M14.828 14.828 21 21\" /> <path d=\"M21 16v5h-5\" /> <path d=\"m21 3-9 9-4-4-6 6\" /> <path d=\"M21 8V3h-5\" />", "📣": "<path d=\"M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z\" /> <path d=\"M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14\" /> <path d=\"M8 6v8\" />", "🥅": "<path d=\"M12 13V2l8 4-8 4\" /> <path d=\"M20.561 10.222a9 9 0 1 1-12.55-5.29\" /> <path d=\"M8.002 9.997a5 5 0 1 0 8.9 2.02\" />", "🌱": "<path d=\"M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3\" /> <path d=\"M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4\" /> <path d=\"M5 21h14\" />", "🌍": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\" /> <path d=\"M2 12h20\" />", "🏖": "<path d=\"M13 8c0-2.76-2.46-5-5.5-5S2 5.24 2 8h2l1-1 1 1h4\" /> <path d=\"M13 7.14A5.82 5.82 0 0 1 16.5 6c3.04 0 5.5 2.24 5.5 5h-3l-1-1-1 1h-3\" /> <path d=\"M5.89 9.71c-2.15 2.15-2.3 5.47-.35 7.43l4.24-4.25.7-.7.71-.71 2.12-2.12c-1.95-1.96-5.27-1.8-7.42.35\" /> <path d=\"M11 15.5c.5 2.5-.17 4.5-1 6.5h4c2-5.5-.5-12-1-14\" />", "🏅": "<path d=\"M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15\" /> <path d=\"M11 12 5.12 2.2\" /> <path d=\"m13 12 5.88-9.8\" /> <path d=\"M8 7h8\" /> <circle cx=\"12\" cy=\"17\" r=\"5\" /> <path d=\"M12 18v-2h-.5\" />", "🎯": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <circle cx=\"12\" cy=\"12\" r=\"6\" /> <circle cx=\"12\" cy=\"12\" r=\"2\" />", "🔀": "<path d=\"m18 14 4 4-4 4\" /> <path d=\"m18 2 4 4-4 4\" /> <path d=\"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22\" /> <path d=\"M2 6h1.972a4 4 0 0 1 3.6 2.2\" /> <path d=\"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45\" />", "🔗": "<path d=\"m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13\" /> <path d=\"m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11\" /> <path d=\"m9 15 6-6\" />", "😂": "<path d=\"M15 10V9\" /> <path d=\"M7.084 14.302a5.12 5.12 0 0 0 9.833 0 .24.24 0 0 0-.235-.302H7.32a.24.24 0 0 0-.235.302\" /> <path d=\"M9 10V9\" /> <circle cx=\"12\" cy=\"12\" r=\"10\" />", "💬": "<path d=\"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719\" />", "🔨": "<path d=\"m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9\" /> <path d=\"m18 15 4-4\" /> <path d=\"m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5\" />", "🐍": "<path d=\"m19 12-1.5 3\" /> <path d=\"M19.63 18.81 22 20\" /> <path d=\"M6.47 8.23a1.68 1.68 0 0 1 2.44 1.93l-.64 2.08a6.76 6.76 0 0 0 10.16 7.67l.42-.27a1 1 0 1 0-2.73-4.21l-.42.27a1.76 1.76 0 0 1-2.63-1.99l.64-2.08A6.66 6.66 0 0 0 3.94 3.9l-.7.4a1 1 0 1 0 2.55 4.34z\" />", "📸": "<path d=\"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z\" /> <circle cx=\"12\" cy=\"13\" r=\"3\" />", "🎙": "<path d=\"M12 19v3\" /> <path d=\"M19 10v2a7 7 0 0 1-14 0v-2\" /> <rect x=\"9\" y=\"2\" width=\"6\" height=\"13\" rx=\"3\" />", "🕵": "<path d=\"M18 11c-1.5 0-2.5.5-3 2\" /> <path d=\"M4 6a2 2 0 0 0-2 2v4a5 5 0 0 0 5 5 8 8 0 0 1 5 2 8 8 0 0 1 5-2 5 5 0 0 0 5-5V8a2 2 0 0 0-2-2h-3a8 8 0 0 0-5 2 8 8 0 0 0-5-2z\" /> <path d=\"M6 11c1.5 0 2.5.5 3 2\" />", "✋": "<path d=\"M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2\" /> <path d=\"M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2\" /> <path d=\"M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8\" /> <path d=\"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15\" />", "🎥": "<path d=\"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5\" /> <rect x=\"2\" y=\"6\" width=\"14\" height=\"12\" rx=\"2\" />", "🎉": "<path d=\"M10 2.015a3 3 0 0 1 .836 3.216\" /> <path d=\"M14.53 8.849c0-.798.37-1.596 1.755-1.596 1.126 0 1.855-.515 1.855-1.684C18.153 2.948 20.6 2 22 2\" /> <path d=\"M15 2h.01\" /> <path d=\"M21 16h.01\" /> <path d=\"M22 11.764a3 3 0 0 0-4.246.247\" /> <path d=\"M22 7h.01\" /> <path d=\"M3.828 15.828 8.13 20.13\" /> <path d=\"m5.46 11.462 7.001 7\" /> <path d=\"M6 3h.01\" /> <path d=\"M6.591 8.465a1 1 0 0 1 1.585-.249l7.595 7.454a1 1 0 0 1-.341 1.646l-12.134 4.68A1 1 0 0 1 2 20.713L6.54 8.579z\" />", "💡": "<path d=\"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5\" /> <path d=\"M9 18h6\" /> <path d=\"M10 22h4\" />", "😱": "<path d=\"M15 10V9\" /> <path d=\"M9 10V9\" /> <path d=\"M9 16a5 5 0 0 1 6 0\" /> <circle cx=\"12\" cy=\"12\" r=\"10\" />", "📊": "<path d=\"M3 3v16a2 2 0 0 0 2 2h16\" /> <path d=\"M18 17V9\" /> <path d=\"M13 17V5\" /> <path d=\"M8 17v-3\" />", "👔": "<path d=\"M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23\" />", "✈": "<path d=\"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2\" />", "🌎": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\" /> <path d=\"M2 12h20\" />", "🎬": "<path d=\"m12.296 3.464 3.02 3.956\" /> <path d=\"M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z\" /> <path d=\"M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" /> <path d=\"m6.18 5.276 3.1 3.899\" />", "🔇": "<path d=\"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z\" /> <path d=\"m16.5 14.5 5-5\" /> <path d=\"m16.5 9.5 5 5\" />", "🔊": "<path d=\"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z\" /> <path d=\"M16 9a5 5 0 0 1 0 6\" /> <path d=\"M19.364 18.364a9 9 0 0 0 0-12.728\" />", "👏": "<path d=\"M11 14h2a2 2 0 0 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16\" /> <path d=\"m14.45 13.39 5.05-4.694C20.196 8 21 6.85 21 5.75a2.75 2.75 0 0 0-4.797-1.837.276.276 0 0 1-.406 0A2.75 2.75 0 0 0 11 5.75c0 1.2.802 2.248 1.5 2.946L16 11.95\" /> <path d=\"m2 15 6 6\" /> <path d=\"m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a1 1 0 0 0-2.75-2.91\" />", "☁": "<path d=\"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9\" />", "⚙": "<path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\" /> <circle cx=\"12\" cy=\"12\" r=\"3\" />", "⏳": "<path d=\"M5 22h14\" /> <path d=\"M5 2h14\" /> <path d=\"M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22\" /> <path d=\"M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2\" />", "🤫": "<path d=\"M6 18.5a3.5 3.5 0 1 0 7 0c0-1.57.92-2.52 2.04-3.46\" /> <path d=\"M6 8.5c0-.75.13-1.47.36-2.14\" /> <path d=\"M8.8 3.15A6.5 6.5 0 0 1 19 8.5c0 1.63-.44 2.81-1.09 3.76\" /> <path d=\"M12.5 6A2.5 2.5 0 0 1 15 8.5M10 13a2 2 0 0 0 1.82-1.18\" /> <line x1=\"2\" x2=\"22\" y1=\"2\" y2=\"22\" />", "⏱": "<line x1=\"10\" x2=\"14\" y1=\"2\" y2=\"2\" /> <line x1=\"12\" x2=\"15\" y1=\"14\" y2=\"11\" /> <circle cx=\"12\" cy=\"14\" r=\"8\" />", "😤": "<path d=\"M15 12v-1.584\" /> <path d=\"M17 10a5 5 0 0 0-3 1\" /> <path d=\"M7 10a5 5 0 0 1 3 1\" /> <path d=\"M9 12v-1.584\" /> <path d=\"M9 17a5 5 0 0 1 6.001 0\" /> <circle cx=\"12\" cy=\"12\" r=\"10\" />", "✨": "<path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\" /> <path d=\"M20 2v4\" /> <path d=\"M22 4h-4\" /> <circle cx=\"4\" cy=\"20\" r=\"2\" />", "🏁": "<path d=\"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528\" />", "🗺": "<path d=\"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z\" /> <path d=\"M15 5.764v15\" /> <path d=\"M9 3.236v15\" />", "🏠": "<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\" /> <path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" />", "⏩": "<path d=\"M12 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 12 18z\" /> <path d=\"M2 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 2 18z\" />", "📚": "<path d=\"m16 6 4 14\" /> <path d=\"M12 6v14\" /> <path d=\"M8 8v12\" /> <path d=\"M4 4v16\" />", "🐪": "<path d=\"M3.5 21 14 3\" /> <path d=\"M20.5 21 10 3\" /> <path d=\"M15.5 21 12 15l-3.5 6\" /> <path d=\"M2 21h20\" />", "👟": "<path d=\"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0\" /> <path d=\"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0\" /> <path d=\"M16 17h4\" /> <path d=\"M4 13h4\" />", "🎴": "<path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\" /> <path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\" /> <path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\" />", "❓": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5\" /> <path d=\"M12 17h.01\" />", "➜": "<path d=\"M5 12h14\" /> <path d=\"m12 5 7 7-7 7\" />", "🚨": "<path d=\"M7 18v-6a5 5 0 1 1 10 0v6\" /> <path d=\"M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z\" /> <path d=\"M21 12h1\" /> <path d=\"M18.5 4.5 18 5\" /> <path d=\"M2 12h1\" /> <path d=\"M12 2v1\" /> <path d=\"m4.929 4.929.707.707\" /> <path d=\"M12 12v6\" />", "🥷": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /> <circle cx=\"9\" cy=\"7\" r=\"4\" /> <line x1=\"17\" x2=\"22\" y1=\"8\" y2=\"13\" /> <line x1=\"22\" x2=\"17\" y1=\"8\" y2=\"13\" />", "☰": "<path d=\"M4 5h16\" /> <path d=\"M4 12h16\" /> <path d=\"M4 19h16\" />", "🚫": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M4.929 4.929 19.07 19.071\" />", "📲": "<rect x=\"6\" y=\"2\" width=\"12\" height=\"20\" rx=\"2\" ry=\"2\" /> <path d=\"M12 18h.01\" />", "🚑": "<path d=\"M10 10H6\" /> <path d=\"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2\" /> <path d=\"M19 18h2a1 1 0 0 0 1-1v-3.28a1 1 0 0 0-.684-.948l-1.923-.641a1 1 0 0 1-.578-.502l-1.539-3.076A1 1 0 0 0 16.382 8H14\" /> <path d=\"M8 8v4\" /> <path d=\"M9 18h6\" /> <circle cx=\"17\" cy=\"18\" r=\"2\" /> <circle cx=\"7\" cy=\"18\" r=\"2\" />", "📷": "<path d=\"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z\" /> <circle cx=\"12\" cy=\"13\" r=\"3\" />", "🔔": "<path d=\"M10.268 21a2 2 0 0 0 3.464 0\" /> <path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\" />", "💸": "<rect width=\"20\" height=\"12\" x=\"2\" y=\"6\" rx=\"2\" /> <circle cx=\"12\" cy=\"12\" r=\"2\" /> <path d=\"M6 12h.01M18 12h.01\" />", "📖": "<path d=\"M12 5v16\" /> <path d=\"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z\" />", "😡": "<path d=\"M15 12v-1.584\" /> <path d=\"M17 10a5 5 0 0 0-3 1\" /> <path d=\"M7 10a5 5 0 0 1 3 1\" /> <path d=\"M9 12v-1.584\" /> <path d=\"M9 17a5 5 0 0 1 6.001 0\" /> <circle cx=\"12\" cy=\"12\" r=\"10\" />", "✖": "<path d=\"M18 6 6 18\" /> <path d=\"m6 6 12 12\" />", "🦶": "<path d=\"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0\" /> <path d=\"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0\" /> <path d=\"M16 17h4\" /> <path d=\"M4 13h4\" />", "🧱": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" /> <path d=\"M12 9v6\" /> <path d=\"M16 15v6\" /> <path d=\"M16 3v6\" /> <path d=\"M3 15h18\" /> <path d=\"M3 9h18\" /> <path d=\"M8 15v6\" /> <path d=\"M8 3v6\" />", "📈": "<path d=\"M16 7h6v6\" /> <path d=\"m22 7-8.5 8.5-5-5L2 17\" />", "🛒": "<path d=\"m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18\" /> <path d=\"M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25\" /> <circle cx=\"18\" cy=\"20\" r=\"2\" /> <circle cx=\"8\" cy=\"20\" r=\"2\" />", "🏋": "<path d=\"M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z\" /> <path d=\"m2.5 21.5 1.4-1.4\" /> <path d=\"m20.1 3.9 1.4-1.4\" /> <path d=\"M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z\" /> <path d=\"m9.6 14.4 4.8-4.8\" />", "💥": "<path d=\"M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z\" />", "🏰": "<path d=\"M10 5V3\" /> <path d=\"M14 5V3\" /> <path d=\"M15 21v-3a3 3 0 0 0-6 0v3\" /> <path d=\"M18 3v8\" /> <path d=\"M18 5H6\" /> <path d=\"M22 11H2\" /> <path d=\"M22 9v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9\" /> <path d=\"M6 3v8\" />", "💎": "<path d=\"M10.5 3 8 9l4 13 4-13-2.5-6\" /> <path d=\"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z\" /> <path d=\"M2 9h20\" />", "💞": "<path d=\"M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762\" />", "🏛": "<path d=\"M10 18v-7\" /> <path d=\"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z\" /> <path d=\"M14 18v-7\" /> <path d=\"M18 18v-7\" /> <path d=\"M3 22h18\" /> <path d=\"M6 18v-7\" />", "🩺": "<path d=\"M11 2v2\" /> <path d=\"M5 2v2\" /> <path d=\"M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1\" /> <path d=\"M8 15a6 6 0 0 0 12 0v-3\" /> <circle cx=\"20\" cy=\"10\" r=\"2\" />", "😬": "<path d=\"M15 10V9\" /> <path d=\"M8 16h8\" /> <path d=\"M9 10V9\" /> <circle cx=\"12\" cy=\"12\" r=\"10\" />", "🎡": "<circle cx=\"12\" cy=\"12\" r=\"2\" /> <path d=\"M12 2v4\" /> <path d=\"m6.8 15-3.5 2\" /> <path d=\"m20.7 7-3.5 2\" /> <path d=\"M6.8 9 3.3 7\" /> <path d=\"m20.7 17-3.5-2\" /> <path d=\"m9 22 3-8 3 8\" /> <path d=\"M8 22h8\" /> <path d=\"M18 18.7a9 9 0 1 0-12 0\" />", "🍀": "<path d=\"M16.17 7.83 2 22\" /> <path d=\"M4.02 12a2.827 2.827 0 1 1 3.81-4.17A2.827 2.827 0 1 1 12 4.02a2.827 2.827 0 1 1 4.17 3.81A2.827 2.827 0 1 1 19.98 12a2.827 2.827 0 1 1-3.81 4.17A2.827 2.827 0 1 1 12 19.98a2.827 2.827 0 1 1-4.17-3.81A1 1 0 1 1 4 12\" /> <path d=\"m7.83 7.83 8.34 8.34\" />", "📱": "<rect x=\"6\" y=\"2\" width=\"12\" height=\"20\" rx=\"2\" ry=\"2\" /> <path d=\"M12 18h.01\" />", "🏗": "<rect x=\"2\" y=\"6\" width=\"20\" height=\"8\" rx=\"1\" /> <path d=\"M17 14v7\" /> <path d=\"M7 14v7\" /> <path d=\"M17 3v3\" /> <path d=\"M7 3v3\" /> <path d=\"M10 14 2.3 6.3\" /> <path d=\"m14 6 7.7 7.7\" /> <path d=\"m8 6 8 8\" />", "❌": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"m15 9-6 6\" /> <path d=\"m9 9 6 6\" />", "👍": "<path d=\"M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88\" /> <path d=\"M7 10v12\" />", "💔": "<path d=\"M12.409 5.824c-.702.792-1.15 1.496-1.415 2.166l2.153 2.156a.5.5 0 0 1 0 .707l-2.293 2.293a.5.5 0 0 0 0 .707L12 15\" /> <path d=\"M13.508 20.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5a5.5 5.5 0 0 1 9.591-3.677.6.6 0 0 0 .818.001A5.5 5.5 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5z\" />", "🎚": "<path d=\"M10 5H3\" /> <path d=\"M12 19H3\" /> <path d=\"M14 3v4\" /> <path d=\"M16 17v4\" /> <path d=\"M21 12h-9\" /> <path d=\"M21 19h-5\" /> <path d=\"M21 5h-7\" /> <path d=\"M8 10v4\" /> <path d=\"M8 12H3\" />", "🌐": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\" /> <path d=\"M2 12h20\" />", "👁": "<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\" /> <circle cx=\"12\" cy=\"12\" r=\"3\" />", "⏸": "<rect x=\"14\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\" /> <rect x=\"5\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\" />", "🤡": "<path d=\"M10 11h.01\" /> <path d=\"M14 6h.01\" /> <path d=\"M18 6h.01\" /> <path d=\"M6.5 13.1h.01\" /> <path d=\"M22 5c0 9-4 12-6 12s-6-3-6-12q0-3 6-3c6 0 6 1 6 3\" /> <path d=\"M17.4 9.9c-.8.8-2 .8-2.8 0\" /> <path d=\"M10.1 7.1C9 7.2 7.7 7.7 6 8.6c-3.5 2-4.7 3.9-3.7 5.6 4.5 7.8 9.5 8.4 11.2 7.4.9-.5 1.9-2.1 1.9-4.7\" /> <path d=\"M9.1 16.5c.3-1.1 1.4-1.7 2.4-1.4\" />", "😭": "<path d=\"M15 10V9\" /> <path d=\"M9 10V9\" /> <path d=\"M9 16a5 5 0 0 1 6 0\" /> <circle cx=\"12\" cy=\"12\" r=\"10\" />", "😀": "<path d=\"M15 10V9\" /> <path d=\"M16.472 15a6 6 0 0 1-8.943 0\" /> <path d=\"M9 10V9\" /> <circle cx=\"12\" cy=\"12\" r=\"10\" />", "📅": "<path d=\"M8 2v3\" /> <path d=\"M16 2v3\" /> <rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" /> <path d=\"M3 9h18\" />", "😄": "<path d=\"M15 10V9\" /> <path d=\"M16.472 15a6 6 0 0 1-8.943 0\" /> <path d=\"M9 10V9\" /> <circle cx=\"12\" cy=\"12\" r=\"10\" />", "🧠": "<path d=\"M12 18V5\" /> <path d=\"M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4\" /> <path d=\"M17.707 6.294A3 3 0 1 0 12 5a3 3 0 1 0-5.707 1.294\" /> <path d=\"M17.996 5.125a4 4 0 0 1 2.526 5.77\" /> <path d=\"M18 18a4 4 0 0 0 2-7.465\" /> <path d=\"M19.967 17.482a4 4 0 1 1-7.967.517 4 4 0 1 1-7.967-.517\" /> <path d=\"M6 18a4 4 0 0 1-2-7.465\" /> <path d=\"M6.004 5.125a4 4 0 0 0-2.526 5.77\" />", "🧩": "<path d=\"M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z\" />", "📶": "<path d=\"M2 20h.01\" /> <path d=\"M7 20v-4\" /> <path d=\"M12 20v-8\" /> <path d=\"M17 20V8\" /> <path d=\"M22 4v16\" />", "🔌": "<path d=\"M12 22v-5\" /> <path d=\"M15 8V2\" /> <path d=\"M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z\" /> <path d=\"M9 8V2\" />", "🪪": "<path d=\"M13 19a4 4 0 0 0-8 0\" /> <path d=\"M16 10h2\" /> <path d=\"M16 14h2\" /> <circle cx=\"9\" cy=\"12\" r=\"3\" /> <rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\"2\" />", "📩": "<path d=\"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7\" /> <rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\" />", "⛔": "<path d=\"m15 9-6 6\" /> <path d=\"M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z\" /> <path d=\"m9 9 6 6\" />", "💪": "<path d=\"M12.409 13.017A5 5 0 0 1 22 15c0 3.866-4 7-9 7-4.077 0-8.153-.82-10.371-2.462-.426-.316-.631-.832-.62-1.362C2.118 12.723 2.627 2 10 2a3 3 0 0 1 3 3 2 2 0 0 1-2 2c-1.105 0-1.64-.444-2-1\" /> <path d=\"M15 14a5 5 0 0 0-7.584 2\" /> <path d=\"M9.964 6.825C8.019 7.977 9.5 13 8 15\" />", "⚠": "<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\" /> <path d=\"M12 9v4\" /> <path d=\"M12 17h.01\" />", "🎽": "<path d=\"M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23\" />", "🌴": "<path d=\"M13 8c0-2.76-2.46-5-5.5-5S2 5.24 2 8h2l1-1 1 1h4\" /> <path d=\"M13 7.14A5.82 5.82 0 0 1 16.5 6c3.04 0 5.5 2.24 5.5 5h-3l-1-1-1 1h-3\" /> <path d=\"M5.89 9.71c-2.15 2.15-2.3 5.47-.35 7.43l4.24-4.25.7-.7.71-.71 2.12-2.12c-1.95-1.96-5.27-1.8-7.42.35\" /> <path d=\"M11 15.5c.5 2.5-.17 4.5-1 6.5h4c2-5.5-.5-12-1-14\" />", "💍": "<path d=\"M10.5 3 8 9l4 13 4-13-2.5-6\" /> <path d=\"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z\" /> <path d=\"M2 9h20\" />", "👶": "<path d=\"M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5\" /> <path d=\"M15 12h.01\" /> <path d=\"M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1\" /> <path d=\"M9 12h.01\" />", "⏪": "<path d=\"M12 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 12 18z\" /> <path d=\"M22 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 22 18z\" />", "🗿": "<path d=\"M9.895 2.553a1 1 0 0 0-1.777-.021l-.061.135-6 17A1 1 0 0 0 3 21h18a1 1 0 0 0 .942-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z\" />", "👨": "<path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\" /> <circle cx=\"12\" cy=\"7\" r=\"4\" />", "👩": "<path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\" /> <circle cx=\"12\" cy=\"7\" r=\"4\" />", "👧": "<path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\" /> <circle cx=\"12\" cy=\"7\" r=\"4\" />", "👦": "<path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\" /> <circle cx=\"12\" cy=\"7\" r=\"4\" />", "📄": "<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\" /> <path d=\"M14 2v5a1 1 0 0 0 1 1h5\" /> <path d=\"M10 9H8\" /> <path d=\"M16 13H8\" /> <path d=\"M16 17H8\" />", "😎": "<circle cx=\"6\" cy=\"15\" r=\"4\" /> <circle cx=\"18\" cy=\"15\" r=\"4\" /> <path d=\"M14 15a2 2 0 0 0-2-2 2 2 0 0 0-2 2\" /> <path d=\"M2.5 13 5 7c.7-1.3 1.4-2 3-2\" /> <path d=\"M21.5 13 19 7c-.7-1.3-1.5-2-3-2\" />", "🦊": "<path d=\"M13 16a3 3 0 0 1 2.24 5\" /> <path d=\"M18 12h.01\" /> <path d=\"M18 21h-8a4 4 0 0 1-4-4 7 7 0 0 1 7-7h.2L9.6 6.4a1 1 0 1 1 2.8-2.8L15.8 7h.2c3.3 0 6 2.7 6 6v1a2 2 0 0 1-2 2h-1a3 3 0 0 0-3 3\" /> <path d=\"M20 8.54V4a2 2 0 1 0-4 0v3\" /> <path d=\"M7.612 12.524a3 3 0 1 0-1.6 4.3\" />", "🐐": "<path d=\"M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15\" /> <path d=\"M11 12 5.12 2.2\" /> <path d=\"m13 12 5.88-9.8\" /> <path d=\"M8 7h8\" /> <circle cx=\"12\" cy=\"17\" r=\"5\" /> <path d=\"M12 18v-2h-.5\" />", "⚄": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\" /> <path d=\"M16 8h.01\" /> <path d=\"M8 8h.01\" /> <path d=\"M8 16h.01\" /> <path d=\"M16 16h.01\" /> <path d=\"M12 12h.01\" />", "⚂": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\" /> <path d=\"M16 8h.01\" /> <path d=\"M12 12h.01\" /> <path d=\"M8 16h.01\" />", "✅": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"m16 9-5.5 5.5L8 12\" />", "🎭": "<path d=\"M10 11h.01\" /> <path d=\"M14 6h.01\" /> <path d=\"M18 6h.01\" /> <path d=\"M6.5 13.1h.01\" /> <path d=\"M22 5c0 9-4 12-6 12s-6-3-6-12q0-3 6-3c6 0 6 1 6 3\" /> <path d=\"M17.4 9.9c-.8.8-2 .8-2.8 0\" /> <path d=\"M10.1 7.1C9 7.2 7.7 7.7 6 8.6c-3.5 2-4.7 3.9-3.7 5.6 4.5 7.8 9.5 8.4 11.2 7.4.9-.5 1.9-2.1 1.9-4.7\" /> <path d=\"M9.1 16.5c.3-1.1 1.4-1.7 2.4-1.4\" />", "🦅": "<path d=\"M16 7h.01\" /> <path d=\"M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20\" /> <path d=\"m20 7 2 .5-2 .5\" /> <path d=\"M10 18v3\" /> <path d=\"M14 17.75V21\" /> <path d=\"M7 18a6 6 0 0 0 3.84-10.61\" />", "🗣": "<path d=\"M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z\" /> <path d=\"M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14\" /> <path d=\"M8 6v8\" />", "🧴": "<path d=\"m12 19 8-3\" /> <path d=\"M14 6h-2\" /> <path d=\"M18 8.172V5a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3.172\" /> <path d=\"m20 11-8 3\" /> <path d=\"M20 20a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-9a3 3 0 0 1 3-3h2a3 3 0 0 1 3 3z\" /> <path d=\"M4 10h.01\" /> <path d=\"M4 2h.01\" /> <path d=\"M4 6h.01\" /> <path d=\"M8 4h.01\" /> <path d=\"M8 8h.01\" />", "🗳": "<path d=\"m9 12 2 2 4-4\" /> <path d=\"M5 7c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2v12H5z\" /> <path d=\"M22 19H2\" />", "💀": "<path d=\"m12.5 17-.5-1-.5 1z\" /> <path d=\"M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z\" /> <circle cx=\"15\" cy=\"12\" r=\"1\" /> <circle cx=\"9\" cy=\"12\" r=\"1\" />", "🔮": "<path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\" />", "🤞": "<path d=\"M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2\" /> <path d=\"M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2\" /> <path d=\"M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8\" /> <path d=\"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15\" />", "💤": "<path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\" />", "👂": "<path d=\"M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0\" /> <path d=\"M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4\" />", "🔢": "<line x1=\"4\" x2=\"20\" y1=\"9\" y2=\"9\" /> <line x1=\"4\" x2=\"20\" y1=\"15\" y2=\"15\" /> <line x1=\"10\" x2=\"8\" y1=\"3\" y2=\"21\" /> <line x1=\"16\" x2=\"14\" y1=\"3\" y2=\"21\" />", "🏀": "<path d=\"M11 7a16 16 20 0 1 10.98 4.362\" /> <path d=\"M12 12a13 13 0 0 1-8.66 5\" /> <path d=\"M16.83 13.634a16 16 0 0 1-9.267 7.328\" /> <path d=\"M20.66 17A13 13 0 0 0 12 12a13 13 0 0 1 0-10\" /> <path d=\"M8.17 15.366a16 16 0 0 1-1.713-11.69\" /> <circle cx=\"12\" cy=\"12\" r=\"10\" />", "🍔": "<path d=\"m2.37 11.223 8.372-6.777a2 2 0 0 1 2.516 0l8.371 6.777\" /> <path d=\"M21 15a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-5.25\" /> <path d=\"M3 15a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h9\" /> <path d=\"m6.67 15 6.13 4.6a2 2 0 0 0 2.8-.4l3.15-4.2\" /> <rect width=\"20\" height=\"4\" x=\"2\" y=\"11\" rx=\"1\" />", "🥤": "<path d=\"m6 8 1.75 12.28a2 2 0 0 0 2 1.72h4.54a2 2 0 0 0 2-1.72L18 8\" /> <path d=\"M5 8h14\" /> <path d=\"M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0\" /> <path d=\"m12 8 1-6h2\" />", "🧰": "<path d=\"M16 12v4\" /> <path d=\"M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2\" /> <path d=\"M17 6a2 2 0 0 1 1.414.586l3 3A2 2 0 0 1 22 11v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 .586-1.414l3-3A2 2 0 0 1 7 6z\" /> <path d=\"M2 14h20\" /> <path d=\"M8 12v4\" />", "🐾": "<circle cx=\"11\" cy=\"4\" r=\"2\" /> <circle cx=\"18\" cy=\"8\" r=\"2\" /> <circle cx=\"20\" cy=\"16\" r=\"2\" /> <path d=\"M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045q-.64-2.065-2.7-2.705A3.5 3.5 0 0 1 5.5 10Z\" />", "🎵": "<path d=\"M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19\" /> <circle cx=\"18\" cy=\"16\" r=\"3\" /> <circle cx=\"6\" cy=\"19\" r=\"3\" />", "🎮": "<line x1=\"6\" x2=\"10\" y1=\"11\" y2=\"11\" /> <line x1=\"8\" x2=\"8\" y1=\"9\" y2=\"13\" /> <line x1=\"15\" x2=\"15.01\" y1=\"12\" y2=\"12\" /> <line x1=\"18\" x2=\"18.01\" y1=\"10\" y2=\"10\" /> <path d=\"M17.32 5H6.68a4 4 0 0 0-3.978 3.59l-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258q-.01-.075-.017-.151A4 4 0 0 0 17.32 5\" />", "🚗": "<path d=\"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2\" /> <circle cx=\"7\" cy=\"17\" r=\"2\" /> <path d=\"M9 17h6\" /> <circle cx=\"17\" cy=\"17\" r=\"2\" />", "🛍": "<path d=\"M16 10a4 4 0 0 1-8 0\" /> <path d=\"M3.103 6.034h17.794\" /> <path d=\"M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z\" />", "🦸": "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" /> <path d=\"M6.376 18.91a6 6 0 0 1 11.249.003\" /> <circle cx=\"12\" cy=\"11\" r=\"4\" />", "🤔": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5\" /> <path d=\"M12 17h.01\" />", "🏳": "<path d=\"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528\" />", "📢": "<path d=\"M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z\" /> <path d=\"M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14\" /> <path d=\"M8 6v8\" />", "🐓": "<path d=\"M16 7h.01\" /> <path d=\"M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20\" /> <path d=\"m20 7 2 .5-2 .5\" /> <path d=\"M10 18v3\" /> <path d=\"M14 17.75V21\" /> <path d=\"M7 18a6 6 0 0 0 3.84-10.61\" />", "🏙": "<path d=\"M10 12h4\" /> <path d=\"M10 8h4\" /> <path d=\"M14 21v-3a2 2 0 0 0-4 0v3\" /> <path d=\"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2\" /> <path d=\"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16\" />", "📍": "<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\" /> <circle cx=\"12\" cy=\"10\" r=\"3\" />", "🪄": "<path d=\"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72\" /> <path d=\"m14 7 3 3\" /> <path d=\"M5 6v4\" /> <path d=\"M19 14v4\" /> <path d=\"M10 2v2\" /> <path d=\"M7 8H3\" /> <path d=\"M21 16h-4\" /> <path d=\"M11 3H9\" />", "🌙": "<path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\" />", "💛": "<path d=\"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5\" />", "🦁": "<path d=\"M12 5c.67 0 1.35.09 2 .26 1.78-2 5.03-2.84 6.42-2.26 1.4.58-.42 7-.42 7 .57 1.07 1 2.24 1 3.44C21 17.9 16.97 21 12 21s-9-3-9-7.56c0-1.25.5-2.4 1-3.44 0 0-1.89-6.42-.5-7s4.72.23 6.5 2.23A9 9 0 0 1 12 5\" /> <path d=\"M8 14v.5\" /> <path d=\"M16 14v.5\" /> <path d=\"M11.25 16.25h1.5L12 17z\" />", "🧍": "<path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\" /> <circle cx=\"12\" cy=\"7\" r=\"4\" />", "👆": "<path d=\"M22 14a8 8 0 0 1-8 8\" /> <path d=\"M18 11v-1a2 2 0 0 0-2-2 2 2 0 0 0-2 2\" /> <path d=\"M14 10V9a2 2 0 0 0-2-2 2 2 0 0 0-2 2v1\" /> <path d=\"M10 9.5V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v10\" /> <path d=\"M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15\" />", "🤐": "<path d=\"M12 19v3\" /> <path d=\"M15 9.34V5a3 3 0 0 0-5.68-1.33\" /> <path d=\"M16.95 16.95A7 7 0 0 1 5 12v-2\" /> <path d=\"M18.89 13.23A7 7 0 0 0 19 12v-2\" /> <path d=\"m2 2 20 20\" /> <path d=\"M9 9v3a3 3 0 0 0 5.12 2.12\" />", "👎": "<path d=\"M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88\" /> <path d=\"M17 14V2\" />", "🤷": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5\" /> <path d=\"M12 17h.01\" />", "🎟": "<path d=\"M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z\" /> <path d=\"M13 5v2\" /> <path d=\"M13 17v2\" /> <path d=\"M13 11v2\" />", "🟥": "<rect x=\"6\" y=\"3\" width=\"12\" height=\"18\" rx=\"2\" fill=\"#e23b3b\" stroke=\"#7a1414\"/>", "🟨": "<rect x=\"6\" y=\"3\" width=\"12\" height=\"18\" rx=\"2\" fill=\"#f2c230\" stroke=\"#8a6a00\"/>", "🟣": "<circle cx=\"12\" cy=\"12\" r=\"7\" fill=\"#8b5cf6\" stroke=\"#4c2a9e\"/>", "🥇": "<path d=\"M8 2l2.5 6M16 2l-2.5 6\" /><circle cx=\"12\" cy=\"14.5\" r=\"6.5\" fill=\"#e8b923\" stroke=\"currentColor\"/><path d=\"M12 11.5v6\" stroke=\"#fff\"/>", "🥈": "<path d=\"M8 2l2.5 6M16 2l-2.5 6\" /><circle cx=\"12\" cy=\"14.5\" r=\"6.5\" fill=\"#b8c0cc\" stroke=\"currentColor\"/><path d=\"M12 11.5v6\" stroke=\"#fff\"/>", "🥉": "<path d=\"M8 2l2.5 6M16 2l-2.5 6\" /><circle cx=\"12\" cy=\"14.5\" r=\"6.5\" fill=\"#c77b3f\" stroke=\"currentColor\"/><path d=\"M12 11.5v6\" stroke=\"#fff\"/>"}, CF = {"❤": "#e5484d", "💛": "#f2c230", "🔥": "#ff7a1a", "⭐": "#f2c230", "★": "#f2c230", "🏆": "#e8b923", "👑": "#e8b923", "💰": "#e8b923", "⚡": "#f5b800"};
  const RE = /(?:[\u{1F1E6}-\u{1F1FF}]{2})|[\u{1F300}-\u{1FAFF}\u2600-\u27BF\u2B50\u2B55\u231A-\u23FF\u2934\u2935](?:\uFE0F)?|[✓✕✗✖★➜]/gu;
  const SKIP = "input,textarea,select,option,script,style,title,text,[contenteditable],.msgs,.chatlist,.cmsg,.chatq,.noemo";
  const flagCode = s => [...s].map(c => String.fromCharCode(c.codePointAt(0) - 0x1F1E6 + 97)).join("");
  function iconFor(ch) {
    const e = ch.replace("\uFE0F", "");
    if (/^[\u{1F1E6}-\u{1F1FF}]{2}$/u.test(e)) { const img = document.createElement("img"); img.className = "emo-flag"; img.alt = ""; img.src = "https://flagcdn.com/w40/" + flagCode(e) + ".png"; img.onerror = () => img.replaceWith(document.createTextNode("")); return img; }
    const p = P[e]; if (!p) return null;
    const w = document.createElement("span"); w.className = "emo";
    w.innerHTML = `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${CF[e] ? ` style="color:${CF[e]}"` : ""}>${p}</svg>`;
    return w;
  }
  function fix(root) {
    if (!root || root.nodeType !== 1 && root.nodeType !== 3 || root.nodeType === 3 && !root.parentNode) return;
    const tw = document.createTreeWalker(root.nodeType === 3 ? root.parentNode : root, NodeFilter.SHOW_TEXT, { acceptNode: n => { RE.lastIndex = 0; if (!RE.test(n.nodeValue)) return NodeFilter.FILTER_REJECT; const el = n.parentElement; return !el || el.closest(SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; } });
    const list = []; while (tw.nextNode()) list.push(tw.currentNode);
    for (const n of list) {
      const s = n.nodeValue, frag = document.createDocumentFragment(); let last = 0, any = false; RE.lastIndex = 0; let m;
      while ((m = RE.exec(s))) { const ic = iconFor(m[0]); if (!ic) continue; any = true; if (m.index > last) frag.appendChild(document.createTextNode(s.slice(last, m.index))); frag.appendChild(ic); last = m.index + m[0].length; }
      if (!any) continue; if (last < s.length) frag.appendChild(document.createTextNode(s.slice(last))); n.parentNode && n.parentNode.replaceChild(frag, n);
    }
  }
  function start() {
    fix(document.body);
    new MutationObserver(ms => { for (const m of ms) { if (m.type === "characterData") fix(m.target); else m.addedNodes.forEach(fix); } }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
})();
/* EMO END */
