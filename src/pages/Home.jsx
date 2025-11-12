import Doctor from "../components/Doctor";
import Card from "../components/Card";
import Hpv from "../components/Hpv";
import Hsv from "../components/Hsv";
import Support from "../components/Support";
import Basket from "../components/Basket";
import Medicine from "../components/Medicine";
import VantaCells from "../components/VantaCells";
import Menu from "../components/Menu";

function Home({ isOpen, setIsOpen, show, setShow, shop, setShop }) {
  console.log(shop);
  return (
    <div>
      <VantaCells />
      <Menu show={show} setShow={setShow} />
      {isOpen && <Basket setShop={setShop} shop={shop} setIsOpen={setIsOpen} />}
      <Support isOpen={isOpen} />
      <div>
        <Doctor />
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
          }}
        >
          <Hpv />
          <Hsv />
          <Medicine />
          <Card setShop={setShop} shop={shop} />
        </div>
      </div>
    </div>
  );
}

export default Home;
