import { Link, useSearchParams } from 'react-router';
import { Header } from '../components/Header';
import { Page } from '../components/Layout';
import { topics, traitPath, type Theme } from '../content/topics';
import { strings, type StringKey } from '../i18n/strings';
import { useAppState } from '../state/context';
import './SearchPage.css';

type Entry = { key: string; label: StringKey; to: string; theme: Theme };

/** Every topic and trait is searchable by its label in either language. */
const index: Entry[] = topics.flatMap((topic) => [
  { key: topic.slug, label: topic.title, to: `/${topic.slug}`, theme: topic.theme },
  ...topic.traits.map((trait) => ({
    key: `${topic.slug}/${trait.slug}`,
    label: trait.label,
    to: traitPath(topic, trait),
    theme: topic.theme,
  })),
]);

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');

/** Figma: search-results (733:5351). */
export function SearchPage() {
  const { t } = useAppState();
  const [params] = useSearchParams();
  const query = (params.get('q') ?? '').trim();
  const q = normalize(query);

  const results = q
    ? index.filter((entry) =>
        [strings.en[entry.label], strings.es[entry.label]].some((label) => normalize(label).includes(q)),
      )
    : [];

  const heading =
    results.length === 0
      ? t('no-matches')
      : results.length === 1
        ? t('match-found')
        : t('matches-found', { count: results.length });

  return (
    <Page header={<Header title={t('search-results')} />} className="search-results">
      <h2 className="search-results__count" aria-live="polite">
        {heading}
      </h2>
      <ul className="search-results__list">
        {results.map((entry) => (
          <li key={entry.key} data-theme={entry.theme}>
            <Link className="search-results__result" to={entry.to}>
              {t(entry.label)}
            </Link>
          </li>
        ))}
      </ul>
    </Page>
  );
}
