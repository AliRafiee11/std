import styles from "./Medicine.module.css";
import { motion } from "framer-motion";
import img from "../assets/p2.png";

function Medicine() {
  return (
    <div className={styles.medicine}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        transition={{ delay: 0.1, ease: "easeOut" }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        className={styles.medicineText}
      >
        <h3>+Mbox</h3>
        <hr />
        <br />
        <p>
           <span>نرمال :</span> 5 روزه زائده رفع ، آزمایش رو منفی و درمان رو 100 در 100 انجام
          میده .
          <br />
          <br />
          <span>با خاصیت واکسینـاسیون :</span> 5 روزه زائده رفع ، آزمایش رو منفی
          و درمان رو 100 در 100 انجام میده ( و به خاطر خاصیت واکسینه ای که داره
          درمان رو دائمی انجام میده و دیگه مبتلا نمیشیـن حتی اگر رابطه پُـر خطر
          و با افراد مبتلا در ارتباط داشته باشین )
          <br />
          <br />
          <span>زوجین:</span> افرادی که متاهل و هر دو مبتلا هستن استفاده میکنن (
          برای پیشگیری یک زوج هم تجویز میشه )
        </p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        transition={{ delay: 0.1, ease: "easeOut" }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
      >
        <img src={img} className={styles.medicineImg} />
      </motion.div>
    </div>
  );
}

export default Medicine;
