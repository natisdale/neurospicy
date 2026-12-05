import type { StringKey } from '../i18n/strings';
import hyperactivityFidget from '../assets/figma/hyperactivity-fidget.gif';
import impulsivityPoster from '../assets/figma/impulsivity-video-poster.png';
import attentionPoster from '../assets/figma/attention-video-poster.png';
import bookScatteredMinds from '../assets/figma/book-scattered-minds.jpg';
import bookAdhd2 from '../assets/figma/book-adhd-2.jpg';
import bookAdhdIsAwesome from '../assets/figma/book-adhd-is-awesome.jpg';

/** Figma "color-codes" collection modes. */
export type Theme =
  | 'general'
  | 'adhd'
  | 'autism'
  | 'dyslexia'
  | 'dyspraxia'
  | 'dyscalculia'
  | 'tourettes'
  | 'executive-function';

export type MediaSpec =
  | { type: 'image'; src: string; alt: string }
  /**
   * Figma can't export video fills, so only the poster frame is available.
   * Drop the clip into /public/media and set `src: publicUrl('media/impulsivity.mp4')`.
   */
  | { type: 'video'; poster: string; src?: string; alt: string };

/**
 * URL for a file in /public. Prefixes Vite's `base` so it also works when the site
 * is served from a subfolder (GitHub Pages: /neurospicy/).
 */
export const publicUrl = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

export type TraitPage =
  /** Executive Function trait pages: "section" component, two paragraphs. */
  | { kind: 'section'; paragraphs: StringKey[] }
  /** ADHD trait pages: paragraphs followed by the "image" component. */
  | { kind: 'media'; paragraphs: StringKey[]; media: MediaSpec; spacious?: boolean }
  /** Working Memory: a stack of section-header + section-lead pairs. */
  | { kind: 'subsections'; items: { label: StringKey; lead: StringKey }[] }
  /** Placeholder pages using the "under-construction" component. */
  | { kind: 'under-construction' };

export type Trait = {
  slug: string;
  /** Label on the parent topic's section-header. */
  label: StringKey;
  /** Header title on the trait page (defaults to label). */
  title?: StringKey;
  page: TraitPage;
};

export type Book = { title: string; cover: string };

export type Topic = {
  slug: string;
  theme: Theme;
  title: StringKey;
  /** Short label used on the home logo, e.g. "ASD". */
  logoLabel?: StringKey;
  intro?: StringKey;
  traits: Trait[];
  /** Every neurotype tree ends with a link to Executive Function. */
  linksToExecutiveFunction: boolean;
  readingList?: Book[];
  sections?: { label: StringKey; paragraphs: StringKey[]; media?: MediaSpec }[];
};

/** Trait page built from the Figma `section` component: an intro, a presentation and (usually) an accommodation paragraph. */
const section = (slug: string, label: StringKey, paragraphs: StringKey[]): Trait => ({
  slug,
  label,
  page: { kind: 'section', paragraphs },
});

export const topics: Topic[] = [
  {
    slug: 'executive-function',
    theme: 'executive-function',
    title: 'executive-function',
    intro: 'ef-intro',
    linksToExecutiveFunction: false,
    traits: [
      {
        slug: 'self-awareness',
        label: 'self-awareness',
        page: { kind: 'section', paragraphs: ['ef-self-awareness-intro', 'ef-self-awareness-presentation'] },
      },
      {
        slug: 'inhibition',
        label: 'inhibition',
        page: { kind: 'section', paragraphs: ['ef-inhibition-intro', 'ef-inhibition-presentation'] },
      },
      {
        slug: 'organization',
        label: 'organization',
        page: { kind: 'section', paragraphs: ['ef-organization-intro', 'ef-organization-presentation'] },
      },
      {
        slug: 'working-memory',
        label: 'working-memory',
        page: {
          kind: 'subsections',
          items: [
            { label: 'verbal', lead: 'wm-verbal-presentation' },
            { label: 'nonverbal', lead: 'wm-nonverbal-presentation' },
            { label: 'mathematical', lead: 'wm-math-presentation' },
          ],
        },
      },
      {
        slug: 'emotional-regulation',
        label: 'emotional-regulation',
        page: { kind: 'section', paragraphs: ['ef-emotions-intro', 'ef-emotions-presentation'] },
      },
      {
        slug: 'self-motivation',
        label: 'self-motivation',
        page: { kind: 'section', paragraphs: ['ef-self-motivation-intro', 'ef-self-motivation-presentation'] },
      },
    ],
  },
  {
    slug: 'adhd',
    theme: 'adhd',
    title: 'adhd',
    intro: 'adhd-intro',
    linksToExecutiveFunction: true,
    traits: [
      {
        slug: 'attention-regulation',
        label: 'attention-regulation',
        title: 'attention',
        page: {
          kind: 'media',
          paragraphs: ['attention-intro'],
          media: { type: 'video', poster: attentionPoster, alt: 'A person reading at a desk, losing focus' },
        },
      },
      {
        slug: 'hyperactivity',
        label: 'hyperactivity',
        page: {
          kind: 'media',
          spacious: true,
          paragraphs: ['hyperactivity-presentation', 'hyperactivity-accommodation'],
          media: { type: 'image', src: hyperactivityFidget, alt: 'Line drawing of a hand fidgeting with a small object' },
        },
      },
      {
        slug: 'impulsivity',
        label: 'impulsivity',
        page: {
          kind: 'media',
          paragraphs: ['impulsivity-intro'],
          media: { type: 'video', poster: impulsivityPoster, alt: 'Illustrated highway traffic heading into a city' },
        },
      },
    ],
    readingList: [
      { title: 'Scattered Minds', cover: bookScatteredMinds },
      { title: 'ADHD 2.0', cover: bookAdhd2 },
      { title: 'ADHD is Awesome', cover: bookAdhdIsAwesome },
    ],
    sections: [{ label: 'medication', paragraphs: ['adhd-medication-intro'] }],
  },
  {
    slug: 'dyslexia',
    theme: 'dyslexia',
    title: 'dyslexia',
    intro: 'dyslexia-intro',
    linksToExecutiveFunction: true,
    traits: [
      section('reading-fluency', 'reading-fluency', ['reading-fluency-intro', 'reading-fluency-presentation']),
      section('word-recognition', 'word-recognition', ['word-rec-intro', 'word-rec-presentation']),
      section('phonological-processing', 'phonological-processing', ['phonology-intro', 'phonology-presentation']),
      section('spelling-written-expression', 'spelling-writing', ['spelling-writing-intro', 'spelling-writing-presentation', 'spelling-writing-accommodation']),
      section('rapid-automatized-naming', 'rapid-automatized-naming', ['naming-intro', 'naming-presentation']),
    ],
  },
  {
    slug: 'autism',
    theme: 'autism',
    title: 'Autism',
    intro: 'asd-intro',
    logoLabel: 'asd',
    linksToExecutiveFunction: true,
    traits: [
      section('communication-interaction', 'communication-interaction', ['communication-intro', 'communication-presentation', 'communication-accommodation']),
      section('repetition-restriction', 'repetition-restriction', ['repetition-intro', 'repetition-presentation', 'repetition-accommodation']),
      section('sensory-processing', 'sensory-processing', ['sensory-intro', 'sensory-presentation', 'sensory-accommodation']),
      section('language-development', 'language-development', ['language-intro', 'language-presentation', 'language-accommodation']),
      section('adaptive-functioning', 'adaptive-functioning', ['adaptive-intro', 'adaptive-presentation', 'adaptive-accommodation']),
      section('cognitive-profile-spikes', 'cognitive-profile-spikes', ['spikes-intro', 'spikes-presentation', 'spikes-accommodation']),
    ],
  },
  {
    slug: 'dyspraxia',
    theme: 'dyspraxia',
    title: 'dyspraxia',
    intro: 'dyspraxia-intro',
    linksToExecutiveFunction: true,
    traits: [
      section('gross-motor-skills', 'gross-motor-skills', ['gsm-intro', 'gsm-presentation', 'gsm-accommodation']),
      section('fine-motor-skills', 'fine-motor-skills', ['fsm-intro', 'fsm-presentation', 'fsm-accommodation']),
      section('motor-planning', 'motor-planning', ['motor-planning-intro', 'motor-planning-presentation', 'motor-planning-accommodation']),
      section('bilateral-coordination', 'bilateral-coordination', ['bilateral-coordination-intro', 'bilateral-coordination-presentation', 'bilateral-coordination-accommodation']),
      section('proprioception', 'proprioception', ['proprioception-intro', 'proprioception-presentation', 'proprioception-accommodation']),
    ],
  },
  {
    slug: 'dyscalculia',
    theme: 'dyscalculia',
    title: 'dyscalculia',
    intro: 'dyscalculia-intro',
    linksToExecutiveFunction: true,
    traits: [
      section('number-sense', 'number-sense', ['number-sense-intro', 'number-sense-presentation', 'number-sense-accommodation']),
      section('numerical-facts', 'numerical-facts', ['numerical-facts-intro', 'numerical-facts-presentation', 'numerical-facts-accommodation']),
      section('calculation-procedures', 'calculation-procedures', ['calculation-intro', 'calculation-presentation', 'calculation-accommodation']),
      section('math-anxiety', 'math-anxiety', ['math-anxiety-intro', 'math-anxiety-presentation', 'math-anxiety-accommodation']),
      section('visual-spatial', 'visual-spatial-skills', ['visual-spatial-intro', 'visual-spatial-presentation', 'visual-spatial-accommodation']),
    ],
  },
  {
    slug: 'tourettes',
    theme: 'tourettes',
    title: 'tourette',
    intro: 'tourette-intro',
    linksToExecutiveFunction: true,
    traits: [
      section('tic-phenomenology', 'tic-phenomenology', ['tic-phenomenology-intro', 'tic-phenomenology-presentation', 'tic-phenomenology-accommodation']),
      section('premonitory-urges', 'premonitory-urges', ['premonitory-urges-intro', 'premonitory-urges-presentation', 'premonitory-urges-accommodation']),
      section('tic-suppression-ability', 'tic-suppression-ability', ['tic-suppression-intro', 'tic-suppression-presentation', 'tic-suppression-accommodation']),
    ],
  },
];

export const topicBySlug = (slug: string | undefined) => topics.find((t) => t.slug === slug);

export const traitPath = (topic: Topic, trait: Trait) => `/${topic.slug}/${trait.slug}`;
