import { useState } from "react";
import { CheckCircle, Pencil, Save, Plus, Trash, Zap } from "lucide-react";

const mockCourse = {
  whatYouWillLearn: [
    "Build modern React applications with confidence",
    "Master React Hooks and Context API",
    "State management with Redux and Redux Toolkit",
    "Create responsive UIs with Tailwind CSS",
    "Deploy applications to production",
    "Best practices and code optimization",
  ],
};

export default function WhatYouWillLearnSection({ isOwner = true }) {
  const [items, setItems] = useState(mockCourse.whatYouWillLearn);
  const [editMode, setEditMode] = useState(false);

  const handleItemChange = (index, value) => {
    const updatedItems = [...items];
    updatedItems[index] = value;
    setItems(updatedItems);
  };

  const handleAddItem = () => {
    setItems([...items, ""]);
  };

  const handleDeleteItem = (index) => {
    const updatedItems = [...items];
    updatedItems.splice(index, 1);
    setItems(updatedItems);
  };

  const handleSave = () => {
    console.log("Updated items:", items);
    setEditMode(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
          <Zap className="w-6 h-6 text-blue-600" />
          What you'll learn
        </h2>
        {isOwner && (
          <button
            onClick={() => {
              if (editMode) handleSave();
              else setEditMode(true);
            }}
            className="flex items-center gap-1 text-blue-600 hover:underline"
          >
            {editMode ? (
              <Save className="w-4 h-4" />
            ) : (
              <Pencil className="w-4 h-4" />
            )}
            {editMode ? "Save" : "Edit"}
          </button>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {items.map((item, index) => (
          <div key={index} className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
            {editMode ? (
              <div className="flex gap-2 w-full">
                <input
                  value={item}
                  onChange={(e) => handleItemChange(index, e.target.value)}
                  className="border border-gray-300 p-1 rounded w-full"
                />
                <button
                  onClick={() => handleDeleteItem(index)}
                  className="text-red-500 hover:text-red-600"
                  title="Delete"
                >
                  <Trash className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <span className="text-gray-700">{item}</span>
            )}
          </div>
        ))}
      </div>

      {editMode && (
        <div className="flex items-center gap-4">
          <button
            onClick={handleAddItem}
            className="mt-4 flex items-center gap-1 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            <Plus className="w-4 h-4" />
            Add Point
          </button>
        </div>
      )}
    </div>
  );
}
