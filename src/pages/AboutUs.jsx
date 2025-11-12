import VantaClouds from "../components/VantaClouds";
import Info from "../components/Info";
import Menu from "../components/Menu";
import Basket from "../components/Basket";
import Support from "../components/Support";

function AboutUs({ isOpen, setIsOpen, show, setShow, shop, setShop }) {
  return (
    <div>
      <VantaClouds />
      <Support />
      <Menu show={show} setShow={setShow} />
       {isOpen && <Basket setShop={setShop} shop={shop} setIsOpen={setIsOpen} />}
      <Info />
    </div>
  );
}

export default AboutUs;
