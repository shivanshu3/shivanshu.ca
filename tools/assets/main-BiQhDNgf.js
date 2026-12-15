(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={a:`Alfa`,b:`Bravo`,c:`Charlie`,d:`Delta`,e:`Echo`,f:`Foxtrot`,g:`Golf`,h:`Hotel`,i:`India`,j:`Juliett`,k:`Kilo`,l:`Lima`,m:`Mike`,n:`November`,o:`Oscar`,p:`Papa`,q:`Quebec`,r:`Romeo`,s:`Sierra`,t:`Tango`,u:`Uniform`,v:`Victor`,w:`Whiskey`,x:`X-ray`,y:`Yankee`,z:`Zulu`},t={0:`Zero`,1:`One`,2:`Two`,3:`Three`,4:`Four`,5:`Five`,6:`Six`,7:`Seven`,8:`Eight`,9:`Nine`," ":`Space`,"\n":`New line`,"	":`Tab`,".":`Dot`,",":`Comma`,"-":`Hyphen`,_:`Underscore`,"@":`At sign`,"/":`Slash`,"\\":`Backslash`,":":`Colon`,";":`Semicolon`,"!":`Exclamation mark`,"?":`Question mark`,"#":`Hash`,$:`Dollar sign`,"%":`Percent`,"&":`Ampersand`,"*":`Asterisk`,"+":`Plus`,"=":`Equals`,"(":`Open parenthesis`,")":`Close parenthesis`,"[":`Open bracket`,"]":`Close bracket`,"{":`Open brace`,"}":`Close brace`,"<":`Less than`,">":`Greater than`,"'":`Apostrophe`,'"':`Double quote`,"`":`Backtick`,"~":`Tilde`,"^":`Caret`,"|":`Vertical bar`};function n(e,t={}){let n=e.replace(/\r\n?/g,`
`).normalize(`NFC`);return t.caseSensitive?n:n.toLowerCase().normalize(`NFC`)}function r(r,i={}){return Array.from(n(r,i),n=>{let r=n.toLowerCase(),a=e[r],o=i.caseSensitive&&a?n===r?`Lowercase `:`Uppercase `:``;return{character:n,display:n===` `?`␣`:n===`
`?`↵`:n===`	`?`⇥`:n,word:a?`${o}${a}`:t[n]??`U+${n.codePointAt(0).toString(16).toUpperCase().padStart(4,`0`)}`,kind:a?`letter`:t[n]?`symbol`:`unmapped`}})}function i(e,t={}){let r=4294967295;for(let i of new TextEncoder().encode(n(e,t))){r^=i;for(let e=0;e<8;e++)r=r>>>1^(r&1?3988292384:0)}return String(((r^4294967295)>>>0)%1e3).padStart(3,`0`)}var a=`modulepreload`,o=function(e){return`/tools/`+e},s={},c=function(e){return e.pathname.endsWith(`.css`)},l=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},u=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),u=i?.nonce||i?.getAttribute(`nonce`);function d(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function f(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=d(t.map(t=>{t=o(t,n);let r=f(t),i=c(r);return l(s,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:a,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,u&&t.setAttribute(`nonce`,u),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},d=`
  <section class="intro">
    <p class="eyebrow">For the intended reader.</p>
    <h1>Encryptor<span class="title-dot">.</span></h1>
    <p class="lede">Lock your text with a password. Unlock it when you need it.<br> Everything happens in your browser.</p>
  </section>
  <section class="workspace" aria-label="Text encryption tool">
    <div class="encryptor-heading"><div class="mode-switch" role="group" aria-label="Operation"><button type="button" id="mode-encrypt" aria-pressed="true">Encrypt</button><button type="button" id="mode-decrypt" aria-pressed="false">Decrypt</button></div><button id="encryptor-clear" class="text-button" type="button">Clear all</button></div>
    <form id="encryptor-form" autocomplete="off">
      <div class="input-heading"><label for="encryptor-input" id="encryptor-input-label">Text to encrypt</label></div>
      <textarea id="encryptor-input" class="encryptor-input" rows="4" maxlength="1000000" placeholder="Your message…" autocomplete="off" autocapitalize="none" spellcheck="false" aria-describedby="encryptor-input-help"></textarea>
      <p class="field-help" id="encryptor-input-help">Case and spacing stay as you enter them. Up to 1 MB of text.</p>
      <div class="password-fields"><div><label for="encryptor-password">Password</label><input id="encryptor-password" type="password" autocomplete="off" autocapitalize="none" spellcheck="false" aria-describedby="password-help"></div><div id="confirm-field"><label for="encryptor-confirm">Confirm password</label><input id="encryptor-confirm" type="password" autocomplete="off" autocapitalize="none" spellcheck="false"></div></div>
      <div class="password-options"><p class="field-help" id="password-help">Use a long, unique password. It can’t be recovered if you lose it.</p><label class="show-password"><input id="show-password" type="checkbox">Show password</label></div>
      <div class="encryptor-submit"><button id="encryptor-submit" type="submit" class="primary-button">Encrypt text</button><p id="encryptor-progress" class="field-help" role="status"></p></div>
      <p id="encryptor-error" class="error-message" role="alert" hidden></p>
    </form>
    <section id="encryptor-result" aria-label="Result" hidden>
      <div class="result-heading"><label for="encryptor-output" id="encryptor-output-label">Encrypted text · Base64</label><button id="encryptor-copy" class="secondary-button" type="button">Copy result</button></div>
      <textarea id="encryptor-output" class="encryptor-output mono" rows="4" readonly spellcheck="false" aria-describedby="encryptor-result-note"></textarea>
      <p id="encryptor-result-note" class="field-help"></p>
      <p id="legacy-warning" class="legacy-note" hidden>This message came from the original Encryptor. That format can’t reliably detect a wrong password or changed text. Check the result before relying on it.</p>
    </section>
    <details class="explanation"><summary>About encryption & compatibility</summary><p>New messages use AES-256-GCM with password-based key derivation (PBKDF2-SHA256, 600,000 iterations). A fresh salt and nonce make each encryption different. The Base64 output includes everything needed to decrypt, except your password.</p><p>Decryption automatically recognizes messages from the original Encryptor. New messages can only be opened in this version. Share the password separately from the encrypted message.</p></details>
  </section>`;function f(e){let t=e=>document.getElementById(e),n=t(`encryptor-form`),r=t(`encryptor-input`),i=t(`encryptor-password`),a=t(`encryptor-confirm`),o=t(`show-password`),s=t(`encryptor-submit`),c=t(`encryptor-output`),l=t(`encryptor-error`),d=t(`encryptor-progress`),f=t(`encryptor-result`),p=t(`mode-encrypt`),m=t(`mode-decrypt`),h=`encrypt`,g=0,_=!1;function v(){g++,c.value=``,f.hidden=!0,l.hidden=!0,l.textContent=``}function y(e){_||e===h||(h=e,v(),a.value=``,p.setAttribute(`aria-pressed`,String(h===`encrypt`)),m.setAttribute(`aria-pressed`,String(h===`decrypt`)),t(`confirm-field`).hidden=h===`decrypt`,a.disabled=h===`decrypt`,t(`encryptor-input-label`).textContent=h===`encrypt`?`Text to encrypt`:`Text to decrypt`,r.placeholder=h===`encrypt`?`Your message…`:`Paste Base64 encrypted text…`,r.maxLength=h===`encrypt`?1e6:28e5,t(`encryptor-input-help`).textContent=h===`encrypt`?`Case and spacing stay as you enter them. Up to 1 MB of text.`:`Accepts messages from this Encryptor and the original tool.`,t(`password-help`).textContent=h===`encrypt`?`Use a long, unique password. It can’t be recovered if you lose it.`:`Use the original password, including any spaces. Leave blank if the old message had no password.`,s.textContent=h===`encrypt`?`Encrypt text`:`Decrypt text`,t(`encryptor-output-label`).textContent=h===`encrypt`?`Encrypted text · Base64`:`Decrypted text`,r.focus())}function b(){v(),r.value=``,i.value=``,a.value=``,o.checked=!1,i.type=a.type=`password`,_||(d.textContent=``)}p.addEventListener(`click`,()=>y(`encrypt`)),m.addEventListener(`click`,()=>y(`decrypt`));for(let e of[r,i,a])e.addEventListener(`input`,v);o.addEventListener(`change`,()=>{i.type=a.type=o.checked?`text`:`password`}),t(`encryptor-clear`).addEventListener(`click`,()=>{b(),r.focus()}),t(`encryptor-copy`).addEventListener(`click`,()=>{e(c.value)}),window.addEventListener(`pagehide`,b),n.addEventListener(`submit`,async e=>{if(e.preventDefault(),_)return;v();function o(e,t){l.textContent=e,l.hidden=!1,t?.focus()}if(!r.value){o(h===`encrypt`?`Enter some text to encrypt.`:`Paste the encrypted text first.`,r);return}if(h===`encrypt`&&!i.value){o(`Choose a password before encrypting.`,i);return}if(h===`encrypt`&&i.value!==a.value){o(`The passwords don’t match.`,a);return}let y=g;_=!0,s.disabled=p.disabled=m.disabled=!0,n.setAttribute(`aria-busy`,`true`),d.textContent=h===`encrypt`?`Encrypting…`:`Decrypting…`;try{let{encryptText:e,decryptText:n}=await u(async()=>{let{encryptText:e,decryptText:t}=await import(`./encryptor-CvFzVXIp.js`);return{encryptText:e,decryptText:t}},[]);if(y!==g)return;let a=h===`encrypt`?{text:await e(r.value,i.value),format:`modern`}:await n(r.value,i.value);if(y!==g)return;c.value=a.text,f.hidden=!1,t(`legacy-warning`).hidden=a.format!==`legacy`,t(`encryptor-result-note`).textContent=h===`encrypt`?`Copy the complete result. Keep your password somewhere safe; it isn’t included.`:a.format===`legacy`?`Original Encryptor format.`:`Decrypted successfully. The password and message integrity were verified.`,d.textContent=h===`encrypt`?`Encryption complete.`:`Decryption complete.`}catch(e){y===g&&(o(e instanceof Error?e.message:`Something went wrong. Please try again.`),d.textContent=``)}finally{_=!1,s.disabled=p.disabled=m.disabled=!1,n.removeAttribute(`aria-busy`),y!==g&&(d.textContent=``)}})}var p={uppercase:`ABCDEFGHIJKLMNOPQRSTUVWXYZ`,lowercase:`abcdefghijklmnopqrstuvwxyz`,digits:`0123456789`,special:`!@#$%&*_-+=?`};function m(e){if(!Number.isInteger(e.length)||e.length<1||e.length>128)throw Error(`Choose a whole-number length from 1 to 128.`);let t=Object.keys(p).filter(t=>e[t]).map(e=>p[e]);if(!t.length)throw Error(`Select at least one character group.`);if(e.length<t.length)throw Error(`Use at least ${t.length} characters to include every selected group.`);if(typeof globalThis.crypto?.getRandomValues!=`function`)throw Error(`Secure randomness is unavailable in this browser. Try a different browser.`);let n=t.join(``),r=new Uint32Array(1),i=2**32-2**32%n.length;for(;;){let a=``;for(;a.length<e.length;)globalThis.crypto.getRandomValues(r),r[0]<i&&(a+=n[r[0]%n.length]);if(t.every(e=>Array.from(a).some(t=>e.includes(t))))return a}}var h=`
  <section class="intro">
    <p class="eyebrow">A fresh start for every account.</p>
    <h1>Password Generator<span class="title-dot">.</span></h1>
    <p class="lede">Make a random password with the characters you choose.<br> Generated entirely in your browser.</p>
  </section>
  <section class="workspace" aria-label="Password generator">
    <form id="generator-form" autocomplete="off" novalidate>
      <div class="generator-length"><label for="password-length">Length</label><input id="password-length" type="number" min="1" max="128" step="1" value="22" aria-describedby="length-help generator-error"><p id="length-help" class="field-help">1–128 characters. Include at least one from each selected group.</p></div>
      <fieldset class="generator-options"><legend>Include characters</legend>
        <label><input id="include-uppercase" type="checkbox" checked>Upper case <span class="mono">A–Z</span></label>
        <label><input id="include-lowercase" type="checkbox" checked>Lower case <span class="mono">a–z</span></label>
        <label><input id="include-digits" type="checkbox" checked>Digits <span class="mono">0–9</span></label>
        <label><input id="include-special" type="checkbox" aria-describedby="special-help">Special chars</label>
      </fieldset>
      <p id="special-help" class="field-help">Special chars use only <span class="mono">${p.special.replaceAll(`&`,`&amp;`)}</span></p>
      <p id="generator-error" class="error-message" role="alert" hidden></p>
      <div class="result-heading"><label for="generated-password">Generated password</label><button id="password-copy" class="secondary-button" type="button" disabled>Copy password</button></div>
      <textarea id="generated-password" class="generated-password mono" rows="3" autocomplete="off" autocapitalize="none" spellcheck="false" aria-describedby="generator-help"></textarea>
      <div class="encryptor-submit"><button type="submit" class="primary-button">Generate password</button></div>
      <p id="generator-help" class="field-help">You can edit the password before copying it. Changing an option generates a new password. Use a unique password for each account and save it in your password manager.</p>
    </form>
  </section>`;function g(e){let t=e=>document.getElementById(e),n=t(`generator-form`),r=t(`password-length`),i=t(`generated-password`),a=t(`password-copy`),o=t(`generator-error`);function s(){i.value=``,a.disabled=!0,o.hidden=!0,o.textContent=``;try{i.value=m({length:r.valueAsNumber,uppercase:t(`include-uppercase`).checked,lowercase:t(`include-lowercase`).checked,digits:t(`include-digits`).checked,special:t(`include-special`).checked}),a.disabled=!1}catch(e){o.textContent=e instanceof Error?e.message:`Could not generate a password.`,o.hidden=!1}}n.addEventListener(`submit`,e=>{e.preventDefault(),s()}),n.addEventListener(`input`,e=>{e.target===i?a.disabled=i.value.length===0:s()}),a.addEventListener(`click`,()=>{i.value&&e(i.value)}),window.addEventListener(`pagehide`,()=>{i.value=``,a.disabled=!0}),window.addEventListener(`pageshow`,e=>{e.persisted&&s()}),s()}var _=document.body.dataset.page??`home`,v=`/tools/`,y=`https://hush.shivanshu.ca`,b={spell:`<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 6h10M9 4v2c0 7-5 10-5 10m9-6c-1 3-4 5-7 6m8 4 4-11 4 11m-6.5-4h5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,type:`<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 6V4h12v2M9 4v16M6 20h6m3-7c0-3 6-3 6 0v7m0-6c-8-2-8 7 0 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,lock:`<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="3" stroke="currentColor" stroke-width="1.6"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`},x=`
  <section class="intro home-intro">
    <p class="eyebrow">A little less friction.</p>
    <h1>Small tools.<br><span>Everyday useful.</span></h1>
    <p class="lede">A growing collection of simple things that make life a little easier.</p>
  </section>
  <div class="tool-grid">
    <a class="tool-card" href="${v}spell-it/">
      <span class="tool-icon">${b.spell}</span>
      <h2>Spell It</h2>
      <p>“S as in Sierra.” Spell anything over the phone, with a checksum to double-check it.</p>
      <div class="card-example" aria-hidden="true"><span>s <b>Sierra</b></span><span>g <b>Golf</b></span></div>
      <span class="card-action">Open Spell It</span>
    </a>
    <a class="tool-card" href="${v}clear-type/">
      <span class="tool-icon">${b.type}</span>
      <h2>Clear Type</h2>
      <p>Is that a zero or an O? See your text in a font that gives each character its own shape.</p>
      <div class="card-example character-example" aria-hidden="true">i l I 1 <span>o O 0</span></div>
      <span class="card-action">Open Clear Type</span>
    </a>
    <a class="tool-card" href="${v}encryptor/">
      <span class="tool-icon">${b.lock}</span>
      <h2>Encryptor</h2>
      <p>Lock a message with a password. Decrypt it here, including messages from the original tool.</p>
      <div class="card-example encryption-example mono" aria-hidden="true">hello <span>••••••••</span></div>
      <span class="card-action">Open Encryptor</span>
    </a>
    <a class="tool-card" href="${v}password-generator/">
      <span class="tool-icon">${b.lock}</span>
      <h2>Password Generator</h2>
      <p>Make a fresh, random password. Choose the length and the characters to include.</p>
      <div class="card-example mono" aria-hidden="true">A–Z · a–z · 0–9</div>
      <span class="card-action">Open Password Generator</span>
    </a>
    <a class="tool-card" href="${y}" target="_blank" rel="noopener noreferrer">
      <span class="tool-icon" aria-hidden="true">↗</span>
      <h2>HushLink</h2>
      <div class="card-example mono">hush.shivanshu.ca</div>
      <span class="card-action">Open in a new tab</span>
    </a>
  </div>`,S=`
  <section class="intro">
    <p class="eyebrow">Make yourself understood.</p>
    <h1>Spell It<span class="title-dot">.</span></h1>
    <p class="lede">Turn text into the NATO phonetic alphabet.<br> Handy when you’re spelling something over the phone.</p>
  </section>
  <section class="workspace" aria-label="Phonetic spelling tool">
    <div class="input-heading"><label for="spell-input">What are we spelling?</label><button class="text-button" id="clear" type="button" disabled>Clear</button></div>
    <label class="case-option" for="case-sensitive"><input id="case-sensitive" type="checkbox" aria-describedby="input-help">Case sensitive</label>
    <textarea id="spell-input" class="spell-input mono" rows="2" maxlength="1000" placeholder="a name, an email, a booking code…" autocomplete="off" autocapitalize="none" spellcheck="false" aria-describedby="input-help"></textarea>
    <div class="input-meta"><p id="input-help">Everything is converted to lowercase.</p><span id="count">0 / 1,000</span></div>
    <div class="empty-state" id="empty"><span class="empty-letters mono" aria-hidden="true">a <span>Alfa</span></span><p>Your phonetic spelling will appear here.</p><button class="text-button" id="example" type="button">Try an example</button></div>
    <section id="results" aria-label="Phonetic spelling" hidden>
      <div class="result-heading"><h2>Read it out</h2><button id="copy" class="secondary-button" type="button">Copy spelling</button></div>
      <ol id="spelling" class="spelling-grid"></ol>
      <p id="unmapped" class="note" hidden>Some characters have no NATO word. Their Unicode codes are shown so they aren’t skipped.</p>
      <div class="checksum-box"><div><h2>3-digit checksum</h2><p>Have the other person enter what they heard here with the same case setting, then compare these digits.</p></div><div class="checksum-value"><output id="checksum" class="mono" aria-label="Checksum"></output><span id="checksum-words"></span></div></div>
    </section>
    <details class="explanation"><summary>How the checksum works</summary><p id="checksum-help">It checks the lowercase text, including every space, punctuation mark, and line break. Uppercase and lowercase versions match. Accented characters stay accented.</p><p>Both people should use the same case setting. Turning case sensitivity off converts your text to lowercase.</p><p>A matching checksum helps catch mistakes, but different text can share the same three digits. It is not a security check.</p></details>
  </section>
  <section class="workspace nato-reference" aria-labelledby="nato-reference-title">
    <h2 id="nato-reference-title">NATO phonetic alphabet</h2>
    <p class="field-help">The full A–Z reference.</p>
    <dl class="nato-reference-list">${Object.entries(e).map(([e,t])=>`<div><dt class="mono">${e.toUpperCase()}</dt><dd>${t}</dd></div>`).join(``)}</dl>
  </section>`,C=`
  <section class="intro">
    <p class="eyebrow">Every character, clear.</p>
    <h1>Clear Type<span class="title-dot">.</span></h1>
    <p class="lede">Give similar-looking letters and numbers some space.<br> Type or paste text to see the difference.</p>
  </section>
  <section class="workspace" aria-label="Clear text tool">
    <div class="input-heading"><label for="clear-input">Your text, easier to read</label><button class="text-button" id="clear" type="button" disabled>Clear</button></div>
    <textarea id="clear-input" class="clear-input mono" rows="6" placeholder="Type or paste here…" autocomplete="off" autocapitalize="none" spellcheck="false" aria-describedby="font-help"></textarea>
    <div class="clear-toolbar"><label class="size-control" for="font-size">Text size <input id="font-size" type="range" min="20" max="56" value="32" step="2"><output id="size-value" for="font-size">32 px</output></label><button id="copy" class="secondary-button" type="button" disabled>Copy text</button></div>
    <div class="character-key" aria-label="Character examples"><div><span class="mono">i l I 1</span><p>i · el · capital i · one</p></div><div><span class="mono">o O 0</span><p>o · capital o · zero</p></div></div>
    <p id="font-help" class="font-note">Set in <a href="https://www.brailleinstitute.org/freefont/" target="_blank" rel="noopener noreferrer">Atkinson Hyperlegible Mono</a>, designed to make characters easier to tell apart. Your text stays exactly as you enter it.</p>
    <p id="font-status" class="note" role="status" hidden>The reading font couldn’t load. Reload the page to try again; character shapes may differ until it loads.</p>
  </section>`;document.querySelector(`#app`).innerHTML=`
  <a class="skip-link" href="#main">Skip to content</a>
  <div class="site-shell">
    <header class="site-header"><a class="brand" href="/">shivanshu<span>.ca</span></a><span class="header-divider" aria-hidden="true">/</span><a class="tools-link" href="${v}" ${_===`home`?`aria-current="page"`:``}>tools</a><nav aria-label="Tools"><a href="${v}spell-it/" ${_===`spell-it`?`aria-current="page"`:``}>Spell It</a><a href="${v}clear-type/" ${_===`clear-type`?`aria-current="page"`:``}>Clear Type</a><a href="${v}encryptor/" ${_===`encryptor`?`aria-current="page"`:``}>Encryptor</a><a href="${v}password-generator/" ${_===`password-generator`?`aria-current="page"`:``}>Password Generator</a><a href="${y}" target="_blank" rel="noopener noreferrer" aria-label="HushLink (opens in a new tab)">HushLink <span aria-hidden="true">↗</span></a></nav></header>
    <main id="main">${_===`home`?x:_===`spell-it`?S:_===`clear-type`?C:_===`encryptor`?d:h}</main>
    <footer><p>${b.lock}<span>Just your browser. Nothing saved or sent.</span></p><a href="/">Made by Shivanshu</a></footer>
    <p class="toast" id="status" role="status" aria-live="polite"></p>
  </div>`;function w(e){return document.getElementById(e)}var T;function E(e){let t=w(`status`);t.textContent=e,t.classList.add(`visible`),clearTimeout(T),T=setTimeout(()=>t.classList.remove(`visible`),4e3)}async function D(e){try{await navigator.clipboard.writeText(e),E(`Copied to clipboard.`)}catch{E(`Copy is unavailable. Select the text and copy it manually.`)}}if(_===`spell-it`){let e=w(`spell-input`),t=w(`clear`),a=w(`copy`),o=w(`case-sensitive`),s=``;function c(){let a=e.value,c={caseSensitive:o.checked},l=n(a,c);if(a!==l){let t=n(a.slice(0,e.selectionStart),c).length,r=n(a.slice(0,e.selectionEnd),c).length,i=e.selectionDirection;e.value=l,e.setSelectionRange(t,r,i)}let u=r(l,c);w(`input-help`).textContent=c.caseSensitive?`Case is preserved. Read “uppercase” or “lowercase” with each letter.`:`Everything is converted to lowercase.`,w(`checksum-help`).textContent=c.caseSensitive?`It checks the text with case preserved, including every space, punctuation mark, and line break. Changing a letter’s case can change the checksum. Accented characters stay accented.`:`It checks the lowercase text, including every space, punctuation mark, and line break. Uppercase and lowercase versions match. Accented characters stay accented.`,w(`spelling`).classList.toggle(`case-sensitive`,c.caseSensitive),w(`count`).textContent=`${u.length.toLocaleString(`en-US`)} / 1,000`,t.disabled=!l,w(`empty`).hidden=!!l,w(`results`).hidden=!l,w(`unmapped`).hidden=!u.some(e=>e.kind===`unmapped`);let d=document.createDocumentFragment();for(let e of u){let t=document.createElement(`li`);t.className=`spelling-token ${e.kind}`;let n=document.createElement(`span`);n.className=`token-character mono`,n.textContent=e.display,n.setAttribute(`aria-hidden`,`true`);let r=document.createElement(`span`);r.textContent=e.word,t.append(n,r),d.append(t)}w(`spelling`).replaceChildren(d);let f=i(l,c);w(`checksum`).textContent=l?f:``,w(`checksum-words`).textContent=Array.from(f,e=>r(e)[0].word.toLowerCase()).join(` · `),s=`${u.map(e=>e.word).join(` · `)}\n${c.caseSensitive?`Case sensitive
`:``}Checksum: ${f}`}e.addEventListener(`input`,e=>{e.isComposing||c()}),e.addEventListener(`compositionend`,c),o.addEventListener(`change`,c),t.addEventListener(`click`,()=>{e.value=``,c(),e.focus()}),a.addEventListener(`click`,()=>{D(s)}),w(`example`).addEventListener(`click`,()=>{e.value=`hello-42`,c(),e.focus()})}if(_===`clear-type`){let e=w(`clear-input`),t=w(`clear`),n=w(`copy`),r=w(`font-size`),i=()=>{t.disabled=!e.value,n.disabled=!e.value};e.addEventListener(`input`,i),t.addEventListener(`click`,()=>{e.value=``,i(),e.focus()}),n.addEventListener(`click`,()=>{D(e.value)}),r.addEventListener(`input`,()=>{e.style.fontSize=`${r.value}px`,w(`size-value`).textContent=`${r.value} px`}),document.fonts.load(`32px "Atkinson Hyperlegible Mono"`).then(e=>{e.length||(w(`font-status`).hidden=!1)}).catch(()=>{w(`font-status`).hidden=!1})}_===`encryptor`&&f(D),_===`password-generator`&&g(D);