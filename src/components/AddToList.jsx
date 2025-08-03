import React from "react";

const AddToList = ({ newItem, setNewItem, handleAddToList }) => {
  return (
    <div className="flex items-center gap-2 min-w-lg ">
      <input
        value={newItem}
        onChange={(e) => setNewItem(e.target.value)}
        type="text"
        className="w-full p-2 border bg-gray-200 border-gray-300 rounded-md"
      />
      <button
        onClick={() => handleAddToList()}
        className="p-2 cursor-pointer  bg-blue-950 hover:bg-[#7e7ba1] text-white rounded-md aspect-square w-10 font-bold"
      >
        +
      </button>
    </div>
  );
};

export default AddToList;
