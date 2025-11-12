import styles from "./Card.module.css";
import SwiperProducts from "./SwiperProducts";
import { motion } from "framer-motion";

function Card({ setShop, shop, count, setCount }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      transition={{ delay: 0.1, ease: "easeOut" }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      className={styles.hpvText}
    >
      <div className={styles.card}>
        <div className={styles.btn1}></div>
        <div className={styles.btn2}></div>
        <div className={styles.btn3}></div>
        <div className={styles.btn4}></div>
        <div className={styles.card_int}>
          <div className={styles.hello}>
            <SwiperProducts
              setShop={setShop}
              shop={shop}
              count={count}
              setCount={setCount}
            />
            <span className={styles.hidden}></span>
          </div>
        </div>
        <div className={styles.top}>
          <div className={styles.camera}>
            <div className={styles.int}></div>
          </div>
          <div className={styles.speaker}></div>
        </div>
      </div>
    </motion.div>
  );
}

export default Card;
