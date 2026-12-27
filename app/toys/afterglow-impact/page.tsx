import Image from 'next/image';
import Link from 'next/link';

import { TOY_CATALOG } from '@/data/toys/catalog';
import { buildToyMetadata } from '@/lib/toys/metadata';
import styles from '../message-in-a-bottle/module.module.css';
import shelfStyles from '../toys.module.css';

const toy = TOY_CATALOG.find(({ id }) => id === 'afterglow-impact')!;
const PLAY_PATH = '/toys/afterglow-impact/play.html';
const cover = {
  src: '/toys/afterglow-impact/cover.jpg',
  alt: 'A red convertible driving down a city road lined with brick buildings in low evening light',
  width: 1024,
  height: 768,
};

export const metadata = buildToyMetadata({
  title: toy.title,
  description: toy.description,
  path: toy.href,
  image: cover,
});

export default function AfterglowImpactPage() {
  return (
    <main className={`${shelfStyles.page} ${styles.module}`}>
      <Link className={styles.back} href="/toys">← All toys</Link>
      <header className={shelfStyles.header}>
        <p className={styles.eyebrow}>Arcade racer · Plays in your browser</p>
        <h1>{toy.title}</h1>
        <p>{toy.description}</p>
      </header>

      <a href={PLAY_PATH} aria-label="Play Afterglow Impact">
        <Image
          className={styles.hero}
          src={cover.src}
          alt={cover.alt}
          width={cover.width}
          height={cover.height}
          sizes="(max-width: 1012px) calc(100vw - 32px), 980px"
          priority
        />
      </a>

      <div className={`${styles.intro} ${styles.actions}`}>
        <a className={styles.primary} href={PLAY_PATH}>Start driving →</a>
      </div>

      <section aria-labelledby="how-it-plays" className={styles.details}>
        <h2 id="how-it-plays">How it plays</h2>
        <ul>
          <li>Slam the three rivals into traffic, or pin them on the rail and grind.</li>
          <li>Nudge slower traffic from behind to send it flying.</li>
          <li>Oncoming lanes, drifts and near misses fill your boost.</li>
          <li>The game is still a test stretch: one loop of road, no finish line.</li>
        </ul>
      </section>

      <section aria-labelledby="controls" className={styles.details}>
        <h2 id="controls">Controls</h2>
        <ul>
          <li>You need a keyboard or a gamepad.</li>
          <li>Arrow keys or WASD to drive, Shift to boost, Space to drift, C for the camera, P to pause.</li>
          <li>It has sound and music. Press M to mute, N for the next track.</li>
        </ul>
      </section>
    </main>
  );
}
