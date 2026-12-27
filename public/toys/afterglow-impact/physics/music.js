// The soundtrack: a small, visible YouTube player that runs down an arcade-racing playlist.
export const TRACKS = [
  ['1J9ffRgADRU', "Daytona USA: Let's Go Away"], ['7za6T93wnZ8', 'OutRun: Splash Wave'], ['Pa8p5AgUb0w', 'Daytona USA: Sky High'], ['9BcI2Cz_Yyw', 'OutRun: Magical Sound Shower'],
  ['SBzPpVcKmYU', 'Daytona USA: The King of Speed'], ['uJkK83jJFuE', 'Ridge Racer: Rare Hero'], ['k0nz1JGKG2g', 'Sega Rally: Getting Muddy'], ['NabgS_isxQ4', 'Daytona USA: Pounding Pavement'],
  ['BCmmfVPp8Qc', 'OutRun 2: Night Flight'], ['GnbB-pBhwRs', 'Sega Super GT: Groovin Daylight'], ['-WqthBfTKuk', 'OutRun: Passing Breeze'], ['1-hcM54147c', 'OutRun 2: Life Was a Bore'],
];
export class Music {
  constructor(box, label) { this.box = box; this.label = label; this.i = 0; this.want = false; this.muted = false; this.fails = 0; this.log = [];
    const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.onerror = () => { label.textContent = 'Music could not load'; }; window.onYouTubeIframeAPIReady = () => this.make(); document.head.append(s); }
  make() { this.p = new window.YT.Player(this.box, { width: 240, height: 200, host: 'https://www.youtube-nocookie.com', videoId: TRACKS[0][0], playerVars: { playsinline: 1, rel: 0, disablekb: 1, origin: location.origin }, events: {
    onReady: () => { this.ready = true; this.p.setVolume(60); if (this.muted) this.p.mute(); this.say(); if (this.want) this.p.playVideo(); },
    onStateChange: e => { if (e.data === 1) { this.fails = 0; this.state = 'playing'; } if (e.data === 0) this.skip(1); },
    // Some videos refuse to play outside YouTube: move on, but never spin round the list forever
    onError: e => { this.log.push([TRACKS[this.i][0], e.data]); if (++this.fails < TRACKS.length) this.skip(1); else this.label.textContent = 'YouTube would not play these tracks here'; } } }); }
  say() { this.label.textContent = TRACKS[this.i][1]; }
  skip(d) { if (!this.ready) return; this.i = (this.i + d + TRACKS.length) % TRACKS.length; this.say(); this.want ? this.p.loadVideoById(TRACKS[this.i][0]) : this.p.cueVideoById(TRACKS[this.i][0]); }
  play() { this.want = true; if (this.ready) this.p.playVideo(); }
  pause() { this.want = false; if (this.ready) this.p.pauseVideo(); }
  mute(on) { this.muted = on; if (this.ready) on ? this.p.mute() : this.p.unMute(); }
}
