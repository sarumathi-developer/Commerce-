import React from "react";
import Heading from "../shared/Heading";
import Img1 from "../../assets/blogs/blog-1.jpg";
import Img2 from "../../assets/blogs/blog-2.jpg";
import Img3 from "../../assets/blogs/blog-3.jpg";

const BlogData = [
  {
    title: "How to choose perfect smartwatch",
    subtitle:
      "minima facere deserunt vero illo beatae deleniti eius dolore consequuntur, eligendi corporis maiores molestiae laudantium. Porro?",
    published: "Dec 20, 2024 by Dilshad",
    image: Img1,
    aosdelay:"0",
  },
  {
    title: "How to choose perfect gadget",
    subtitle:
      "minima facere deserunt vero illo beatae deleniti eius dolore consequuntur, eligendi corporis maiores molestiae laudantium. Porro?",
    published: "Dec 20, 2024 by Satya",
    image: Img2,
    aosdelay:"200",
  },
  {
    title: "How to choose perfect VR headset",
    subtitle:
      "minima facere deserunt vero illo beatae deleniti eius dolore consequuntur, eligendi corporis maiores molestiae laudantium. Porro?",
    published: "Dec 20, 2024 by Sabir",
    image: Img3,
    aosdelay:"400",
  },
];

const Blogs = () => {
  return (
    <div className="my-12">
      <div className="container mx-auto">
        
        <Heading title="Recent News" subtitle="Explore Our Blogs" />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

          {BlogData.map((data, index) => (
            <div   data-aos="fade-up"
            data-aos-delay={data.aosdelay} key={index} className="bg-white dark:bg-gray-900">
              
              <div className="overflow-hidden rounded-2xl mb-2">
                <img
                  src={data.image}
                  alt={data.title}
                  className="w-full h-[220px] object-cover rounded-2xl hover:scale-105 duration-500"
                />
              </div>

              <div className="space-y-1">
                <p className="text-xs text-gray-500">{data.published}</p>

                <p className="font-bold line-clamp-1">{data.title}</p>

                <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                  {data.subtitle}
                </p>
              </div>

            </div>
          ))}

        </div>
      </div>
    </div>
  );
};

export default Blogs;

