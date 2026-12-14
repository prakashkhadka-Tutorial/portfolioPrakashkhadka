import React from "react";
import { Outfit, Ovo } from "next/font/google";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"] });
const ovo = Ovo({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-ovo-face",
});

export const metadata = {
  title: "Portfolio",
  description: "My portfolio website",
};

export default function RootLayout({ children }) {
  return React.createElement(
    "html",
    {
      lang: "en",
      className: "dark",
      suppressHydrationWarning: true,
    },
    React.createElement(
      "head",
      null,
      React.createElement("script", {
        dangerouslySetInnerHTML: {
          __html: `(function () { try { document.documentElement.classList.toggle("dark", localStorage.theme === "dark"); } catch (e) {} })();`,
        },
      })
    ),
    React.createElement(
      "body",
      {
        className: `${outfit.className} ${ovo.variable} antialiased`,
      },
      children
    )
  );
}