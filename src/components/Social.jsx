import styles from "./Social.module.css";
import { FaTelegramPlane } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { GiClick } from "react-icons/gi";
import { motion } from "framer-motion";

function Social() {
  return (
    <div className={styles.container}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        transition={{ delay: 0.2, ease: "easeOut" }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
      >
        <div className={styles.card} tabIndex="0">
          <div className={styles.background}></div>
          <div className={styles.logo}>
            <GiClick className={styles.click} />
            <span>CLICK</span>
          </div>

          <a href="https://www.instagram.com/std.ir?igsh=MWZrMThwNXB3ZnZ3Zg==">
            <div className={`${styles.box} ${styles.box1}`}>
              <span className={styles.icon}>
                <svg
                  viewBox="0 0 30 30"
                  xmlns="http://www.w3.org/2000/svg"
                  className={styles.svg}
                >
                  <path d="M 9.9980469 3 C 6.1390469 3 3 6.1419531 3 10.001953 L 3 20.001953 C 3 23.860953 6.1419531 27 10.001953 27 L 20.001953 27 C 23.860953 27 27 23.858047 27 19.998047 L 27 9.9980469 C 27 6.1390469 23.858047 3 19.998047 3 L 9.9980469 3 z M 22 7 C 22.552 7 23 7.448 23 8 C 23 8.552 22.552 9 22 9 C 21.448 9 21 8.552 21 8 C 21 7.448 21.448 7 22 7 z M 15 9 C 18.309 9 21 11.691 21 15 C 21 18.309 18.309 21 15 21 C 11.691 21 9 18.309 9 15 C 9 11.691 11.691 9 15 9 z M 15 11 A 4 4 0 0 0 11 15 A 4 4 0 0 0 15 19 A 4 4 0 0 0 19 15 A 4 4 0 0 0 15 11 z"></path>
                </svg>
              </span>
            </div>
          </a>

          <a href="https://t.me/DR_STD">
            <div className={`${styles.box} ${styles.box2}`}>
              {" "}
              <span className={styles.icon}>
                <FaTelegramPlane
                  className={`${styles.svg} ${styles.telegram}`}
                />
              </span>
            </div>
          </a>

          <a href="https://wa.me/message/I72RMTKKYJSIF1">
            <div className={`${styles.box} ${styles.box3}`}>
              <span className={styles.icon}>
                <FaWhatsapp className={`${styles.svg} ${styles.whatsApp}`} />
              </span>
            </div>
          </a>
        </div>
      </motion.div>
    </div>
  );
}

export default Social;
