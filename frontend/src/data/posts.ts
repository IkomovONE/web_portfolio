export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  draft: boolean;
  body: string[];
}

// Paragraphs wrapped in square brackets are placeholders to be replaced.
export const posts: Post[] = [
  {
    slug: "dev-server-behind-a-tunnel",
    title: "Why my dev server rejected its own tunnel",
    excerpt: "The page loaded, the sections did not. One setting fixed it, and the reason is worth knowing.",
    draft: true,
    body: [
      "The page loaded, but none of the client-side sections rendered. The browser console showed a blocked request to /_next/hmr from the tunnel hostname.",
      "Next.js blocks requests for dev-only assets from any hostname the dev server was not started on. Without the tunnel hostname on the allow list, the client never hydrates, so the page looks empty.",
      "The fix is one entry in next.config.ts: allowedDevOrigins, set to the bare hostname with no scheme and no port. A wildcard covers every route on the tunnel.",
      "[Add how you found the cause, what you tried first, and what you would check next time.]",
    ],
  },
  {
    slug: "portfolio-from-an-ipad",
    title: "Running a portfolio from an iPad",
    excerpt: "Three background services on a Mac, a stable address for each, and a link that signs the tablet in for thirty days.",
    draft: true,
    body: [
      "I wanted to keep building the site while away from my desk, using only an iPad. The Mac stays at home and does the work, and the iPad is a window onto it.",
      "Three launch agents keep the pieces running after a restart: the OpenCode service, the site's dev server, and a caffeinate process that stops the machine from sleeping. OpenTunnel gives each service a stable HTTPS address.",
      "Pairing starts with a one-time link that expires after five minutes. Once it is opened on the tablet, the session cookie lasts 30 days.",
      "[Add what broke on the first attempt and what you would change before doing it again.]",
    ],
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}
