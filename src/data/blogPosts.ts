/** `intro` shows before the bullets, `paragraphs` after them */
export type BlogSection = { heading: string; intro?: string; bullets?: string[]; paragraphs?: string[] }

export type BlogPost = {
  slug: string
  /** Page title, under 60 characters */
  title: string
  /** Search description, under 155 characters */
  description: string
  /** YYYY-MM-DD */
  published: string
  updated?: string
  image: { src: string; alt: string; width: number; height: number }
  /** The direct answer, shown first */
  answer: string
  sections: BlogSection[]
  faqs: { question: string; answer: string }[]
  /** YouTube video id, only when the video matches the topic */
  youtubeId?: string
  related: { label: string; href: string }[]
  sources?: { label: string; href: string }[]
}

// Newest first. Every fact must be true and checkable.
export const blogPosts: BlogPost[] = [
  {
    slug: 'what-to-keep-ready-for-prefab-house-quotation',
    title: 'What to Keep Ready for a Prefab House Quotation',
    description:
      'Floor plan, wall height, location and site access: the details you need for an accurate prefab house quotation, with a simple checklist.',
    published: '2027-01-01',
    image: {
      src: '/images/terrace/terrace-steel-structure-roof-trusses.webp',
      alt: 'Mild steel columns and roof trusses during prefab construction',
      width: 1600,
      height: 720,
    },
    answer:
      'To get an accurate prefab quotation, keep five things ready: a floor plan with dimensions, the wall height, the site location, the type of project and details of site access. Without these, any price is only a guess.',
    sections: [
      {
        heading: 'Why is there no fixed price per square foot?',
        paragraphs: [
          'Two buildings of the same size can cost very different amounts. One may have two rooms and one bathroom. The other may have ten rooms, taller walls and four bathrooms. The second one needs more steel, more wall panels and more plumbing.',
          'That is why a rate given over the phone, without a plan, often changes later.',
        ],
      },
      {
        heading: 'What should a floor plan show?',
        bullets: [
          'Outer length and width of the building',
          'Size of each room',
          'Position of internal walls, doors and windows',
          'Bathrooms and kitchen',
          'Wall height, from floor to roof',
          'Staircase, if there is one',
        ],
        paragraphs: [
          'A clear hand-drawn sketch with measurements is a good start if you do not have an architect’s drawing yet.',
        ],
      },
      {
        heading: 'What if you are building on an existing terrace?',
        intro:
          'A terrace floor needs more information, because the building below has to carry it. Keep these details ready too:',
        bullets: [
          'Whether the building is load-bearing or has columns and beams',
          'Its age, and any cracks or leaks',
          'How many floors it has now',
          'Photos of the terrace and the building from outside',
        ],
      },
      {
        heading: 'Why does site access matter?',
        paragraphs: [
          'Steel and panels have to reach the site and then be lifted into place. A narrow lane, a high floor or limited working hours can change the lifting method, the time and the cost. On one of our terrace projects in Trichy, material had to go up through a gap of only 2 to 3 feet, and work was possible only at night.',
        ],
      },
      {
        heading: 'What should you check in the quotation?',
        bullets: [
          'Which items are included, from steel structure to painting',
          'Which items are extra, such as civil work, foundation, transport and lifting',
          'Material brands and wall panel thickness',
          'Payment stages and timeline',
          'Structural and workmanship warranty',
        ],
        paragraphs: [
          'Compare quotations line by line. A lower total often means something has been left out.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I get a quotation from a photo or a reference image?',
        answer:
          'No. A photo shows the style, but not the dimensions. A floor plan with measurements and wall height is needed.',
      },
      {
        question: 'What is the smallest project SimplyPrefab takes up?',
        answer:
          'The minimum is 600 sq ft, and 1,000 sq ft or more is preferred. Some locations need a larger project.',
      },
      {
        question: 'Is the consultation free?',
        answer:
          'No. Consultations are paid, and the fee is adjusted against the project value if you confirm your project with us.',
      },
      {
        question: 'How long does a prefab project take?',
        answer:
          'Allow at least 60 days. The exact time depends on the project size, site location and payments being made on schedule.',
      },
    ],
    related: [
      { label: 'Terrace floor extensions', href: '/services/terrace-floor-extension' },
      { label: 'Completed projects', href: '/projects' },
      { label: 'Prefab FAQs', href: '/faqs' },
    ],
  },
]
