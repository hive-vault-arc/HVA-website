export function ShowreelArtwork() {
  return (
    <div className="home-showreel__art" aria-hidden="true">
      {/* The cover fills the frame behind the template's text and controls. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/media/hva-closing-no-cursor.png" alt="" width={1920} height={1080} loading="lazy" decoding="async" />
    </div>
  );
}
