import laptop from "../assets/laptop.png";
import mobile from "../assets/mobile.png";
import headphones from "../assets/headphones.png";
import keyboard from "../assets/keyboard.png";

const products = [
  {
    id: 1,
    name: "Laptop",
    price: 50000,
    image: laptop,
    category: "Electronics",
    description:
      "A powerful laptop suitable for coding, gaming, office work, and everyday tasks.",
  },
  {
    id: 2,
    name: "Mobile",
    price: 25000,
    image: mobile,
    category: "Electronics",
    description:
      "A modern smartphone with a high-quality camera, fast processor, and long-lasting battery.",
  },
  {
    id: 3,
    name: "Headphones",
    price: 3000,
    image: headphones,
    category: "Accessories",
    description:
      "Wireless headphones with premium sound quality, noise cancellation, and comfortable design.",
  },
  {
    id: 4,
    name: "Keyboard",
    price: 1500,
    image: keyboard,
    category: "Accessories",
    description:
      "A mechanical keyboard with RGB lighting, responsive keys, and durable build quality.",
  },
];

export default products;