const fs = require('fs');
const { JSDOM } = require('jsdom');

const html = fs.readFileSync('frontend/index.html', 'utf8');
const dom = new JSDOM(html, { runScripts: 'dangerously', resources: 'usable' });

// inject script
const script = fs.readFileSync('frontend/script.js', 'utf8');
const scriptEl = dom.window.document.createElement('script');
scriptEl.textContent = script;
dom.window.document.body.appendChild(scriptEl);

// wait
setTimeout(() => {
    console.log('mic-button count:', dom.window.document.querySelectorAll('.mic-button').length);
    console.log('first mic HTML:', dom.window.document.querySelector('.input-with-mic')?.outerHTML);
    process.exit(0);
}, 500);
