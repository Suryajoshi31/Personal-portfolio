import React, { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RiCheckLine, RiMapPinLine } from "@remixicon/react";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const [submitted, setSubmitted] = useState(false);
  const containerRef = useRef(null);
  const formRef = useRef(null);

  useGSAP(
    () => {
      const inputs = gsap.utils.toArray(".gsap-input");

      gsap.fromTo(
        inputs,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: formRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".gsap-button",
        { scale: 0.96, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.45,
          delay: 0.3,
          ease: "power2.out",
          scrollTrigger: {
            trigger: formRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );
    },
    { scope: containerRef }
  );

  const onSubmit = (data) => {
    console.log(data);
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section
      id="contact"
      ref={containerRef}
      className="py-24 md:py-32 bg-white dark:bg-black transition-colors duration-300 relative border-t border-black/10 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        <div className="flex flex-col lg:flex-row gap-14 lg:gap-16">
          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-2/5 space-y-8"
          >
            <div>
              <span className="text-xs font-mono font-bold tracking-[0.25em] uppercase text-neutral-500 dark:text-neutral-400 mb-3 block">
                04 // Contact
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-black dark:text-white mb-6 tracking-tight">
                LET&apos;S CONNECT
              </h2>
              <p className="text-neutral-600 dark:text-neutral-400 text-base md:text-lg leading-relaxed">
                Looking for a motivated MERN Stack Developer or collaborating on
                a web project? Reach out and let&apos;s build something impactful.
              </p>
            </div>

            <div className="space-y-4">
              <a
                href="tel:+9779865460356"
                className="group flex items-start gap-5 p-4 rounded-2xl border border-black/10 dark:border-white/15 bg-neutral-50 dark:bg-neutral-950 hover:border-black dark:hover:border-white transition-all duration-300"
              >
                <div className="bg-black dark:bg-white p-3.5 rounded-xl text-white dark:text-black transition-transform duration-300 group-hover:scale-105">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-5 h-5"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l2.27-2.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-black dark:text-white text-base mb-0.5">
                    Phone
                  </h4>
                  <p className="text-neutral-600 dark:text-neutral-400 font-mono text-sm">
                    +977 9865460356
                  </p>
                </div>
              </a>

              <a
                href="mailto:suryajoshi180@gmail.com"
                className="group flex items-start gap-5 p-4 rounded-2xl border border-black/10 dark:border-white/15 bg-neutral-50 dark:bg-neutral-950 hover:border-black dark:hover:border-white transition-all duration-300"
              >
                <div className="bg-black dark:bg-white p-3.5 rounded-xl text-white dark:text-black transition-transform duration-300 group-hover:scale-105">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-5 h-5"
                  >
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-black dark:text-white text-base mb-0.5">
                    Email
                  </h4>
                  <p className="text-neutral-600 dark:text-neutral-400 font-mono text-sm">
                    suryajoshi180@gmail.com
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-5 p-4 rounded-2xl border border-black/10 dark:border-white/15 bg-neutral-50 dark:bg-neutral-950">
                <div className="bg-black dark:bg-white p-3.5 rounded-xl text-white dark:text-black">
                  <RiMapPinLine size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-black dark:text-white text-base mb-0.5">
                    Location
                  </h4>
                  <p className="text-neutral-600 dark:text-neutral-400 font-mono text-sm">
                    Lokanthali, Bhaktapur, Nepal
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:w-3/5"
          >
            <div className="bg-neutral-50 dark:bg-neutral-950 p-7 md:p-10 rounded-3xl border border-black/15 dark:border-white/15 relative">
              {submitted && (
                <div className="mb-6 flex items-center gap-3 px-4 py-3 rounded-xl bg-black dark:bg-white text-white dark:text-black text-sm font-semibold">
                  <RiCheckLine size={18} />
                  <span>
                    Message sent successfully! I&apos;ll get back to you soon.
                  </span>
                </div>
              )}

              <form
                ref={formRef}
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-6 relative z-10"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2 gsap-input">
                    <label className="text-xs font-mono font-bold text-neutral-700 dark:text-neutral-300 ml-1 uppercase tracking-wider">
                      Your Name
                    </label>
                    <input
                      type="text"
                      placeholder="Surya Joshi"
                      {...register("name", { required: "*Name is required" })}
                      className="w-full p-4 rounded-xl bg-white dark:bg-black border border-black/15 dark:border-white/15 focus:border-black dark:focus:border-white transition-colors outline-none font-medium text-black dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-600"
                    />
                    {errors.name && (
                      <p className="text-red-500 text-xs mt-1 ml-1 font-bold">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2 gsap-input">
                    <label className="text-xs font-mono font-bold text-neutral-700 dark:text-neutral-300 ml-1 uppercase tracking-wider">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="you@example.com"
                      {...register("email", {
                        required: "*Email is required",
                        pattern: {
                          value: /^\S+@\S+$/i,
                          message: "*Enter a valid email",
                        },
                      })}
                      className="w-full p-4 rounded-xl bg-white dark:bg-black border border-black/15 dark:border-white/15 focus:border-black dark:focus:border-white transition-colors outline-none font-medium text-black dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-600"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-xs mt-1 ml-1 font-bold">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2 gsap-input">
                  <label className="text-xs font-mono font-bold text-neutral-700 dark:text-neutral-300 ml-1 uppercase tracking-wider">
                    Message
                  </label>
                  <textarea
                    placeholder="Tell me about your project or opportunity..."
                    rows="5"
                    {...register("message", {
                      required: "*Message is required",
                    })}
                    className="w-full p-4 rounded-xl bg-white dark:bg-black border border-black/15 dark:border-white/15 focus:border-black dark:focus:border-white transition-colors outline-none resize-none font-medium text-black dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-600"
                  />
                  {errors.message && (
                    <p className="text-red-500 text-xs mt-1 ml-1 font-bold">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="gsap-button w-full bg-black dark:bg-white text-white dark:text-black cursor-pointer py-4 rounded-xl font-bold hover:opacity-85 transition-all duration-300 transform hover:-translate-y-0.5"
                >
                  Send Message
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
