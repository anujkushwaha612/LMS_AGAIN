import { useState } from "react";
import { Pencil, Save, Plus, Trash, FileText } from "lucide-react";

const mockCourse = {
  requirements: [
    "Basic HTML, CSS, and JavaScript knowledge",
    "Familiarity with ES6+ features",
    "A computer with internet connection",
  ],
};

export default function RequirementsSection({ isOwner = true }) {
  const [items, setItems] = useState(mockCourse.requirements);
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
    console.log("Updated Requirements:", items);
    setEditMode(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
          <FileText className="w-6 h-6 text-orange-600" />
          Requirements
        </h2>
        {isOwner && (
          <button
            onClick={() => (editMode ? handleSave() : setEditMode(true))}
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

      {editMode ? (
        <div className="space-y-3">
          {items.map((item, index) => (
            <div key={index} className="flex items-start gap-3">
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
          ))}
          <button
            onClick={handleAddItem}
            className="mt-4 flex items-center gap-1 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            <Plus className="w-4 h-4" />
            Add Requirement
          </button>
        </div>
      ) : (
        <ul className="space-y-3">
          {items.map((item, index) => (
            <li key={index} className="flex items-start gap-3">
              <div className="w-2 h-2 bg-orange-400 rounded-full mt-2 flex-shrink-0"></div>
              <span className="text-gray-700">{item}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
