import { useEffect } from "react";
import styles from "./Menu.module.css";
import { Link, useNavigate } from "react-router-dom";
import img1 from "../assets/stdd.png";
import { IoClose } from "react-icons/io5";
import img2 from "../assets/p1.png"

function Menu({ show, setShow }) {
 const navigate = useNavigate()

  const closeHandler = () => {
    setShow(false);
     
  };

  const homeHandler = () => {
   navigate("/")
  }

  useEffect(() => {
    if (show) {
      document.body.classList.add("no_scroll");
    } else {
      document.body.classList.remove("no_scroll");
    }

    // cleanup وقتی کامپوننت آن‌مونت شد
    return () => {
      document.body.classList.remove("no_scroll");
    };
  }, [show]);

  if (!show) return null;

  return (
    <div className={styles.modal_wrap}>
      <div className={styles.blur}></div>
      <div className={styles.modal}>
        <div className={styles.title}>
          <img src={img1} className={styles.std}  onClick={homeHandler} />
          <button className={styles.btn} onClick={closeHandler} >
             <IoClose className={styles.x} />
          </button>
        </div>
        <hr />
        <div className={styles.main}>
          <ul>
            <li>
              <div className={styles.link}>
                <button className={styles.button} onClick={homeHandler}>
                  <div className={styles.wrap}>
                    <p>صفحه اصلی </p>
                  </div>
                </button>
              </div>
            </li>
            <li>
              <Link to="/contactus" className={styles.linkkk}>
                <button className={styles.button}>
                  <div className={styles.wrap}>
                    <p>تماس با ما</p>
                  </div>
                </button>
              </Link>
            </li>
            <li>
              <Link to="/aboutus" className={styles.linkk}>
                <button className={styles.button}>
                  <div className={styles.wrap}>
                    <p>درباره ما</p>
                  </div>
                </button>
              </Link>
            </li>
          </ul>
        </div>
        <hr />
        <div>
          <img src={img2} className={styles.imag} />
        </div>
      </div>
    </div>
  );
}

export default Menu;
