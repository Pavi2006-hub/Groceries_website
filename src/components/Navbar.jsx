import React, { useState } from "react";
import "./Order.css";
import { motion } from "framer-motion";
import { FaSearch, FaHeart, FaShoppingBag, FaBell, FaEnvelope } from "react-icons/fa";

const Navbar = () => {

  const [selectedCategory, setSelectedCategory] = useState("Fruits");

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [search, setSearch] = useState("");
 const [likedProducts, setLikedProducts] = useState([]);
 const [showLiked, setShowLiked] = useState(false);
 const [showContact, setShowContact] = useState(false);
 const [messageSent, setMessageSent] = useState(false);
 const [offers, setOffers] = useState([]);
const [showNotifications, setShowNotifications] = useState(false);
 const toggleLike = (productName) => {
  if (likedProducts.includes(productName)) {
    setLikedProducts(likedProducts.filter(name => name !== productName));
  } else {
    setLikedProducts([...likedProducts, productName]);
  }
};
  const products = {
    Fruits: [
      {
      
        name: "Apple",
        price: "₹120 / kg",
        img: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce"
        
        
      },
      {
        name: "Banana",
        price: "₹50 / dozen",
        img: "https://images.unsplash.com/photo-1757332050958-b797a022c910?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8QmFuYW5uYXxlbnwwfHwwfHx8MA%3D%3D"
      },
      {
        name: "Grapes",
        price: "₹50 / dozen",
        img: "https://images.unsplash.com/photo-1631299106224-aae61c217164?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Z3JhcGVzfGVufDB8fDB8fHww"
      },
      {
        name: "Orange",
        price: "₹50 / dozen",
        img: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8b3JhbmdlfGVufDB8fDB8fHww"
      },
      {
        name: "Cherry",
        price: "₹50 / dozen",
        img: "https://images.unsplash.com/photo-1610523377846-eba487f8f574?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y2hlcnJ5fGVufDB8fDB8fHww"
      }
      
    ],

    Snacks: [
      {
        name: "Doritos",
        price: "₹20",
        img: "https://images.unsplash.com/photo-1585557444334-1fb2db12d234?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDN8fHxlbnwwfHx8fHw%3D"
      },
      {
        name: "Cheetos",
        price: "₹120 / kg",
        img: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
      },
      {
        name: "SmartFood",
        price: "₹120 / kg",
        img: "https://images.unsplash.com/photo-1642520078772-0a26120c92b2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzJ8fHNuYWNrc3xlbnwwfHwwfHx8MA%3D%3D"
      },
      {
        name: "Split",
        price: "₹120 / kg",
        img: "https://images.unsplash.com/photo-1694370477384-7af0d9087233?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEwfHx8ZW58MHx8fHx8"
      },
      {
        name: "Lays",
        price: "₹30",
        img: "https://images.unsplash.com/photo-1741520149908-b914e836f53c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEzfHx8ZW58MHx8fHx8"
      }
    ],
    Savories: [
      {
        name: "Muruku",
        price: "₹120 / kg",
        img: "https://media.istockphoto.com/id/1352079001/photo/indian-traditional-snack-chakli-a-spiral-shaped-chakali-or-murukku-indian-traditional-tea.jpg?s=612x612&w=0&k=20&c=UG6aLsU89GCs9L2Q8BhG9lIRsbXYvOJOJZQMd-QA4Ak="
      },
      {
        name: "Micher",
        price: "₹120 / kg",
        img: "https://media.istockphoto.com/id/1443200084/photo/close-up-image-of-round-copper-metal-catering-bowl-containing-rice-dish-of-chicken-biryani-on.webp?a=1&b=1&s=612x612&w=0&k=20&c=J3fyHpLfEL5GOVA-8U394VDRTbEl7TKhuTGkxZX6aGI="
      },
      {
        name: "PaniPoori",
        price: "₹120 / kg",
        img: "https://media.istockphoto.com/id/525774817/photo/mix-chaat-items-bhelpuri-paanipuri-sevpuri.webp?a=1&b=1&s=612x612&w=0&k=20&c=UfDAOUc0PUbf4RgSnXxUciF6WPalOotlgVu-ym9mak4="
      },
      {
        name: "MasalaPuri",
        price: "₹120 / kg",
        img: "https://media.istockphoto.com/id/1335023693/photo/chole-kulche.webp?a=1&b=1&s=612x612&w=0&k=20&c=EECxa-PyB22fMX2lMq1BzUTkFh8JTFoLObzApCL9iuI="
      },
      {
        name: "Pakkoda",
        price: "₹50 / dozen",
        img: "https://media.istockphoto.com/id/542943698/photo/onion-bhaji-or-pakora-served-with-tomato-ketchup.jpg?s=612x612&w=0&k=20&c=L5jhaaZ6GmAfMaZtmSzPlOVBNf0ImaNLtOeApoUAuUM="
      }
    ],
    Masalas: [
      {
        name: "Chicken Powder",
        price: "₹120 / kg",
        img: "https://images.unsplash.com/photo-1591465001609-ded6360ecaab?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fG1hc2FsYXxlbnwwfHwwfHx8MA%3D%3D"
      },
      {
        name: "Cinamen Powder",
        price: "₹120 / kg",
        img: "https://images.unsplash.com/photo-1578428295193-be8ecc768ea5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDF8fHxlbnwwfHx8fHw%3D"
      },
      {
        name: "Red Chilli powder",
        price: "₹120 / kg",
        img: "https://media.istockphoto.com/id/1312125865/photo/mortar-and-pestle.webp?a=1&b=1&s=612x612&w=0&k=20&c=sl8ZpdiITkiEK41fy2nplogQ18sqU87J-mrIYfBR0fs="
      },
      {
        name: "Sambar Masala",
        price: "₹120 / kg",
        img: "https://plus.unsplash.com/premium_photo-1723924874704-ee23d640a69e?q=80&w=719&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
      },
      {
        name: "Mutton Powder",
        price: "₹50 / dozen",
        img: "https://images.unsplash.com/photo-1543376798-62217a8d85cc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fG1hc2FsYXxlbnwwfHwwfHx8MA%3D%3D"
      }
    ],
    Veggies: [
      {
        name: "Carrot",
        price: "₹120 / kg",
        img: "https://images.unsplash.com/photo-1633380110125-f6e685676160?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y2Fycm90fGVufDB8fDB8fHww"
      },
      {
        name: "CauliFlower",
        price: "₹120 / kg",
        img: "https://images.unsplash.com/photo-1599184468760-a9d16d1bdc5e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y2FsaWZsb3dlcnxlbnwwfHwwfHx8MA%3D%3D"
      },
      {
        name: "Peas",
        price: "₹120 / kg",
        img: "https://images.unsplash.com/photo-1642864106922-f79b4aea18b4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cGVhc3xlbnwwfHwwfHx8MA%3D%3D"
      },
      {
        name: "Spinarch",
        price: "₹120 / kg",
        img: "https://media.istockphoto.com/id/1270993747/photo/healthy-fresh-green-salad-overhead-view.webp?a=1&b=1&s=612x612&w=0&k=20&c=FQateNlW8EHGwB7U6In6n4uQFtj73Sik-50K-o5I7Lo="
      },
      {
        name: "Beans",
        price: "₹50 / dozen",
        img: "https://images.unsplash.com/photo-1560252030-9fc63cb78dac?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8YmVhbnN8ZW58MHx8MHx8fDA%3D"
      }
    ],
    Nuts: [
      {
        name: "Cashew",
        price: "₹120 / kg",
        img: "https://media.istockphoto.com/id/175380070/photo/cashews.webp?a=1&b=1&s=612x612&w=0&k=20&c=yoSc4-C4FdOYC-8eYVfiXyIopC5eQh9W6XZy1BKDfbo="
      },
      {
        name: "Pistha",
        price: "₹120 / kg",
        img: "https://media.istockphoto.com/id/2244750607/photo/pistachios.webp?a=1&b=1&s=612x612&w=0&k=20&c=3AdCZG6FlyowUvSMuHUMUCNG86GI3OTBCBggh8ozhrI="
      },
      {
        name: "Wall Nuts",
        price: "₹120 / kg",
        img: "https://media.istockphoto.com/id/1423113232/photo/group-of-peeled-walnuts-and-whole-walnuts-directly-above.webp?a=1&b=1&s=612x612&w=0&k=20&c=syUh6vwokNnh5uAMMkoRk1pKEwKIGquftdDx4-Gn8PM="
      },
      {
        name: "Dry Grapes",
        price: "₹120 / kg",
        img: "https://plus.unsplash.com/premium_photo-1669205434519-a042ba09fbdd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZHJ5JTIwZ3JhcGVzfGVufDB8fDB8fHww"
      },
      {
        name: "Badam",
        price: "₹50 / dozen",
        img: "https://plus.unsplash.com/premium_photo-1675237626334-5cf9d9d8b30c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2FzaGV3fGVufDB8fDB8fHww"
      }
    ],
    Chocolates: [
      {
        name: "DairyMilk",
        price: "₹120 / kg",
        img: "https://images.unsplash.com/photo-1750085036826-661eeba4f057?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZGFpcnltaWxrfGVufDB8fDB8fHww"
      },
      {
        name: "Dark Chocolate",
        price: "₹120 / kg",
        img: "https://images.unsplash.com/photo-1613669146965-507d0e72a688?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fG11bmNoJTIwY2hvY29sYXRlfGVufDB8fDB8fHww"
      },
      {
        name: "White Chocolate",
        price: "₹120 / kg",
        img: "https://media.istockphoto.com/id/157505941/photo/white-chocolate-chunks.webp?a=1&b=1&s=612x612&w=0&k=20&c=1rg6pAEbd_xE716NqDU_qgkCEGaroQ-lRmj8C0_q6_s="
      },
      {
        name: "Double Chocolate",
        price: "₹120 / kg",
        img: "https://images.unsplash.com/photo-1627647227768-705244233b56?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHdoaXRlJTIwY2hvY29sYXRlfGVufDB8fDB8fHww"
      },
      {
        name: "KitKat",
        price: "₹50 / dozen",
        img: "https://images.unsplash.com/photo-1750085037153-1e62f0730bef?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGtpdGthdHxlbnwwfHwwfHx8MA%3D%3D"
      }
    ],
    Oil: [
      {
        name: "Groundnut",
        price: "₹120 / kg",
        img: "https://images.unsplash.com/photo-1757801333068-d52a3e448cde?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z3JvdW5kbnV0JTIwb2lsfGVufDB8fDB8fHww"
      },
      {
        name: "Coconut Oil",
        price: "₹120 / kg",
        img: "https://images.unsplash.com/photo-1596663094431-5faf4e2d77e4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGNvY29udXQlMjBvaWx8ZW58MHx8MHx8fDA%3D"
      },
      {
        name: "Palm Oil",
        price: "₹120 / kg",
        img: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGNvY29udXQlMjBvaWx8ZW58MHx8MHx8fDA%3D"
      },
      {
        name: "Refined Oil",
        price: "₹120 / kg",
        img: "https://media.istockphoto.com/id/2224204350/photo/conveyor-line-for-bottling-and-packing-sunflower-oil-plant-bottles-of-cooking-oil-on-a.webp?a=1&b=1&s=612x612&w=0&k=20&c=krDnZPGZRj71tCn-pcTnS5TSQ1jipNhc32p3nuKZVXA="
      },
      {
        name: "Castor",
        price: "₹50 / dozen",
        img: "https://media.istockphoto.com/id/1495245850/photo/ricinus-communis-dried-seeds-and-oil-from-the-fruit-of-the-castor-bean-plant.webp?a=1&b=1&s=612x612&w=0&k=20&c=U2fEZbLaSI5AJYKFLVqQt4QSDV_jQiHZZBLQtFtH7HI="
      }
    ],
    Soap: [
      {
        name: "ABC Soap",
        price: "₹120 / kg",
        img: "https://images.unsplash.com/photo-1585145868057-135bf14b0503?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGlmZWJveSUyMHNvYXB8ZW58MHx8MHx8fDA%3D"
      },
      {
        name: "Gelatin Soap",
        price: "₹120 / kg",
        img: "https://plus.unsplash.com/premium_photo-1663045957012-7ee9ce79a56a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8cGluayUyMHNvYXB8ZW58MHx8MHx8fDA%3D"
      },
      {
        name: "Rose Flavour",
        price: "₹120 / kg",
        img: "https://images.unsplash.com/photo-1547793549-70faf88838c8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cGluayUyMHNvYXB8ZW58MHx8MHx8fDA%3D"
      },
      {
        name: "Milk Soap",
        price: "₹120 / kg",
        img: "https://media.istockphoto.com/id/2175833596/photo/organic-natural-soaps.jpg?s=612x612&w=0&k=20&c=aZVOf0_YzTJh-NUAwv4Tsyjh2dp2zMfSfA4cagZEL6U="
      },
      {
        name: "Alovera Soap",
        price: "₹50 / dozen",
        img: "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c29hcHxlbnwwfHwwfHx8MA%3D%3D"
      }
    ],
    Notes: [
      {
        name: "Ruled-BigSize",
        price: "₹120 / kg",
        img: "https://plus.unsplash.com/premium_photo-1725519168211-21b44e40b3e4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cnVsZWQlMjBub3RlfGVufDB8fDB8fHww"
      },
      {
        name: "Unruled-MediumSize",
        price: "₹120 / kg",
        img: "https://images.unsplash.com/photo-1501618669935-18b6ecb13d6d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bm90ZWJvb2t8ZW58MHx8MHx8fDA%3D"
      },
      {
        name: "Ruled-MidSize",
        price: "₹120 / kg",
        img: "https://plus.unsplash.com/premium_photo-1685134731588-783ca7471b65?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bm90ZWJvb2t8ZW58MHx8MHx8fDA%3D"
      },
      {
        name: "Pocket Book",
        price: "₹120 / kg",
        img: "https://images.unsplash.com/photo-1516414447565-b14be0adf13e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fG5vdGVib29rfGVufDB8fDB8fHww"
      },

      {
        name: "Unruled-BigSize",
        price: "₹50 / dozen",
        img: "https://images.unsplash.com/photo-1599498448014-81d90414c50a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fG5vdGV8ZW58MHx8MHx8fDA%3D"
      }
    ],
    Powder: [
      {
        name: "Rose Powder",
        price: "₹120 / kg",
        img: "https://images.unsplash.com/photo-1566231714352-46fc1b884b98?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cm9zZSUyMHBvd2RlcnxlbnwwfHwwfHx8MA%3D%3D"
      },
      {
        name: "Translucent Powder",
        price: "₹120 / kg",
        img: "https://media.istockphoto.com/id/660768564/photo/jars-of-loose-cosmetic-powder-with-makeup-brushes.webp?a=1&b=1&s=612x612&w=0&k=20&c=GzYGNQXA7WN7weawvBmUWoJ_YPvgauGhyyBDEPZ1w-M="
      },
      {
        name: "Mineral Powder",
        price: "₹120 / kg",
        img: "https://plus.unsplash.com/premium_photo-1678377960024-de52c1a872bf?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bWluZXJhbCUyMHBvd2RlcnxlbnwwfHwwfHx8MA%3D%3D"
      },
      {
        name: "Glyter Powder",
        price: "₹120 / kg",
        img: "https://media.istockphoto.com/id/666644290/photo/makeup-powder-and-brushes-on-white-wood-flat-lay.webp?a=1&b=1&s=612x612&w=0&k=20&c=HchDkLNZD1oKkNXxsZldjxj59SdOLUYwYm3X4r5l708="
      },
      {
        name: "Compact Powder",
        price: "₹50 / dozen",
        img: "https://plus.unsplash.com/premium_photo-1676914336000-f8b2f9edd56a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGNvbXBhY3QlMjBwb3dkZXJ8ZW58MHx8MHx8fDA%3D"
      }
    ],
    Dairy: [
      {
        name: "Milk",
        price: "₹120 / kg",
        img: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWlsa3xlbnwwfHwwfHx8MA%3D%3D"
      },
      {
        name: "Butter",
        price: "₹120 / kg",
        img: "https://plus.unsplash.com/premium_photo-1673965777407-9ae155fde644?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Z2hlZXxlbnwwfHwwfHx8MA%3D%3D"
      },
      {
        name: "Ghee",
        price: "₹120 / kg",
        img: "https://media.istockphoto.com/id/1187181045/photo/pure-or-desi-ghee-clarified-melted-butter-healthy-fats-bulletproof-diet-concept-or-paleo.webp?a=1&b=1&s=612x612&w=0&k=20&c=SQlM0ESr2hxs2HsOzRTkjonfFtlHXQFVTKLfaaHWOVg="
      },
      {
        name: "Panner",
        price: "₹120 / kg",
        img: "https://media.istockphoto.com/id/2209167127/photo/indian-paneer-cheese-made-from-fresh-milk-and-lemon-juice-on-grey-background-copy-space.webp?a=1&b=1&s=612x612&w=0&k=20&c=PAn7GuHgdN5S4hlXW2lQcUV-OGegD5GuLyvKf-fsr4E="
      },
      {
        name: "Curd",
        price: "₹50 / dozen",
        img: "https://images.unsplash.com/photo-1581868164904-77b124b80242?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y3VyZHxlbnwwfHwwfHx8MA%3D%3D"
      }
    ],
    Medicine: [
      {
        name: "Bandage",
        price: "₹120 / kg",
        img: "https://images.unsplash.com/photo-1609840534277-88833ef3ddeb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGZpcnN0JTIwYWlkfGVufDB8fDB8fHww"
      },
      {
        name: "Caugh Syrup",
        price: "₹120 / kg",
        img: "https://media.istockphoto.com/id/145848947/photo/cough-syrup.webp?a=1&b=1&s=612x612&w=0&k=20&c=FybejRbBV8TD3Luh3fN__y1b28CPCUHWzoMeeinb9EY="
      },
      {
        name: "HeadAche Tablet",
        price: "₹120 / kg",
        img: "https://images.unsplash.com/photo-1573883430161-de43a5c74d3d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aGVhZGFjaGUlMjB0YWJsZXR8ZW58MHx8MHx8fDA%3D"
      },
      {
        name: "Cold Tablet",
        price: "₹120 / kg",
        img: "https://images.unsplash.com/photo-1666459549872-4ebf5f4cc44b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y29sZCUyMHRhYmxldHxlbnwwfHwwfHx8MA%3D%3D"
      },
      {
        name: "Paracetamol",
        price: "₹50 / dozen",
        img: "https://media.istockphoto.com/id/1022216070/photo/packet-of-generic-paracetamol-tablets.webp?a=1&b=1&s=612x612&w=0&k=20&c=UFjLzB41Y_dst-ZRd_xnwMYS4EKaVP3dd-bcZUmOO-s="
      }
    ],
    Shampoo: [
      {
        name: "MockUp",
        price: "₹120 / kg",
        img: "https://images.unsplash.com/photo-1701992679010-7cf5dfee49d5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHNoYW1wb298ZW58MHx8MHx8fDA%3D"
      },
      {
        name: "Alovera Shampoo",
        price: "₹120 / kg",
        img: "https://media.istockphoto.com/id/2260223033/photo/liquid-aloe-gel-background-texture-beauty-cosmetic-smudge-such-as-pure-transparent-aloe.webp?a=1&b=1&s=612x612&w=0&k=20&c=7uHYnHfqdPK2zoO-6LvevoCURFDavaWz1kiR0W7kHvw="
      },
      {
        name: "Hybiscus Shampoo",
        price: "₹120 / kg",
        img: "https://media.istockphoto.com/id/2260223065/photo/close-up-shot-of-orange-liquid-cosmetic-gel-or-serum-makeup-swatches-with-a-glossy-shiny.webp?a=1&b=1&s=612x612&w=0&k=20&c=dT9HKNllP_0rJs185E2Z0n20KgmejD74YVzPxykBIos="
      },
      {
        name: "Dandruff Shampoo",
        price: "₹120 / kg",
        img: "https://media.istockphoto.com/id/1263366125/photo/transparent-skin-care-product-pink-gel-cosmetic-clear-liquid.webp?a=1&b=1&s=612x612&w=0&k=20&c=rsIvdyNT0Hq7f95a-6qy0tqOMFrEc6wim3oYKhXFwvw="
      },
      {
        name: "Taco",
        price: "₹50 / dozen",
        img: "https://images.unsplash.com/photo-1700709678003-01941f72fb92?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHNoYW1wb298ZW58MHx8MHx8fDA%3D"
      }
    ],
    Pen: [
      {
        name: "Blue",
        price: "₹120 / kg",
        img: "https://plus.unsplash.com/premium_photo-1683543124517-72b9a3121771?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHBlbnxlbnwwfHwwfHx8MA%3D%3D"
      },
      {
        name: "Fountain Pen",
        price: "₹120 / kg",
        img: "https://plus.unsplash.com/premium_photo-1679826780158-bef9a5b575b6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGVufGVufDB8fDB8fHww"
      },
      {
        name: "Hero Pen",
        price: "₹120 / kg",
        img: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cGVufGVufDB8fDB8fHww"
      },
      {
        name: "Silver Pen",
        price: "₹120 / kg",
        img: "https://images.unsplash.com/photo-1471107340929-a87cd0f5b5f3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cGVufGVufDB8fDB8fHww"
      },
      {
        name: "Black",
        price: "₹50 / dozen",
        img: "https://images.unsplash.com/photo-1531087131490-07836ca4341d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHBlbnxlbnwwfHwwfHx8MA%3D%3D"
      }
    ],
    Comb: [
      {
        name: "Wide-Tooth Comb",
        price: "₹120 / kg",
        img: "https://images.unsplash.com/photo-1680670500665-22e480bcb0fa?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y29tYnxlbnwwfHwwfHx8MA%3D%3D"
      },
      {
        name: "Afro Comb",
        price: "₹120 / kg",
        img: "https://media.istockphoto.com/id/497409550/photo/hairbrush.jpg?s=612x612&w=0&k=20&c=bd9ulrKlAOhA32asCwjSIes5taGfsJ69z3xUiVEsPyg="
      },
      {
        name: "Pocket Comb",
        price: "₹120 / kg",
        img: "https://media.istockphoto.com/id/2245056157/photo/hairstylist-with-professional-tools-in-waist-pouch-in-salon-closeup.jpg?s=612x612&w=0&k=20&c=UHWhou6xus3Jv7dAL6DKmeGwQ8eCadx_a5z0yVccZg4="
      },
      {
        name: "Tail Comb",
        price: "₹120 / kg",
        img: "https://images.unsplash.com/photo-1587477444258-096b2d514c12?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGNvbWJ8ZW58MHx8MHx8fDA%3D"
      },
      {
        name: "Fine-Tooth Comb",
        price: "₹50 / dozen",
        img: "https://plus.unsplash.com/premium_photo-1664544673199-3cc121efd4b7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGNvbWJ8ZW58MHx8MHx8fDA%3D"
      }
    ],
    Cleaning: [
      {
        name: "KinFil",
        price: "₹120 / kg",
        img: "https://images.unsplash.com/photo-1617182700621-c1eb90a7e866?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGNsZWFuaW5nJTIwbGlxdWlkfGVufDB8fDB8fHww"
      },
      {
        name: "SuperFast",
        price: "₹120 / kg",
        img: "https://plus.unsplash.com/premium_photo-1684407616956-3cccbb3ab0bc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2xlYW5pbmclMjBsaXF1aWR8ZW58MHx8MHx8fDA%3D"
      },
      {
        name: "Eaverdrop",
        price: "₹120 / kg",
        img: "https://images.unsplash.com/photo-1642429948905-62fc9c9b3f76?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y2xlYW5pbmclMjBsaXF1aWR8ZW58MHx8MHx8fDA%3D"
      },
      {
        name: "Blue Guard",
        price: "₹120 / kg",
        img: "https://images.unsplash.com/photo-1550963295-019d8a8a61c5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Y2xlYW5pbmclMjBsaXF1aWR8ZW58MHx8MHx8fDA%3D"
      },
      {
        name: "Colin",
        price: "₹50 / dozen",
        img: "https://images.unsplash.com/photo-1764344815057-15a438b636ed?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2xlYW5pbmclMjBsaXF1aWR8ZW58MHx8MHx8fDA%3D"
      }
    ],
    Perfume: [
      {
        name: "Coco",
        price: "₹120 / kg",
        img: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cGVyZnVtZXxlbnwwfHwwfHx8MA%3D%3D"
      },
      {
        name: "Prda",
        price: "₹120 / kg",
        img: "https://images.unsplash.com/photo-1610461888750-10bfc601b874?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cGVyZnVtZXxlbnwwfHwwfHx8MA%3D%3D"
      },
      {
        name: "Pavi",
        price: "₹120 / kg",
        img: "https://images.unsplash.com/photo-1535683577427-740aaac4ec25?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHBlcmZ1bWV8ZW58MHx8MHx8fDA%3D"
      },
      {
        name: "Preminum",
        price: "₹120 / kg",
        img: "https://images.unsplash.com/photo-1557170334-a9632e77c6e4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHBlcmZ1bWV8ZW58MHx8MHx8fDA%3D"
      },
      {
        name: "Mersace",
        price: "₹50 / dozen",
        img: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHBlcmZ1bWV8ZW58MHx8MHx8fDA%3D"
      }
    ],
    Biscuts: [
      {
        name: "Oreo",
        price: "₹120 / kg",
        img: "https://media.istockphoto.com/id/1764794643/photo/generic-brandless-sandwich-cookies-with-cream.webp?a=1&b=1&s=612x612&w=0&k=20&c=nGc6UbKAchioizjmRPsztAsATBH4YCQBZB_nbXyjIuA="
      },
      {
        name: "Unibic",
        price: "₹120 / kg",
        img: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YmlzY3VpdHN8ZW58MHx8MHx8fDA%3D"
      },
      {
        name: "Piccs",
        price: "₹120 / kg",
        img: "https://plus.unsplash.com/premium_photo-1667621221004-e344ae82ad7e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YmlzY3VpdHN8ZW58MHx8MHx8fDA%3D"
      },
      {
        name: "Little Heart",
        price: "₹120 / kg",
        img: "https://images.unsplash.com/photo-1577110633170-873dbc1bf2bc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGJpc2N1aXRzfGVufDB8fDB8fHww"
      },
      {
        name: "DarkFantasy",
        price: "₹50 / dozen",
        img: "https://media.istockphoto.com/id/1207824644/photo/biscuits-filled-with-chocolate-cream-chocolate-cream-cookies-brown-chocolate-biscuits-with.webp?a=1&b=1&s=612x612&w=0&k=20&c=sgrBAXt71xCSglKfQJl8Tqw6lmfrUln2WRLLTfB_FuA="
      }
    ],

    Drinks: [
      {
        name: "Coca Cola",
        price: "₹40",
        img: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e"
      },
      {
        name: "Mango Juice",
        price: "₹120 / kg",
        img: "https://images.unsplash.com/photo-1546173159-315724a31696?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bWFuZ28lMjBqdWljZXxlbnwwfHwwfHx8MA%3D%3D"
      },
      {
        name: "Badam Juice",
        price: "₹120 / kg",
        img: "https://plus.unsplash.com/premium_photo-1663091544172-794c537af00c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8anVpY2VzfGVufDB8fDB8fHww"
      },
      {
        name: "MilkShake",
        price: "₹120 / kg",
        img: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGp1aWNlc3xlbnwwfHwwfHx8MA%3D%3D"
      },
      {
        name: "Orange Juice",
        price: "₹60",
        img: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8b3JhbmdlJTIwanVpY2V8ZW58MHx8MHx8fDA%3D"
      }
    ]
    
  };
  // combine all products for search
const allProducts = Object.values(products).flat();

const filteredProducts = search
  ? allProducts.filter((item) =>
      item.name.toLowerCase().includes(search.toLowerCase())
    )
  : products[selectedCategory];
const handleSearch = () => {
  if (filteredProducts.length === 0 && search !== "") {
  }
};



const placeOrder = async () => {

  await fetch("http://localhost:5000/api/order", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      product: selectedProduct.name,
      price: selectedProduct.price
    })
  });

  setOrderConfirmed(true);

};
return (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.8 }}
  >
      <style>{`
        body { margin: 0; font-family: Arial; background:#f5f5f5; }

        .announcement-bar {
          background:#000;
          color:#fff;
          overflow:hidden;
          white-space:nowrap;
          height:35px;
          display:flex;
          align-items:center;
          font-size:14px;
        }

        .scroll-text {
          padding-left:100%;
          animation: scroll-left 15s linear infinite;
        }

        @keyframes scroll-left {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-100%); }
        }

        .navbar {
          background:#1c1c1c;
          color:white;
          display:flex;
          align-items:center;
          justify-content:space-between;
          padding:15px 60px;
          height:75px;
        }

        .search-box { position:relative; width:300px; }
        .search-box input {
          width:100%;
          padding:10px 40px;
          border-radius:6px;
          border:none;
          background:#2a2a2a;
          color:white;
          outline:none;
        }

        .search-icon {
          position:absolute;
          top:50%;
          left:12px;
          transform:translateY(-50%);
          color:gray;
        }

        .logo { font-size:22px; font-weight:bold; }
        .logo-gradient {
          background: linear-gradient(90deg,#ff2d55,#a020f0);
          -webkit-background-clip:text;
          -webkit-text-fill-color:transparent;
        }

        .nav-icons { display:flex; gap:25px; font-size:18px; }

        /* Category Bar */
        .category-bar {
          background:black;
          padding:12px 60px;
          display:flex;
          gap:25px;
          font-size:15px;
          border-bottom:1px solid #020207;
        }

        .category-item {
          cursor:pointer;
          font-weight:500;
        }

        .category-item:hover {
          color:#28a745;
        }

        .active-category {
          color:#28a745;
          font-weight:bold;
        }

        /* Products */
        .products {
          padding:40px 60px;
          display:flex;
          justify-content: center;
          gap:30px;
          flex-wrap:wrap;
        }

        .card {
          background:white;
          width:200px;
          padding:15px;
          border-radius:8px;
          box-shadow:0 4px 10px rgba(0,0,0,0.1);
          text-align:center;
        }

        .card img {
          width:100%;
          height:150px;
          object-fit:cover;
          border-radius:6px;
        }

        .price {
          color:#28a745;
          font-weight:bold;
          margin-top:8px;
        }
          .buy-btn {
  margin-top: 12px;
  padding: 8px 15px;
  background: linear-gradient(90deg, #8a2be2, #a020f0);
  color: black;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  width: 100%;
  transition: 0.3s ease;
}

.buy-btn:hover {
  transform: scale(1.05);
  opacity: 0.9;
}
  .delivery-banner {
  margin-top: 50px;
  background: #f3f2f8; /* light lavender background */
  border-top: 8px solid #8a2be2;
  border-bottom: 8px solid #8a2be2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 30px 50px;
}

.truck {
  font-size: 45px;
  color: #8a2be2;
}

.delivery-content {
  text-align: center;
  flex: 1;
}

.delivery-content h2 {
  margin-bottom: 15px;
  font-weight: 600;
  color: #222;
}

.signin-btn {
  background: linear-gradient(90deg, #ff4da6, #a020f0);
  color: white;
  border: none;
  padding: 10px 28px;
  font-size: 16px;
  border-radius: 25px;
  cursor: pointer;
  transition: 0.3s ease;
}

.signin-btn:hover {
  transform: scale(1.05);
  opacity: 0.9;
}
  .product-name{
  color: black;
  margin-top: 10px;
  font-weight: 600;
}
  .card{
  position: relative;
}

.like-icon{
  position: absolute;
  top: 10px;
  right: 10px;
  font-size: 20px;
  cursor: pointer;
}
  .nav-heart{
  position: relative;
  font-size: 22px;
}

.nav-heart span{
  position: absolute;
  top: -8px;
  right: -10px;
  background: red;
  color: white;
  border-radius: 50%;
  font-size: 12px;
  padding: 2px 6px;
}
  textarea{
  width:100%;
  height:100px;
  margin-top:10px;
  padding:8px;
  border-radius:5px;
  border:1px solid #ccc;
}
 
 
  
      `}</style>

      {/* Announcement */}
      <div className="announcement-bar">
        <div className="scroll-text">
          Welcome to Kumar Groceries Shop – Your trusted place for fresh groceries, snacks, and daily essentials!  household essentials available • Quality you trust • Shop with us today!
        </div>
      </div>

      {/* Navbar */}
     <motion.nav
  className="navbar"
  initial={{ y: -60 }}
  animate={{ y: 0 }}
  transition={{ duration: 0.5 }}
>
        <div className="search-box">
          <FaSearch className="search-icon"/>
          <input
  placeholder="Search products"
  value={search}
  onChange={(e) => {
    setSearch(e.target.value);
    setTimeout(handleSearch, 300);
  }}
/>
 
        </div>

        <div className="logo">
          <span style={{color:"white"}}>KUMAR </span>
          <span className="logo-gradient">Groceries </span>
          <span style={{color:"white"}}>Shop 🛒</span>
        </div>

        <div className="nav-icons">
           <FaEnvelope onClick={() => setShowContact(true)} />
          <div className="nav-bell" onClick={() => setShowNotifications(true)}>
  <FaBell />

  {offers.length > 0 && (
    <span className="notification-count">
      {offers.length}
    </span>
  )}
</div>
          
  <div 
    className="nav-heart"
    onClick={() => setShowLiked(true)}
  >
    <FaHeart />
    <span>{likedProducts.length}</span>
  </div><FaShoppingBag/></div>
      </motion.nav>

      {/* Category Options */}
      <div className="category-bar">
        {Object.keys(products).map((cat) => (
          <div
            key={cat}
            className={`category-item ${selectedCategory === cat ? "active-category" : ""}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </div>
        ))}
      </div>
{/* Products Display */}
<div className="products">

  
    {filteredProducts.map((item, index) => (
<motion.div
  className="card"
  key={index}
  initial={{ opacity: 0, y: 50 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
  whileHover={{ scale: 1.05 }}
>

  <FaHeart
    className="like-icon"
    onClick={() => toggleLike(item.name)}
    color={likedProducts.includes(item.name) ? "red" : "black"}
  />

  <img src={item.img} alt={item.name} />
  <h4 className="product-name">{item.name}</h4>
  <div className="price">{item.price}</div>

 <motion.button
  className="buy-btn"
  whileHover={{ scale: 1.1 }}
  whileTap={{ scale: 0.95 }}
  onClick={() => setSelectedProduct(item)}
>
  Buy Now
</motion.button>

</motion.div>
  
  ))}

</div>


{/* Order Popup */}
{selectedProduct && !orderConfirmed && (
  <div className="popup">
<motion.div
  className="popup-box"
  initial={{ scale: 0.8, opacity: 0 }}
  animate={{ scale: 1, opacity: 1 }}
  transition={{ duration: 0.3 }}
>

      <h3>Order {selectedProduct.name}</h3>

      <input type="text" placeholder="Customer Name" />
      <input type="text" placeholder="Phone Number" />
      <input type="text" placeholder="Delivery Address" />
      <input type="number" placeholder="Quantity" />

      <p>Amount: {selectedProduct.price}</p>

      <p style={{ color: "red" }}>
        Due to network issue only Cash on Delivery available
      </p>
<button onClick={placeOrder}>
  Place Order
</button>

      <button onClick={() => setSelectedProduct(null)}>
        Close
      </button>

    
  </motion.div>
</div>
)}
{showLiked && (
  <div className="popup">
    <div className="popup-box">

      <h2>Liked Products</h2>

      {likedProducts.length === 0 ? (
        <p>No liked products</p>
      ) : (
        likedProducts.map((name, index) => (
          <p key={index}>❤️ {name}</p>
        ))
      )}

      <button onClick={() => setShowLiked(false)}>
        Close
      </button>

    </div>
  </div>
)}

{/* Order Confirmed Popup */}
{orderConfirmed && (
  <div className="popup">
    <div className="confirm-box">

      <div className="tick">✔</div>

      <h2>Order Confirmed</h2>

      <button
        onClick={() => {
          setOrderConfirmed(false);
          setSelectedProduct(null);
        }}
      >
        Done
      </button>

    </div>
  </div>
)}


{/* Product Unavailable Popup */}
{search && filteredProducts.length === 0 && (
  <div className="popup">
    <div className="popup-box">
      <h2 style={{ color: "#a020f0" }}>Product Unavailable</h2>
      <p>Sorry! This product is not available in our store.</p>

      <button
        className="buy-btn"
        onClick={() => setSearch("")}
      >
        Close
      </button>
    </div>
  </div>
)}

     

 
<div className="delivery-banner">

  <div className="truck">🚚</div>

  <div className="delivery-content">
    <h2>Get your groceries delivered as fast as today</h2>

    <button className="signin-btn">
      Order Quickly
    </button>
  </div>

  <div className="truck">🚚</div>

</div>
{showContact && (
  <div className="popup">
    <div className="popup-box">

      <h2>Contact Me</h2>

      <input type="text" placeholder="Name" />
      <input type="email" placeholder="Email address" />
      <input type="text" placeholder="Subject" />
      <textarea placeholder="Your message"></textarea>

      <button 
  className="buy-btn"
  onClick={() => {
    setShowContact(false);
    setMessageSent(true);
  }}
>
  Send Message
</button>

      <button onClick={() => setShowContact(false)}>
        Close
      </button>

    </div>
  </div>
)}
{messageSent && (
  <div className="popup">
    <div className="confirm-box">

      <div className="tick">✔</div>

      <h2>Message Sent Successfully</h2>

      <button onClick={() => setMessageSent(false)}>
        Done
      </button>

    </div>
  </div>
)}
{showNotifications && (
  <div className="popup">
    <div className="popup-box">

      <h2>Notifications</h2>

      {offers.length === 0 ? (
        <p>No new offers</p>
      ) : (
        offers.map((offer, index) => (
          <p key={index}>🔔 {offer}</p>
        ))
      )}

      <button onClick={() => setShowNotifications(false)}>
        Close
      </button>

    </div>
  </div>
)}
   </motion.div>
  );
};

export default Navbar;
   