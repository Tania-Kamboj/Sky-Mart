import React from 'react';

const Loader = () => {
  return (
    <div className="flex justify-center items-center min-h-[50vh]">
      <div className="w-12 h-12 border-4 border-lime-400/30 border-t-lime-400 rounded-full animate-spin"></div>
    </div>
  );
};

export default Loader;