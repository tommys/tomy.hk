const fs = require('node:fs');
const path = require('node:path');

const build = path.resolve(process.env.BUILD_PATH || 'build');
const preview = path.join(build, 'v2');
fs.mkdirSync(preview, { recursive: true });
fs.copyFileSync(path.join(build, 'index.html'), path.join(preview, 'index.html'));
