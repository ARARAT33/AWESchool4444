const fs = require('fs');

const file = 'src/app/page.tsx';
let code = fs.readFileSync(file, 'utf8');

// Replace standard bg with a nicer subtle gradient in the layout root if possible, or add it to page
code = code.replace(
  `className={\`min-h-screen transition-colors duration-300 \${isDarkMode ? 'dark bg-gray-950 text-gray-100' : 'bg-gray-50 text-gray-900'} \${fontSizeClass}\`}`,
  `className={\`min-h-screen transition-colors duration-500 \${isDarkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-gradient-to-br from-slate-50 via-gray-50 to-indigo-50/30 text-slate-900'} \${fontSizeClass}\`}`
);

// Make Welcome Screen More Beautiful
const welcomeStart = code.indexOf('function WelcomeScreen');
if (welcomeStart !== -1) {
    code = code.replace(
        `className="max-w-md w-full bg-white/80 backdrop-blur-lg border-2 border-primary/20 shadow-xl"`,
        `className="max-w-md w-full bg-white/90 backdrop-blur-xl border border-white/50 shadow-2xl shadow-indigo-500/10 ring-1 ring-black/5"`
    );
    code = code.replace(
        `from-primary to-primary/80`,
        `from-indigo-600 to-violet-600`
    );
}

fs.writeFileSync(file, code);
console.log("Updated page.tsx styles");
