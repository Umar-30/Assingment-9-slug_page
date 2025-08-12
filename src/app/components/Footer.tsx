import React from "react";
import Image from "next/image";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";

const Footer = () => {
  return (
    <div className="w-screen bg-blue-200">
      {/* Top Section */}
      <div className="w-full px-8 py-8 flex flex-col lg:flex-row lg:justify-between gap-8">
        
        {/* Exclusive Section */}
        <div className="w-[217px] h-[188px] text-black space-y-4">
          <h1 className="font-bold text-[24px]">Exclusive</h1>
          <h4 className="font-medium text-sm">Subscribe</h4>
          <p className="text-sm">Get 10% off your first order</p>
          <div className="w-[217px] h-[48px] flex items-center justify-between px-4 border-black rounded border-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-transparent h-6 w-32 outline-none"
            />
            <Image
              src="/images/Vector.svg"
              alt="Submit email"
              height={24}
              width={24}
            />
          </div>
        </div>

        {/* Support Section */}
        <div className="w-[175px] h-auto text-black space-y-4">
          <h1 className="font-medium text-[24px]">Support</h1>
          <p className="text-sm">
            111 Bijoy Sarani, Dhaka, DH 1515, Bangladesh.
          </p>
          <a href="mailto:exclusive@gmail.com" className="block text-sm">
            exclusive@gmail.com
          </a>
          <p className="text-sm">+88015-88888-9999</p>
        </div>

        {/* Account Section */}
        <div className="w-[123px] h-auto text-black space-y-2">
          <h1 className="font-medium text-[20px]">Account</h1>
          <p>My Account</p>
          <p>Login / Register</p>
          <p>Cart</p>
          <p>Wishlist</p>
          <p>Shop</p>
        </div>

        {/* Quick Links Section */}
        <div className="w-[109px] h-auto text-black space-y-2">
          <h1 className="font-medium text-[20px]">Quick Link</h1>
          <p>Privacy Policy</p>
          <p>Terms of Use</p>
          <p>FAQ</p>
          <p>Contact</p>
        </div>

        {/* Download App Section */}
        <div className="w-[198px] text-black">
          <h1 className="font-bold text-[20px]">Download App</h1>
          <p className="mt-4 text-[12px]">Save $3 with App New User Only</p>

          <div className="mt-4 flex items-center gap-2">
            <div>
              <Image
                src="/images/Qr Code.svg"
                alt="QR Code for App Download"
                height={100}
                width={100}
                className="object-contain"
              />
            </div>
            <div className="space-y-3">
              <Image
                src="/images/GooglePlay.svg"
                alt="Download from Google Play"
                width={144}
                height={48}
                className="object-contain"
              />
              <Image
                src="/images/download-appstore.svg"
                alt="Download from App Store"
                width={144}
                height={48}
                className="object-contain"
              />
            </div>
          </div>

          {/* Social Media Links */}
          <div className="flex space-x-4 mt-6">
            <a href="#" aria-label="Facebook" className="hover:text-gray-400">
              <FaFacebook size={24} />
            </a>
            <a href="#" aria-label="Twitter" className="hover:text-gray-400">
              <FaTwitter size={24} />
            </a>
            <a href="#" aria-label="Instagram" className="hover:text-gray-400">
              <FaInstagram size={24} />
            </a>
            <a href="#" aria-label="LinkedIn" className="hover:text-gray-400">
              <FaLinkedinIn size={24} />
            </a>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="text-center border-t border-zinc-800 py-4">
        <p className="text-[14px] text-gray-900 font-medium">
          &copy; Copyright Rimel 2022. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default Footer;
