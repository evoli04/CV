import React from "react";
import styles from "./Hero.module.css";
import { getImageUrl } from "../../utils";

export const Hero = () => {
  // Gmail web arayüzü için link oluşturma
  const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=evlayorulmaz@gmail.com&su=${encodeURIComponent("Portföy İletişim")}&body=${encodeURIComponent("Merhaba Evla,\n\n")}`;

  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Merhaba, Ben Evla</h1>
        <p className={styles.description}>
          Ben 3. sınıf Bilgisayar Mühendisliği öğrencisi ve aynı zamanda bir Full Stack Developer'ım. Web geliştirme konusunda tutkuluyum ve her gün yeni şeyler öğrenmeyi seviyorum.
        </p>
        <a
          href={gmailLink}
          className={styles.contactBtn}
          target="_blank"
          rel="noopener noreferrer"
        >
          Benimle iletişime geçin
        </a>
      </div>
      <img
        src={getImageUrl("hero/evla.png")}
        alt="Hero image of me"
        className={styles.heroImg}
      />
      <div className={styles.topBlur} />
      <div className={styles.bottomBlur} />
    </section>
  );
};