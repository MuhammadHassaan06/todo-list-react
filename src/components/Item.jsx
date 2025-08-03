import React from "react";

const Item = ({ item, removeItem, index }) => {
  return (
    <div className="flex items-center bg-white justify-between p-2 rounded gap-2">
        <div className="flex items-center gap-3 ">
      <div className="rounded-full bg-gray-800 size-2"></div>
      <div className="text-lg">{item}</div>
        </div>
      <button className="cursor-pointer bg-red-600 hover:bg-[#c82333] text-white rounded-2xl w-15" onClick={() => removeItem(index)}>
        Delete
      </button>
    </div>
  );
};

export default Item;
