import { ShowreelArtwork } from "./ShowreelArtwork";

export function HomeShowreel() {
  return (
    <section className="home-showreel" aria-labelledby="home-showreel-title">
      <div className="home-showreel__cover">
        <ShowreelArtwork />
        <div className="home-showreel__content">
          <span className="home-showreel__duration">00:52</span>
          <header className="home-showreel__intro">
            <h2 id="home-showreel-title">Technology in motion.</h2>
            <p>Explore the digital tools and platforms we build to move businesses forward.</p>
          </header>
          <button type="button" className="home-showreel__play" aria-label="Play showreel">
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
              <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
            </svg>
          </button>
          <img className="home-showreel__logo" src="/media/hva-horizontal.svg" alt="" width={1928} height={108} />
        </div>
      </div>
    </section>
  );
}
