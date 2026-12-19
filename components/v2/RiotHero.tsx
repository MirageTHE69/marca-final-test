import MediaSlot from '@/components/MediaSlot';
import { asMedia, videoUrl } from '@/lib/media';
import type { Home } from '@/payload/payload-types';

/**
 * Same structure as HeroSection — full-bleed film, centred wordmark with
 * the serif tagline, and the positioning line along the bottom.
 */
export default function RiotHero({ data }: { data: Home['hero'] }) {
  return (
    <section
      id="top"
      style={{
        position: 'relative',
        minHeight: 'min(92vh, 900px)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden',
        background: 'var(--r-black)',
        // Extra room at the bottom for the curved client band that overlaps the film.
        padding: 'clamp(28px,5vh,52px) clamp(18px,4vw,44px) calc(clamp(24px,4vh,44px) + var(--wave-overlap))',
      }}
    >
      {/* Hero film — real colours, only a neutral scrim for legibility */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
        <MediaSlot
          type="video"
          src={videoUrl(asMedia(data.video))}
          placeholder="Drop hero film"
        />
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(12,12,12,.46) 0%, rgba(12,12,12,.52) 45%, rgba(12,12,12,.82) 100%)',
            pointerEvents: 'none',
          }}
        />
      </div>

      <div style={{ position: 'relative', zIndex: 2, display: 'flex', justifyContent: 'flex-end' }}>
        <span
          style={{
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: '.2em',
            textTransform: 'uppercase',
            color: 'var(--r-yellow)',
          }}
        >
          {data.cornerLabel}
        </span>
      </div>

      {/* Centred wordmark */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: 6,
          padding: 'clamp(20px,4vh,40px) 0',
        }}
      >
        <h1 className="riot-display" style={{ fontSize: 'clamp(min(62px,17vw),15.5vw,248px)', letterSpacing: '-.055em', color: 'var(--r-cream)' }}>
          {data.title}
        </h1>
        <span
          style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontStyle: 'italic',
            fontWeight: 400,
            fontSize: 'clamp(26px,6vw,96px)',
            lineHeight: 1.05,
            marginTop: 'clamp(-8px,-.55vw,-1px)',
            color: 'var(--r-yellow)',
          }}
        >
          {data.tagline}
        </span>
      </div>

      {/* Intro line and button, centred under the tagline */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: 'clamp(14px,2.2vh,22px)',
        }}
      >
        <p style={{ margin: 0, maxWidth: '46ch', fontSize: 'clamp(14px,1.2vw,18px)', lineHeight: 1.55, color: 'var(--r-cream)', textWrap: 'balance' }}>
          {data.intro}
        </p>
        <a href="#contact" className="riot-btn riot-btn-yellow">
          {data.buttonLabel || 'Start a project →'}
        </a>
      </div>
    </section>
  );
}
