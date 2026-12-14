"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Ovo } from "next/font/google";
import { assets } from "@/assets/assets";

const ovo = Ovo({ subsets: ["latin"], weight: "400" });

const links = [
  ["#top", "Home"],
  ["#about", "About me"],
  ["#services", "Services"],
  ["#work", "My Work"],
  ["#contact", "Contact me"],
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return React.createElement(
    "nav",
    {
      className: `${ovo.className} w-full fixed top-0 left-0 z-50 bg-white shadow-sm px-5 lg:px-8 xl:px-[8%] py-4 flex items-center justify-between`,
    },

    React.createElement(
      "a",
      { href: "#top", className: "text-3xl font-bold mr-14" },
      "Prakash",
      React.createElement("span", { className: "text-rose-600" }, "."),
    ),
    // desktop menu
    React.createElement(
      "ul",
      {
        className: "hidden md:flex items-center gap-6 lg:gap-8 px-12 py-3",
      },
      links.map(([href, label]) =>
        React.createElement(
          "li",
          { key: href },
          React.createElement(
            "a",
            { href, className: "text-black font-semibold" },
            label,
          ),
        ),
      ),
    ),
    React.createElement(
      "div",
      { className: "flex items-center gap-4" },
      React.createElement(
        "button",
        { type: "button", "aria-label": "Dark mode" },
        React.createElement(Image, {
          src: assets.moon_icon,
          alt: "",
          className: "w-6",
        }),
      ),
      React.createElement(
        "a",
        {
          href: "#contact",
          className:
            "hidden lg:flex items-center gap-3 px-10 py-2.5 border border-gray-500 rounded-full ml-4",
        },
        "Contact ",
        React.createElement(Image, {
          src: assets.arrow_icon,
          alt: "Arrow",
          className: "w-3",
        }),
      ),
      // menu icon
      React.createElement(
        "button",
        {
          type: "button",
          className: "block md:hidden ml-3",
          onClick: () => setIsMenuOpen(true),
        },
        React.createElement(Image, {
          src: assets.menu_black,
          alt: "Menu",
          className: "w-6",
        }),
      ),
    ),
    // mobile menu
    React.createElement(
      "ul",
      {
        className: `flex md:hidden flex-col gap-4 py-20 px-10 fixed right-0 top-0 bottom-0 w-64 z-50 h-screen bg-rose-50 transition duration-500 ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`,
      },
      // cross button
      React.createElement(
        "li",
        { className: "absolute right-6 top-6" },
        React.createElement(
          "button",
          { type: "button", onClick: () => setIsMenuOpen(false) },
          React.createElement(Image, {
            src: assets.close_black,
            alt: "Close",
            className: "w-5 cursor-pointer",
          }),
        ),
      ),
      links.map(([href, label]) =>
        React.createElement(
          "li",
          { key: href },
          React.createElement(
            "a",
            { href, onClick: () => setIsMenuOpen(false) },
            label,
          ),
        ),
      ),
    ),
  );
};

export default Navbar;
