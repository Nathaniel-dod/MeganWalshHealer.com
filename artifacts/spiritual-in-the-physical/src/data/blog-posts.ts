export interface BlogSection {
  heading: string;
  paragraphs: string[];
}

export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  date: string;
  author: string;
  category: string;
  readingTime: string;
  lead: string[];
  sections: BlogSection[];
  faqHeading?: string;
  faqs?: BlogFaq[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'first-reiki-session-toledo',
    title: 'What to Expect at Your First Reiki Session in Toledo',
    metaTitle: 'Your First Reiki Session in Toledo: What to Expect',
    metaDescription:
      'New to Reiki? What happens before, during and after a first Reiki session with Megan Walsh in Toledo, Ohio, and how to book yours.',
    date: '2026-12-23',
    author: 'Megan Walsh',
    category: 'Reiki Healing',
    readingTime: '3 min read',
    lead: [
      "At your first Reiki session, you rest fully clothed while I use gentle Reiki techniques, and you don't need to know anything about Reiki beforehand. Below is how a session with me works in Toledo, from the moment I arrive to the rest of your day.",
      "Are you feeling overwhelmed, emotionally drained or stressed? Or do you simply need a little time for yourself? Reiki is a gentle, energy-based relaxation practice. Whether this is your very first session or you've had Reiki before, my intention is the same: a peaceful, welcoming, judgment-free space where you can let go of the outside world and focus on yourself.",
    ],
    sections: [
      {
        heading: 'Where sessions happen',
        paragraphs: [
          "I'm a mobile practitioner, so I come to you and set up wherever you're comfortable at home. I see clients across Toledo and the surrounding area, including Sylvania, Maumee, Perrysburg, Bowling Green, Monroe and Ann Arbor.",
        ],
      },
      {
        heading: 'Before your session',
        paragraphs: [
          "There's no special preparation. You don't need to read up on Reiki or arrive with a goal in mind.",
          "Wear something comfortable. You stay fully clothed for the whole session, so there's nothing to change into. When I arrive, we'll set up together and you can take a few minutes to settle in before we start.",
        ],
      },
      {
        heading: 'During your session',
        paragraphs: [
          "Once you're comfortable, I begin with gentle Reiki techniques. Your only job is to rest and receive.",
          "Every person's experience is unique. Some clients describe warmth, gentle sensations or a sense of calm. Others go into a deep state of relaxation, and some become so comfortable that they drift off to sleep. There's no right or wrong way to experience Reiki, so let yourself be present and come without expectations.",
          "You don't have to talk, do anything or make anything happen. This is your time.",
        ],
      },
      {
        heading: 'After your session',
        paragraphs: [
          'Be gentle with yourself afterwards. Whenever possible, plan a slower, more relaxed day.',
          'Give yourself permission to rest, drink some water, enjoy some quiet time and keep your schedule light. Think of it as a chance to keep putting yourself and your well-being first, instead of rushing straight back into a full day.',
        ],
      },
      {
        heading: 'A note on Reiki and medical care',
        paragraphs: [
          "Reiki is a relaxation practice. It doesn't replace care from your doctor or a mental health professional, so if you're under someone's care, keep following their advice. You're welcome to book a Reiki session alongside it.",
        ],
      },
      {
        heading: 'You deserve this time',
        paragraphs: [
          'You spend so much of your energy on the people and the world around you. Let a session be the hour where you pause, breathe, set down the tension of everyday life and reconnect with yourself.',
          'Come as you are. Bring an open heart, and allow yourself to receive.',
        ],
      },
      {
        heading: 'Booking your first session',
        paragraphs: [
          "You'll find session details and booking at [meganwalshhealer.com](https://meganwalshhealer.com), or call me at (734) 620-9449.",
          "When you choose a time, pick one where you won't have to rush off afterwards, so you can enjoy the slower day that follows.",
          'Your time to rest, restore and reconnect starts here.',
        ],
      },
    ],
    faqHeading: 'Questions people ask before their first session',
    faqs: [
      {
        question: 'What should I wear?',
        answer:
          "Comfortable clothes. You stay fully clothed the whole time, and there's nothing to change into.",
      },
      {
        question: 'Do I come to you, or do you come to me?',
        answer:
          'I come to you. I see clients in their own homes across Toledo and nearby towns in Ohio and southeast Michigan. You only need a quiet spot with enough room for me to set up.',
      },
      {
        question: 'What if I fall asleep?',
        answer:
          "That's completely fine. Some clients get so comfortable that they drift off. There's nothing you need to stay awake for.",
      },
    ],
  },
];

export function formatPostDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
