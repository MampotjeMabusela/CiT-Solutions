"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/lib/site";

type ContactFields = {
  name: string;
  email: string;
  phone?: string;
  message: string;
};

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFields>();

  const onSubmit = async (data: ContactFields) => {
    const message = `Hello CiT SOLUTIONS,

I would like a CCTV consultation.

Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone?.trim() || "Not provided"}

Message:
${data.message}`;
    const whatsappUrl = `https://wa.me/27672751330?text=${message}`;

    window.open(encodeURI(whatsappUrl), "_blank", "noopener,noreferrer");
    console.log("Contact form submission:", data, siteConfig.contact.whatsapp);
    setSent(true);
    setTimeout(() => setSent(false), 2500);
    reset();
  };

  return (
    <div className="rounded-2xl border border-white/25 bg-white/5 p-6 backdrop-blur-md md:p-8">
      <h3 className="text-xl font-bold text-white">Send Us a Message</h3>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
        <div>
          <input
            placeholder="Name"
            className="w-full rounded-xl border border-white/20 bg-bg-primary/70 px-4 py-3 text-sm outline-none ring-accent-cyan focus:ring-2"
            {...register("name", { required: "Name is required" })}
          />
          {errors.name ? <p className="mt-1 text-xs text-red-300">{errors.name.message}</p> : null}
        </div>
        <div>
          <input
            type="email"
            placeholder="Email"
            className="w-full rounded-xl border border-white/20 bg-bg-primary/70 px-4 py-3 text-sm outline-none ring-accent-cyan focus:ring-2"
            {...register("email", { required: "Email is required" })}
          />
          {errors.email ? <p className="mt-1 text-xs text-red-300">{errors.email.message}</p> : null}
        </div>
        <input
          placeholder="Phone"
          className="w-full rounded-xl border border-white/20 bg-bg-primary/70 px-4 py-3 text-sm outline-none ring-accent-cyan focus:ring-2"
          {...register("phone")}
        />
        <div>
          <textarea
            rows={5}
            placeholder="Message"
            className="w-full rounded-xl border border-white/20 bg-bg-primary/70 px-4 py-3 text-sm outline-none ring-accent-cyan focus:ring-2"
            {...register("message", { required: "Message is required" })}
          />
          {errors.message ? (
            <p className="mt-1 text-xs text-red-300">{errors.message.message}</p>
          ) : null}
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-full bg-accent-cyan px-6 py-3 text-sm font-bold text-bg-primary transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? "Sending..." : "Submit Message"}
        </button>
      </form>
      <AnimatePresence>
        {sent ? (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="mt-4 rounded-lg bg-emerald-500/20 px-4 py-2 text-sm text-emerald-300"
          >
            Message prepared and sent to WhatsApp successfully.
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
