"use client";
import React from "react";
import Image from "next/image";
import aboutImage from "@/assets/about-image.png";
import { assets, infoList, toolsData } from "@/assets/assets";
import { motion } from "motion/react";

const cardStyles = `
  .info-card, .tool-card { transition: all 0.4s; cursor: pointer; }

  /* light mode */
  .info-card:hover, .tool-card:hover {
    background: #fcf4ff;
    box-shadow: 4px 4px 0 #000;
    transform: translateY(-4px);
  }

  /* dark mode */
  html.dark .info-card:hover, html.dark .tool-card:hover {
    background: #2a004a;
    border-color: #fff;
    box-shadow: 4px 4px 0 #fff;
  }

  .icon-dark { display: none; }
  html.dark .icon-light { display: none; }
  html.dark .icon-dark { display: block; }
`;

const show = (delay) => ({
  initial: { opacity: 0, y: 50 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false },
  transition: { duration: 0.8, delay, ease: "easeOut" },
});

const About = () => {
  return (
    <section id="about" className="w-full px-[12%] py-10 scroll-mt-28">
      <style>{cardStyles}</style>

      <motion.div {...show(0.2)}>
        <h4 className="text-center mb-2 text-lg font-Ovo">Introduction</h4>
        <h2 className="text-center text-5xl font-Ovo">About me</h2>
      </motion.div>

      <div className="flex w-full flex-col lg:flex-row items-center gap-20 my-10">
        <motion.div {...show(0)} className="w-64 sm:w-80 shrink-0">
          <Image
            src={aboutImage}
            alt="user"
            className="w-full rounded-3xl"
          />
        </motion.div>

        <div className="flex-1">
          <motion.p {...show(0.4)} className="mb-10 max-w-2xl font-Ovo">
            Computer Engineer and Systems Analyst based in Birendranagar,
            Surkhet, Nepal, with 2 years of professional experience across
            organizations including WorldLink, DishHome and Ncell. I specialize
            in analyzing business requirements and translating them into
            efficient, reliable and user-focused solutions. With working
            knowledge of JavaScript, React and Next.js, I combine analytical
            thinking with practical development skills.
          </motion.p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl">
            {infoList.map(({ icon, iconDark, title, description }, index) => (
              <motion.div key={title} {...show(0.6 + index * 0.25)}>
                <div className="info-card h-full border-[0.5px] border-gray-400 rounded-xl p-6">
                  <Image src={icon} alt="" className="icon-light w-7 mt-3" />
                  <Image
                    src={iconDark || icon}
                    alt=""
                    className="icon-dark w-7 mt-3"
                  />
                  <h3 className="my-4 font-semibold">{title}</h3>
                  <p className="text-sm">{description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.h4 {...show(1.3)} className="my-6 font-Ovo">
            Tools I use
          </motion.h4>

          <div className="flex items-center gap-3 sm:gap-5">
            {toolsData.map((tool, index) => (
              <motion.div key={index} {...show(1.5 + index * 0.15)}>
                <div className="tool-card flex items-center justify-center w-12 sm:w-14 aspect-square border border-gray-400 rounded-lg">
                  <Image src={tool} alt="tool" className="w-5 sm:w-7" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
