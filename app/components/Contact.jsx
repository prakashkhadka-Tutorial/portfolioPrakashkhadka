"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Ovo } from "next/font/google";
import { assets } from "@/assets/assets";
import { motion } from "motion/react";

const ovo = Ovo({ subsets: ["latin"], weight: "400" });

const show = (delay) => ({
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false, amount: 0.2 },
  transition: { duration: 0.8, delay, ease: "easeOut" },
});

const darkStyles = `
  .dark #contact {
    background: #11001f !important;
  }
  .dark #contact h4,
  .dark #contact h2,
  .dark #contact p {
    color: #fff !important;
  }
  .dark #contact input,
  .dark #contact textarea {
    background: #1e0333 !important;
    color: #fff !important;
    border: 2px solid #fff !important;
  }
  .dark #contact input::placeholder,
  .dark #contact textarea::placeholder {
    color: #c9c2d1 !important;
  }
  .dark #contact button {
    background: #22053a !important;
    color: #fff !important;
    border: 2px solid #fff !important;
  }
  .dark #contact button:hover {
    background: #fff !important;
    color: #000 !important;
  }
  .dark #contact button:hover img {
    filter: invert(1);
  }
  html:not(.dark) #contact form input,
  html:not(.dark) #contact form textarea {
    border: 2px solid #000 !important;
  }
  html:not(.dark) #contact form input:hover,
  html:not(.dark) #contact form textarea:hover,
  html:not(.dark) #contact form input:focus,
  html:not(.dark) #contact form textarea:focus {
    box-shadow: 0 0 0.5px #000 !important;
  }
`;

const fieldClass =
  "w-full p-3 outline-none border-[0.5px] border-gray-400 rounded-md bg-white focus:border-black";

const Contact = () => {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.target;
    setResult("Sending...");

    const formData = new FormData(form);
    formData.append("access_key", "02f16b97-d34d-4533-9a6d-5d8841d39e7b");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      setResult(data.success ? "Message sent successfully!" : data.message);
      if (data.success) form.reset();
    } catch {
      setResult("Could not send. Please try again.");
    }
  };

  return (
    <section
      id="contact"
      className="w-full px-[12%] py-10 scroll-mt-28 bg-[url('/footer-bg-color.png')] bg-no-repeat bg-center bg-[length:90%_auto]"
    >
      <style>{darkStyles}</style>

      <motion.h4
        {...show(0)}
        className={`${ovo.className} text-center mb-2 text-lg`}
      >
        Connect with me
      </motion.h4>
      <motion.h2
        {...show(0.2)}
        className={`${ovo.className} text-center text-5xl`}
      >
        Get in touch
      </motion.h2>
      <motion.p
        {...show(0.4)}
        className={`${ovo.className} text-center max-w-2xl mx-auto mt-5 mb-12`}
      >
        I’d love to hear from you! If you have any questions, comments or
        feedback, please use the form below.
      </motion.p>

      <form onSubmit={onSubmit} className="max-w-2xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10 mb-8">
          <motion.div {...show(0.6)}>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              required
              className={fieldClass}
            />
          </motion.div>
          <motion.div {...show(0.8)}>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              required
              className={fieldClass}
            />
          </motion.div>
        </div>

        <motion.div {...show(1)}>
          <textarea
            rows="6"
            name="message"
            placeholder="Enter your message"
            required
            className={`${fieldClass} mb-6`}
          />
        </motion.div>

        <motion.div {...show(0.3)}>
          <button
            type="submit"
            className="py-3 px-8 w-max flex items-center gap-2 mx-auto bg-black/80 text-white rounded-full cursor-pointer duration-500 hover:bg-black hover:-translate-y-1"
          >
            Submit now
            <Image src={assets.right_arrow_white} alt="arrow" className="w-4" />
          </button>
        </motion.div>

        <p className="text-center mt-4">{result}</p>
      </form>
    </section>
  );
};

export default Contact;
