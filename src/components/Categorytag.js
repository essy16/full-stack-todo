import React from "react";

const CategoryTag = ({ category }) => {
  if (!category) return null;

  // Generate color based on category
  const getCategoryColor = (cat) => {
    const colorMap = {
      work: "bg-blue-100 text-blue-800 border-blue-300",
      personal: "bg-green-100 text-green-800 border-green-300",
      shopping: "bg-purple-100 text-purple-800 border-purple-300",
      other: "bg-gray-100 text-gray-800 border-gray-300",
    };
    return colorMap[cat] || "bg-gray-100 text-gray-800 border-gray-300";
  };

  return (
    <div className="inline-flex items-center">
      <span
        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${getCategoryColor(
          category
        )}`}
      >
        <i className="fas fa-folder mr-1.5"></i>
        {category}
      </span>
    </div>
  );
};

export default CategoryTag;