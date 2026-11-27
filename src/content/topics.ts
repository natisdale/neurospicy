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

const uc = (slug: string, label: StringKey): Trait => ({ slug, label, page: { kind: 'under-construction' } });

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
      uc('reading-fluency', 'reading-fluency'),
      uc('word-recognition', 'word-recognition'),
      uc('phonological-processing', 'phonological-processing'),
      uc('spelling-written-expression', 'spelling-written-expression'),
      uc('rapid-automatized-naming', 'rapid-automatized-naming'),
    ],
  },
  {
    slug: 'autism',
    theme: 'autism',
    title: 'Autism',
    logoLabel: 'asd',
    linksToExecutiveFunction: true,
    traits: [
      uc('communication-interaction', 'communication-interaction'),
      uc('repetition-restriction', 'repetition-restriction'),
      uc('sensory-processing', 'sensory-processing'),
      uc('language-development', 'language-development'),
      uc('adaptive-functioning', 'adaptive-functioning'),
      uc('cognitive-profile-spikes', 'cognitive-profile-spikes'),
    ],
  },
  {
    slug: 'dyspraxia',
    theme: 'dyspraxia',
    title: 'dyspraxia',
    linksToExecutiveFunction: true,
    traits: [
      uc('gross-motor-skills', 'gross-motor-skills'),
      uc('fine-motor-skills', 'fine-motor-skills'),
      uc('motor-planning', 'motor-planning'),
      uc('bilateral-coordination', 'bilateral-coordination'),
      uc('proprioception', 'proprioception'),
    ],
  },
  {
    slug: 'dyscalculia',
    theme: 'dyscalculia',
    title: 'dyscalculia',
    linksToExecutiveFunction: true,
    traits: [
      uc('number-sense', 'number-sense'),
      uc('numerical-facts', 'numerical-facts'),
      uc('calculation-procedures', 'calculation-procedures'),
      uc('math-anxiety', 'math-anxiety'),
      uc('visual-spatial', 'visual-spatial'),
    ],
  },
  {
    slug: 'tourettes',
    theme: 'tourettes',
    title: 'tourette',
    linksToExecutiveFunction: true,
    traits: [
      uc('tic-phenomenology', 'tic-phenomenology'),
      uc('premonitory-urges', 'premonitory-urges'),
      uc('tic-suppression-ability', 'tic-suppression-ability'),
    ],
  },
];

export const topicBySlug = (slug: string | undefined) => topics.find((t) => t.slug === slug);

export const traitPath = (topic: Topic, trait: Trait) => `/${topic.slug}/${trait.slug}`;
