import styles from "./Doctor.module.css";
import img from "../assets/doctor.png";
import img2 from "../assets/white.png";
import img3 from "../assets/green.png";

import { motion } from "motion/react";
import Doctorb from "./Doctorb";

function Doctor() {
  // دکتر
  const doctorVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.8 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8 } },
  };

  // داروهای نزدیک
  const pillCloseVariants1 = {
    hidden: { opacity: 0, y: 50, rotate: 20 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.8, delay: 0.5 },
    },
  };

  const pillCloseVariants2 = {
    hidden: { opacity: 0, y: 50, rotate: -20 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.8, delay: 0.5 },
    },
  };

  // داروهای دور
  const pillFarVariants1 = {
    hidden: { opacity: 0, y: 50, rotate: 20 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.8, delay: 1 },
    },
  };

  const pillFarVariants2 = {
    hidden: { opacity: 0, y: 50, rotate: -20 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.8, delay: 1 },
    },
  };

  return (
    <>
      <div className={styles.main}>
        <div className={styles.card}>
          <motion.img
            src={img3}
            className={styles.right2}
            variants={pillFarVariants1}
            initial="hidden"
            animate="visible"
          />
          <motion.img
            src={img2}
            className={styles.right1}
            variants={pillCloseVariants1}
            initial="hidden"
            animate="visible"
          />
          <motion.img
            src={img}
            className={styles.img}
            variants={doctorVariants}
            initial="hidden"
            animate="visible"
          />
          <motion.img
            src={img3}
            className={styles.left1}
            variants={pillCloseVariants2}
            initial="hidden"
            animate="visible"
          />
          <motion.img
            src={img2}
            className={styles.left2}
            variants={pillFarVariants2}
            initial="hidden"
            animate="visible"
          />
        </div>
      </div>
      <div className={styles.respons}>
        <Doctorb />
      </div>
    </>
  );
}

export default Doctor;
