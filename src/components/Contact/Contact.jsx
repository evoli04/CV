import React from "react";
import styles from "./Contact.module.css";
import { getImageUrl } from "../../utils";

export const Contact = () => {
  // Gmail web arayüzü için link oluşturma
  const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=evlayorulmaz@gmail.com&su=${encodeURIComponent("Portföy İletişim")}&body=${encodeURIComponent("Merhaba Evla,\n\n")}`;

  return (
    <footer id="contact" className={styles.container}>
      <div className={styles.text}>
        <h2>Benimle İletişime Geçmek için</h2>
      </div>
      <ul className={styles.links}>
        <li className={styles.link}>
          <img src={getImageUrl("contact/emailIcon.png")} alt="Email icon" />
          <a
            href={gmailLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            evlayorulmaz@gmail.com
          </a>
        </li>
        <li className={styles.link}>
          <img
            src={getImageUrl("contact/linkedinIcon.png")}
            alt="LinkedIn icon"
          />
          <a
            href="https://www.linkedin.com/in/evla-yorulmaz-164900374/"
            target="_blank"
            rel="noopener noreferrer"
          >
            linkedin.com/EvlaYorulmaz
          </a>
        </li>
        <li className={styles.link}>
          <img src={getImageUrl("contact/githubIcon.png")} alt="Github icon" />
          <a
            href="https://github.com/evoli04"
            target="_blank"
            rel="noopener noreferrer"
          >
            github.com/evoli04
          </a>
        </li>
      </ul>
    </footer>
  );
};