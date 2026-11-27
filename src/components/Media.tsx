import type { MediaSpec } from '../content/topics';
import './Media.css';

/**
 * Figma: image (742:2925) — responsive media block.
 * Width fills its container, height follows the locked 16:9 ratio.
 * type=image renders <img>, type=video renders <video>.
 */
export function Media({ media }: { media: MediaSpec }) {
  return (
    <figure className="media">
      {media.type === 'image' ? (
        <img className="media__asset" src={media.src} alt={media.alt} loading="lazy" />
      ) : (
        <video
          className="media__asset"
          poster={media.poster}
          src={media.src}
          controls={Boolean(media.src)}
          playsInline
          preload="none"
          aria-label={media.alt}
        />
      )}
    </figure>
  );
}
