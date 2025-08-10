import React from "react";

import styles from "./About.module.css";
import { getImageUrl } from "../../utils";

export const About = () => {
  return (
    <section className={styles.container} id="about">
      <h2 className={styles.title}>Hakkımda</h2>
      <div className={styles.content}>
        <img
          src={getImageUrl("about/evlaavatar.png")}
          alt="Me sitting with a laptop"
          className={styles.aboutImage}
        />
        <ul className={styles.aboutItems}>
          <li className={styles.aboutItem}>
            <img src={getImageUrl("about/cursorIcon.png")} alt="Cursor icon" />
            <div className={styles.aboutItemText}>
              <h3>Frontend Developer</h3>
              <p>
                Kullanıcı dostu, duyarlı (responsive) ve optimize edilmiş web arayüzleri geliştirme konusunda deneyimli bir frontend developer’ım. Modern JavaScript teknolojileriyle temiz, hızlı ve ölçeklenebilir arayüzler oluşturmayı seviyorum.
              </p>
            </div>
          </li>
          <li className={styles.aboutItem}>
            <img src={getImageUrl("about/serverIcon.png")} alt="Server icon" />
            <div className={styles.aboutItemText}>
              <h3>Backend Developer</h3>
              <p>
                Back-end geliştirme konusunda öğrenme sürecindeyim. Temel seviyede Spring Boot ile çalışarak veri akışı, sunucu yönetimi ve veritabanı bağlantıları üzerine pratik yapıyorum. Performanslı, güvenli ve sürdürülebilir sistemler kurmak için kendimi sürekli geliştirmeye odaklıyım.
              </p>
            </div>
          </li>
          <li className={styles.aboutItem}>
            <img src={getImageUrl("about/cursorIcon.png")} alt="UI icon" />
            <div className={styles.aboutItemText}>
              <h3>UI Designer</h3>
              <p>
                Kullanıcı arayüzü tasarımı konusunda deneyimliyim ve bu alanda kendime güveniyorum. Estetik ve kullanıcı dostu arayüzler oluşturmak benim için sadece bir iş değil, aynı zamanda bir tutku.Kullanıcının deneyimini önceliklendirerek, sade ama etkili tasarımlar ortaya koymaya odaklanıyorum.
              </p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
};
