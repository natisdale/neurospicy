import { Header } from '../components/Header';
import { Page } from '../components/Layout';
import { useAppState } from '../state/context';
import adhdNotes from '../assets/figma/worksheet-adhd-notes.png';
import adhdDoodles from '../assets/figma/worksheet-adhd-doodles.png';
import autismNotes from '../assets/figma/worksheet-autism-notes.png';
import autismDoodles from '../assets/figma/worksheet-autism-doodles.png';
import './WorksheetsPage.css';

const worksheets = [
  { src: adhdNotes, file: 'neurospicy-adhd-notes.png', alt: 'ADHD traits worksheet with lined space for notes' },
  { src: adhdDoodles, file: 'neurospicy-adhd-doodles.png', alt: 'ADHD traits worksheet with open space for doodles' },
  { src: autismNotes, file: 'neurospicy-autism-notes.png', alt: 'Autism traits worksheet with lined space for notes' },
  {
    src: autismDoodles,
    file: 'neurospicy-autism-doodles.png',
    alt: 'Autism traits worksheet with open space for doodles',
  },
];

/** Figma: download-worksheets (550:4187). Each worksheet downloads when tapped. */
export function WorksheetsPage() {
  const { t } = useAppState();
  return (
    <Page header={<Header title="NEURⓘSPICY" wordmark backTo="/notes" />} className="worksheets">
      <h2 className="visually-hidden">{t('get-worksheets')}</h2>
      {worksheets.map((w) => (
        <a key={w.file} className="worksheets__item" href={w.src} download={w.file}>
          <img src={w.src} alt={w.alt} loading="lazy" />
        </a>
      ))}
    </Page>
  );
}
