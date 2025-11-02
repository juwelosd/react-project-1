import React from 'react';
import pageImg from '../../assets/page.png';
import {CiSearch} from 'react-icons/ci';

const Hero = () => {
  return (
    <section
      className=" h-[1084px] bg-cover relative bg-center text-white"
      style={{backgroundImage: `url(${pageImg})`}}>
      <div className="md:pt-35 pt-24 px-3 text-center space-y-5 ">
        <h1 className="text-4xl font-medium lg:text-6xl md:w-1/2 mx-auto capitalize lg:leading-tight  leading-snug ">
          Make your interior more minimalistic & modern
        </h1>

        <p className="text-2xl font-normal md:w-1/2 mx-auto">
          Turn your room with panto into a lot more minimalist and modern with ease and speed
        </p>

        {/* Search furniture */}
        <div className="relative inline-block z-32 ">
          <input
            type="text"
            placeholder="Search furniture"
            className="w-full md:w-80 px-6 py-2 bg-white/25 text-white rounded-full border border-gray-300 focus:outline-none "
          />
          <div className="absolute top-1/2 right-3 bg-[#E58411] rounded-full cursor-pointer transform -translate-y-1/2 p-2">
            <CiSearch />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
