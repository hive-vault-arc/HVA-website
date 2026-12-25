import { ClosingArtwork } from "@/components/motion/ClosingArtwork";
import { DotCta } from "@/components/ui/DotCta";
import styles from "./ClosingCall.module.css";

export function ClosingCall() {
  return <section className={styles.section} aria-label="Build what’s next with H.V.A.">
    <ClosingArtwork />
    <div className={styles.content}>
      <h2>Build what’s next with H.V.A.</h2>
      <p>Let’s talk about the websites, apps and automated workflows that can move your business forward.</p>
      <DotCta href="/contact">Book a call</DotCta>
    </div>
  </section>;
}
