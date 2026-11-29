import { useLocation, useNavigate } from 'react-router';
import { PrintTray } from '../components/PrintTray';
import { SectionHeader } from '../components/Tree';
import { stripeVariantFor } from '../components/stripeVariant';
import { topicBySlug, traitPath, type Topic } from '../content/topics';
import { useAppState } from '../state/context';
import './PrintWorksheetsPage.css';

/** Worksheet order in print-worksheets (550:4187). Each topic gets a notes page, then a doodles page. */
const WORKSHEET_TOPICS = ['adhd', 'autism', 'dyspraxia', 'dyscalculia', 'tourettes', 'dyslexia'];
const KINDS = ['notes', 'doodles'] as const;
type Kind = (typeof KINDS)[number];

/**
 * Figma: ADHD-Log-1 / ADHD-Log-2 and siblings (917:11544…) — a landscape Letter page in the
 * `Paper` layout mode: the topic's trait tree (its traits, then Executive Function's) beside
 * ruled lines for notes, or open space for doodles.
 */
function Worksheet({ topic, kind }: { topic: Topic; kind: Kind }) {
  const { t } = useAppState();
  const ef = topicBySlug('executive-function')!;
  const rows = [
    ...topic.traits.map((trait, i) => ({
      trait,
      topic,
      // The topic's last trait fades into the Executive Function rows below it.
      variant: i === topic.traits.length - 1 ? ('next-to-last' as const) : ('default' as const),
    })),
    ...ef.traits.map((trait, i) => ({ trait, topic: ef, variant: stripeVariantFor(i, ef.traits.length) })),
  ];
  const heading = t(kind === 'notes' ? 'worksheet-notes' : 'worksheet-doodles', { topic: t(topic.title) });

  return (
    <section className="worksheet-page" data-theme={topic.theme} aria-label={heading}>
      <div className="worksheet-page__tree">
        <div className="worksheet-page__title-box">
          <p className="worksheet-page__wordmark">NEURⓘSPICY</p>
        </div>
        {rows.map((row) => (
          <SectionHeader
            key={row.trait.slug + row.topic.slug}
            to={traitPath(row.topic, row.trait)}
            variant={row.variant}
            theme={row.topic === ef ? ef.theme : undefined}
          >
            {t(row.trait.label)}
          </SectionHeader>
        ))}
      </div>
      <div className={`worksheet-page__space worksheet-page__space--${kind}`}>
        <h2 className="worksheet-page__heading">{heading}</h2>
        {kind === 'notes' && <div className="worksheet-page__lines" aria-hidden="true" />}
      </div>
    </section>
  );
}

/**
 * Figma: print-worksheets (550:4187), opened as an overlay from the Notes page's Get Worksheets
 * button. Print preview of every worksheet plus print-button-tray (close and print).
 */
export function PrintWorksheetsPage() {
  const { t } = useAppState();
  const navigate = useNavigate();
  const location = useLocation();
  // Close overlay: back to where it was opened from, or Notes on a direct visit.
  const close = () => (location.key === 'default' ? navigate('/notes') : navigate(-1));
  const worksheetTopics = WORKSHEET_TOPICS.map((slug) => topicBySlug(slug)!);

  return (
    <div className="print-worksheets layout-paper">
      <h1 className="visually-hidden">{t('get-worksheets')}</h1>
      <PrintTray onClose={close} />
      <div className="print-worksheets__pages">
        {KINDS.flatMap((kind) =>
          worksheetTopics.map((topic) => <Worksheet key={`${kind}-${topic.slug}`} topic={topic} kind={kind} />),
        )}
      </div>
    </div>
  );
}
