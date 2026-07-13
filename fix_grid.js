const fs = require('fs');

const file = 'src/components/subject-grid.tsx';
let code = fs.readFileSync(file, 'utf8');

code = code.replace(
  `className="cursor-pointer overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group"`,
  `className="cursor-pointer overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 group border-0 ring-1 ring-black/5"`
);

code = code.replace(
  `className={\`p-4 sm:p-6 \${theme.bg} transition-colors\`}`,
  `className={\`p-4 sm:p-6 \${theme.bg} bg-gradient-to-br from-white/40 to-transparent transition-colors\`}`
);

fs.writeFileSync(file, code);
