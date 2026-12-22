import { type CSSProperties } from 'react';
import '../styles/entrance.css';

export type Segment = { text: string; key?: boolean };

/**
 * Splits the headline into masked words for the reveal. Punctuation glued
 * to a word ("getiren," in Turkish) stays in that word's mask, so it can
 * never wrap onto a line of its own; the key words keep their class.
 * Hyphenated compounds ("Social-Media-Marketing") get one mask per part:
 * as a single mask they would wrap inside it and push the next word onto
 * a new line. `joined` marks a part that follows without a space.
 */
type Word = { segments: Segment[]; joined?: boolean };

function headlineWords(parts: Segment[]): Word[] {
  const words: Word[] = [];
  let glue = false;
  for (const part of parts) {
    for (const token of part.text.split(/(\s+)/)) {
      if (!token) continue;
      if (/^\s+$/.test(token)) {
        glue = false;
        continue;
      }
      token.split(/(?<=-)(?=.)/).forEach((text, i) => {
        const segment = { text, key: part.key };
        if (i === 0 && glue && words.length) words[words.length - 1].segments.push(segment);
        else words.push({ segments: [segment], joined: i > 0 });
      });
      glue = true;
    }
  }
  return words;
}

/**
 * The page's h1, whose words rise out of masks one after another when an
 * ancestor carries .hero-play (styles/entrance.css). Shared by the
 * homepage and the service pages so both open in the same voice.
 */
export default function MaskedHeadline({ parts, className }: { parts: Segment[]; className: string }) {
  return (
    <h1 className={className}>
      {headlineWords(parts).map((word, i) => (
        <span key={i}>
          {i > 0 && !word.joined && ' '}
          <span className="hero-word-mask">
            <span className="hero-word" style={{ '--d': `${0.1 + i * 0.045}s` } as CSSProperties}>
              {word.segments.map((seg, j) =>
                seg.key ? <span key={j} className="hero-key">{seg.text}</span> : seg.text
              )}
            </span>
          </span>
        </span>
      ))}
    </h1>
  );
}
