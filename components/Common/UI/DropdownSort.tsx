import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import downGray from "/assets/dropdown_down_gray.svg";

const placeholder = "리뷰 많은순";
const items = ["리뷰 많은순", "평점 높은순", "확정 많은순"];

const sortMapping: Record<string, string> = {
  "리뷰 많은순": "REVIEWS",
  "평점 높은순": "RATINGS",
  "확정 많은순": "CONFIRMS",
};

interface DropdownSortProps {
  onSort: (sortKey: string) => void;
}

const DropdownSort = ({ onSort }: DropdownSortProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<string>(placeholder);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleItemClick = (item: string) => {
    setSelectedItem(item);
    setIsOpen(false);
    const sortKey = sortMapping[item];
    onSort(sortKey);
  };

  return (
    <div ref={dropdownRef} className="relative w-full">
      <button
        onClick={toggleDropdown}
        className="flex h-[40px] w-[115px] cursor-pointer items-center justify-between rounded-[8px] px-[10px] py-2 transition duration-200"
      >
        <p className="semibold text-md text-color-black-400 mobile-tablet:text-xs">
          {selectedItem || placeholder}
        </p>
        <Image
          src={downGray}
          alt="dropdown icon"
          className={`h-5 w-5 transition-transform duration-200 ${isOpen ? "rotate-180 transform" : ""}`}
        />
      </button>
      {isOpen && (
        <div className="absolute top-full z-50 h-[120px] w-[114px] rounded-[8px] border border-color-line-100 bg-white shadow-sm transition-all duration-300 ease-in-out mobile-tablet:h-[95px] mobile-tablet:w-[91px]">
          <div className="flex w-full flex-col">
            {items.map((item, index) => (
              <button
                key={index}
                onClick={() => handleItemClick(item)}
                className="cursor-pointer border-b border-color-gray-50 px-[10px] py-2 text-md font-normal text-color-black-400 transition duration-200 hover:bg-gray-100 mobile-tablet:py-1.5 mobile-tablet:pl-2 mobile-tablet:pr-1.5 mobile-tablet:text-xs"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DropdownSort;
