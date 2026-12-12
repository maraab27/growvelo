import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Download,
  Send,
} from "lucide-react";

export const Route = createFileRoute("/octavelo-demo")({
  component: OctaveloDemoSuccessPage,
});

function OctaveloDemoSuccessPage() {
  // আসল অ্যাসেট ও লিংক
  const logoUrl =
    "https://zqjgnoycsiwwcklapelt.supabase.co/storage/v1/object/public/octavelo-assets/Octavelo.webp";
  const coverUrl =
    "https://zqjgnoycsiwwcklapelt.supabase.co/storage/v1/object/public/octavelo-assets/Ecoverrr.webp";
  const pdfDownloadUrl =
    "https://drive.google.com/file/d/1IENj2fMVU3l1l4X1gOAjO1UYxs1YW6lR/view";
  const telegramUrl = "https://t.me/+qhG2bNvc6sM0MjZl";

  // TODO: ফাইনাল করার সময় আসল হোয়াটসঅ্যাপ নম্বর বসাবেন
  const whatsappSupportUrl =
    "https://wa.me/8801XXXXXXXXX?text=%E0%A6%86%E0%A6%B8%E0%A6%B8%E0%A6%BE%E0%A6%B2%E0%A6%BE%E0%A6%AE%E0%A7%81%20%E0%A6%86%E0%A6%B2%E0%A6%BE%E0%A6%87%E0%A6%95%E0%A7%81%E0%A6%AE%2C%20Octavelo%20%E0%A6%87-%E0%A6%AC%E0%A7%81%E0%A6%95%20%E0%A6%B8%E0%A6%82%E0%A6%97%E0%A7%8D%E0%A6%B0%E0%A6%B9%20%E0%A6%A8%E0%A6%BF%E0%A7%9F%E0%A7%87%20%E0%A6%B8%E0%A6%B9%E0%A6%BE%E0%A7%9F%E0%A6%A4%E0%A6%BE%20%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A7%9F%E0%A7%8B%E0%A6%9C%E0%A6%A8%E0%A5%A4";

  // ইন্টার‍্যাক্টিভ অনবোর্ডিং স্টেট
  const [step1Done, setStep1Done] = useState(false);
  const [step2Done, setStep2Done] = useState(false);
  const [focusStep2, setFocusStep2] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const step1Ref = useRef<HTMLElement>(null);
  const step2Ref = useRef<HTMLElement>(null);

  // প্রগ্রেস পার্সেন্টেজ ক্যালকুলেশন (33% -> 67% -> 100%)
  const completedSteps = 1 + (step1Done ? 1 : 0) + (step2Done ? 1 : 0);
  const progressPercent =
    completedSteps === 1 ? 33 : completedSteps === 2 ? 67 : 100;
  const allDone = step1Done && step2Done;

  const scrollToStep1 = () => {
    step1Ref.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const scrollToStep2 = () => {
    step2Ref.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const handleDownloadClick = () => {
    setStep1Done(true);
    setShowToast(true);
    setFocusStep2(true);

    setTimeout(() => {
      step2Ref.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 850);

    setTimeout(() => {
      setShowToast(false);
    }, 6000);

    setTimeout(() => {
      setFocusStep2(false);
    }, 4500);
  };

  const handleTelegramClick = () => {
    setStep2Done(true);
    setFocusStep2(false);
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#05060A] text-white antialiased selection:bg-[#22C55E]/35 selection:text-white">
      {/* রেফারেন্স স্টাইল টপ-ডাউন রিচ গ্রিন গ্লো + ভার্টিক্যাল ফ্লুটেড গ্লাস টেক্সচার */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[470px] overflow-hidden sm:h-[520px]">
        {/* মূল গভীর ফরেস্ট-এমারেল্ড সবুজ ওপরের ওয়াশ */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(125% 92% at 50% -8%, rgba(44, 178, 56, 0.56) 0%, rgba(22, 114, 34, 0.42) 34%, rgba(10, 48, 17, 0.22) 58%, rgba(5, 6, 10, 0) 84%)",
          }}
        />

        {/* আইকনের পেছনে কেন্দ্রীয় ব্রাইট গ্রিন স্পটলাইট */}
        <div
          className="absolute top-[52px] left-1/2 h-[220px] w-[300px] -translate-x-1/2 rounded-full blur-[65px] sm:top-[64px] sm:h-[260px] sm:w-[420px]"
          style={{
            background:
              "radial-gradient(circle, rgba(74, 222, 128, 0.36) 0%, rgba(22, 163, 74, 0.16) 52%, transparent 78%)",
          }}
        />

        {/* রেফারেন্সের সেই সূক্ষ্ম ভার্টিক্যাল রিবড / ফ্লুটেড গ্লাস লাইন */}
        <div
          className="absolute inset-0 opacity-75"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, rgba(167, 243, 208, 0.045) 0px, rgba(167, 243, 208, 0.045) 1px, transparent 1px, transparent 9px, rgba(0, 0, 0, 0.24) 9px, rgba(0, 0, 0, 0.24) 11px)",
            maskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.6) 48%, rgba(0,0,0,0) 88%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.6) 48%, rgba(0,0,0,0) 88%)",
          }}
        />

        {/* নিচের দিকে মূল ডার্ক ব্যাকগ্রাউন্ড (#05060A)-এ স্মুথ ফেড */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#05060A] via-[#05060A]/88 to-transparent" />
      </div>

      {/* মিনিমাল গ্লসি ফ্লোটিং টোস্ট */}
      {showToast && (
        <div className="fixed bottom-[104px] left-1/2 z-50 w-[calc(100%-32px)] max-w-md -translate-x-1/2 sm:bottom-6">
          <div className="flex items-start gap-2.5 rounded-2xl border border-emerald-400/30 bg-[#0A111D]/95 px-3.5 py-3 shadow-[0_14px_38px_rgba(0,0,0,0.7)] backdrop-blur-2xl sm:gap-3 sm:px-4 sm:py-3.5">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
              <Check className="h-3.5 w-3.5" />
            </span>
            <p className="text-[12.5px] font-medium leading-relaxed tracking-normal text-zinc-100 sm:text-[13px]">
              ই-বুক ওপেন হচ্ছে! এবার আপনার ফ্রি আপডেট ও ২-মিনিটের চিট শিট নিতে নিচের কমিউনিটিতে যুক্ত হয়ে নিন।
            </p>
          </div>
        </div>
      )}

      {/* ১. নতুন ফ্লোটিং গ্লাস ক্যাপসুল হেডার (ওপরের সবুজ আলো না কেটেই প্রিমিয়াম ভাসমান লুক) */}
      <header className="relative z-20 mx-auto max-w-3xl px-4 pt-4 sm:px-6 sm:pt-5">
        <div className="flex items-center justify-between rounded-full border border-white/[0.11] bg-[#060B09]/45 py-1.5 pl-2 pr-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-xl sm:py-2 sm:pl-2.5 sm:pr-2">
          {/* বাঁয়ে গোল লোগো + ব্র্যান্ড নাম */}
          <div className="flex items-center gap-2.5">
            <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full border border-white/25 shadow-[0_0_14px_rgba(74,222,128,0.22)] sm:h-9 sm:w-9">
              <img
                src={logoUrl}
                alt="Octavelo"
                className="h-full w-full rounded-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.45)]" />
            </div>
            <span
              className="text-[13.5px] font-semibold tracking-[-0.01em] text-white/95 sm:text-[14.5px]"
              style={{
                fontFamily:
                  "'Inter', 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
              }}
            >
              Octavelo
            </span>
          </div>

          {/* ডানে স্লিক ফ্লোটিং Direct Support পিল (হোয়াটসঅ্যাপ গ্রিন অনলাইন ডটসহ) */}
          <a
            href={whatsappSupportUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.07] px-3 py-1.5 text-[11.5px] font-medium tracking-wide text-zinc-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.15)] transition-all duration-300 hover:border-[#25D366]/45 hover:bg-[#25D366]/15 hover:text-white active:scale-[0.98] sm:gap-2.5 sm:px-4 sm:py-2 sm:text-[12.5px]"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#25D366] shadow-[0_0_8px_#25D366]" />
            </span>

            <span>Direct Support</span>

            <svg
              className="h-3.5 w-3.5 text-[#25D366] transition-transform duration-300 group-hover:scale-110"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12.031 2C6.508 2 2.016 6.492 2.016 12.015c0 1.765.462 3.488 1.339 5.004L2 22l5.118-1.342a9.975 9.975 0 0 0 4.913 1.296h.004c5.522 0 10.015-4.492 10.015-10.015A9.953 9.953 0 0 0 19.12 4.91 9.954 9.954 0 0 0 12.031 2zm5.882 14.234c-.246.693-1.434 1.326-1.98 1.408-.506.076-1.148.108-1.855-.118-.428-.136-.978-.318-1.685-.623-2.966-1.28-4.902-4.277-5.05-4.474-.148-.197-1.206-1.606-1.206-3.064 0-1.458.763-2.174 1.034-2.47.271-.296.591-.37.788-.37.197 0 .394.002.567.01.182.009.426-.069.667.509.246.591.838 2.044.912 2.192.074.148.123.32.025.517-.099.197-.148.32-.296.493-.148.172-.311.385-.444.517-.148.148-.302.308-.13.604.172.296.766 1.263 1.644 2.046 1.13 1.008 2.083 1.32 2.379 1.468.296.148.468.123.641-.074.172-.197.739-.862.936-1.158.197-.296.394-.246.665-.148.271.099 1.725.813 2.021.961.296.148.493.222.567.345.074.123.074.714-.172 1.407z" />
            </svg>
          </a>
        </div>
      </header>

      {/* মেইন কন্টেন্ট */}
      <main className="relative z-10 mx-auto max-w-3xl px-5 pb-32 pt-9 sm:px-6 sm:pb-24 sm:pt-12">
        {/* ২. হিরো সেকশন: রেফারেন্স স্টাইল শাইনি স্ক্যালপড চেকমার্ক + Payment successful */}
        <section className="mx-auto max-w-2xl text-center">
          {/* হুবহু শাইনি থ্রিডি ৮-পাপড়ির গ্লসি সবুজ ভেরিফাইড সিল আইকন */}
          <div className="relative mx-auto flex h-[76px] w-[76px] items-center justify-center sm:h-[88px] sm:w-[88px]">
            {/* পেছনের উজ্জ্বল সবুজ হ্যালো গ্লো */}
            <div className="pointer-events-none absolute -inset-3 rounded-full bg-[#34D359]/35 blur-2xl" />
            <svg
              className="relative h-full w-full drop-shadow-[0_12px_26px_rgba(22,163,74,0.6)]"
              viewBox="0 0 100 100"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                {/* মূল থ্রিডি শাইনি সবুজ বডি গ্রেডিয়েন্ট */}
                <radialGradient id="pop-seal-body" cx="50%" cy="22%" r="76%">
                  <stop offset="0%" stopColor="#72F27B" />
                  <stop offset="35%" stopColor="#38BE45" />
                  <stop offset="76%" stopColor="#1D8A28" />
                  <stop offset="100%" stopColor="#125C1B" />
                </radialGradient>
                {/* ওপর থেকে নিচে চকচকে কাঁচের বর্ডার রিম */}
                <linearGradient id="pop-seal-rim" x1="50" y1="6" x2="50" y2="94" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#D6FCD9" stopOpacity="0.95" />
                  <stop offset="45%" stopColor="#65E472" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="#145A1E" stopOpacity="0.85" />
                </linearGradient>
                {/* ওপরের গ্লাসি ডোম শাইন */}
                <linearGradient id="pop-seal-gloss" x1="50" y1="10" x2="50" y2="54" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.46" />
                  <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                </linearGradient>
                <clipPath id="pop-seal-clip">
                  <path d="M 93 50 C 93 55.8, 85.29 59.42, 83.45 63.85 C 81.61 68.28, 84.51 76.31, 80.41 80.41 C 76.31 84.51, 68.28 81.61, 63.85 83.45 C 59.42 85.29, 55.8 93, 50 93 C 44.2 93, 40.58 85.29, 36.15 83.45 C 31.72 81.61, 23.69 84.51, 19.59 80.41 C 15.49 76.31, 18.39 68.28, 16.55 63.85 C 14.71 59.42, 7 55.8, 7 50 C 7 44.2, 14.71 40.58, 16.55 36.15 C 18.39 31.72, 15.49 23.69, 19.59 19.59 C 23.69 15.49, 31.72 18.39, 36.15 16.55 C 40.58 14.71, 44.2 7, 50 7 C 55.8 7, 59.42 14.71, 63.85 16.55 C 68.28 18.39, 76.31 15.49, 80.41 19.59 C 84.51 23.69, 81.61 31.72, 83.45 36.15 C 85.29 40.58, 93 44.2, 93 50 Z" />
                </clipPath>
              </defs>

              {/* মূল ৮-পাপড়ির গ্লসি সিল */}
              <path
                d="M 93 50 C 93 55.8, 85.29 59.42, 83.45 63.85 C 81.61 68.28, 84.51 76.31, 80.41 80.41 C 76.31 84.51, 68.28 81.61, 63.85 83.45 C 59.42 85.29, 55.8 93, 50 93 C 44.2 93, 40.58 85.29, 36.15 83.45 C 31.72 81.61, 23.69 84.51, 19.59 80.41 C 15.49 76.31, 18.39 68.28, 16.55 63.85 C 14.71 59.42, 7 55.8, 7 50 C 7 44.2, 14.71 40.58, 16.55 36.15 C 18.39 31.72, 15.49 23.69, 19.59 19.59 C 23.69 15.49, 31.72 18.39, 36.15 16.55 C 40.58 14.71, 44.2 7, 50 7 C 55.8 7, 59.42 14.71, 63.85 16.55 C 68.28 18.39, 76.31 15.49, 80.41 19.59 C 84.51 23.69, 81.61 31.72, 83.45 36.15 C 85.29 40.58, 93 44.2, 93 50 Z"
                fill="url(#pop-seal-body)"
                stroke="url(#pop-seal-rim)"
                strokeWidth="2.4"
              />

              {/* ওপরের ভেতরের শাইনি গ্লাস রিফ্লেকশন */}
              <g clipPath="url(#pop-seal-clip)">
                <ellipse cx="50" cy="24" rx="35" ry="22" fill="url(#pop-seal-gloss)" />
              </g>

              {/* মাঝখানের ক্রিস্প সাদা চেকমার্ক */}
              <path
                d="M 35.5 51.2 L 45.2 60.4 L 64.8 40.8"
                stroke="#FFFFFF"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* ভাসমান Payment successful লেখা (রেফারেন্সের ক্লিন ফিনটেক স্টাইল) */}
          <p
            className="mt-4 text-[18px] font-medium tracking-[-0.01em] text-[#E6F8E8] drop-shadow-[0_2px_16px_rgba(34,197,94,0.38)] sm:mt-5 sm:text-[21px]"
            style={{
              fontFamily:
                "'Inter', 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
            }}
          >
            Payment successful
          </p>

          {/* বোল্ড মেইন হেডলাইন */}
          <h1
            className="mt-2.5 bg-gradient-to-b from-white via-white to-[#DCE6F5] bg-clip-text text-[27px] font-extrabold leading-[1.15] tracking-[-0.03em] text-transparent sm:mt-3 sm:text-[46px] md:text-[52px]"
            style={{
              fontFamily:
                "'Inter', 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
            }}
          >
            You Made a Rare Choice
          </h1>

          <p className="mx-auto mt-3.5 max-w-[590px] text-[13.5px] font-normal leading-[1.82] tracking-normal text-[#B3BDD4] sm:mt-4 sm:text-[15px] sm:leading-[1.9]">
            পৃথিবীর ৯৯% মানুষ সারাজীবন শুধু আবেগ আর গলার জোরে তর্ক করে, আর দিনশেষে সম্পর্ক ও মানসিক শান্তি দুটোই হারায়। জীবনের সবচেয়ে গুরুত্বপূর্ণ কাজ হলো নিজেকে গড়ে তোলা, অথচ খুব কম মানুষই সেটার পেছনে সত্যিকারের গুরুত্ব দেয়। আজ নিজের ব্যক্তিত্ব গঠনে আপনি যে ছোট্ট বিনিয়োগটি করলেন, সেটিই আপনাকে চারপাশের সবার চেয়ে কয়েক ধাপ এগিয়ে রাখবে। আজকের এই সিদ্ধান্তের প্রভাব আপনি আগামী বহু বছর অনুভব করবেন, আর ভবিষ্যতের আপনি এর জন্য নিজেকেই ধন্যবাদ দেবেন।
          </p>
        </section>

        {/* ৩. ডেস্কটপ প্রগ্রেস বার (নরমাল ফ্লো) */}
        <section className="mt-10 hidden sm:block">
          <div className="relative overflow-hidden rounded-xl border border-white/[0.1] bg-[#0B0E18]/80 px-5 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.09)] backdrop-blur-xl">
            <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#00F0FF]/45 to-transparent" />

            <div className="flex items-center justify-between gap-5">
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span
                    className="text-[10.5px] font-semibold tracking-[0.16em] text-zinc-300 uppercase"
                    style={{
                      fontFamily:
                        "'Inter', system-ui, -apple-system, sans-serif",
                    }}
                  >
                    ACCESS SETUP PROGRESS
                  </span>
                  <span
                    className={`text-[11px] font-semibold tracking-[0.06em] ${
                      allDone ? "text-emerald-400" : "text-[#7DD3FC]"
                    }`}
                    style={{
                      fontFamily:
                        "'Inter', system-ui, -apple-system, sans-serif",
                    }}
                  >
                    {allDone
                      ? "100% COMPLETE"
                      : `${progressPercent}% • ${
                          step1Done ? "1 STEP LEFT" : "2 STEPS LEFT"
                        }`}
                  </span>
                </div>

                {/* স্লিম লুমিনাস ট্র্যাক */}
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.07]">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ease-out ${
                      allDone
                        ? "bg-gradient-to-r from-emerald-500 to-emerald-300 shadow-[0_0_14px_rgba(52,211,153,0.7)]"
                        : "bg-gradient-to-r from-[#0052FF] via-[#0EA5E9] to-[#00F0FF] shadow-[0_0_12px_rgba(0,240,255,0.65)]"
                    }`}
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>

                {/* ৩টি ধাপ */}
                <div className="mt-2.5 grid grid-cols-3 gap-2">
                  <div className="flex items-center gap-1.5 text-[11.5px] font-medium leading-none tracking-normal text-emerald-400">
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                      <Check className="h-2.5 w-2.5" />
                    </span>
                    <span className="truncate">পেমেন্ট সম্পন্ন</span>
                  </div>

                  <button
                    type="button"
                    onClick={scrollToStep1}
                    className={`flex items-center gap-1.5 text-left text-[11.5px] font-medium leading-none tracking-normal transition-colors hover:text-white ${
                      step1Done ? "text-emerald-400" : "text-white"
                    }`}
                  >
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[9.5px] font-semibold ${
                        step1Done
                          ? "bg-emerald-500/15 text-emerald-400"
                          : "bg-[#0052FF]/35 text-[#7DD3FC] ring-1 ring-[#00F0FF]/40"
                      }`}
                    >
                      {step1Done ? <Check className="h-2.5 w-2.5" /> : "১"}
                    </span>
                    <span className="truncate">ই-বুক ডাউনলোড</span>
                  </button>

                  <button
                    type="button"
                    onClick={scrollToStep2}
                    className={`flex items-center gap-1.5 text-left text-[11.5px] font-medium leading-none tracking-normal transition-colors hover:text-white ${
                      step2Done
                        ? "text-emerald-400"
                        : step1Done
                          ? "text-[#00F0FF]"
                          : "text-zinc-400"
                    }`}
                  >
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[9.5px] font-semibold ${
                        step2Done
                          ? "bg-emerald-500/15 text-emerald-400"
                          : step1Done
                            ? "animate-pulse bg-[#00F0FF]/20 text-[#00F0FF] ring-1 ring-[#00F0FF]/45"
                            : "bg-white/[0.07] text-zinc-400"
                      }`}
                    >
                      {step2Done ? <Check className="h-2.5 w-2.5" /> : "২"}
                    </span>
                    <span className="truncate">টেলিগ্রাম অ্যাক্সেস</span>
                  </button>
                </div>
              </div>

              {/* স্লিম সার্কুলার প্রগ্রেস রিং */}
              <div className="flex shrink-0 items-center border-l border-white/[0.08] pl-4">
                <div className="relative flex h-11 w-11 items-center justify-center">
                  <svg className="h-11 w-11 -rotate-90" viewBox="0 0 64 64">
                    <circle
                      cx="32"
                      cy="32"
                      r="27"
                      fill="none"
                      stroke="rgba(255,255,255,0.08)"
                      strokeWidth="5"
                    />
                    <circle
                      cx="32"
                      cy="32"
                      r="27"
                      fill="none"
                      stroke={allDone ? "#34D399" : "url(#octavelo-ring-grad)"}
                      strokeWidth="5"
                      strokeLinecap="round"
                      strokeDasharray={169.6}
                      strokeDashoffset={169.6 - (169.6 * progressPercent) / 100}
                      className="transition-all duration-700 ease-out"
                    />
                    <defs>
                      <linearGradient id="octavelo-ring-grad" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#0052FF" />
                        <stop offset="55%" stopColor="#0EA5E9" />
                        <stop offset="100%" stopColor="#00F0FF" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <span
                    className="absolute text-[10px] font-bold leading-none text-white"
                    style={{
                      fontFamily:
                        "'Inter', system-ui, -apple-system, sans-serif",
                    }}
                  >
                    {progressPercent}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ৪. দুটি রিয়েল VIP ডিজিটাল পাস কার্ড */}
        <div className="mt-9 space-y-7 sm:mt-11 sm:space-y-8">
          {/* =========================================================
              পাস ০১: ই-বুক ডিজিটাল অ্যাক্সেস পাস
             ========================================================= */}
          <section
            ref={step1Ref}
            className="relative rounded-[22px] border border-[#60A5FA]/30 shadow-[0_20px_50px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(191,219,254,0.24)] transition-colors duration-300 hover:border-[#60A5FA]/45 sm:rounded-[26px]"
          >
            {/* মেটালিক কোবাল্ট-ব্লু পাস বেস ও ফয়েল শিন */}
            <div
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-[22px] sm:rounded-[26px]"
              style={{
                background:
                  "linear-gradient(150deg, #0E1F47 0%, #091229 44%, #060B18 100%)",
              }}
            >
              <div
                className="absolute -top-28 -left-20 h-64 w-80 rotate-12 rounded-full blur-3xl sm:h-72 sm:w-96"
                style={{
                  background:
                    "radial-gradient(circle, rgba(37, 99, 235, 0.36) 0%, rgba(56, 189, 248, 0.14) 48%, transparent 72%)",
                }}
              />
              <div
                className="absolute -right-16 top-16 h-48 w-48 rounded-full blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(16, 185, 129, 0.1) 0%, transparent 70%)",
                }}
              />
              <div
                className="absolute inset-0 opacity-[0.06]"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(191,219,254,0.7) 0.75px, transparent 0.75px)",
                  backgroundSize: "18px 18px",
                }}
              />
              <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#93C5FD]/65 to-transparent" />
            </div>

            {/* পাসের ওপরের অংশ */}
            <div className="relative z-10 px-5 pb-5 pt-4 sm:px-8 sm:pb-7 sm:pt-6">
              {/* পাস হেডার স্ট্রিপ */}
              <div className="mb-5 flex items-center justify-between border-b border-white/[0.08] pb-3 sm:mb-6 sm:pb-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8] shadow-[0_0_8px_#38BDF8] sm:h-2 sm:w-2" />
                  <span
                    className="text-[9.5px] font-semibold tracking-[0.16em] text-[#93C5FD] uppercase sm:text-[10.5px]"
                    style={{
                      fontFamily:
                        "'Inter', system-ui, -apple-system, sans-serif",
                    }}
                  >
                    OCTAVELO • PASS 01
                  </span>
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 rounded-[4px] border px-2 py-0.5 text-[9px] font-semibold tracking-[0.12em] uppercase sm:text-[10px] ${
                    step1Done
                      ? "border-emerald-400/40 bg-emerald-500/20 text-emerald-200"
                      : "border-emerald-400/30 bg-emerald-500/12 text-emerald-300"
                  }`}
                  style={{
                    fontFamily:
                      "'Inter', system-ui, -apple-system, sans-serif",
                  }}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {step1Done ? "CLAIMED" : "UNLOCKED"}
                </span>
              </div>

              {/* কভার + মূল কন্টেন্ট (মোবাইলে বইয়ের কভার বড়, স্পষ্ট ও স্টুডিও-গ্লো ফ্রেমড) */}
              <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center sm:gap-7">
                <div className="relative flex w-full justify-center py-1 sm:w-auto sm:py-0">
                  <div className="pointer-events-none absolute top-1/2 left-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2563EB]/30 blur-2xl sm:h-40 sm:w-40" />
                  <img
                    src={coverUrl}
                    alt="তর্কে জেতার সাইকোলজি: দ্য আল্টিমেট মাস্টারক্লাস ই-বুক কভার"
                    className="relative h-[212px] w-auto rounded-2xl border border-white/[0.16] object-contain shadow-[0_18px_38px_rgba(0,0,0,0.6)] sm:h-[196px] sm:rounded-xl"
                  />
                </div>

                <div className="w-full flex-1 text-center sm:text-left">
                  <h2 className="text-[18.5px] font-semibold leading-[1.38] tracking-normal text-white sm:text-[22px]">
                    আপনার ডিজিটাল কপিটি সংগ্রহ করুন
                  </h2>

                  <p className="mt-2 text-[13.5px] font-normal leading-[1.8] tracking-normal text-[#B3C2DE] sm:mt-2.5 sm:text-[14.5px] sm:leading-[1.85]">
                    ‘তর্কে জেতার সাইকোলজি: দ্য আল্টিমেট মাস্টারক্লাস’ বইটির পূর্ণাঙ্গ সংস্করণ আপনার জন্য প্রস্তুত। নিচের বাটনে ক্লিক করে আপনার কপিটি ডাউনলোড করুন এবং শুরু করুন প্রথম অধ্যায়।
                  </p>

                  {/* পাস মেটা স্ট্যাটাস লাইন */}
                  <div className="mt-4 sm:mt-5">
                    <div className="flex items-center justify-between text-[10px] font-medium text-[#93C5FD]/85 sm:text-[11px]">
                      <span
                        className="tracking-[0.1em] uppercase"
                        style={{
                          fontFamily:
                            "'Inter', system-ui, -apple-system, sans-serif",
                        }}
                      >
                        EDITION • FULL MASTERCLASS
                      </span>
                      <span
                        className={`font-semibold ${
                          step1Done ? "text-emerald-300" : "text-[#7DD3FC]"
                        }`}
                        style={{
                          fontFamily:
                            "'Inter', system-ui, -apple-system, sans-serif",
                        }}
                      >
                        {step1Done ? "100% READY" : "VERIFIED"}
                      </span>
                    </div>
                    <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-white/[0.08]">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ${
                          step1Done
                            ? "w-full bg-gradient-to-r from-emerald-400 to-cyan-300 shadow-[0_0_10px_rgba(52,211,153,0.65)]"
                            : "w-3/4 bg-gradient-to-r from-[#2563EB] via-[#38BDF8] to-emerald-400 shadow-[0_0_10px_rgba(56,189,248,0.55)]"
                        }`}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* রিয়েল টিকেট পারফোরেশন লাইন ও দুই পাশের কাটআউট নচ */}
            <div className="relative z-20 flex items-center">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-[11px] top-1/2 h-[20px] w-[20px] -translate-y-1/2 rounded-full border border-[#60A5FA]/30 bg-[#05060A] sm:-left-[15px] sm:h-[28px] sm:w-[28px]"
                style={{ clipPath: "inset(0 0 0 50%)" }}
              />
              <div className="mx-3.5 w-full border-t border-dashed border-[#93C5FD]/25 sm:mx-5" />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-[11px] top-1/2 h-[20px] w-[20px] -translate-y-1/2 rounded-full border border-[#60A5FA]/30 bg-[#05060A] sm:-right-[15px] sm:h-[28px] sm:w-[28px]"
                style={{ clipPath: "inset(0 50% 0 0)" }}
              />
            </div>

            {/* পাসের নিচের টিয়ার-অফ স্টাব */}
            <div className="relative z-10 rounded-b-[21px] bg-[#050A17]/80 px-5 py-4 sm:rounded-b-[25px] sm:px-8 sm:py-5">
              <div className="flex flex-col items-center justify-between gap-3.5 sm:flex-row sm:gap-5">
                <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
                  <div className="flex items-center gap-2">
                    <svg
                      className="h-3.5 w-9 text-[#7DD3FC]/55"
                      viewBox="0 0 44 16"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <rect x="0" y="1" width="2" height="14" rx="0.5" />
                      <rect x="4" y="1" width="1" height="14" rx="0.5" />
                      <rect x="7" y="1" width="3" height="14" rx="0.5" />
                      <rect x="12" y="1" width="1.5" height="14" rx="0.5" />
                      <rect x="15.5" y="1" width="1" height="14" rx="0.5" />
                      <rect x="19" y="1" width="2.5" height="14" rx="0.5" />
                      <rect x="23.5" y="1" width="1" height="14" rx="0.5" />
                      <rect x="26.5" y="1" width="3" height="14" rx="0.5" />
                      <rect x="31.5" y="1" width="1.5" height="14" rx="0.5" />
                      <rect x="35" y="1" width="2" height="14" rx="0.5" />
                      <rect x="39" y="1" width="1" height="14" rx="0.5" />
                      <rect x="42" y="1" width="2" height="14" rx="0.5" />
                    </svg>
                    <span
                      className="text-[9.5px] font-semibold tracking-[0.14em] text-[#7DD3FC]/80 uppercase sm:text-[10px]"
                      style={{
                        fontFamily:
                          "'Inter', system-ui, -apple-system, sans-serif",
                      }}
                    >
                      VERIFIED PASS STUB
                    </span>
                  </div>
                  <p className="mt-1.5 text-[12.5px] font-medium leading-snug tracking-normal text-[#CBD5E1] sm:text-[13px]">
                    আপনার পার্সোনাল কপি - লাইফটাইম ডিজিটাল অ্যাক্সেস
                  </p>
                </div>

                {/* ক্রিস্প বোল্ড গ্লোয়িং ডাউনলোড বাটন */}
                <div className="group relative w-full sm:w-auto">
                  <div className="pointer-events-none absolute -inset-0.5 rounded-xl bg-gradient-to-r from-[#0052FF] via-[#0088FF] to-[#00D4FF] opacity-50 blur-lg transition-all duration-300 group-hover:opacity-85 group-hover:blur-xl" />
                  <a
                    href={pdfDownloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleDownloadClick}
                    className="relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl border border-[#7DD3FC]/55 bg-gradient-to-r from-[#0047FF] via-[#006FFF] to-[#00A8FF] px-5 py-3.5 text-[14.5px] font-bold leading-none tracking-[0.015em] text-white shadow-[0_8px_24px_rgba(0,115,255,0.42),inset_0_1px_0_rgba(255,255,255,0.45)] transition-all duration-300 hover:brightness-110 active:scale-[0.98] sm:min-w-[240px] sm:gap-2.5 sm:px-7 sm:text-[15px]"
                    style={{
                      fontFamily:
                        "'Hind Siliguri', 'Noto Sans Bengali', 'Inter', system-ui, sans-serif",
                    }}
                  >
                    <span className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent" />
                    {step1Done ? (
                      <CheckCircle2 className="h-[17px] w-[17px] shrink-0 stroke-[2.4]" />
                    ) : (
                      <Download className="h-[17px] w-[17px] shrink-0 stroke-[2.4]" />
                    )}
                    <span>
                      {step1Done
                        ? "ই-বুকটি আবার ওপেন করুন"
                        : "ই-বুকটি ডাউনলোড করুন"}
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* =========================================================
              পাস ০২: প্রাইভেট টেলিগ্রাম VIP ইনভাইট পাস (মোবাইলে ক্লিন রি-ফরম্যাটেড)
             ========================================================= */}
          <section
            ref={step2Ref}
            className={`relative rounded-[22px] border transition-all duration-500 sm:rounded-[26px] ${
              focusStep2
                ? "border-[#00F0FF]/65 shadow-[0_0_40px_rgba(0,185,255,0.24),inset_0_1px_0_rgba(186,230,253,0.3)]"
                : "border-[#38BDF8]/30 shadow-[0_20px_50px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(186,230,253,0.2)] hover:border-[#38BDF8]/45"
            }`}
          >
            {/* মেটালিক ডিপ-সায়ান ও স্যাফায়ার ফয়েল ব্যাকগ্রাউন্ড */}
            <div
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-[22px] sm:rounded-[26px]"
              style={{
                background:
                  "linear-gradient(150deg, #0B203B 0%, #081327 46%, #060A15 100%)",
              }}
            >
              <div
                className="absolute -top-24 left-1/2 h-60 w-[380px] -translate-x-1/2 rounded-full blur-3xl sm:h-68 sm:w-[460px]"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(14, 165, 233, 0.3) 0%, rgba(0, 102, 255, 0.14) 48%, transparent 74%)",
                }}
              />
              <div
                className="absolute -left-16 bottom-10 h-44 w-44 rounded-full blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(20, 184, 166, 0.14) 0%, transparent 70%)",
                }}
              />
              <div
                className="absolute inset-0 opacity-[0.06]"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(186,230,253,0.7) 0.75px, transparent 0.75px)",
                  backgroundSize: "18px 18px",
                }}
              />
              <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#7DD3FC]/65 to-transparent" />
            </div>

            {/* পাসের ওপরের মূল অংশ */}
            <div className="relative z-10 px-5 pb-5 pt-4 sm:px-8 sm:pb-7 sm:pt-6">
              {/* পাস হেডার স্ট্রিপ */}
              <div className="mb-4 flex items-center justify-between border-b border-white/[0.08] pb-3 sm:mb-6 sm:pb-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00E5FF] shadow-[0_0_8px_#00E5FF] sm:h-2 sm:w-2" />
                  <span
                    className="text-[9.5px] font-semibold tracking-[0.16em] text-[#7DD3FC] uppercase sm:text-[10.5px]"
                    style={{
                      fontFamily:
                        "'Inter', system-ui, -apple-system, sans-serif",
                    }}
                  >
                    VIP INVITE • PASS 02
                  </span>
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 rounded-[4px] border px-2 py-0.5 text-[9px] font-semibold tracking-[0.12em] uppercase sm:text-[10px] ${
                    step2Done
                      ? "border-emerald-400/40 bg-emerald-500/20 text-emerald-200"
                      : "border-[#38BDF8]/35 bg-[#0284C7]/20 text-[#BAE6FD]"
                  }`}
                  style={{
                    fontFamily:
                      "'Inter', system-ui, -apple-system, sans-serif",
                  }}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      step2Done ? "bg-emerald-400" : "bg-[#38BDF8]"
                    }`}
                  />
                  {step2Done ? "ACCESS JOINED" : "PRIVATE INVITE"}
                </span>
              </div>

              {/* টেলিগ্রাম আইকন + শিরোনাম (মোবাইলে বাঁ-অ্যালাইনড ক্লিন অ্যাপ-কার্ড লেআউট, পিসিতে আগের মতোই সেন্টার্ড) */}
              <div className="flex items-start gap-3.5 text-left sm:flex-col sm:items-center sm:gap-0 sm:text-center">
                <div className="relative mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center sm:mx-auto sm:mt-0 sm:h-12 sm:w-12">
                  <div className="pointer-events-none absolute -inset-2 rounded-full bg-[#00B4FF]/25 blur-lg" />
                  <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-[#7DD3FC]/45 bg-gradient-to-b from-[#1DB5FF] via-[#0094E8] to-[#006ACC] shadow-[0_0_20px_rgba(0,175,255,0.38),inset_0_1px_1px_rgba(255,255,255,0.5)] sm:h-12 sm:w-12 sm:rounded-2xl">
                    <Send className="h-[18px] w-[18px] -translate-x-0.5 translate-y-0.5 text-white sm:h-5 sm:w-5" />
                  </div>
                </div>

                <div className="min-w-0 flex-1 sm:mt-4">
                  <h2 className="text-[17.5px] font-semibold leading-[1.35] tracking-normal text-white sm:mx-auto sm:max-w-lg sm:text-[23px]">
                    প্রাইভেট টেলিগ্রাম কমিউনিটিতে যুক্ত হোন
                  </h2>
                  <p className="mt-1.5 text-[12.5px] font-normal leading-[1.72] tracking-normal text-[#B3C2DC] sm:mx-auto sm:mt-2 sm:max-w-md sm:text-[14.5px] sm:leading-[1.8]">
                    বইয়ের বাইরের ফ্রি আপডেট, পকেট চিট শিট ও নিয়মিত সাইকোলজি লেসন এখানেই আনলক করা আছে।
                  </p>
                </div>
              </div>

              {/* ৩টি বেনিফিট — মোবাইলে বাম-অ্যালাইনড ক্লিন চেকলিস্ট রো, পিসিতে আগের মতোই ৩-কলাম স্ট্রিপ */}
              <div className="mx-auto mt-4 grid max-w-2xl grid-cols-1 divide-y divide-white/[0.07] rounded-xl border border-white/[0.08] bg-[#060C1A]/55 backdrop-blur-md sm:mt-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:rounded-2xl sm:text-center">
                <div className="flex items-start gap-2.5 px-3.5 py-3 text-left sm:block sm:px-3.5 sm:py-4 sm:text-center">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#38BDF8]/15 text-[#38BDF8] sm:hidden">
                    <Check className="h-2.5 w-2.5 stroke-[2.6]" />
                  </span>
                  <div>
                    <p className="text-[13px] font-semibold leading-snug tracking-normal text-white sm:text-[13.5px]">
                      আজীবন ফ্রি আপডেট
                    </p>
                    <p className="mt-0.5 text-[11.5px] leading-relaxed tracking-normal text-[#9FB0CE] sm:mt-1 sm:text-[12px]">
                      নতুন অধ্যায় ও সংস্করণ সবার আগে
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 px-3.5 py-3 text-left sm:block sm:px-3.5 sm:py-4 sm:text-center">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#38BDF8]/15 text-[#38BDF8] sm:hidden">
                    <Check className="h-2.5 w-2.5 stroke-[2.6]" />
                  </span>
                  <div>
                    <p className="text-[13px] font-semibold leading-snug tracking-normal text-white sm:text-[13.5px]">
                      ২-মিনিটের চিট শিট
                    </p>
                    <p className="mt-0.5 text-[11.5px] leading-relaxed tracking-normal text-[#9FB0CE] sm:mt-1 sm:text-[12px]">
                      পিন পোস্টে রেডি পকেট গাইড
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 px-3.5 py-3 text-left sm:block sm:px-3.5 sm:py-4 sm:text-center">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#38BDF8]/15 text-[#38BDF8] sm:hidden">
                    <Check className="h-2.5 w-2.5 stroke-[2.6]" />
                  </span>
                  <div>
                    <p className="text-[13px] font-semibold leading-snug tracking-normal text-white sm:text-[13.5px]">
                      নিয়মিত MIND BRIEF
                    </p>
                    <p className="mt-0.5 text-[11.5px] leading-relaxed tracking-normal text-[#9FB0CE] sm:mt-1 sm:text-[12px]">
                      সাপ্তাহিক রিয়েল-লাইফ লেসন
                    </p>
                  </div>
                </div>
              </div>

              {/* পাস স্ট্যাটাস লাইন */}
              <div className="mx-auto mt-4 max-w-2xl sm:mt-5">
                <div className="flex items-center justify-between text-[10px] font-medium text-[#7DD3FC]/85 sm:text-[11px]">
                  <span
                    className="tracking-[0.1em] uppercase"
                    style={{
                      fontFamily:
                        "'Inter', system-ui, -apple-system, sans-serif",
                    }}
                  >
                    INVITE STATUS
                  </span>
                  <span
                    className={`font-semibold ${
                      step2Done ? "text-emerald-300" : "text-[#7DD3FC]"
                    }`}
                    style={{
                      fontFamily:
                        "'Inter', system-ui, -apple-system, sans-serif",
                    }}
                  >
                    {step2Done ? "JOINED" : "ACTIVE NOW"}
                  </span>
                </div>
                <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-white/[0.08]">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${
                      step2Done
                        ? "w-full bg-gradient-to-r from-emerald-400 to-cyan-300 shadow-[0_0_10px_rgba(52,211,153,0.65)]"
                        : "w-3/4 bg-gradient-to-r from-[#0284C7] via-[#38BDF8] to-[#00F0FF] shadow-[0_0_10px_rgba(56,189,248,0.6)]"
                    }`}
                  />
                </div>
              </div>
            </div>

            {/* টিকেট পারফোরেশন লাইন ও দুই পাশের কাটআউট নচ */}
            <div className="relative z-20 flex items-center">
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute -left-[11px] top-1/2 h-[20px] w-[20px] -translate-y-1/2 rounded-full border bg-[#05060A] transition-colors duration-500 sm:-left-[15px] sm:h-[28px] sm:w-[28px] ${
                  focusStep2 ? "border-[#00F0FF]/65" : "border-[#38BDF8]/30"
                }`}
                style={{ clipPath: "inset(0 0 0 50%)" }}
              />
              <div className="mx-3.5 w-full border-t border-dashed border-[#7DD3FC]/25 sm:mx-5" />
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute -right-[11px] top-1/2 h-[20px] w-[20px] -translate-y-1/2 rounded-full border bg-[#05060A] transition-colors duration-500 sm:-right-[15px] sm:h-[28px] sm:w-[28px] ${
                  focusStep2 ? "border-[#00F0FF]/65" : "border-[#38BDF8]/30"
                }`}
                style={{ clipPath: "inset(0 50% 0 0)" }}
              />
            </div>

            {/* পাসের নিচের টিয়ার-অফ স্টাব */}
            <div className="relative z-10 rounded-b-[21px] bg-[#050A15]/80 px-5 py-4 sm:rounded-b-[25px] sm:px-8 sm:py-6">
              <div className="flex flex-col items-center">
                <div className="group relative w-full sm:w-auto">
                  <div className="pointer-events-none absolute -inset-0.5 rounded-xl bg-gradient-to-r from-[#0077CC] via-[#00A8E8] to-[#00D8FF] opacity-55 blur-lg transition-all duration-300 group-hover:opacity-90 group-hover:blur-xl" />
                  <a
                    href={telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleTelegramClick}
                    className="relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl border border-[#BAE6FD]/55 bg-gradient-to-r from-[#0077CC] via-[#009EE0] to-[#00C8FF] px-6 py-3.5 text-[14.5px] font-bold leading-none tracking-[0.015em] text-white shadow-[0_8px_24px_rgba(0,180,255,0.42),inset_0_1px_0_rgba(255,255,255,0.5)] transition-all duration-300 hover:brightness-110 active:scale-[0.98] sm:min-w-[300px] sm:gap-2.5 sm:px-8 sm:text-[15px]"
                    style={{
                      fontFamily:
                        "'Hind Siliguri', 'Noto Sans Bengali', 'Inter', system-ui, sans-serif",
                    }}
                  >
                    <span className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/75 to-transparent" />
                    {step2Done ? (
                      <CheckCircle2 className="h-[17px] w-[17px] shrink-0 stroke-[2.4]" />
                    ) : (
                      <Send className="h-[16px] w-[16px] shrink-0 stroke-[2.4]" />
                    )}
                    <span>কমিউনিটিতে যুক্ত হোন</span>
                    <ArrowUpRight className="h-[17px] w-[17px] shrink-0 stroke-[2.4]" />
                  </a>
                </div>

                <p className="mt-3 max-w-md text-center text-[11.5px] leading-relaxed tracking-normal text-[#94A3B8] sm:mt-3.5 sm:text-[12px]">
                  পেজটি বন্ধ করলে এই এক্সক্লুসিভ ইনভাইট লিংকটি হারিয়ে যেতে পারে, তাই এখনই যুক্ত হয়ে নিন।
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* ফুটার */}
        <footer className="mt-12 border-t border-white/[0.07] pt-6 text-center sm:mt-16 sm:pt-8">
          <p className="text-[11.5px] tracking-normal text-zinc-500 sm:text-[12px]">
            © {new Date().getFullYear()} Octavelo • VIP Onboarding Preview
          </p>
        </footer>
      </main>

      {/* মোবাইল সম্পূর্ণ ফ্রোজেন বটম প্রগ্রেস বার */}
      <div className="fixed inset-x-4 bottom-3 z-40 sm:hidden">
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.14] bg-[#080D18]/95 px-3.5 py-2.5 shadow-[0_14px_36px_rgba(0,0,0,0.85),0_0_22px_rgba(0,110,255,0.2),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-2xl">
          <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#00F0FF]/50 to-transparent" />

          <div className="flex items-center justify-between gap-2">
            <span
              className="text-[9px] font-semibold tracking-[0.14em] text-zinc-300 uppercase"
              style={{
                fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
              }}
            >
              ACCESS SETUP PROGRESS
            </span>
            <span
              className={`text-[10px] font-bold tracking-[0.04em] ${
                allDone ? "text-emerald-400" : "text-[#7DD3FC]"
              }`}
              style={{
                fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
              }}
            >
              {allDone
                ? "100% DONE"
                : `${progressPercent}% • ${
                    step1Done ? "1 STEP LEFT" : "2 STEPS LEFT"
                  }`}
            </span>
          </div>

          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
            <div
              className={`h-full rounded-full transition-all duration-700 ease-out ${
                allDone
                  ? "bg-gradient-to-r from-emerald-500 to-emerald-300 shadow-[0_0_10px_rgba(52,211,153,0.7)]"
                  : "bg-gradient-to-r from-[#0052FF] via-[#0EA5E9] to-[#00F0FF] shadow-[0_0_10px_rgba(0,240,255,0.65)]"
              }`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="mt-2 grid grid-cols-3 gap-1">
            <div className="flex items-center justify-center gap-1 text-[10px] font-medium leading-none tracking-normal text-emerald-400">
              <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                <Check className="h-2.5 w-2.5" />
              </span>
              <span className="truncate">পেমেন্ট সম্পন্ন</span>
            </div>

            <button
              type="button"
              onClick={scrollToStep1}
              className={`flex items-center justify-center gap-1 text-[10px] font-medium leading-none tracking-normal transition-colors ${
                step1Done ? "text-emerald-400" : "text-white"
              }`}
            >
              <span
                className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full text-[8.5px] font-semibold ${
                  step1Done
                    ? "bg-emerald-500/15 text-emerald-400"
                    : "bg-[#0052FF]/40 text-[#7DD3FC] ring-1 ring-[#00F0FF]/45"
                }`}
              >
                {step1Done ? <Check className="h-2.5 w-2.5" /> : "১"}
              </span>
              <span className="truncate">ই-বুক ডাউনলোড</span>
            </button>

            <button
              type="button"
              onClick={scrollToStep2}
              className={`flex items-center justify-center gap-1 text-[10px] font-medium leading-none tracking-normal transition-colors ${
                step2Done
                  ? "text-emerald-400"
                  : step1Done
                    ? "text-[#00F0FF]"
                    : "text-zinc-400"
              }`}
            >
              <span
                className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full text-[8.5px] font-semibold ${
                  step2Done
                    ? "bg-emerald-500/15 text-emerald-400"
                    : step1Done
                      ? "animate-pulse bg-[#00F0FF]/20 text-[#00F0FF] ring-1 ring-[#00F0FF]/45"
                      : "bg-white/[0.07] text-zinc-400"
                }`}
              >
                {step2Done ? <Check className="h-2.5 w-2.5" /> : "২"}
              </span>
              <span className="truncate">টেলিগ্রাম অ্যাক্সেস</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
