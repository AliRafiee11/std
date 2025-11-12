import { useState } from "react";
import styles from "./Basket.module.css";
import { IoClose } from "react-icons/io5";
import img from "../assets/basket.png";

function Basket({ shop, setShop, setIsOpen }) {
  const [warning, setWarning] = useState(true);

  const HomeHandler = () => {
    window.location.href = "/";
  };

  const closeHandler = () => {
    setIsOpen(false);
  };

  const warningHandler = () => {
    setWarning(false);
  };

  const payHandler = () => {
    setShop([]);
  };

  // افزایش تعداد محصول
  const addQuantity = (productId) => {
    setShop((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  // کاهش تعداد محصول
  const removeQuantity = (productId) => {
    setShop((prev) =>
      prev
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // محاسبه مجموع قیمت
  const totalPrice = shop.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className={styles.container}>
      <div className={styles.basket}>
        <div>
          <button className={styles.button} onClick={closeHandler}>
            <IoClose className={styles.x} />
            <div className={styles.close}>خروج</div>
          </button>
        </div>
        {shop.length === 0 ? (
          <div className={styles.basketEmpty}>
            <img src={img} />
            <p>متاسفانه سبد خرید شما خالی میباشد!</p>
            <button onClick={HomeHandler} className={styles.buy}>
              ثبت سفارش
            </button>
          </div>
        ) : warning ? (
          <div>
            <div>
              <div className={styles.product}>
                <ul>
                  {shop.map((p, index) => (
                    <li
                      key={p.id}
                      className={`${styles.item} ${styles[`item${index}`]}`}
                    >
                      <span className={styles.title}>{p.title}</span>
                      <div>
                        <button
                          onClick={() => addQuantity(p.id)}
                          className={styles.plus}
                        >
                          +
                        </button>
                        <span className={styles.number}>{p.quantity}</span>
                        <button
                          onClick={() => removeQuantity(p.id)}
                          className={styles.plus}
                        >
                          -
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              {/* این آخرین دیو برای نمایش مجموع قیمت */}
              <div
                style={{ marginTop: "10px", fontWeight: "bold" }}
                className={styles.total}
              >
                <p>مجموع قیمت:</p>
                <span>{totalPrice.toLocaleString()} تومان</span>
              </div>
            </div>
            <div>
              <button onClick={warningHandler} className={styles.pay}>
                پرداخت
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div>
              <div className={styles.warning}>
                <h3>هشدار!</h3>
                <p>
                  خواهشا زمانی که وارد درگاه پرداخت شدید و عملیت پرداخت را انجام
                  دادید از رسید عملیات موفق درگاه اسکرین شات بگیرید با تشکر
                </p>
              </div>
              <button onClick={payHandler} className={styles.pay}>
                پرداخت
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Basket;
