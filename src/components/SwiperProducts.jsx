// import React from "react";
// import { Swiper, SwiperSlide } from "swiper/react";
// import "swiper/css";
// import "swiper/css/effect-coverflow";
// import "swiper/css/autoplay";
// import styles from "./SwiperProducts.module.css";
// import img from "../assets/p1.png";
// import { Autoplay, EffectCoverflow } from "swiper/modules";
// import data from "../data.js";

// function SwiperProducts({ setShop, shop }) {
//   const product1 = shop.find((i) => i.id === 1);
//   const product2 = shop.find((i) => i.id === 2);
//   const product3 = shop.find((i) => i.id === 3);

//   return (
//     <div style={{ width: "100%", padding: "20px 0" }}>
//       <Swiper
//         modules={[EffectCoverflow, Autoplay]}
//         effect="coverflow"
//         grabCursor={true}
//         centeredSlides={true}
//         slidesPerView={1}
//         loop={true}
//         autoplay={{
//           delay: 1000, // هر 1 ثانیه تغییر اسلاید
//           disableOnInteraction: false,
//           pauseOnMouseEnter: false,
//           stopOnLastSlide: false, // اگر کاربر Swipe کرد، تایمر ادامه پیدا کنه
//         }}
//         speed={1800}
//         coverflowEffect={{
//           rotate: 50,
//           stretch: 0,
//           depth: 100,
//           modifier: 1,
//           slideShadows: false,
//         }}
//         onSwiper={(swiper) => {
//           swiper.autoplay.stop();
//           swiper.autoplay.start();
//         }}
//       >
//         <SwiperSlide>
//           <div className={styles.container}>
//             <div className={styles.card_box}>
//               <div className={styles.bimg}>
//                 <img src={img} />
//               </div>
//               <div className={styles.price}>10,000,000t</div>
//               <div className={styles.basket}>
//                 {product1 ? (
//                   <div>
//                     <button className={styles.plus}>+</button>

//                     <button className={styles.plus}>-</button>
//                   </div>
//                 ) : (
//                   <button onClick={() => setShop((prev) => [...prev, data[0]])}>
//                     <span className={styles.shadow}></span>
//                     <span className={styles.edge}></span>
//                     <span className={styles.front}>سبد خرید</span>
//                   </button>
//                 )}
//               </div>
//               <span className={styles.title1}>
//                 <span className={styles.text1}>Normal</span>
//               </span>
//             </div>
//           </div>
//         </SwiperSlide>
//         <SwiperSlide>
//           <div className={styles.container}>
//             <div className={styles.card_box}>
//               <div className={styles.bimg}>
//                 <img src={img} />
//               </div>
//               <div className={styles.price}>33,000,000t</div>
//               <div className={styles.basket}>
//                 {product2 ? (
//                   <div>
//                     <button className={styles.plus}>+</button>

//                     <button className={styles.plus}>-</button>
//                   </div>
//                 ) : (
//                   <button onClick={() => setShop((prev) => [...prev, data[1]])}>
//                     <span className={styles.shadow}></span>
//                     <span className={styles.edge}></span>
//                     <span className={styles.front}>سبد خرید</span>
//                   </button>
//                 )}
//               </div>
//               <span className={styles.title3}>
//                 <span className={styles.text3}>زوجین</span>
//               </span>
//             </div>
//           </div>
//         </SwiperSlide>
//         <SwiperSlide>
//           <div className={styles.container}>
//             <div className={styles.card_box}>
//               <div className={styles.bimg}>
//                 <img src={img} />
//               </div>
//               <div className={styles.price}>20,000,000t</div>
//               <div className={styles.basket}>
//                 {product3 ? (
//                   <div>
//                     <button className={styles.plus}>+</button>

//                     <button className={styles.plus}>-</button>
//                   </div>
//                 ) : (
//                   <button onClick={() => setShop((prev) => [...prev, data[2]])}>
//                     <span className={styles.shadow}></span>
//                     <span className={styles.edge}></span>
//                     <span className={styles.front}>سبد خرید</span>
//                   </button>
//                 )}
//               </div>
//               <span className={styles.title2}>
//                 <span className={styles.text2}>واکسن+</span>
//               </span>
//             </div>
//           </div>
//         </SwiperSlide>
//       </Swiper>
//     </div>
//   );
// }

// export default SwiperProducts;

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/autoplay";
import styles from "./SwiperProducts.module.css";
import img from "../assets/p1.png";
import { Autoplay, EffectCoverflow } from "swiper/modules";
import data from "../data.js";

function SwiperProducts({ setShop, shop }) {
  const product1 = shop.find((i) => i.id === 1);
  const product2 = shop.find((i) => i.id === 2);
  const product3 = shop.find((i) => i.id === 3);

  // تابع افزایش تعداد
  const addQuantity = (productId) => {
    setShop((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  // تابع کاهش تعداد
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

  return (
    <div style={{ width: "100%", padding: "20px 0" }}>
      <Swiper
        modules={[EffectCoverflow, Autoplay]}
        effect="coverflow"
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={1}
        loop={true}
        autoplay={{
          delay: 1000,
          disableOnInteraction: false,
          pauseOnMouseEnter: false,
          stopOnLastSlide: false,
        }}
        speed={1800}
        coverflowEffect={{
          rotate: 50,
          stretch: 0,
          depth: 100,
          modifier: 1,
          slideShadows: false,
        }}
        onSwiper={(swiper) => {
          swiper.autoplay.stop();
          swiper.autoplay.start();
        }}
      >
        <SwiperSlide>
          <div className={styles.container}>
            <div className={styles.card_box}>
              <div className={styles.bimg}>
                <img src={img} />
              </div>
              <div className={styles.price}>10,000,000 تومان</div>
              <div className={styles.basket}>
                {product1 ? (
                  <div>
                    <button
                      className={styles.plus}
                      onClick={() => addQuantity(1)}
                    >
                      +
                    </button>
                    <span className={styles.number}>{product1.quantity}</span>
                    <button
                      className={styles.plus}
                      onClick={() => removeQuantity(1)}
                    >
                      -
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() =>
                      setShop((prev) => [...prev, { ...data[0], quantity: 1 }])
                    }
                  >
                    <span className={styles.shadow}></span>
                    <span className={styles.edge}></span>
                    <span className={styles.front}>سبد خرید</span>
                  </button>
                )}
              </div>
              <span className={styles.title1}>
                <span className={styles.text1}>Normal</span>
              </span>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className={styles.container}>
            <div className={styles.card_box}>
              <div className={styles.bimg}>
                <img src={img} />
              </div>
              <div className={styles.price}>33,000,000 تومان</div>
              <div className={styles.basket}>
                {product2 ? (
                  <div>
                    <button
                      className={styles.plus}
                      onClick={() => addQuantity(2)}
                    >
                      +
                    </button>
                    <span className={styles.number}>{product2.quantity}</span>
                    <button
                      className={styles.plus}
                      onClick={() => removeQuantity(2)}
                    >
                      -
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() =>
                      setShop((prev) => [...prev, { ...data[1], quantity: 1 }])
                    }
                  >
                    <span className={styles.shadow}></span>
                    <span className={styles.edge}></span>
                    <span className={styles.front}>سبد خرید</span>
                  </button>
                )}
              </div>
              <span className={styles.title3}>
                <span className={styles.text3}>زوجین</span>
              </span>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className={styles.container}>
            <div className={styles.card_box}>
              <div className={styles.bimg}>
                <img src={img} />
              </div>
              <div className={styles.price}>20,000,000 تومان</div>
              <div className={styles.basket}>
                {product3 ? (
                  <div>
                    <button
                      className={styles.plus}
                      onClick={() => addQuantity(3)}
                    >
                      +
                    </button>
                    <span className={styles.number}>{product3.quantity}</span>
                    <button
                      className={styles.plus}
                      onClick={() => removeQuantity(3)}
                    >
                      -
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() =>
                      setShop((prev) => [...prev, { ...data[2], quantity: 1 }])
                    }
                  >
                    <span className={styles.shadow}></span>
                    <span className={styles.edge}></span>
                    <span className={styles.front}>سبد خرید</span>
                  </button>
                )}
              </div>
              <span className={styles.title2}>
                <span className={styles.text2}>واکسیناسیون</span>
              </span>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
}

export default SwiperProducts;
