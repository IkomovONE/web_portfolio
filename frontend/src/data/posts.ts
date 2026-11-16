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
  source?: string;
  body: string[];
  images?: PostImage[];
}

export const posts: Post[] = [
  {
    slug: "what-i-learned-at-junction-2026",
    title: "What I learned at Junction 2026",
    excerpt:
      "Junction 2026 is over, and I'm still processing how much I learned in those days. We didn't take home a prize, but the experience was worth every late night.",
    date: "2026-11-17",
    source: "First published on LinkedIn",
    body: [
      "Junction 2026 is over, and I'm still processing how much I learned in those days.",
      "We didn't take home a prize, but the experience was worth every late night: building under pressure, learning from the people around us, and seeing how much a small team can do in a short time.",
      "What stood out most was the pace. Every hour brought a new problem, a late idea or a fix that someone else had to unblock, and we learned to hand things over quickly and trust each other's work. Ideas that felt rough at breakfast looked sharper by the evening, and that taught me to show something early instead of waiting until it felt finished.",
      "The biggest takeaway for me is that a good idea only matters once it's clear to others, so explaining it well is as important as building it. Thank you Igor Zimarev, Maksim Vakulenko and Timofei Tsvetkov for being part of the weekend and pushing the project forward with me.",
      "I'm excited about what we built, and I'm looking forward to learning more at the next hackathon!",
    ],
    images: [
      { src: "/images/hackathon/team.jpg", alt: "The team at Junction 2026", width: 900, height: 1600 },
      { src: "/images/hackathon/stage-1.jpg", alt: "Presenting the project on the stage at Junction 2026", width: 1600, height: 900 },
      { src: "/images/hackathon/stage-2.jpg", alt: "The project on the big screen at Junction 2026", width: 1600, height: 900 },
    ],
  },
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
