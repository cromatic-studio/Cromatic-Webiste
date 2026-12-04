// All site copy and asset slots; asset paths are relative to public/

export const copy = {
  tagline: 'Ideas. Identity. Impact.',
  promise: 'One team. Idea to impact.',
  promiseSupport: 'Strategy, design and engineering under one roof, from the first sketch to the final deployment.',
  closing: "Built for what's next.",
  eyebrow: 'Independent digital studio · India',
  heroSentence: 'A creative and technology studio that takes an idea all the way to launch.',
  servicesHeadline: 'One studio. Six crafts.',
  workHeadline: 'Selected work.',
  reelsHeadline: 'Made to be watched.',
  reelsHint: 'Short-form edits. Tap a reel to play it with sound.',
  closeFooter: 'Cromatic · Independent digital studio, India',
};

// Hero card stack: how the tagline gets made, one verb per stage
export const heroCards = [
  { id: '01 · Strategy', monogram: 'Think.', category: 'Brief · Research', tone: 'orange' },
  { id: '02 · Design', monogram: 'Craft.', category: 'Brand · Interface', tone: 'ivory' },
  { id: '03 · Engineering', monogram: 'Launch.', category: 'Software · AI', tone: 'pink' },
];

export const services = [
  { id: '01', icon: 'window', title: 'Software development', desc: 'Websites, web apps and SaaS products, built around how your business actually runs.', tags: ['Web development', 'SaaS', 'Product engineering'], tone: 'purple', deliverables: ['Marketing websites', 'Web apps and dashboards', 'SaaS products', 'APIs and backends'] },
  { id: '02', icon: 'nodes', title: 'AI & automation', desc: 'AI agents and automated workflows that take repetitive work off your team.', tags: ['AI agents', 'LLM integration', 'Workflow automation'], tone: 'ink', deliverables: ['AI agents and assistants', 'LLM integrations', 'Workflow automation', 'Document and data processing'] },
  { id: '03', icon: 'bars', title: 'Digital marketing', desc: 'Content and campaigns that reach the right people and keep them coming back.', tags: ['Social media', 'SEO', 'Campaigns'], tone: 'orange', deliverables: ['Social media management', 'Search engine optimisation', 'Campaign planning', 'Content calendars'] },
  { id: '04', icon: 'pen', title: 'Branding & design', desc: 'Identities and interfaces, from the first visual direction to the full system.', tags: ['Brand identity', 'UI/UX', 'Graphic design'], tone: 'pink', deliverables: ['Brand identity systems', 'Logo and visual language', 'UI and UX design', 'Graphic design'] },
  { id: '05', icon: 'play', title: 'Video & creative', desc: 'Reels, edits and motion graphics made for the platforms your audience uses.', tags: ['Video editing', 'Reels', 'Motion graphics'], tone: 'violet', deliverables: ['Reels and short-form edits', 'Motion graphics', '3D visuals', 'Creative direction'] },
  { id: '06', icon: 'cube', title: 'Packaging & communication', desc: 'Packaging and print that make a product easy to recognise on the shelf.', tags: ['Packaging', 'Print collateral', 'Marketing assets'], tone: 'ivory', deliverables: ['Packaging design', 'Print collateral', 'Marketing assets', 'Brand guidelines'] },
];

export const work = [
  {
    id: 'C-01', name: 'The Roast Room', monogram: 'RR', kind: 'client', status: 'completed', category: 'Website', tone: 'orange',
    desc: 'Website for a coffee roaster in Lucknow, with an interactive 3D coffee bag.',
    url: 'https://theroastroom.in/', image: 'work/roast-room.jpg', capture: 'work/roast-room-full.jpg', captureHeight: 7462,
    imageAlt: 'The Roast Room home page: "Freshly roasted in Lucknow. Tailored for your cup." beside a 3D coffee bag.',
  },
  {
    id: 'C-02', name: 'Frame Rush Studio', monogram: 'FR', kind: 'internal', status: 'completed', category: 'Studio website', tone: 'ivory',
    desc: 'Website for a motion and video studio.',
    url: 'https://framerushstudios.netlify.app/', image: 'work/frame-rush.jpg', capture: 'work/frame-rush-full.jpg', captureHeight: 8342,
    imageAlt: 'Frame Rush Studio home page: "Motion That Holds Attention." in white and gold on a dark grid.',
  },
  {
    id: 'C-03', name: 'HireSense', monogram: 'H.', kind: 'internal', status: 'in-progress', category: 'AI recruitment platform', tone: 'pink',
    desc: 'An AI recruitment platform for resume understanding, candidate matching and recruiter analytics.',
    url: 'https://hiresenses.netlify.app/', image: 'work/hiresense.jpg', capture: 'work/hiresense-full.jpg', captureHeight: 3152,
    imageAlt: 'HireSense home page: "Precision Recruitment Meets Automated Candidate Pipelines" above a recruiter pipeline preview.',
  },
];

// captions: add a .vtt path per reel when available; desc: one line on what the reel is
export const reels = [
  { id: '01', title: null, video: 'reels/reel-1.mp4', preview: 'reels/reel-1-preview.mp4', poster: 'reels/reel-1.jpg', captions: null, desc: null, duration: 'PT58S' },
  { id: '02', title: null, video: 'reels/reel-2.mp4', preview: 'reels/reel-2-preview.mp4', poster: 'reels/reel-2.jpg', captions: null, desc: null, duration: 'PT33S' },
  { id: '03', title: null, video: 'reels/reel-3.mp4', preview: 'reels/reel-3-preview.mp4', poster: 'reels/reel-3.jpg', captions: null, desc: null, duration: 'PT48S' },
];

export const process = [
  { n: '01', title: 'Discover', desc: 'We learn the business, the audience and what success looks like.' },
  { n: '02', title: 'Design', desc: 'We shape the brand, the interface and the plan to build it.' },
  { n: '03', title: 'Build', desc: 'We engineer and produce it, in short steps you can review.' },
  { n: '04', title: 'Launch', desc: 'We ship it, measure it and keep improving what matters.' },
];

export const intro = {
  eyebrow: 'The studio',
  headline: 'Not just presence. Progress.',
  body: [
    'Cromatic is a creative and technology studio in India. We partner with businesses to turn ideas into working products, clear brands and digital experiences.',
    'Strategy, design and engineering sit in one team, so nothing gets lost between the first sketch and the final deployment.',
  ],
  pillars: [
    { title: 'Strategy', desc: 'We start with the business and the audience, then decide what to build.' },
    { title: 'Design', desc: 'Brands and interfaces that are clear first and memorable second.' },
    { title: 'Engineering', desc: 'Software and automation built to run in the real world.' },
  ],
};

// confirm: the founder has not yet confirmed this list
export const tools = [
  { group: 'Build', items: ['Next.js', 'React', 'Node.js', 'Python', 'FastAPI', 'Supabase', 'PostgreSQL'] },
  { group: 'Design', items: ['Figma', 'Adobe Illustrator', 'Adobe Photoshop'] },
  { group: 'Motion', items: ['Adobe After Effects', 'Premiere Pro', 'Blender'] },
  { group: 'AI', items: ['LLM APIs', 'AI agents', 'Workflow automation tools'] },
];

export const faq = [
  { q: 'How does a project start?', a: 'With a short call. We learn what you need, then send you a scope and a plan before any work begins.' },
  // confirm: typical timelines
  { q: 'How long does a project take?', a: 'It depends on the scope. We agree a schedule with you before work starts and share progress as we go.' },
  // confirm: pricing model
  { q: 'How is pricing set?', a: 'Each project is quoted on its scope after the first call, so you know the cost before we begin.' },
  // confirm: clients outside India
  { q: 'Do you work with clients outside India?', a: 'Yes. We are based in India and work remotely with clients wherever they are.' },
  // confirm: taking over existing work
  { q: 'Can you take over an existing website or product?', a: 'Yes. We start with a short review of the code or brand files, then tell you what we would keep and what we would change.' },
];
