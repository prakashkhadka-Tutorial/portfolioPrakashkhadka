"use client";
import React from "react";
import Image from "next/image";
import {assets} from "@/assets/assets";
import profileImg from "@/assets/profile1-img.png";
import { motion } from "motion/react";

const buttonStyles = `
  .btn-contact, .btn-resume {
    border: 1px solid #6b7280;
    transition: all 0.2;
  }

  /* light mode */
  .btn-contact { background: #000; color: #fff; border-color: #000; }
  .btn-resume { background: #fff; color: #000; }

  /* dark mode: opposite */
  html.dark .btn-contact { background: transparent; color: #fff !important; border-color: #fff; }
  html.dark .btn-resume { background: #fff; color: #000 !important; border-color: #fff; }
  html.dark .btn-resume img { filter: none !important; }

  .btn-contact:hover, .btn-resume:hover { transform: translateY(-3px); }
`;

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 70 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false },
  transition: { duration: 0.6, ease: "easeOut" },
});

const Header = () => {
  return (
    <div className="w-11/12 max-w-3xl text-center mx-auto min-h-screen flex flex-col items-center justify-center gap-4 font-Ovo">
      <style>{buttonStyles}</style>

      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: false }}
        transition={{ duration: 0.6 }}
      >
        <Image
          src={profileImg}
          alt="Prakash Khadka"
          width={128}
          height={128}
          className="rounded-full w-32"
          priority
        />
      </motion.div>

      <motion.h3
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="flex items-end gap-2 text-xl md:text-2xl mb-3"
      >
        Hi! I’m Prakash Khadka
        <Image src={assets.hand_icon} alt="hand" className="w-6" />
      </motion.h3>

      <motion.h1
        {...fadeUp(0.6)}
        className="text-3xl sm:text-6xl lg:text-[66px]"
      >
        Systems Analyst.
      </motion.h1>

      <motion.p {...fadeUp(0.8)} className="max-w-2xl mx-auto">
        I am a Computer Engineer from Birendranagar Surkhet, Nepal with 2 years
        of experience in multiple companies like WorldLink, DishHome and Ncell.
      </motion.p>

      <motion.div
        {...fadeUp(1)}
        className="flex flex-col sm:flex-row items-center gap-4 mt-4"
      >
        <a
          href="#contact"
          className="btn-contact px-10 py-3 rounded-full flex items-center gap-2"
        >
          contact me
          <Image src={assets.right_arrow_white} alt="arrow" className="w-4" />
        </a>

        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-resume px-10 py-3 rounded-full flex items-center gap-2"
        >
          my resume
          <Image src={assets.download_icon} alt="download" className="w-4" />
        </a>
      </motion.div>
    </div>
  );
};

export default Header;
