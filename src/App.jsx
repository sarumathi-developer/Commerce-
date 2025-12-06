import React from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero/Hero.jsx';
import Category from './components/category/category.jsx';
import Category2 from './components/category/category2.jsx';
import Services from './components/Services/services.jsx';
import Banner from './components/Banner/Banner.jsx';
import Partners from './components/Partners/Partners.jsx';

import headphone from './assets/hero/headphone.png';
import smartWatch2 from './assets/category/smartwatch2-removebg-preview.png';
import Products from './components/Products/Products.jsx';
import Blogs from './components/Blogs/Blogs.jsx';
import Footer from './components/Footer/Footer.jsx';
import Popup from './components/Popup/Popup.jsx';

import AOS from "aos";
import "aos/dist/aos.css";

const BannerData = {
  discount: "30% OFF",
  title: "Fine Smile",
  date: "5 Dec to 25 Dec",
  image: headphone,
  title2: "Air Solo Bass",
  title3: "Winter Sale",
  title4: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
  bgColor: "red",
};

const BannerData2 = {
  discount: "30% OFF",
  title: "Happy Hours",
  date: "5 Dec to 25 Dec",
  image: smartWatch2,
  title2: "Smart Solo",
  title3: "Winter Sale",
  title4: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
  bgColor: "#2dcc6f",
};

const App = () => {

  const [orderPopup, setOrderPopup] = React.useState(false);

  const handleOrderPopup = () => {
    setOrderPopup(!orderPopup);
  };


  React.useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-in-sine",
      delay: 100,
      offset: 100,
    });
    AOS.refresh();
  }, []);

  return (
    <div className="bg-white dark:bg-gray-900 dark:text-white duration-200 overflow-hidden">
      <Navbar handleOrderPopup={handleOrderPopup} />
      <Hero handleOrderPopup={handleOrderPopup} />
      <Category />
      <Category2 />
      <Services />

      <Banner data={BannerData} />
      <Products />
      <Banner data={BannerData2} />
      <Blogs />
      <Partners />
      <Footer />

      <Popup orderPopup={orderPopup} handleOrderPopup={handleOrderPopup} />
    </div>
  );
};

export default App;





