const fs = require('fs');
let code = fs.readFileSync('src/components/university-book.tsx', 'utf8');

// The rendering happens around line 460-471
code = code.replace(/<h2 className="text-xl md:text-2xl font-bold mb-4">{page.title}<\/h2>/g, '<h2 className="text-xl md:text-2xl font-bold mb-4">{tText(page.title)}</h2>');
code = code.replace(/<p key={i} className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">([\s\S]*?){para}([\s\S]*?)<\/p>/g, '<p key={i} className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">$1{tText(para)}$2</p>');
code = code.replace(/<span className="font-semibold text-gray-800">{kp}<\/span>/g, '<span className="font-semibold text-gray-800">{tText(kp)}</span>');
code = code.replace(/<span className="font-medium">{q.question}<\/span>/g, '<span className="font-medium">{tText(q.question)}</span>');
code = code.replace(/<span className="text-sm md:text-base">{opt}<\/span>/g, '<span className="text-sm md:text-base">{tText(opt)}</span>');
code = code.replace(/<p className="text-sm text-green-700 mt-2 font-medium">[\s\S]*?{q.explanation}[\s\S]*?<\/p>/g, '<p className="text-sm text-green-700 mt-2 font-medium">💡 <b>{tText("Բացատրություն:")}</b> {tText(q.explanation)}</p>');

// Hardcoded strings in JSX
code = code.replace(/<p className="text-lg md:text-xl text-gray-600 mb-8">{book.author}<\/p>/g, '<p className="text-lg md:text-xl text-gray-600 mb-8">{tText(book.author)}</p>');
code = code.replace(/<span>{progress}% Ընթերցված<\/span>/g, '<span>{progress}% {tText("Ընթերցված")}</span>');
code = code.replace(/Անցնել Թեստին/g, '{tText("Անցնել Թեստին")}');
code = code.replace(/Սկսել Կարդալ/g, '{tText("Սկսել Կարդալ")}');
code = code.replace(/Հիմնական Դրույթներ/g, '{tText("Հիմնական Դրույթներ")}');
code = code.replace(/Գիտելիքի Ստուգում/g, '{tText("Գիտելիքի Ստուգում")}');
code = code.replace(/Ստուգել/g, '{tText("Ստուգել")}');
code = code.replace(/Հաջորդ Էջ/g, '{tText("Հաջորդ Էջ")}');
code = code.replace(/Ավարտել Դասընթացը/g, '{tText("Ավարտել Դասընթացը")}');
code = code.replace(/Բարձրագույն Դասընթացն Ավարտված է/g, '{tText("Բարձրագույն Դասընթացն Ավարտված է")}');
code = code.replace(/Դուք գերազանց յուրացրիք/g, '{tText("Դուք գերազանց յուրացրիք")}');
code = code.replace(/ի բարձրագույն ակադեմիական նյութը:/g, '{tText("ի բարձրագույն ակադեմիական նյութը:")}');
code = code.replace(/Շնորհավորում ենք/g, '{tText("Շնորհավորում ենք")}');
code = code.replace(/Նախորդ Էջ/g, '{tText("Նախորդ Էջ")}');
code = code.replace(/Գլուխ/g, '{tText("Գլուխ")}');

fs.writeFileSync('src/components/university-book.tsx', code);
