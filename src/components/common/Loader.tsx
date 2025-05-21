import React from "react";

const Loader = () => {
  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-black">
      <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
};

export default Loader;
