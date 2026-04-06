const fs = require('fs');
const path = require('path');

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
  });
}

const rgxColorInk = /color\s*:\s*rgba\(255,\s*255,\s*255,\s*0?\.[789]\d*\)/g;
const rgxColorSoft = /color\s*:\s*rgba\(255,\s*255,\s*255,\s*0?\.[56]\d*\)/g;
const rgxColorMuted = /color\s*:\s*rgba\(255,\s*255,\s*255,\s*0?\.[1234]\d*\)/g;

const rgxBorder = /border(?:-[a-z]+)?\s*:\s*([^;]*?)rgba\(255,\s*255,\s*255,\s*0?\.\d+\)/g;
const rgxBg = /background\s*:\s*rgba\(255,\s*255,\s*255,\s*0?\.0\d+\)/g;
const rgxBgAccent = /background\s*:\s*rgba\(255,\s*255,\s*255,\s*0?\.[1-9]\d*\)/g;

walkDir('./src', (f) => {
  if (f.endsWith('.svelte')) {
    let content = fs.readFileSync(f, 'utf8');
    let original = content;
    
    // Replace text colors
    content = content.replace(rgxColorInk, 'color:var(--ink)');
    content = content.replace(rgxColorSoft, 'color:var(--ink-soft)');
    content = content.replace(rgxColorMuted, 'color:var(--ink-muted)');
    
    // Replace borders
    content = content.replace(rgxBorder, 'border$2:$1var(--border)'); 
    // ^ wait, the regex was: /border(?:-[a-z]+)?\s*:\s*([^;]*?)rgba.../
    // Let's do a clearer replacement
    content = content.replace(/border:([^;]*)rgba\(255,\s*255,\s*255,\s*0?\.\d+\)/g, 'border:$1var(--border)');
    content = content.replace(/border-top:([^;]*)rgba\(255,\s*255,\s*255,\s*0?\.\d+\)/g, 'border-top:$1var(--border)');
    content = content.replace(/border-bottom:([^;]*)rgba\(255,\s*255,\s*255,\s*0?\.\d+\)/g, 'border-bottom:$1var(--border)');
    content = content.replace(/border-left:([^;]*)rgba\(255,\s*255,\s*255,\s*0?\.\d+\)/g, 'border-left:$1var(--border)');
    content = content.replace(/border-right:([^;]*)rgba\(255,\s*255,\s*255,\s*0?\.\d+\)/g, 'border-right:$1var(--border)');
    content = content.replace(/border-color:([^;]*)rgba\(255,\s*255,\s*255,\s*0?\.\d+\)/g, 'border-color:var(--border)');
    
    // Replace Backgrounds
    content = content.replace(/background\s*:\s*rgba\(255,\s*255,\s*255,\s*0?\.0[0-9]+\)/g, 'background:var(--surface)');
    content = content.replace(/background\s*:\s*rgba\(255,\s*255,\s*255,\s*0?\.[1-9]+\)/g, 'background:var(--accent-soft)');
    
    if(content !== original) {
       fs.writeFileSync(f, content);
       console.log('Fixed ' + f);
    }
  }
});
