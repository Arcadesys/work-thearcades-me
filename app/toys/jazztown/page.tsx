import Image from 'next/image';
import Link from 'next/link';

import { TOY_CATALOG } from '@/data/toys/catalog';
import { buildToyMetadata } from '@/lib/toys/metadata';
import styles from './jazztown.module.css';

const game = TOY_CATALOG.find(({ id }) => id === 'jazztown')!;
const play = '/toys/jazztown/play.html';
const cover = game.image!;

export const metadata = buildToyMetadata({
  title: game.title,
  description: game.description,
  path: game.href,
  image: cover,
});

export default function JazztownPage() {
  return (
    <main className={styles.page}>
      <Link className={styles.back} href="/toys">
        <span aria-hidden="true">←</span> All toys
      </Link>
      <section className={styles.scene} aria-labelledby="game-title">
        <div className={styles.intro}>
          <p className={styles.location}>Clampett · Halsted Street</p>
          <h1 id="game-title">{game.title}</h1>
          <p>{game.description}</p>
          <div className={styles.actions}>
            <a className={styles.play} href={play}>
              Walk into Jazztown <span aria-hidden="true">→</span>
            </a>
            <a href={play + '#visit/benny'}>Follow Benny to the White Rabbit</a>
          </div>
        </div>
        <Image
          className={styles.cover}
          src={cover.src}
          alt={cover.alt}
          width={cover.width}
          height={cover.height}
          sizes="(max-width: 760px) 100vw, (max-width: 1320px) 58vw, 750px"
          priority
        />
      </section>

      <section className={styles.guide} aria-labelledby="how-to-play">
        <h2 id="how-to-play">Your first walk</h2>
        <div className={styles.instructions}>
          <p><strong>Look around</strong>Use WASD to walk and the arrow keys to look. On a touch screen, tap the arrows and drag the view.</p>
          <p><strong>Step inside</strong>Walk through a door or open Places to visit any of the 16 bars, shops and theaters on Halsted.</p>
          <p><strong>Join in</strong>Choose Talk or Join, then pick a reply. Turn on sound to overhear the toons, or follow along with captions.</p>
        </div>
        <a className={styles.cast} href={play + '#cast'}>Meet all 73 toons <span aria-hidden="true">→</span></a>
        <h2>Recorded moments or live chat</h2>
        <p className={styles.voices}>
          Recorded conversations work without an account. For live replies from Benny,
          Fenton, Valerie and Ky, open <strong>Controls</strong> and choose <strong>Live chat</strong>.
          You’ll need your own ElevenLabs key and credits. The game can find your Jazztown
          agents or ask before creating missing ones in your account.
        </p>
        <p className={styles.note}>
          This 3D game downloads about 50 MB when you start. It needs WebGL 2.
          If the walk feels slow, open Controls and set Graphics to Performance.
        </p>
      </section>
    </main>
  );
}
