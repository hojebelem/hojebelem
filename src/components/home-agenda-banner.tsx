import Link from "next/link";
import { DM_Sans, Playfair_Display } from "next/font/google";
import styles from "./home-agenda-banner.module.css";

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--agenda-sans" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  style: "italic",
  weight: "700",
  variable: "--agenda-serif",
});

export function HomeAgendaBanner() {
  return (
    <section
      className={`${styles.banner} ${dmSans.variable} ${playfair.variable}`}
      aria-labelledby="home-agenda-title"
    >
      <div className={styles.crosshair} aria-hidden="true" />
      <header className={styles.brand}>
        <span className={styles.logo}>Hoje<br />Belém</span>
        <span className={styles.tagline}>A cidade por quem vive ela</span>
      </header>

      <div className={styles.intro}>
        <h2 id="home-agenda-title" className={styles.title}>
          Belém<br />não para<span>.</span>
        </h2>
        <p className={styles.subtitle}>Descubra o que acontece.</p>
        <p className={styles.description}>
          Shows, sabores e encontros que fazem a cidade pulsar — tudo em um só lugar.
        </p>
        <p className={styles.location}>
          <span className={styles.pin} aria-hidden="true" />
          Belém, Pará · 01°27′S 48°30′W
        </p>
      </div>

      <div className={styles.visual}>
        <div className={styles.liveLabel}>
          <span><em>Ao vivo /</em></span>
          <b><em>Cultura em movimento</em></b>
        </div>
        <p className={styles.mobileLiveLabel}>Ao vivo · Cultura em movimento</p>
      </div>

      <footer className={styles.footer}>
        <ul className={styles.categories} aria-label="Categorias culturais">
          <li>Música</li>
          <li>Gastronomia</li>
          <li>Arte</li>
          <li>Encontros</li>
        </ul>
        <Link href="/eventos" className={styles.agendaLink}>
          Explorar a agenda <span aria-hidden="true">↗</span>
        </Link>
      </footer>
    </section>
  );
}
