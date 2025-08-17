const madge = require('madge');
(async () => {
  const res = await madge('src/pages/index.tsx', { tsConfig: './tsconfig.json', baseDir: process.cwd() });
  const deps = res.obj();
  const flat = new Set();
  const walk = (file) => { (deps[file] || []).forEach(d => { if (!flat.has(d)) { flat.add(d); walk(d); } }); };
  walk('src/pages/index.tsx');
  const offenders = [...flat].filter(p => p.startsWith('src/pages/') && p !== 'src/pages/index.tsx');
  if (offenders.length) {
    console.error('Landing imports from pages/*:', offenders);
    process.exit(1);
  }
})();
