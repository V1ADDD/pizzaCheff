
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 0,
    "preload": [
      "chunk-H5WV3QFO.js"
    ],
    "route": "/home"
  },
  {
    "renderMode": 0,
    "redirectTo": "/home",
    "route": "/**"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 4715, hash: '9d591cc7667e9a4d1dd77b96042b6da8b4f3f35e76a82f9c4d8eb13bb6a3a17a', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1035, hash: 'd131787935704836e31ab8b7bc006395a564a1b5cf791218da2d8cd608185cde', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'styles-65OQJPK4.css': {size: 4072, hash: 'Iobq683b2yc', text: () => import('./assets-chunks/styles-65OQJPK4_css.mjs').then(m => m.default)}
  },
};
