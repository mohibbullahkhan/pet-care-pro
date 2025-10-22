import React from "react";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaTwitter,
} from "react-icons/fa6";
import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="bg-teal-800 text-white pt-12 pb-8 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          <div>
            <h3 className="text-3xl font-extrabold text-teal-300 mb-4">
              PetCarePro
            </h3>
            <p className="text-teal-200 mb-3">Your partner in pet wellness.</p>
            <p className="text-teal-100 text-sm">
              Shewrapara, Mirpur, Bangladesh.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-teal-300 mb-4">
              Contact Us
            </h4>
            <div className="space-y-2">
              <p className="text-teal-100">
                Email:{" "}
                <a
                  href="mailto:support@petcarepro.com"
                  className="hover:underline"
                >
                  support@petcarepro.com
                </a>
              </p>
              <p className="text-teal-100">
                Phone:{" "}
                <a href="tel:+1234567890" className="hover:underline">
                  (123) 456-7890
                </a>
              </p>
              <p className="text-teal-100">Mon - Fri, 9am - 5pm</p>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-teal-300 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <Link className="text-teal-100 hover:text-teal-300 transition duration-200">
                  About Us
                </Link>
              </li>
              <li>
                <Link className="text-teal-100 hover:text-teal-300 transition duration-200">
                  All Services
                </Link>
              </li>
              <li>
                <Link className="text-teal-100 hover:text-teal-300 transition duration-200">
                  FAQ
                </Link>
              </li>
              <li>
                <Link className="text-teal-100 hover:text-teal-300 transition duration-200">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-teal-300 mb-4">
              Connect With Us
            </h4>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-teal-200 hover:text-teal-400 transition duration-200 text-2xl"
                aria-label="Facebook"
              >
                <FaFacebook />
              </a>
              <a
                href="#"
                className="text-teal-200 hover:text-teal-400 transition duration-200 text-2xl"
                aria-label="Twitter"
              >
                <FaTwitter />
              </a>
              <a
                href="#"
                className="text-teal-200 hover:text-teal-400 transition duration-200 text-2xl"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
              <a
                href="#"
                className="text-teal-200 hover:text-teal-400 transition duration-200 text-2xl"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-teal-700 pt-8 mt-4">
          <div className="flex flex-col sm:flex-row justify-between items-center text-sm text-teal-300">
            <p>&copy; 2025 PetCarePro. All rights reserved.</p>
            <div className="flex space-x-4 mt-4 sm:mt-0">
              <Link className="hover:text-teal-100 transition duration-200">
                Privacy Policy
              </Link>
              <Link className="hover:text-teal-100 transition duration-200">
                Terms of Service
              </Link>
              <Link className="hover:text-teal-100 transition duration-200">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
