import Social from "../components/Social";
import VantaClouds from "../components/VantaClouds";
import Menu from "../components/Menu";
import Basket from "../components/Basket";
 import Support from "../components/Support";

function ContactUs({ isOpen, setIsOpen, show, setShow, shop, setShop }) {
  return (
    <div>
      <VantaClouds />
      <Support />
      <Menu show={show} setShow={setShow} />
       {isOpen && <Basket setShop={setShop} shop={shop} setIsOpen={setIsOpen} />}
      <Social />
    </div>
  );
}

export default ContactUs;
