export const metadata = {
  title: "Version française bientôt disponible | Hive Vault Arc",
  robots: { index: false, follow: true },
};

export default function FrenchComingSoon() {
  return (
    <main lang="fr" style={{ minHeight: "100svh", display: "grid", placeItems: "center", boxSizing: "border-box", padding: 24, background: "#0b1726", color: "#fff", fontFamily: "system-ui, sans-serif", textAlign: "center" }}>
      <div style={{ maxWidth: 640 }}>
        <img src="/assets/images/HVAlogo-header.png" alt="Hive Vault Arc" width="120" height="70" style={{ objectFit: "contain" }} />
        <h1 style={{ fontSize: "clamp(32px, 6vw, 56px)", lineHeight: 1.1, margin: "24px 0 16px" }}>
          Version française bientôt disponible
        </h1>
        <p style={{ color: "#bac5d2", lineHeight: 1.6, margin: "0 0 28px" }}>
          En attendant, vous pouvez consulter notre site en anglais.
        </p>
        <a href="/" style={{ display: "inline-block", padding: "12px 20px", borderRadius: 8, background: "#e8a838", color: "#0b1726", textDecoration: "none", fontWeight: 700 }}>
          Accéder au site en anglais
        </a>
      </div>
    </main>
  );
}
