import React, { useRef } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router"; // for redirect
import Swal from "sweetalert2";

const Contact = () => {
  const form = useRef();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    Swal.fire({
      title: "Succesfully Send",
      text: "Send The Message!",
      icon: "success",
    });
    form.current.reset();
    navigate("/"); // redirect to home page
  };

  return (
    <section className="min-h-screen bg-gradient-to-b from-base-200 to-base-100 flex flex-col justify-center items-center px-6 py-16">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl font-bold text-primary mb-3">Get In Touch</h2>
        <p className="text-gray-500 max-w-2xl mx-auto">
          I’d love to hear from you! Whether you have a project idea, want to
          collaborate, or simply say hello — feel free to reach out anytime.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl w-full">
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-base-100 rounded-2xl shadow-lg p-8 space-y-6 border border-gray-200"
        >
          <h3 className="text-2xl font-semibold text-primary mb-4">
            Contact Information
          </h3>

          <div className="flex items-center gap-4">
            <Mail className="text-primary w-6 h-6" />
            <div>
              <p className="font-medium">Email</p>
              <a
                href="mailto:ahnoor232official@gmail.com"
                className="text-gray-600 hover:text-primary transition-colors"
              >
                ahnoor232official@gmail.com
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Phone className="text-primary w-6 h-6" />
            <div>
              <p className="font-medium">Phone</p>
              <a
                href="tel:+8801903049583"
                className="text-gray-600 hover:text-primary transition-colors"
              >
                +880 1903049583
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <MapPin className="text-primary w-6 h-6" />
            <div>
              <p className="font-medium">Location</p>
              <p className="text-gray-600">Sylhet, Bangladesh</p>
            </div>
          </div>

          <div className="border-t pt-4 text-sm text-gray-500">
            <p>Available for freelance and collaboration opportunities.</p>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.form
          ref={form}
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-base-100 rounded-2xl shadow-lg p-8 border border-gray-200 space-y-5"
        >
          <h3 className="text-2xl font-semibold text-primary mb-4">
            Send a Message
          </h3>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">
              Your Name
            </label>
            <input
              type="text"
              name="user_name"
              placeholder="Enter your name"
              required
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">
              Email Address
            </label>
            <input
              type="email"
              name="user_email"
              placeholder="Enter your email"
              required
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">
              Message
            </label>
            <textarea
              rows="5"
              name="message"
              placeholder="Write your message..."
              required
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary outline-none resize-none"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white font-semibold py-2.5 rounded-full shadow-lg transition-all duration-300"
          >
            <Send className="w-5 h-5" />
            Send Message
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;
