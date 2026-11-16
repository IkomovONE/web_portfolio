export interface PostImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  body: string[];
  images?: PostImage[];
}

export const posts: Post[] = [
  {
    slug: "first-time-working-on-an-ipad",
    title: "First time working on an iPad while travelling",
    excerpt:
      "I wanted to keep building the site away from my desk, using only an iPad. The Mac stayed at home and did the work, and the iPad became a window onto it.",
    date: "2026-10-26",
    body: [
      "I wanted to keep building the site while away from my desk, using only an iPad. The laptop stayed at home. It runs the code, and the iPad is a window onto it.",
      "Getting there took a short setup. The Mac runs three background services: the coding agent, the site's development server, and a process that keeps the machine awake. Each one gets a stable public address through a tunnel, so the iPad can reach it from any network, including mobile data.",
      "Connecting the iPad is a one-time step. A pairing link works once and expires after five minutes. Once it is opened on the tablet, the session stays signed in for 30 days, so I did not have to repeat it during the trip.",
      "Steering the work from the iPad turned out to be the comfortable part. Writing a request, reading the answer, and previewing the page in Safari suit a tablet well. Reading long diffs and build errors on a ten inch screen is slower, and I would plan for that.",
      "The first lesson was about restarts. The coding agent runs inside the same service that can be restarted from the same window, so restarting it ends the session you are working in. It is worth knowing before you try it.",
    ],
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

export function formatPostDate(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}
