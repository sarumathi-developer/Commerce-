import React from "react";
import Button from "../shared/Button";

const ProductCard = ({ data }) => {
  return (
    <div className="mb-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 place-items-center">
        {data.map((item) => (
          <div
            key={item.id}
            data-aos="fade-up"
            data-aos-delay={data.aosdelay}
            className="shadow-md p-3 rounded-md group relative"
          >
            <img
              src={item.img}
              alt={item.title}
              className="h-[180px] w-[260px] object-cover rounded-md"
            />

            {/* Add to Cart Button */}
            <div
              className="absolute bottom-3 left-1/2 -translate-x-1/2 
                opacity-0 group-hover:opacity-100 
                transition-all duration-300"
            >
              <Button text="Add to cart" className="bg-red-500 text-white" />
            </div>

            <div className="leading-7 mt-2 text-center">
              <h2 className="font-semibold">{item.title}</h2>
              <h2 className="font-bold">${item.price}</h2>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductCard;
