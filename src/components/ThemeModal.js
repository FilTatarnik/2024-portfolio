import React, { useState } from "react";
import { themes, applyTheme, loadSavedTheme } from "../theme/themes";

const ThemeModal = ({ isOpen, onClose }) => {
  const [currentTheme, setCurrentTheme] = useState(loadSavedTheme);

  if (!isOpen) return null;

  const handlePick = (id) => {
    setCurrentTheme(applyTheme(id));
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg shadow-lg w-full max-w-md p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-6">
          Pick a Theme
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {themes.map((theme) => {
            const isActive = theme.id === currentTheme;
            return (
              <button
                key={theme.id}
                onClick={() => handlePick(theme.id)}
                className={`flex flex-col items-center p-3 rounded-lg border-2 transition-all ${
                  isActive
                    ? "border-gray-900 shadow-md"
                    : "border-transparent hover:shadow"
                }`}
              >
                <span
                  className="w-12 h-12 rounded-full mb-2"
                  style={{ backgroundColor: `#${theme.shades[500]}` }}
                />
                <span className="text-sm font-semibold text-gray-700">
                  {theme.name}
                </span>
              </button>
            );
          })}
        </div>

        <button
          onClick={onClose}
          className="mt-6 bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded w-full"
          type="button"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default ThemeModal;
