import { useParams } from 'react-router';
import { ContextButtons } from '../components/ContextButtons';
import { Header } from '../components/Header';
import { Page } from '../components/Layout';
import { Media } from '../components/Media';
import { ReadingList } from '../components/ReadingList';
import { Section, SectionHeader, SectionLead, Tree } from '../components/Tree';
import { stripeVariantFor } from '../components/stripeVariant';
import { topicBySlug, traitPath } from '../content/topics';
import type { StringKey } from '../i18n/strings';
import { useAppState } from '../state/context';
import { NotFoundPage } from './NotFoundPage';

/** Figma: ADHD, Executive Function, Dyslexia, Autism, Dyspraxia, Dyscalculia, Tourettes. */
export function TopicPage() {
  const { topic: slug } = useParams();
  const { t } = useAppState();
  const topic = topicBySlug(slug);
  if (!topic) return <NotFoundPage />;

  const rows: { label: StringKey; to: string }[] = topic.traits.map((trait) => ({
    label: trait.label,
    to: traitPath(topic, trait),
  }));
  if (topic.linksToExecutiveFunction) rows.push({ label: 'executive-function', to: '/executive-function' });

  return (
    <Page theme={topic.theme} header={<Header title={t(topic.title)} variant="connected" backTo="/" />}>
      <Tree>
        {topic.intro && <SectionLead>{t(topic.intro)}</SectionLead>}
        {rows.map((row, i) => (
          <SectionHeader key={row.to} to={row.to} variant={stripeVariantFor(i, rows.length)}>
            {t(row.label)}
          </SectionHeader>
        ))}
      </Tree>

      {topic.readingList && <ReadingList title={t('recommended-reading')} books={topic.readingList} />}

      {topic.sections?.map((section) => (
        <Section key={section.label} label={t(section.label)}>
          {section.paragraphs.map((p) => (
            <p key={p} className="paragraph">
              {t(p)}
            </p>
          ))}
          {section.media && <Media media={section.media} />}
        </Section>
      ))}

      <ContextButtons theme={topic.theme} />
    </Page>
  );
}
