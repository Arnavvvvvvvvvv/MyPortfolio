import React from "react"
import { useForm, ValidationError } from "@formspree/react"
import { motion } from "framer-motion"
import { fadeDown } from "../animations"

const Contact = () => {
  const [state, handleSubmit] = useForm("mwvvlwqb") 

  return (
    <motion.div variants={fadeDown} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.4 }}>
    <div
      name="Contact"
      className="max-w-screen-2xl container mx-auto px-4 md:px-20
                 text-black dark:text-white"
    >
      <h1 className="underline mt-60 text-center text-5xl mb-15">
        Contact me
      </h1>

      <div className="flex flex-col gap-20 md:flex-row justify-around mt-20 mb-40">

        <div className="flex flex-col gap-5">
          <div>
            <h2>📧 Email</h2>
            <a
              href="mailto:arnavjain.2444@gmail.com"
              className="hover:underline hover:text-blue-500"
            >
              arnavjain.2444@gmail.com
            </a>
          </div>

          <div>
            <h2>📞 Contact</h2>
            <a
              href="tel:9710100556"
              className="hover:underline hover:text-blue-500"
            >
              +91 9710100556
            </a>
          </div>

          <div>
            <h2>📍 Address</h2>
            <p>Delhi, India</p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-slate-200 dark:bg-gray-900
                     w-100 rounded-xl p-6 transition-colors"
        >
          <h1 className="text-center py-3 text-xl font-semibold">
            Send your message
          </h1>

          <div className="flex flex-col gap-4">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              className="border rounded px-4 py-2 outline-none
                         bg-white dark:bg-gray-800
                         text-black dark:text-white
                         border-gray-300 dark:border-gray-600"
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              className="border rounded px-4 py-2 outline-none
                         bg-white dark:bg-gray-800
                         text-black dark:text-white
                         border-gray-300 dark:border-gray-600"
            />

            <textarea
              name="message"
              rows={5}
              placeholder="Your Message"
              required
              className="border rounded px-4 py-2 outline-none resize-none
                         bg-white dark:bg-gray-800
                         text-black dark:text-white
                         border-gray-300 dark:border-gray-600"
            />

            <ValidationError
              prefix="Email"
              field="email"
              errors={state.errors}
            />

            <button
              type="submit"
              disabled={state.submitting}
              className="interactive-lift bg-red-600 text-white py-2 rounded
                         hover:bg-red-700 transition disabled:opacity-60"
            >
              {state.submitting ? "Sending..." : "Send"}
            </button>

            {state.succeeded && (
              <p className="text-green-500 text-center">
                ✅ Message sent successfully!
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
    </motion.div>
  )
}

export default Contact
