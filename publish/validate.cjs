const { createRequire } = require('node:module');
const { readFileSync } = require('node:fs');
const load = createRequire('D:/AIRJ/resources/app/dsh/node_modules/@deepseek-ai/dsh-plugin-market-index/package.json');
const { parseMarketIndex, marketInstallTarget } = load('@deepseek-ai/dsh-plugin-market-index');
const catalog = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const parsed = parseMarketIndex(catalog, 'https://example.com/publish/index.json');
console.log('VALID: plugins =', parsed.plugins.length, ', name =', parsed.plugins[0].name, ', version =', parsed.plugins[0].versions[0].version);
console.log('install target:', JSON.stringify(marketInstallTarget(parsed.plugins[0].name, parsed.plugins[0].versions[0])));
