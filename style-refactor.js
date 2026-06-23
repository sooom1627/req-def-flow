const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const files = execSync('rg -l "rounded-2xl|fine-card|border-black/6|shadow-\\[0_1px_0_rgb\\(255_255_255/0\\.8\\)_inset\\]" src/features/interactive-note/components/').toString().trim().split('\n');

for (const file of files) {
  if (!file) continue;
  let content = fs.readFileSync(file, 'utf8');
  
  // Replace rounded-2xl with rounded-xl
  content = content.replace(/rounded-2xl/g, 'rounded-xl');
  
  // Remove fine-card
  content = content.replace(/fine-card\s+/g, '');
  content = content.replace(/\s+fine-card/g, '');
  content = content.replace(/fine-card/g, '');
  
  // Replace shadow
  content = content.replace(/shadow-\[0_1px_0_rgb\(255_255_255\/0\.8\)_inset\]/g, 'shadow-[0_1px_2px_rgba(0,0,0,0.02)]');
  
  // Replace border-black/6 with border-black/[0.08]
  content = content.replace(/border-black\/6/g, 'border-black/[0.08]');
  
  fs.writeFileSync(file, content);
}
console.log('Done replacing basic styles.');
