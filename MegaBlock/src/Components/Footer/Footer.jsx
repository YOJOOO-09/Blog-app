import React from "react";
import { Link } from "react-router-dom";
import Container from "../../Components/Container/Container";
import Logo from "../../Components/Logo";
import LogoutBtn from "../../Components/Header/LogoutBtn";

function Footer() {
  return (
    <section className="relative overflow-hidden py-10 bg-gray-400 border-t-2 border-t-black">
      <div className="relative z-10 mx-auto max-w-7xl px-4">
        <div className="m-6 flex flex-wrap">
          {/* Left side: Logo & copyright */}
          <div className="w-full p-6 md:w-1/2 lg:w-5/12">
            <div className="flex h-full flex-col justify-between">
              <div className="mb-4 inline-flex items-center">
                <img src="/logo.png" alt="Logo" width="100px" />
              </div>
              <div>
                <p className="text-sm text-gray-600">
                  &copy; Copyright 2023, All rights reserved by PriyanshuUI
                </p>
              </div>
            </div>
          </div>

          {/* Company links */}
          <div className="w-full p-6 md:w-1/2 lg:w-2/12">
            <h3 className="tracking-px mb-9 text-xs font-semibold uppercase text-gray-500">
              Company
            </h3>
            <ul>
              <li className="mb-4">
                <Link className="text-base font-medium text-gray-900 hover:text-gray-700" to="/">
                  Features
                </Link>
              </li>
              <li className="mb-4">
                <Link className="text-base font-medium text-gray-900 hover:text-gray-700" to="/">
                  Pricing
                </Link>
              </li>
              <li className="mb-4">
                <Link className="text-base font-medium text-gray-900 hover:text-gray-700" to="/">
                  Affiliate Program
                </Link>
              </li>
              <li className="mb-4">
                <Link className="text-base font-medium text-gray-900 hover:text-gray-700" to="/">
                  Press Kit
                </Link>
              </li>
            </ul>
          </div>

          {/* Support links */}
          <div className="w-full p-6 md:w-1/2 lg:w-2/12">
            <h3 className="tracking-px mb-9 text-xs font-semibold uppercase text-gray-500">
              Support
            </h3>
            <ul>
              <li className="mb-4">
                <Link className="text-base font-medium text-gray-900 hover:text-gray-700" to="/support">
                  Help Center
                </Link>
              </li>
              <li className="mb-4">
                <Link className="text-base font-medium text-gray-900 hover:text-gray-700" to="/contact">
                  Contact Us
                </Link>
              </li>
              <li className="mb-4">
                <Link className="text-base font-medium text-gray-900 hover:text-gray-700" to="/terms">
                  Terms & Conditions
                </Link>
              </li>
              <li className="mb-4">
                <Link className="text-base font-medium text-gray-900 hover:text-gray-700" to="/privacy">
                  Privacy Policy
                </Link>
              </li>
              <li className="mb-4">
                <Link className="text-base font-medium text-gray-900 hover:text-gray-700" to="/licensing">
                  Licensing
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Footer;
