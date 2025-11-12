import styles from "./Support.module.css";
import { MdSupportAgent } from "react-icons/md";

function Support({ isOpen }) {
  return (
    <>
      {!isOpen && (
        <a href="https://wa.me/message/I72RMTKKYJSIF1" className={styles.btn}>
          <MdSupportAgent className={styles.icon} />
        </a>
      )}
    </>
  );
}

export default Support;
