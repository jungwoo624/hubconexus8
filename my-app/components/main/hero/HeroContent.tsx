"use client";

import { motion, type Variants } from "framer-motion";

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2 + 0.5,
      duration: 0.8,
      ease: "easeInOut",
    },
  }),
};

function ShieldSvg() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
    >
      <path
        d="M12 2L3 7v5c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-9-5z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        className="text-purple-400"
      />
      <path
        d="M9 12l2 2 4-4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-purple-400"
      />
    </svg>
  );
}

function ArrowRightSvg() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M5 12h14M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function HeroContent() {
  return (
    <div className="relative z-10 text-center p-6">
      <motion.div
        custom={0}
        variants={fadeUpVariants}
        initial="hidden"
        animate="visible"
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 mb-6 backdrop-blur-sm"
      >
        <ShieldSvg />
        <span className="text-sm font-medium text-gray-200">
          AI Ethics Coaching Platform
        </span>
      </motion.div>

      <motion.h1
        custom={1}
        variants={fadeUpVariants}
        initial="hidden"
        animate="visible"
        className="text-5xl md:text-8xl font-bold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400"
      >
        Hub-Ethics
      </motion.h1>

      <motion.p
        custom={2}
        variants={fadeUpVariants}
        initial="hidden"
        animate="visible"
        className="max-w-2xl mx-auto text-lg text-gray-400 mb-10"
      >
        AI 시대, 올바른 사용의 첫걸음.
        <br />
        청소년과 성인을 위한 맞춤형 AI 윤리 코칭으로
        <br className="hidden md:block" />
        책임감 있는 AI 활용 역량을 키워보세요.
      </motion.p>

      <motion.div
        custom={3}
        variants={fadeUpVariants}
        initial="hidden"
        animate="visible"
      >
        <button className="px-8 py-4 bg-white text-black font-semibold rounded-lg shadow-lg hover:bg-gray-200 transition-colors duration-300 flex items-center gap-2 mx-auto">
          코칭 시작하기
          <ArrowRightSvg />
        </button>
      </motion.div>
    </div>
  );
}
