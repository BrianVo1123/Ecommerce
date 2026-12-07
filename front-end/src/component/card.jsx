import React from "react";

const card = () => {
  return (
    <div className="max-w-sm rounded overflow-hidden shadow-lg m-auto bg-fuchsia-200">
      /img tag here
      <div className="px-6 py-4">
        <div className="font bold text-xl mb-2">Title</div>
        <p className="text-gray-700 text-base">Description Here</p>
      </div>
      <div className="px-6 py-4">
        <span class="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">
          #photography
        </span>
        <span class="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">
          #travel
        </span>
        <span class="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">
          #winter
        </span>
      </div>
    </div>
  );
};

export default card;
