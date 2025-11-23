import React from "react";
import { 
  FaInstagram, 
  FaFacebook, 
  FaLinkedin, 
  FaLocationArrow, 
  FaMobileAlt 
} from "react-icons/fa";

const FooterLinks = [
  { title: "Home", link: "/#" },
  { title: "About", link: "/#about" },
  { title: "Contact", link: "/#contact" },
  { title: "Blog", link: "/#blog" },
];

const Footer = () => {
  return (
    <div className="dark:bg-gray-950">
      <div className="container">
        
        {/* 4 Column Grid */}
        <div className="grid md:grid-cols-4 pb-20 pt-5 gap-5">
          
          {/* 1. Company Details */}
          <div className="py-8 px-4">
            <a
              href="#"
              className="text-primary font-semibold tracking-widest text-2xl sm:text-3xl"
            >
              Wshop
            </a>

            <p className="text-gray-600 dark:text-white/70 lg:pr-24 pt-3">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
            </p>

            <p className="text-gray-500 mt-4">
              Made with 💖 by The Coding Journey
            </p>

            <a
              href="https://www.youtube.com/channel/UC1H-a1MKEFXRI7gQ"
              target="_blank"
              className="inline-block bg-primary/90 text-white py-2 px-4 mt-4 text-sm rounded-full"
            >
              Visit Our YouTube Channel
            </a>
          </div>

          {/* 2. Important Links */}
          <div className="py-8 px-4">
            <h1 className="text-xl font-bold mb-3">Important Links</h1>

            <ul className="space-y-3">
              {FooterLinks.map((data, index) => (
                <li key={index}>
                  <a
                    href={data.link}
                    className="text-gray-600 dark:text-gray-400 hover:dark:text-white hover:text-black duration-300"
                  >
                    {data.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Quick Links */}
          <div className="py-8 px-4">
            <h1 className="text-xl font-bold mb-3">Quick Links</h1>

            <ul className="space-y-3">
              {FooterLinks.map((data, index) => (
                <li key={index}>
                  <a
                    href={data.link}
                    className="text-gray-600 dark:text-gray-400 hover:dark:text-white hover:text-black duration-300"
                  >
                    {data.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. Address */}
          <div className="py-8 px-4">
            <h1 className="text-xl font-bold mb-3">Address</h1>

            <div>
              <div className="flex items-center gap-3">
                <FaLocationArrow />
                <p>Chennai, Tamil Nadu</p>
              </div>

              <div className="flex items-center gap-3 mt-6">
                <FaMobileAlt />
                <p>+91 9087654321</p>
              </div>

              {/* Social Icons */}
              <div className="flex items-center gap-5 mt-6">
                <a href="#">
                  <FaInstagram className="text-3xl hover:text-red-500 duration-300" />
                </a>
                <a href="#">
                  <FaFacebook className="text-3xl hover:text-red-500 duration-300" />
                </a>
                <a href="#">
                  <FaLinkedin className="text-3xl hover:text-red-500 duration-300" />
                </a>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Footer;




