const fs = require('fs');
let code = fs.readFileSync('src/components/university-book.tsx', 'utf8');

// Replace all hardcoded Armenian strings with tText wrapped ones
// Wait, doing this via script is risky for JSX. I'll just change the component to use tText during rendering!
