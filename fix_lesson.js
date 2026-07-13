const fs = require('fs');

const file = 'src/components/lesson-view.tsx';
let code = fs.readFileSync(file, 'utf8');

code = code.replace(
  `className="w-full max-w-4xl mx-auto p-4 md:p-8"`,
  `className="w-full max-w-4xl mx-auto p-4 md:p-8 bg-white/40 backdrop-blur-sm rounded-2xl shadow-xl ring-1 ring-black/5"`
);

fs.writeFileSync(file, code);
