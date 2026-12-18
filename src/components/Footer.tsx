import Link from "next/link";
import { Phone, MessageCircle, Mail, ShieldCheck } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-[#B7C7BC] dark:border-[#1D4D3A] bg-white/95 dark:bg-[#061A12]/95 pt-6 pb-24 md:py-6 px-4 text-xs text-[#3E564D] dark:text-[#9EB5AB]">
      <div className="max-w-[1200px] mx-auto space-y-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-center md:text-left">
            <ShieldCheck className="w-4 h-4 text-[#07553B] dark:text-[#CED46A] shrink-0" />
            <p>
              &copy; {new Date().getFullYear()}{" "}
              <strong className="text-[#07553B] dark:text-[#CED46A]">
                Gaurav Kumar
              </strong>
              . All Rights Reserved. Unauthorized copying or reuse of any feature
              or content is strictly prohibited.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 font-semibold">
            <Link
              href="/courses"
              className="hover:text-[#07553B] dark:hover:text-[#CED46A]"
            >
              Courses
            </Link>
            <Link
              href="/listening"
              className="hover:text-[#07553B] dark:hover:text-[#CED46A]"
            >
              Listening
            </Link>
            <Link
              href="/reading"
              className="hover:text-[#07553B] dark:hover:text-[#CED46A]"
            >
              Reading
            </Link>
            <Link
              href="/writing"
              className="hover:text-[#07553B] dark:hover:text-[#CED46A]"
            >
              Writing
            </Link>
            <Link
              href="/gd-interview"
              className="hover:text-[#07553B] dark:hover:text-[#CED46A]"
            >
              GD &amp; PD
            </Link>
            <Link
              href="/practice-lab"
              className="hover:text-[#07553B] dark:hover:text-[#CED46A]"
            >
              AI Lab
            </Link>
            <Link
              href="/vocabulary"
              className="hover:text-[#07553B] dark:hover:text-[#CED46A]"
            >
              Phrasebook
            </Link>
            <Link
              href="/fun-tests"
              className="hover:text-[#07553B] dark:hover:text-[#CED46A]"
            >
              Fun Tests
            </Link>
            <Link
              href="/faq"
              className="hover:text-[#07553B] dark:hover:text-[#CED46A]"
            >
              FAQ &amp; Contact
            </Link>
          </div>
        </div>

        <div className="pt-3 border-t border-[#B7C7BC]/60 dark:border-[#1D4D3A]/80 flex flex-wrap items-center justify-center md:justify-between gap-3">
          <span className="font-semibold text-[#0B221A] dark:text-[#F2F7F4]">
            Creator Contact (Call / WhatsApp / Email):
          </span>
          <div className="flex flex-wrap items-center justify-center gap-4 font-bold text-[#07553B] dark:text-[#CED46A]">
            <a
              href="tel:+918400741446"
              className="inline-flex items-center gap-1 hover:underline"
            >
              <Phone className="w-3.5 h-3.5" /> +91 8400741446
            </a>
            <a
              href="https://wa.me/918400741446"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:underline"
            >
              <MessageCircle className="w-3.5 h-3.5" /> WhatsApp (8400741446)
            </a>
            <a
              href="mailto:gauravraj17062000@gmail.com"
              className="inline-flex items-center gap-1 hover:underline break-all"
            >
              <Mail className="w-3.5 h-3.5" /> gauravraj17062000@gmail.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
