import Image from "next/image";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";
import { HiOutlineLocationMarker } from "react-icons/hi";

import { portfolio } from "../../data/portfolio";

export default function Hero() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-black text-white">
      <div className="mx-auto flex max-w-7xl flex-col-reverse items-center justify-between gap-16 px-8 py-24 md:flex-row">

        {/* Left Side */}
        <div className="max-w-2xl">

          <p className="text-lg font-medium text-blue-400">
            👋 Hi, I'm
          </p>

          <h1 className="mt-3 text-6xl font-extrabold leading-tight">
            {portfolio.name}
          </h1>

          <h2 className="mt-4 text-3xl font-semibold text-slate-300">
            {portfolio.role}
          </h2>

          <p className="mt-8 text-lg leading-8 text-slate-400">
            {portfolio.tagline}
          </p>

          {/* Location */}
          <div className="mt-6 flex items-center gap-2 text-slate-400">
            <HiOutlineLocationMarker className="text-blue-400" />
            <span>{portfolio.location}</span>
          </div>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap gap-4">

            <a
              href="#projects"
              className="rounded-lg bg-blue-600 px-8 py-3 font-semibold transition hover:bg-blue-700"
            >
              📂 View Projects
            </a>

            <a
              href="/cv.pdf"
              download
              className="rounded-lg border border-slate-600 px-8 py-3 font-semibold transition hover:border-blue-500 hover:text-blue-400"
            >
              ⬇ Download CV
            </a>

          </div>

          {/* Social Icons */}
          <div className="mt-8 flex items-center gap-6 text-3xl">

            <a
              href={portfolio.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-blue-400"
            >
              <FaGithub />
            </a>

            <a
              href={portfolio.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-blue-400"
            >
              <FaLinkedin />
            </a>

            <a
              href={`mailto:${portfolio.email}`}
              className="transition hover:text-blue-400"
            >
              <FaEnvelope />
            </a>

          </div>

        </div>

        {/* Right Side */}
        <div className="relative">

          <div className="absolute inset-0 rounded-full bg-blue-500 opacity-20 blur-3xl"></div>

          <Image
            src="/images/profile.jpg"
            alt={portfolio.name}
            width={420}
            height={420}
            priority
            className="relative rounded-full border-4 border-blue-500 shadow-2xl"
          />

        </div>

      </div>
    </section>
  );
}