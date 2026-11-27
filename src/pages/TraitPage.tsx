import { useParams } from 'react-router';
import { ContextButtons } from '../components/ContextButtons';
import { Header } from '../components/Header';
import { Page } from '../components/Layout';
import { Media } from '../components/Media';
import { Section, SectionHeader, SectionLead, Tree } from '../components/Tree';
import { topicBySlug } from '../content/topics';
import { useAppState } from '../state/context';
import { NotFoundPage } from './NotFoundPage';
import './TraitPage.css';

/** Figma: trait screens (self-awareness, Impulsivity, Working Memory, reading-fluency, …). */
export function TraitPage() {
  const { topic: topicSlug, trait: traitSlug } = useParams();
  const { t } = useAppState();
  const topic = topicBySlug(topicSlug);
  const trait = topic?.traits.find((tr) => tr.slug === traitSlug);
  if (!topic || !trait) return <NotFoundPage />;

  const { page } = trait;
  const title = t(trait.title ?? trait.label);
  const backTo = `/${topic.slug}`;

  if (page.kind === 'subsections') {
    return (
      <Page theme={topic.theme} header={<Header title={title} variant="connected" backTo={backTo} />}>
        <Tree>
          {page.items.flatMap((item) => [
            <SectionHeader key={`${item.label}-h`}>{t(item.label)}</SectionHeader>,
            <SectionLead key={`${item.label}-l`}>{t(item.lead)}</SectionLead>,
          ])}
        </Tree>
        <ContextButtons theme={topic.theme} />
      </Page>
    );
  }

  return (
    <Page
      theme={topic.theme}
      header={<Header title={title} backTo={backTo} />}
      className={page.kind === 'under-construction' ? 'trait trait--centered' : 'trait'}
    >
      {page.kind === 'section' && (
        <Section>
          {page.paragraphs.map((p) => (
            <p key={p} className="paragraph">
              {t(p)}
            </p>
          ))}
        </Section>
      )}

      {page.kind === 'media' && (
        <div className={`trait-media${page.spacious ? ' trait-media--spacious' : ''}`}>
          {page.paragraphs.map((p) => (
            <p key={p} className="paragraph">
              {t(p)}
            </p>
          ))}
          <Media media={page.media} />
        </div>
      )}

      {page.kind === 'under-construction' && (
        <div className="under-construction">
          <p className="paragraph">{t('under-construction')}</p>
        </div>
      )}

      {page.kind !== 'under-construction' && <ContextButtons theme={topic.theme} />}
    </Page>
  );
}
