// import Footer from "./header/Footer";
// import Navbar from "./header/Navbar";
import styles from "./Layout.module.css";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaPhoneAlt } from "react-icons/fa";
import { MdShoppingCart } from "react-icons/md";
import img1 from "../assets/stdd.png";
import imgg1 from "../assets/1.png";
import imgg2 from "../assets/2.png";
import imgg3 from "../assets/3.png";
import imgg4 from "../assets/4.png";
import imgg5 from "../assets/5.png";
import imgg6 from "../assets/6.png";

function Layout({ children, setIsOpen, setShow }) {
  const openHandler = () => {
    setIsOpen(true);
  };

  const menuHandler = () => {
    setShow(true);
  };

  return (
    <>
      {/* <Navbar setIsOpen={setIsOpen} />
      <main>{children}</main>
      <Footer /> */}

      <div className={styles.container}>
        <div className={styles.menu}>
          <div className={styles.background}>
            <button onClick={menuHandler} className={styles.menu__icon}>
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
        <div className={styles.icons}>
          <button className={styles.basket} onClick={openHandler}>
            <MdShoppingCart className={styles.icon} />
          </button>
        </div>
        <div className={styles.linkButton}>
          <Link to="/aboutus" className={styles.linkk}>
            <button className={styles.button}>
              <div className={styles.wrap}>
                <p>درباره ما</p>
              </div>
            </button>
          </Link>
          <Link to="/" className={styles.link}>
            <button className={styles.button}>
              <div className={styles.wrap}>
                <p>صفحه اصلی</p>
              </div>
            </button>
          </Link>
          <Link to="/contactus" className={styles.linkkk}>
            <button className={styles.button}>
              <div className={styles.wrap}>
                <p>تماس با ما</p>
              </div>
            </button>
          </Link>
        </div>
        <div className={styles.std}>
          <Link to="/">
            <img
              src={img1}
              alt="Clinic-Online"
              // style={{ width: "160px", height: "auto" }}
            />
          </Link>
        </div>

        <div className={styles.showBasket}>
          <div className={styles.iconss}>
            <button className={styles.basket} onClick={openHandler}>
              <MdShoppingCart className={styles.icon} />
            </button>
          </div>
        </div>
      </div>

      {children}
      <footer>
        <div className={styles.footer}>
          <img src={img1} className={styles.stdd} />
          <p className={styles.text}>
            ما با بیش از ۱۲ سال تجربه تخصصی در تشخیص و درمان بیماری‌های مقاربتی
            <span>(STD)</span> از جمله زگیل تناسلی <span>(HPV)</span> و تبخال
            تناسلی <span>(HSV)</span> و تاکنون با بیش از ۱۹۰ هزار آزمایش منفی
            موفق مفتخر هستیم که به عنوان معتبرترین مرکز ویزیت آنلاین و حضوری در
            خاورمیانه شناخته شده‌ایم.
          </p>

          <h3>ارتباط با ما</h3>
          <ul>
            <li>
              021-9169 2227{" "}
              <span>
                <FaPhoneAlt />
              </span>{" "}
            </li>
            <li>
              0912 900 4209{" "}
              <span>
                <FaPhoneAlt />
              </span>
            </li>
            <li>
              0938 186 9927{" "}
              <span>
                <FaPhoneAlt />
              </span>
            </li>
          </ul>
          <div className={styles.social}>
            <a
              href="https://www.instagram.com/std.ir?igsh=MWZrMThwNXB3ZnZ3Zg=="
              className={styles.Btn}
            >
              <span className={styles.svgContainer}>
                <svg
                  fill="white"
                  viewBox="0 0 448 512"
                  height="2em"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"></path>
                </svg>
              </span>
              <span className={styles.BG}></span>
            </a>
            <a
              href="https://wa.me/message/I72RMTKKYJSIF1"
              className={styles.Btn}
            >
              <span className={styles.svgContainer}>
                <svg viewBox="0 0 16 16" height="2em" fill="white">
                  <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"></path>
                </svg>
              </span>
              <span className={styles.BG2}></span>
            </a>
            <a href="https://t.me/DR_STD" className={styles.Btn}>
              <span className={styles.svgContainer}>
                <svg
                  viewBox="0 0 496 512"
                  height="2em"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="white"
                >
                  <path
                    d="M248 8C111 8 0 119 0 256S111 504 248 504 496 393 496 256 385 8 248 8zM363 176.7c-3.7 39.2-19.9 134.4-28.1 178.3-3.5 18.6-10.3 24.8-16.9 25.4-14.4 1.3-25.3-9.5-39.3-18.7-21.8-14.3-34.2-23.2-55.3-37.2-24.5-16.1-8.6-25 5.3-39.5 3.7-3.8 67.1-61.5 68.3-66.7 .2-.7 .3-3.1-1.2-4.4s-3.6-.8-5.1-.5q-3.3 .7-104.6 69.1-14.8 10.2-26.9 9.9c-8.9-.2-25.9-5-38.6-9.1-15.5-5-27.9-7.7-26.8-16.3q.8-6.7 18.5-13.7 108.4-47.2 144.6-62.3c68.9-28.6 83.2-33.6 92.5-33.8 2.1 0 6.6 .5 9.6 2.9a10.5 10.5 0 0 1 3.5 6.7A43.8 43.8 0 0 1 363 176.7z"
                    fill="white"
                  ></path>
                </svg>
              </span>
              <span className={styles.BG3}></span>
            </a>
          </div>

          <div className={styles.permit}>
            <img src={imgg1} />
            <img src={imgg2} />
            <img src={imgg3} />
            <img src={imgg4} />
            <img src={imgg5} />
            <img src={imgg6} />
          </div>
          <div className={styles.arasp}>
            <p>
              Develop by <a href="https://t.me/poshtibani_arasp">Arasp</a>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Layout;
