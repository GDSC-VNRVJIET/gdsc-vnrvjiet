import React from "react";

function GlassCard({ profileImage, personRole, personName, bgColor, outlined }: any) {
  return (
    <div
  className={`${outlined ? "" : "border-2"} relative
  transition-all duration-300 hover:-translate-y-1 hover:shadow-md
  w-full ${outlined ? "h-full max-w-[340px] md:max-w-none" : "max-w-[260px] sm:max-w-[280px] md:max-w-[300px]"} mx-auto
  flex flex-col items-center
  py-8 px-4 lg:px-6 ${bgColor ? "" : "bg-white"}`}
  style={bgColor ? { backgroundColor: bgColor } : undefined}
  >
      <div className="text-black text-center">

        <img
          src={profileImage}
          alt={personRole}
          className="w-[170px] h-[170px] mx-auto object-cover"
          style={bgColor ? { clipPath: "circle(48.5%)" } : undefined}
        />

        <h2
          className="text-lg font-semibold mt-4"
          style={{ fontFamily: '"Google Sans", sans-serif' }}
        >
          {personName}
        </h2>

        <p
          className="text-sm text-gray-500"
          style={{ fontFamily: '"Google Sans", sans-serif' }}
        >
          {personRole} Lead
        </p>

      </div>

      {outlined && (
        <>
          <span aria-hidden="true" className="absolute top-0 left-3.5 right-3.5 h-px bg-gray-400" />
          <span aria-hidden="true" className="absolute bottom-0 left-3.5 right-3.5 h-px bg-gray-400" />
          <span aria-hidden="true" className="absolute left-0 top-3.5 bottom-3.5 w-px bg-gray-400" />
          <span aria-hidden="true" className="absolute right-0 top-3.5 bottom-3.5 w-px bg-gray-400" />
        </>
      )}

      <svg xmlns="http://www.w3.org/2000/svg" fill="none"
        viewBox="0 0 24 24" strokeWidth={outlined ? 1.4 : 1.5} stroke="currentColor"
        className={`absolute text-black ${outlined ? "h-5 w-5 -top-2.5 -left-2.5" : "h-6 w-6 -top-3 -left-3"}`}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
      </svg>

      <svg xmlns="http://www.w3.org/2000/svg" fill="none"
        viewBox="0 0 24 24" strokeWidth={outlined ? 1.4 : 1.5} stroke="currentColor"
        className={`absolute text-black ${outlined ? "h-5 w-5 -bottom-2.5 -left-2.5" : "h-6 w-6 -bottom-3 -left-3"}`}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
      </svg>

      <svg xmlns="http://www.w3.org/2000/svg" fill="none"
        viewBox="0 0 24 24" strokeWidth={outlined ? 1.4 : 1.5} stroke="currentColor"
        className={`absolute text-black ${outlined ? "h-5 w-5 -top-2.5 -right-2.5" : "h-6 w-6 -top-3 -right-3"}`}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
      </svg>

      <svg xmlns="http://www.w3.org/2000/svg" fill="none"
        viewBox="0 0 24 24" strokeWidth={outlined ? 1.4 : 1.5} stroke="currentColor"
        className={`absolute text-black ${outlined ? "h-5 w-5 -bottom-2.5 -right-2.5" : "h-6 w-6 -bottom-3 -right-3"}`}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
      </svg>

    </div>
  );
}

export default GlassCard;