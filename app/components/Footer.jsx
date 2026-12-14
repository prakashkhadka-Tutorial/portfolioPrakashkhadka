import React from "react";
import Image from "next/image";
import { assets } from "@/assets/assets";

const Footer = () => {
  return (
    <footer className="mt-20">
      <div className="text-center">
        <h2 className="text-3xl font-bold font-Ovo mb-2">
          Prakash<span className="text-rose-600">.</span>
        </h2>
        <div className="w-max flex items-center gap-2 mx-auto">
          <Image src={assets.mail_icon} alt="mail" className="w-6" />
          <a href="mailto:prakashxeetry37@gmail.com">
            prakashxeetry37@gmail.com
          </a>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-gray-400 mx-[10%] mt-12 py-6 text-sm">
        <p>© 2026 Prakash Khadka. All rights reserved.</p>
        <ul className="flex items-center gap-10">
          <li>
            <a href="#contact" className="hover:underline">
              GitHub
            </a>
          </li>
          <li>
            <a href="#contact" className="hover:underline">
              Linkedin
            </a>
          </li>
          <li>
            <a href="#contact" className="hover:underline">
              Twitter
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
