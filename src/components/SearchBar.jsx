// src/components/SearchBar.jsx
import React from 'react';
import searchIcon from '../search.png';

const SearchBar = ({ location, setLocation, onKeyHandler, onClickHandler }) => {
  return (
    <div className="flex justify-center items-center py-3 my-3">
      <input
        type="text"
        className="py-3 px-6 w-[700px] text-lg rounded-3xl border border-gray-200 text-gray-600 placeholder:text-gray-400 focus:outline-none bg-white/100 shadow-md w-3/4 capitalize"
        placeholder="Enter location..."
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        onKeyDownCapture={onKeyHandler}
      />
      <img
        src={searchIcon}
        className="w-11 h-11 ml-4 cursor-pointer hover:scale-110 transition-transform"
        alt="Search"
        onClick={onClickHandler}
      />
    </div>
  );
};

export default SearchBar;