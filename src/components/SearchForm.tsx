import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { useAppState } from '../state/context';
import { Button } from './Button';
import './SearchForm.css';

/** Figma: "Search Traits" prompt + Search field (89:150) + Button--Primary. */
export function SearchForm() {
  const { t } = useAppState();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (q) navigate(`/search?q=${encodeURIComponent(q)}`);
  };

  return (
    <form className="search-form" role="search" onSubmit={onSubmit}>
      <label className="search-form__prompt" htmlFor="trait-search">
        {t('search-prompt')}
      </label>
      <input
        id="trait-search"
        className="search-form__field"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={t('search-entry-placeholder')}
        autoComplete="off"
      />
      <Button type="submit" disabled={!query.trim()}>
        {t('search-button-label')}
      </Button>
    </form>
  );
}
