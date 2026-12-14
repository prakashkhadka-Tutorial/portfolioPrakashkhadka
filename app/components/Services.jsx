"use client";
import React, { useState } from "react";
import Image from "next/image";
import { assets } from "@/assets/assets";
import { motion } from "motion/react";

const show = (delay) => ({
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false, amount: 0.2 },
  transition: { duration: 0.8, delay, ease: "easeOut" },
});

const services = [
  {
    title: "Web design",
    description: "Web development is the process of building, programming...",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
      </>
    ),
  },
  {
    title: "Mobile app",
    description:
      "Mobile app development involves creating software for mobile devices...",
    icon: (
      <>
        <rect x="7" y="3" width="10" height="18" rx="2" />
        <path d="M11 18h2" />
      </>
    ),
  },
  {
    title: "UI/UX design",
    description:
      "UI/UX design focuses on creating a seamless user experience...",
    icon: (
      <>
        <path d="M4 20l4-1L19 8l-3-3L5 16z" />
        <path d="M14 7l3 3" />
      </>
    ),
  },
  {
    title: "Graphics design",
    description: "Creative design solutions to enhance visual communication...",
    icon: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <circle cx="9" cy="9" r="1.5" />
        <path d="M20 15l-5-5-10 10" />
      </>
    ),
  },
];

const cardStyles = `
  .service-card { transition: all 0.4s; cursor: pointer; }

  /* light mode */
  .service-card:hover, .service-card.active {
    background: #fcf4ff;
    box-shadow: 4px 4px 0 #000;
    transform: translateY(-4px);
  }

  /* dark mode */
  html.dark .service-card:hover, html.dark .service-card.active {
    background: #2a004a;
    border-color: #fff;
    box-shadow: 4px 4px 0 #fff;
  }
`;

const Services = () => {
  const [selected, setSelected] = useState(null);

  return (
    <div id="services" className="w-full px-[12%] py-10 scroll-mt-28">
      <style>{cardStyles}</style>

      <motion.h4 {...show(0)} className="text-center mb-2 text-lg font-Ovo">
        What I offer
      </motion.h4>
      <motion.h2 {...show(0.2)} className="text-center text-5xl font-Ovo">
        My Services
      </motion.h2>
      <motion.p
        {...show(0.4)}
        className="text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo"
      >
        I am a Computer Engineer from Birendranagar, Surkhet, Nepal, with 2
        years of experience in companies like WorldLink, DishHome and Ncell.
      </motion.p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 my-10">
        {services.map(({ icon, title, description }, index) => (
          <motion.div key={title} {...show(0.6 + index * 0.3)}>
            <div
              onClick={() => setSelected(title)}
              className={`service-card h-full border border-gray-400 rounded-lg px-8 py-12 ${selected === title ? "active" : ""}`}
            >
              <div className="w-10 h-10 rounded-lg bg-pink-500 flex items-center justify-center">
                <svg
                  viewBox="0 0 24 24"
                  className="w-6 h-6"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                >
                  {icon}
                </svg>
              </div>
              <h3 className="text-lg my-4 text-gray-700">{title}</h3>
              <p className="text-sm text-gray-600 leading-5">{description}</p>
              <a
                href="#contact"
                className="flex items-center gap-2 text-sm mt-5"
              >
                Read more
                <Image src={assets.right_arrow} alt="arrow" className="w-4" />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Services;
