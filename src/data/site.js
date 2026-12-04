export const person = {
  name: 'Muhammad Abdullah Butt',
  alternateName: ['Abdullah Butt', '1AbdullahButt'],
  jobTitle: 'AI Product Engineer',
  github: 'https://github.com/1AbdullahButt',
  linkedin: 'https://www.linkedin.com/in/mabdullahbutt/',
  // Public Upwork profile. Leave empty to hide it everywhere.
  upwork: 'https://www.upwork.com/freelancers/~012d3c980359c6c47d',
};

export const title = 'Muhammad Abdullah Butt, AI Product Engineer';
export const description =
  'Muhammad Abdullah Butt, AI Product Engineer open to remote roles. Builds AI agents and data products; 80+ fixes merged into Google, NVIDIA and Microsoft tools.';

// Used when the GitHub API is unreachable at build time.
export const fallbackStats = { prs: 80, projects: 51, asOf: '2026-11-30' };

export const fixes = [
  { date: '2026-11-28', ref: 'neuml/txtai#1695', url: 'https://github.com/neuml/txtai/pull/1695', text: 'An AI search engine silently dropped stored values that were empty or zero, and crashed on arrays' },
  { date: '2026-11-27', ref: 'k2-fsa/sherpa-onnx#4316', url: 'https://github.com/k2-fsa/sherpa-onnx/pull/4316', text: 'A speech-to-text subtitle script wrote broken timestamps when a line started on a whole second' },
  { date: '2026-11-26', ref: 'pipecat-ai/pipecat#6999', url: 'https://github.com/pipecat-ai/pipecat/pull/6999', text: 'A voice-agent framework ran a filter on messages it was supposed to pass straight through' },
  { date: '2026-11-26', ref: 'collabora/WhisperLive#576', url: 'https://github.com/collabora/WhisperLive/pull/576', text: 'Live captions kept showing an old, half-finished sentence after it was complete' },
  { date: '2026-11-25', ref: 'NVIDIA/ccluster#306', url: 'https://github.com/NVIDIA/ccluster/pull/306', text: 'Saving cluster login details silently dropped a TLS security setting' },
  { date: '2026-11-17', ref: 'google/adk-go#2342', url: 'https://github.com/google/adk-go/pull/2342', text: 'Logs could cut a character in half and print garbled text' },
  { date: '2026-11-17', ref: 'grafana/grafana#136705', url: 'https://github.com/grafana/grafana/pull/136705', text: 'Dashboard filters stopped working after a page reload' },
  { date: '2026-11-16', ref: 'a2aproject/a2a-python#1460', url: 'https://github.com/a2aproject/a2a-python/pull/1460', text: 'When an agent produced no output, a streaming request now fails with a clear error instead of hanging' },
  { date: '2026-11-16', ref: 'tauri-apps/tauri#16521', url: 'https://github.com/tauri-apps/tauri/pull/16521', text: 'The upgrade command rejected a valid project setting inherited from the workspace' },
];

export const projects = [
  {
    name: 'WhatsApp, AWS and n8n agents', short: 'Agents for repair tickets and invoice checks', channel: 'runs inside WhatsApp', tag: 'demo',
    repo: 'https://github.com/1AbdullahButt/whatsapp-aws-n8n-agents',
    what: 'Tenants report a repair by WhatsApp text or voice note and get a ticket back. A second agent reads supplier invoices and flags duplicates.',
    stack: 'FastAPI · AWS Lambda, SQS with dead-letter queues, DynamoDB, S3 · n8n · 99 of 108 invoice fields extracted correctly',
  },
  {
    name: 'Stoke', short: 'Log a meal by saying it', image: 'stoke', pos: '78% 0', alt: 'Stoke app screens: a dashboard of calories left today and a voice log being confirmed', repo: 'https://github.com/1AbdullahButt/stoke-showcase',
    what: 'Say what you ate in one sentence, and it logs each item with its calories and protein.',
    stack: 'Expo · Supabase · Groq Whisper speech-to-text',
  },
  {
    name: 'Fathom AI', short: 'Notes you can check against what was said', image: 'fathom', pos: '38% 0', alt: 'Fathom AI workspace: meeting chapters, a transcript and action items that link to the quote they came from', repo: 'https://github.com/1AbdullahButt/fathom-ai', demo: 'https://fathom-ai-tau.vercel.app',
    what: 'Meeting notes where every point links back to the exact words someone said, so you can check it.',
    stack: 'Next.js · Supabase · AssemblyAI · Groq · no bot joins the call',
  },
  {
    name: 'LendLoop', short: 'Neighbours lend tools, privately', image: 'lendloop', pos: '0 0', alt: 'LendLoop board of tools that neighbours can borrow', repo: 'https://github.com/1AbdullahButt/lendloop', demo: 'https://lendloop-demo.vercel.app',
    what: 'Neighbours lend each other tools without exposing their personal details.',
    stack: 'Next.js · Clerk roles · Convex · signed, retried n8n webhooks',
  },
  {
    name: 'SureSend', short: 'Stops replies that contradict the docs', image: 'suresend', pos: '100% 0', alt: 'SureSend holding a support reply that says 4 business days when the docs now say 1, with a corrected reply suggested', repo: 'https://github.com/1AbdullahButt/suresend', demo: 'https://suresend-demo.vercel.app',
    what: 'Stops a support reply that contradicts the latest docs, and suggests a correct one before the customer sees it.',
    stack: 'Next.js · TypeScript',
  },
  {
    name: 'MeowPay', short: 'A bank for cats that never loses money', image: 'meowpay', pos: '8% 0', alt: 'MeowPay screens for picking a cat, sending treats, logging a nap and a leaderboard', repo: 'https://github.com/1AbdullahButt/meowpay',
    what: 'A pretend bank for cats, where money is never lost halfway through a transfer.',
    stack: 'FastAPI · SQLite atomic transfers · passes all 25 black-box grader checks',
  },
  {
    name: 'AI Voice Orders', short: 'Phones customers and updates the order', channel: 'runs over phone calls', repo: 'https://github.com/1AbdullahButt/AI-Voice-Order-Management',
    what: 'Phones customers, listens to their answer and updates their order.',
    stack: 'Flask · Twilio · Whisper · GPT-4o',
  },
];

export const stack = ['Python', 'TypeScript', 'SQL', 'React Native / Expo', 'Next.js', 'FastAPI', 'Supabase / Postgres', 'AWS (Lambda, SQS, DynamoDB)', 'OpenAI', 'Groq', 'n8n', 'Playwright', 'GitHub Actions', 'Claude Code'];

// A real hunk from google/adk-go#2342, shown in the hero.
export const diff = {
  ref: 'google/adk-go#2342',
  url: 'https://github.com/google/adk-go/pull/2342',
  file: 'plugin/loggingplugin/logging_plugin.go',
  merged: '2026-11-17',
  lines: [
    [' ', 'if part.Text != "" {'],
    [' ', '    text := strings.TrimSpace(part.Text)'],
    ['-', '    if len(text) > maxLength {'],
    ['-', '        text = text[:maxLength] + "..."'],
    ['+', '    if cut, ok := truncate(text, maxLength); ok {'],
    ['+', '        text = cut + "..."'],
    [' ', '    }'],
  ],
  caption: "Google's agent toolkit cut log lines by bytes, so a long message could end halfway through a letter or emoji and print garbage. Now it cuts by characters.",
};
