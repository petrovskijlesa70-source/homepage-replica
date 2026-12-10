export function createPracticePreviewDocument(html: string): string {
  return `<!doctype html><html><head><meta name="color-scheme" content="dark"><base target="_blank"><style>html,body{min-height:100%;background:#070d16;color:#d6e0ed}body{margin:8px;font-family:system-ui,sans-serif}</style></head><body>${html}</body></html>`;
}
