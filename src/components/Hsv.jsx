import styles from "./Hsv.module.css";
import img from "../assets/hsv.png";
import { motion } from "framer-motion";

function Hsv() {
  return (
    <div className={styles.hsv}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        transition={{ delay: 0.1, ease: "easeOut" }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
      >
        <img src={img} className={styles.virus} />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        transition={{ delay: 0.1, ease: "easeOut" }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        className={styles.hsvText}
      >
        <h3>HSV</h3>
        <hr />
        <br />
        <p>
          ویروس<span>HSV; Herpes Simplex Virus </span>
          ویروسیه که باعث زخم‌ها و تاول‌های دردناک می‌شه. دو نوع اصلی داره:
          HSV-1 معمولاً دهان و لب، HSV-2 معمولاً ناحیه تناسلی. از طریق تماس
          مستقیم با زخم یا پوست آلوده منتقل می‌شه. داروهای ضدویروسی شدت و مدت
          علائم رو کم می‌کنن ولی ویروس کاملاً از بین نمی‌ره.
        </p>
      </motion.div>
    </div>
  );
}

export default Hsv;
