import React from "react";

const LoadingSkeleton = () => {

  return(

    <div className="flex gap-4 px-6">

      {Array(6).fill(0).map((_,i)=>(
        <div
          key={i}
          className="w-[180px] h-[260px] bg-gray-800 animate-pulse rounded-lg"
        />
      ))}

    </div>

  );

};

export default LoadingSkeleton;