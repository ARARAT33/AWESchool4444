const fs = require('fs');

const file = 'src/app/page.tsx';
let code = fs.readFileSync(file, 'utf8');

if (!code.includes('DropdownMenu,')) {
    code = code.replace("import { Button } from '@/components/ui/button'", "import { Button } from '@/components/ui/button'\nimport { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'");
}
if (!code.includes('Menu,')) {
    code = code.replace("Settings, User, Target as TargetIcon, Camera, Share2, FileUp", "Settings, User, Target as TargetIcon, Camera, Share2, FileUp, Menu");
}

const headerRegex = /<header className="[^"]+">[\s\S]*?<\/header>/;

const newHeader = `
<header className="bg-white/70 backdrop-blur-lg border-b border-white/20 sticky top-0 z-50 shadow-sm">
  <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
    <div className="flex items-center gap-3">
      <div className="text-3xl filter drop-shadow-md">{avatar || '🎓'}</div>
      <div>
        <h1 className="text-xl font-extrabold bg-gradient-to-r from-violet-600 via-fuchsia-600 to-indigo-600 bg-clip-text text-transparent">
          AWESchool
        </h1>
      </div>
    </div>
    
    {/* Desktop Menu */}
    <div className="hidden md:flex items-center gap-3">
      <div className="flex items-center gap-1.5 text-sm bg-orange-100/80 px-3 py-1.5 rounded-full shadow-inner border border-orange-200/50" title={t('stats.streak')}>
        <Flame className="w-4 h-4 text-orange-500 animate-pulse" />
        <span className="font-bold text-orange-700">{streak}</span>
      </div>
      <div className="flex items-center gap-1.5 text-sm bg-violet-100/80 px-3 py-1.5 rounded-full shadow-inner border border-violet-200/50" title={t('stats.points')}>
        <Star className="w-4 h-4 text-violet-500" />
        <span className="font-bold text-violet-700">{totalPoints}</span>
      </div>
      <div className="flex items-center gap-1.5 text-sm bg-emerald-100/80 px-3 py-1.5 rounded-full shadow-inner border border-emerald-200/50" title={t('stats.lessons')}>
        <Trophy className="w-4 h-4 text-emerald-600" />
        <span className="font-bold text-emerald-700">{completedCount}</span>
      </div>
      
      <FileExportImport variant="buttons" />
      <LanguageSelector />
      
      <Button variant="ghost" size="sm" onClick={() => setView({ type: 'guides' })} title={t('guides.title')} className="hover:bg-violet-100/50 transition-colors">
        <HelpCircle className="w-5 h-5 text-violet-600" />
      </Button>
      
      <Button variant="ghost" size="sm" onClick={async () => {
        try {
          toast.info(t('share.creating'))
          const summary = \`🎓 AWESchool - \${userName}\\n\\n📊 \${t('share.summary')}:\\n✅ \${t('share.completed_lessons')}: \${Object.keys(completedLessons).filter(id => completedLessons[id] >= 60).length}\\n🔥 \${t('share.streak')}: \${streak}\\n⭐ \${t('share.points')}: \${totalPoints}\\n🏆 \${t('share.achievements')}: \${achievements.length}\\n📚 \${t('share.total_lessons')}: \${totalLessons}\\n⏱️ \${t('share.study_time')}: \${Math.floor(totalStudyTime / 60)}h \${totalStudyTime % 60}m\`
          if (navigator.share) {
            await navigator.share({ title: \`AWESchool - \${userName}\`, text: summary })
          } else {
            await navigator.clipboard.writeText(summary)
            toast.success(t('share.copied'))
          }
        } catch {}
      }} title={t('share.button')} className="hover:bg-blue-100/50 transition-colors">
        <Share2 className="w-5 h-5 text-blue-600" />
      </Button>
      
      <SettingsPanel />
      
      <div className="text-sm font-semibold text-slate-700 pl-2 border-l border-slate-200">
        {userName} 👋
      </div>
    </div>

    {/* Mobile Menu */}
    <div className="flex md:hidden items-center gap-2">
      <div className="flex items-center gap-1 text-xs bg-orange-100/80 px-2 py-1 rounded-full border border-orange-200/50">
        <Flame className="w-3 h-3 text-orange-500 animate-pulse" />
        <span className="font-bold text-orange-700">{streak}</span>
      </div>
      <div className="flex items-center gap-1 text-xs bg-violet-100/80 px-2 py-1 rounded-full border border-violet-200/50">
        <Star className="w-3 h-3 text-violet-500" />
        <span className="font-bold text-violet-700">{totalPoints}</span>
      </div>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full bg-slate-100/50">
            <Menu className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56 bg-white/90 backdrop-blur-xl border border-white/40 shadow-2xl">
          <DropdownMenuItem onClick={() => setView({ type: 'guides' })} className="gap-2 font-medium cursor-pointer">
            <HelpCircle className="h-4 w-4 text-violet-500" /> {t('guides.title')}
          </DropdownMenuItem>
          <DropdownMenuItem onClick={async () => {
             const summary = \`🎓 AWESchool - \${userName}\\n\\n📊 \${t('share.summary')}:\\n✅ \${t('share.completed_lessons')}: \${Object.keys(completedLessons).filter(id => completedLessons[id] >= 60).length}\\n🔥 \${t('share.streak')}: \${streak}\\n⭐ \${t('share.points')}: \${totalPoints}\\n🏆 \${t('share.achievements')}: \${achievements.length}\\n📚 \${t('share.total_lessons')}: \${totalLessons}\\n⏱️ \${t('share.study_time')}: \${Math.floor(totalStudyTime / 60)}h \${totalStudyTime % 60}m\`
             if (navigator.share) await navigator.share({ title: \`AWESchool - \${userName}\`, text: summary })
             else { await navigator.clipboard.writeText(summary); toast.success(t('share.copied')) }
          }} className="gap-2 font-medium cursor-pointer">
            <Share2 className="h-4 w-4 text-blue-500" /> {t('share.button')}
          </DropdownMenuItem>
          <div className="p-2 border-t mt-1">
             <div className="mb-2"><LanguageSelector /></div>
             <SettingsPanel />
             <div className="mt-2 text-xs font-semibold text-center text-slate-500">{userName}</div>
          </div>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  </div>
</header>
`;

code = code.replace(headerRegex, newHeader);

// Put language selector in Welcome Screen more prominently
const welcomeRegex = /<div className="absolute top-4 right-4 z-50">[\s\S]*?<\/LanguageSelector>\s*<\/div>/;
code = code.replace(welcomeRegex, '');

const welcomeCardRegex = /<div className="space-y-4">/;
const welcomeCardReplacement = `
<div className="space-y-6">
  <div className="flex justify-center mb-2">
    <div className="bg-white/50 p-2 rounded-2xl backdrop-blur-md border border-white/40 shadow-sm">
      <LanguageSelector />
    </div>
  </div>
`;

code = code.replace(welcomeCardRegex, welcomeCardReplacement);

// Make animations "ahavor hzor" (liquid blur glass effect)
// Update the WelcomeScreen wrapper
code = code.replace(
  `className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-violet-100 via-purple-50 to-pink-50 relative"`,
  `className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-violet-200 via-purple-100 to-pink-100 relative overflow-hidden"
  style={{ backgroundImage: 'radial-gradient(circle at 50% -20%, #d8b4fe 0%, transparent 50%), radial-gradient(circle at 120% 80%, #93c5fd 0%, transparent 50%)' }}`
);

// Add some floating liquid blobs to WelcomeScreen
const motionDivRegex = /<motion\.div\s*initial={{ opacity: 0, scale: 0\.9 }}\s*animate={{ opacity: 1, scale: 1 }}\s*className="max-w-md w-full"/;
const motionDivReplacement = `
  {/* Liquid Glass Blobs Background */}
  <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-purple-400/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
  <div className="absolute top-[20%] right-[-10%] w-[35vw] h-[35vw] bg-pink-400/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
  <div className="absolute bottom-[-20%] left-[20%] w-[45vw] h-[45vw] bg-indigo-400/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>

  <motion.div
    initial={{ opacity: 0, scale: 0.9, y: 20 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    transition={{ type: "spring", stiffness: 300, damping: 20 }}
    className="max-w-md w-full relative z-10"
`;
code = code.replace(motionDivRegex, motionDivReplacement);

fs.writeFileSync(file, code);
console.log("Updated page.tsx with mobile header, prominent language selector in login, and glass/liquid animations");
