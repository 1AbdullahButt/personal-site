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
  'Muhammad Abdullah Butt (1AbdullahButt) is an AI Product Engineer who fixes bugs in AI tools used by Microsoft, Google, NVIDIA and Grafana and sends the fixes upstream, and builds AI products end to end. Open to remote roles.';

// Used when the GitHub API is unreachable at build time.
export const fallbackStats = { prs: 76, projects: 48, asOf: '2026-11-27' };

export const fixes = [
  { ref: 'neuml/txtai#1695', url: 'https://github.com/neuml/txtai/pull/1695', text: 'An AI search engine silently dropped stored values that were empty or zero, and crashed on arrays' },
  { ref: 'k2-fsa/sherpa-onnx#4316', url: 'https://github.com/k2-fsa/sherpa-onnx/pull/4316', text: 'A speech-to-text subtitle script wrote broken timestamps when a line started on a whole second' },
  { ref: 'pipecat-ai/pipecat#6999', url: 'https://github.com/pipecat-ai/pipecat/pull/6999', text: 'A voice-agent framework ran a filter on messages it was supposed to pass straight through' },
  { ref: 'collabora/WhisperLive#576', url: 'https://github.com/collabora/WhisperLive/pull/576', text: 'Live captions kept showing an old, half-finished sentence after it was complete' },
  { ref: 'NVIDIA/ccluster#306', url: 'https://github.com/NVIDIA/ccluster/pull/306', text: 'Saving cluster login details silently dropped a TLS security setting' },
  { ref: 'google/adk-go#2342', url: 'https://github.com/google/adk-go/pull/2342', text: 'Logs could cut a character in half and print garbled text' },
  { ref: 'grafana/grafana#136705', url: 'https://github.com/grafana/grafana/pull/136705', text: 'Dashboard filters stopped working after a page reload' },
  { ref: 'a2aproject/a2a-python#1460', url: 'https://github.com/a2aproject/a2a-python/pull/1460', text: 'When an agent produced no output, a streaming request now fails with a clear error instead of hanging' },
  { ref: 'tauri-apps/tauri#16521', url: 'https://github.com/tauri-apps/tauri/pull/16521', text: 'The upgrade command rejected a valid project setting inherited from the workspace' },
];

export const projects = [
  {
    name: 'WhatsApp, AWS and n8n agents', tag: 'demo',
    repo: 'https://github.com/1AbdullahButt/whatsapp-aws-n8n-agents',
    what: 'Tenants report a repair by WhatsApp text or voice note and get a ticket back. A second agent reads supplier invoices and flags duplicates.',
    stack: 'FastAPI · AWS Lambda, SQS with dead-letter queues, DynamoDB, S3 · n8n · 99 of 108 invoice fields extracted correctly',
  },
  {
    name: 'Stoke', repo: 'https://github.com/1AbdullahButt/stoke-showcase',
    what: 'Say what you ate in one sentence, and it logs each item with its calories and protein.',
    stack: 'Expo · Supabase · Groq Whisper speech-to-text',
  },
  {
    name: 'Fathom AI', repo: 'https://github.com/1AbdullahButt/fathom-ai', demo: 'https://fathom-ai-tau.vercel.app',
    what: 'Meeting notes where every point links back to the exact words someone said, so you can check it.',
    stack: 'Next.js · Supabase · AssemblyAI · Groq · no bot joins the call',
  },
  {
    name: 'LendLoop', repo: 'https://github.com/1AbdullahButt/lendloop', demo: 'https://lendloop-demo.vercel.app',
    what: 'Neighbours lend each other tools without exposing their personal details.',
    stack: 'Next.js · Clerk roles · Convex · signed, retried n8n webhooks',
  },
  {
    name: 'SureSend', repo: 'https://github.com/1AbdullahButt/suresend', demo: 'https://suresend-demo.vercel.app',
    what: 'Stops a support reply that contradicts the latest docs, and suggests a correct one before the customer sees it.',
    stack: 'Next.js · TypeScript',
  },
  {
    name: 'MeowPay', repo: 'https://github.com/1AbdullahButt/meowpay',
    what: 'A pretend bank for cats, where money is never lost halfway through a transfer.',
    stack: 'FastAPI · SQLite atomic transfers · passes all 25 black-box grader checks',
  },
  {
    name: 'AI Voice Orders', repo: 'https://github.com/1AbdullahButt/AI-Voice-Order-Management',
    what: 'Phones customers, listens to their answer and updates their order.',
    stack: 'Flask · Twilio · Whisper · GPT-4o',
  },
];

export const stack = ['Python', 'TypeScript', 'SQL', 'React Native / Expo', 'Next.js', 'FastAPI', 'Supabase / Postgres', 'AWS (Lambda, SQS, DynamoDB)', 'OpenAI', 'Groq', 'n8n', 'Playwright', 'GitHub Actions', 'Claude Code'];
