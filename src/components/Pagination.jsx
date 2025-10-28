"use client"
import { useState } from "react";

const Pagination = ({ totalPages }) => {
  const [currentPage, setCurrentPage] = useState(1);

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const renderPages = () => {
    let pages = [];

    // Always show first 3 pages
    for (let i = 1; i <= Math.min(3, totalPages); i++) {
      pages.push(i);
    }

    // If more than 4 pages, show dots and last page
    if (totalPages > 4) {
      pages.push("...");
      pages.push(totalPages);
    }

    return pages.map((page, index) => (
      <button
        key={index}
        onClick={() => typeof page === "number" && goToPage(page)}
        className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium ${
          currentPage === page
            ? "bg-[#96DD7C] text-white"
            : "bg-gray-200 text-black hover:bg-gray-300"
        }`}
        disabled={page === "..."}
      >
        {page}
      </button>
    ));
  };

  return (
    <div className="flex items-center justify-center gap-2 mt-8">
      
      {/* First Page Button */}
      <button
        onClick={() => goToPage(1)}
        disabled={currentPage === 1}
        className="w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center text-lg"
      >
        «
      </button>

      {/* Previous Page Button */}
      <button
        onClick={() => goToPage(currentPage - 1)}
        disabled={currentPage === 1}
        className="w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center text-lg"
      >
        ‹
      </button>

      {/* Pages */}
      {renderPages()}

      {/* Next Page Button */}
      <button
        onClick={() => goToPage(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center text-lg"
      >
        ›
      </button>

      {/* Last Page Button */}
      <button
        onClick={() => goToPage(totalPages)}
        disabled={currentPage === totalPages}
        className="w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center text-lg"
      >
        »
      </button>

    </div>
  );
};

export default Pagination;
