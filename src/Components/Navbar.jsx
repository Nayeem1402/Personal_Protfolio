"use client";
import { useEffect, useState } from "react";
import Logo from './../Images/Gemini_Generated_Image_3dyg653dyg653dyg.png';
import Image from 'next/image';

export default function Navbar() {

  return (
   <div>
     <div className="w-10/12   mx-auto justify-between items-center p-4 bg-[#212428] md:flex sticky top-0 z-50">


      <div className="flex justify-center md:justify-start w-full hidden md:block">
        <Image
          src={Logo}
          width={50}
          height={50}
          className="rounded-full"
        />
      </div>

     
      <div className="navbar text-white font-black w-full">
        <ul className="flex justify-between w-full">
          <li><a className="hf" href="/">Home</a></li>
          <li><a className="hf" href="/about">About</a></li>
          <li><a className="hf" href="/projects">Projects</a></li>
          <li><a className="hf" href="/contact">Contact</a></li>
        </ul>
      </div>
    </div>
   </div>
  );
}
