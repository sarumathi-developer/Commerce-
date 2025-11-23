import React from "react";
import { IoCloseOutline } from "react-icons/io5";

const Popup = ({ orderPopup, handleOrderPopup }) => {
  if (!orderPopup) return null; 

  return (
    <div className="h-screen w-screen fixed top-0 left-0 bg-black/50 z-50 backdrop-blur-sm">
      <div className="w-[300px] fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-4 shadow-md bg-white dark:bg-gray-900 dark:text-white duration-200 rounded-lg">

        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-lg font-semibold">Order Now</h1>
          <IoCloseOutline
            onClick={handleOrderPopup}
            className="text-2xl cursor-pointer"
          />
        </div>

        {/* Form Section */}
        <div className="space-y-3">

          <input
            type="text"
            placeholder="Full Name"
            className="w-full border p-2 rounded dark:bg-gray-800"
          />

          <input
            type="text"
            placeholder="Mobile Number"
            className="w-full border p-2 rounded dark:bg-gray-800"
          />

          <button className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700">
            Confirm Order
          </button>

        </div>

      </div>
    </div>
  );
};

export default Popup;
