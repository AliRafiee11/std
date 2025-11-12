import styles from "./Hpv.module.css";
import img from "../assets/hpvv.png";
import { motion } from "framer-motion";

function Hpv() {
  return (
    <div className={styles.hpv}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        transition={{ delay: 0.1, ease: "easeOut" }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        className={styles.hpvText}
      >
        <h3>HPV</h3>
        <hr />
        <br />
        <p>
          ویروس<span>HPV (Human Papillomavirus)</span> یک ویروس شایع منتقل‌شونده
          از راه تماس جنسی است که بیش از 100 نوع مختلف دارد. بعضی از انواع آن
          می‌توانند زگیل تناسلی ایجاد کنند و برخی دیگر عامل بروز سرطان‌هایی مثل
          دهانه رحم، مقعد و گلو هستند.
        </p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        transition={{ delay: 0.1, ease: "easeOut" }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
      >
        <img src={img} className={styles.virus} />
      </motion.div>
    </div>
  );
}

export default Hpv;
