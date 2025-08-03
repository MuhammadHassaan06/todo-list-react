import { useState } from "react";
import "./App.css";
import List from "./components/List";
import AddToList from "./components/AddToList";

function App() {
  const [listItems, setListItems] = useState([]);
  const [newItem, setNewItem] = useState("");

  const handleAddToList = () => {
    setListItems([...listItems, newItem]);
    setNewItem("");
  };

  const removeItem = (index) => {
    const newList = listItems.filter((item, i) => i !== index);

    setListItems(newList);
  };

  return (
    <div className="flex flex-col gap-5 items-center justify-center w-full h-screen bg-gray-400 p-6">
      <h1 className="text-4xl font-bold">Todo List</h1>
      <List listItems={listItems} removeItem={removeItem} />
      <AddToList
        newItem={newItem}
        setNewItem={setNewItem}
        handleAddToList={handleAddToList}
      />
    </div>
  );
}

export default App;
