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
      {/* ১. ওপরের হিরো: রিচ গ্রিন গ্লো + ভার্টিক্যাল ফ্লুটেড গ্লাস টেক্সচার (অক্ষত) */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[470px] overflow-hidden sm:h-[520px]">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(125% 92% at 50% -8%, rgba(44, 178, 56, 0.56) 0%, rgba(22, 114, 34, 0.42) 34%, rgba(10, 48, 17, 0.22) 58%, rgba(5, 6, 10, 0) 84%)",
          }}
        />
        <div
          className="absolute top-[52px] left-1/2 h-[220px] w-[300px] -translate-x-1/2 rounded-full blur-[65px] sm:top-[64px] sm:h-[260px] sm:w-[420px]"
          style={{
            background:
              "radial-gradient(circle, rgba(74, 222, 128, 0.36) 0%, rgba(22, 163, 74, 0.16) 52%, transparent 78%)",
          }}
        />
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
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#05060A] via-[#05060A]/88 to-transparent" />
      </div>

      {/* ২. নিচের পেজ ব্যাকগ্রাউন্ড: প্রগ্রেস বার, পাস ১ ও পাস ২-এর পেছনে রিচ ডার্ক এমারেল্ড-টিল অ্যাম্বিয়েন্ট গ্রেডিয়েন্ট */}
      <div className="pointer-events-none absolute inset-x-0 top-[440px] bottom-0 overflow-hidden">
        {/* পাস ১-এর পেছনে গভীর ফরেস্ট-এমারেল্ড গ্লো */}
        <div
          className="absolute top-[40px] left-1/2 h-[460px] w-[780px] -translate-x-1/2 rounded-full blur-[115px] sm:w-[1040px]"
          style={{
            background:
              "radial-gradient(ellipse at 50% 45%, rgba(22, 163, 74, 0.20) 0%, rgba(10, 74, 46, 0.14) 44%, rgba(5, 6, 10, 0) 76%)",
          }}
        />
        {/* পাস ২-এর পেছনে ডিপ টিল ও সায়ান-এমারেল্ড অ্যাম্বিয়েন্ট গ্রেডিয়েন্ট */}
        <div
          className="absolute top-[520px] left-1/2 h-[480px] w-[760px] -translate-x-1/2 rounded-full blur-[120px] sm:top-[480px] sm:w-[1040px]"
          style={{
            background:
              "radial-gradient(ellipse at 50% 50%, rgba(13, 148, 136, 0.19) 0%, rgba(14, 116, 144, 0.14) 42%, rgba(5, 6, 10, 0) 76%)",
          }}
        />
        {/* একদম নিচের দিকে সফট এমারেল্ড-ব্লু হরাইজন ওয়াশ */}
        <div
          className="absolute -bottom-32 left-1/2 h-[340px] w-[740px] -translate-x-1/2 rounded-full blur-[110px] sm:w-[980px]"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(22, 163, 74, 0.16) 0%, rgba(6, 95, 70, 0.10) 48%, rgba(5, 6, 10, 0) 78%)",
          }}
        />
      </div>

      {/* মিনিমাল গ্লসি ফ্লোটিং টোস্ট */}
      {showToast && (
        <div className="fixed bottom-[104px] left-1/2 z-50 w-[calc(100%-32px)] max-w-md -translate-x-1/2 sm:bottom-6">
          <div className="flex items-start gap-2.5 rounded-2xl border border-emerald-400/30 bg-[#08120D]/95 px-3.5 py-3 shadow-[0_14px_38px_rgba(0,0,0,0.7)] backdrop-blur-2xl sm:gap-3 sm:px-4 sm:py-3.5">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
              <Check className="h-3.5 w-3.5" />
            </span>
            <p className="text-[12.5px] font-medium leading-relaxed tracking-normal text-zinc-100 sm:text-[13px]">
              ই-বুক ওপেন হচ্ছে! এবার আপনার ফ্রি আপডেট ও ২-মিনিটের চিট শিট নিতে নিচের কমিউনিটিতে যুক্ত হয়ে নিন।
            </p>
          </div>
        </div>
      )}

      {/* ফ্লোটিং গ্লাস ক্যাপসুল হেডার (অক্ষত) */}
      <header className="relative z-20 mx-auto max-w-3xl px-4 pt-4 sm:px-6 sm:pt-5">
        <div className="flex items-center justify-between rounded-full border border-white/[0.11] bg-[#060B09]/45 py-1.5 pl-2 pr-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-xl sm:py-2 sm:pl-2.5 sm:pr-2">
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
        {/* হিরো সেকশন (অক্ষত ডিজাইন + কাটছাঁট করা পরিচ্ছন্ন বাংলা কপি) */}
        <section className="mx-auto max-w-2xl text-center">
          <div className="relative mx-auto flex h-[76px] w-[76px] items-center justify-center sm:h-[88px] sm:w-[88px]">
            <div className="pointer-events-none absolute -inset-3 rounded-full bg-[#34D359]/35 blur-2xl" />
            <svg
              className="relative h-full w-full drop-shadow-[0_12px_26px_rgba(22,163,74,0.6)]"
              viewBox="0 0 100 100"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <radialGradient id="pop-seal-body" cx="50%" cy="22%" r="76%">
                  <stop offset="0%" stopColor="#72F27B" />
                  <stop offset="35%" stopColor="#38BE45" />
                  <stop offset="76%" stopColor="#1D8A28" />
                  <stop offset="100%" stopColor="#125C1B" />
                </radialGradient>
                <linearGradient id="pop-seal-rim" x1="50" y1="6" x2="50" y2="94" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#D6FCD9" stopOpacity="0.95" />
                  <stop offset="45%" stopColor="#65E472" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="#145A1E" stopOpacity="0.85" />
                </linearGradient>
                <linearGradient id="pop-seal-gloss" x1="50" y1="10" x2="50" y2="54" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.46" />
                  <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                </linearGradient>
                <clipPath id="pop-seal-clip">
                  <path d="M 93 50 C 93 55.8, 85.29 59.42, 83.45 63.85 C 81.61 68.28, 84.51 76.31, 80.41 80.41 C 76.31 84.51, 68.28 81.61, 63.85 83.45 C 59.42 85.29, 55.8 93, 50 93 C 44.2 93, 40.58 85.29, 36.15 83.45 C 31.72 81.61, 23.69 84.51, 19.59 80.41 C 15.49 76.31, 18.39 68.28, 16.55 63.85 C 14.71 59.42, 7 55.8, 7 50 C 7 44.2, 14.71 40.58, 16.55 36.15 C 18.39 31.72, 15.49 23.69, 19.59 19.59 C 23.69 15.49, 31.72 18.39, 36.15 16.55 C 40.58 14.71, 44.2 7, 50 7 C 55.8 7, 59.42 14.71, 63.85 16.55 C 68.28 18.39, 76.31 15.49, 80.41 19.59 C 84.51 23.69, 81.61 31.72, 83.45 36.15 C 85.29 40.58, 93 44.2, 93 50 Z" />
                </clipPath>
              </defs>

              <path
                d="M 93 50 C 93 55.8, 85.29 59.42, 83.45 63.85 C 81.61 68.28, 84.51 76.31, 80.41 80.41 C 76.31 84.51, 68.28 81.61, 63.85 83.45 C 59.42 85.29, 55.8 93, 50 93 C 44.2 93, 40.58 85.29, 36.15 83.45 C 31.72 81.61, 23.69 84.51, 19.59 80.41 C 15.49 76.31, 18.39 68.28, 16.55 63.85 C 14.71 59.42, 7 55.8, 7 50 C 7 44.2, 14.71 40.58, 16.55 36.15 C 18.39 31.72, 15.49 23.69, 19.59 19.59 C 23.69 15.49, 31.72 18.39, 36.15 16.55 C 40.58 14.71, 44.2 7, 50 7 C 55.8 7, 59.42 14.71, 63.85 16.55 C 68.28 18.39, 76.31 15.49, 80.41 19.59 C 84.51 23.69, 81.61 31.72, 83.45 36.15 C 85.29 40.58, 93 44.2, 93 50 Z"
                fill="url(#pop-seal-body)"
                stroke="url(#pop-seal-rim)"
                strokeWidth="2.4"
              />

              <g clipPath="url(#pop-seal-clip)">
                <ellipse cx="50" cy="24" rx="35" ry="22" fill="url(#pop-seal-gloss)" />
              </g>

              <path
                d="M 35.5 51.2 L 45.2 60.4 L 64.8 40.8"
                stroke="#FFFFFF"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <p
            className="mt-4 text-[18px] font-medium tracking-[-0.01em] text-[#E6F8E8] drop-shadow-[0_2px_16px_rgba(34,197,94,0.38)] sm:mt-5 sm:text-[21px]"
            style={{
              fontFamily:
                "'Inter', 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
            }}
          >
            Payment successful
          </p>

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
            জীবনের সবচেয়ে গুরুত্বপূর্ণ কাজ হলো নিজেকে গড়ে তোলা, অথচ খুব কম মানুষই সেটার পেছনে সত্যিকারের গুরুত্ব দেয়। আজ নিজের ব্যক্তিত্ব গঠনে আপনি যে ছোট্ট বিনিয়োগটি করলেন, সেটিই আপনাকে চারপাশের সবার চেয়ে কয়েক ধাপ এগিয়ে রাখবে। আজকের এই সিদ্ধান্তের প্রভাব আপনি আগামী বহু বছর অনুভব করবেন, আর ভবিষ্যতের আপনি এর জন্য নিজেকেই ধন্যবাদ দেবেন।
          </p>
        </section>

        {/* ডেস্কটপ প্রগ্রেস বার (নরমাল ফ্লো) */}
        <section className="mt-10 hidden sm:block">
          <div className="relative overflow-hidden rounded-xl border border-emerald-400/[0.16] bg-[#070C0B]/80 px-5 py-3 shadow-[inset_0_1px_0_rgba(167,243,208,0.1)] backdrop-blur-xl">
            <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-emerald-300/45 to-transparent" />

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
                      allDone ? "text-emerald-300" : "text-emerald-400"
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
                        : "bg-gradient-to-r from-[#16A34A] via-[#22C55E] to-[#34D399] shadow-[0_0_12px_rgba(34,197,94,0.65)]"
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
                          : "bg-emerald-500/25 text-emerald-200 ring-1 ring-emerald-400/40"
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
                          ? "text-[#38BDF8]"
                          : "text-zinc-400"
                    }`}
                  >
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[9.5px] font-semibold ${
                        step2Done
                          ? "bg-emerald-500/15 text-emerald-400"
                          : step1Done
                            ? "animate-pulse bg-emerald-400/20 text-emerald-300 ring-1 ring-emerald-400/45"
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
                      stroke="url(#octavelo-ring-grad)"
                      strokeWidth="5"
                      strokeLinecap="round"
                      strokeDasharray={169.6}
                      strokeDashoffset={169.6 - (169.6 * progressPercent) / 100}
                      className="transition-all duration-700 ease-out"
                    />
                    <defs>
                      <linearGradient id="octavelo-ring-grad" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#16A34A" />
                        <stop offset="55%" stopColor="#22C55E" />
                        <stop offset="100%" stopColor="#6EE7B7" />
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

        {/* দুটি ডার্ক এমারেল্ড-অবসিডিয়ান VIP ডিজিটাল পাস কার্ড (ভেতরের রিবড গ্লাস গ্রাফিক্স ও ডায়াগোনাল শাইন হাইলাইটসহ) */}
        <div className="mt-9 space-y-7 sm:mt-11 sm:space-y-8">
          {/* =========================================================
              পাস ০১: ই-বুক ডিজিটাল অ্যাক্সেস পাস (ডার্ক ফরেস্ট-এমারেল্ড রিবড গ্লাস)
             ========================================================= */}
          <section
            ref={step1Ref}
            className="relative rounded-[22px] border border-emerald-400/30 shadow-[0_22px_55px_rgba(0,0,0,0.68),inset_0_1px_0_rgba(167,243,208,0.22)] transition-colors duration-300 hover:border-emerald-300/45 sm:rounded-[26px]"
          >
            {/* ডার্ক অবসিডিয়ান + সবুজ রিবড-গ্লাস গ্রাফিক্স লেয়ার (মোবাইল ও পিসি দুটোতেই স্পষ্ট দৃশ্যমান) */}
            <div
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-[22px] sm:rounded-[26px]"
              style={{
                background:
                  "linear-gradient(162deg, #0A1D13 0%, #07110C 38%, #05070A 100%)",
              }}
            >
              {/* ওপর থেকে নামা রিচ সবুজ-এমারেল্ড লাইট ওয়াশ */}
              <div
                className="absolute inset-x-0 top-0 h-[280px]"
                style={{
                  background:
                    "radial-gradient(115% 85% at 50% -12%, rgba(44, 196, 72, 0.34) 0%, rgba(20, 122, 48, 0.22) 38%, rgba(6, 28, 15, 0.08) 68%, transparent 88%)",
                }}
              />

              {/* ডায়াগোনাল মেটালিক লাইট বিম (কার্ডের ভেতরে প্রিমিয়াম রিফ্লেকশন তৈরি করবে) */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(122deg, transparent 18%, rgba(52, 211, 153, 0.07) 40%, rgba(167, 243, 208, 0.13) 48%, rgba(34, 197, 94, 0.05) 56%, transparent 76%)",
                }}
              />

              {/* হিরোর আদলে ভার্টিকেল রিবড / ফ্লুটেড গ্লাস গ্রাফিক্স (হাইলাইটেড অপাসিটি যাতে মোবাইলেও দারুণ বোঝা যায়) */}
              <div
                className="absolute inset-0 opacity-90"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(90deg, rgba(167, 243, 208, 0.065) 0px, rgba(167, 243, 208, 0.065) 1px, transparent 1px, transparent 8px, rgba(0, 0, 0, 0.34) 8px, rgba(0, 0, 0, 0.34) 10px)",
                  maskImage:
                    "linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.55) 55%, rgba(0,0,0,0.08) 92%)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.55) 55%, rgba(0,0,0,0.08) 92%)",
                }}
              />

              {/* ডান-নিচের সূক্ষ্ম সবুজ-টিল কর্নার গ্লো */}
              <div
                className="absolute -right-14 bottom-12 h-44 w-44 rounded-full blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(34, 197, 94, 0.18) 0%, transparent 70%)",
                }}
              />

              {/* ওপরের শার্প মেটালিক এমারেল্ড রিম লাইন */}
              <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-emerald-300/75 to-transparent" />
            </div>

            {/* পাসের ওপরের অংশ */}
            <div className="relative z-10 px-5 pb-5 pt-4 sm:px-8 sm:pb-7 sm:pt-6">
              {/* পাস হেডার স্ট্রিপ */}
              <div className="mb-5 flex items-center justify-between border-b border-emerald-200/[0.1] pb-3 sm:mb-6 sm:pb-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34D399] sm:h-2 sm:w-2" />
                  <span
                    className="text-[9.5px] font-semibold tracking-[0.16em] text-emerald-200/90 uppercase sm:text-[10.5px]"
                    style={{
                      fontFamily:
                        "'Inter', system-ui, -apple-system, sans-serif",
                    }}
                  >
                    OCTAVELO • PASS 01
                  </span>
                </div>

                <span
                  className="inline-flex items-center gap-1.5 rounded-[4px] border border-emerald-400/35 bg-emerald-500/18 px-2 py-0.5 text-[9px] font-semibold tracking-[0.12em] text-emerald-200 uppercase sm:text-[10px]"
                  style={{
                    fontFamily:
                      "'Inter', system-ui, -apple-system, sans-serif",
                  }}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_#34D399]" />
                  {step1Done ? "CLAIMED" : "UNLOCKED"}
                </span>
              </div>

              {/* কভার + মূল কন্টেন্ট */}
              <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center sm:gap-7">
                <div className="relative flex w-full justify-center py-1 sm:w-auto sm:py-0">
                  <div className="pointer-events-none absolute top-1/2 left-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/22 blur-2xl sm:h-40 sm:w-40" />
                  <img
                    src={coverUrl}
                    alt="তর্কে জেতার সাইকোলজি: দ্য আল্টিমেট মাস্টারক্লাস ই-বুক কভার"
                    className="relative h-[212px] w-auto rounded-2xl border border-emerald-200/20 object-contain shadow-[0_18px_38px_rgba(0,0,0,0.65)] sm:h-[196px] sm:rounded-xl"
                  />
                </div>

                <div className="w-full flex-1 text-center sm:text-left">
                  <h2 className="text-[18.5px] font-semibold leading-[1.38] tracking-normal text-white sm:text-[22px]">
                    আপনার ডিজিটাল কপিটি সংগ্রহ করুন
                  </h2>

                  <p className="mt-2 text-[13.5px] font-normal leading-[1.8] tracking-normal text-[#B8C7C0] sm:mt-2.5 sm:text-[14.5px] sm:leading-[1.85]">
                    ‘তর্কে জেতার সাইকোলজি: দ্য আল্টিমেট মাস্টারক্লাস’ বইটির পূর্ণাঙ্গ সংস্করণ আপনার জন্য প্রস্তুত। নিচের বাটনে ক্লিক করে আপনার কপিটি ডাউনলোড করুন এবং শুরু করুন প্রথম অধ্যায়।
                  </p>

                  {/* পাস মেটা স্ট্যাটাস লাইন */}
                  <div className="mt-4 sm:mt-5">
                    <div className="flex items-center justify-between text-[10px] font-medium text-emerald-200/80 sm:text-[11px]">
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
                        className="font-semibold text-emerald-300"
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
                            ? "w-full bg-gradient-to-r from-emerald-400 to-teal-300 shadow-[0_0_10px_rgba(52,211,153,0.7)]"
                            : "w-3/4 bg-gradient-to-r from-[#16A34A] via-[#22C55E] to-[#6EE7B7] shadow-[0_0_10px_rgba(34,197,94,0.6)]"
                        }`}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* টিকেট পারফোরেশন লাইন ও দুই পাশের কাটআউট নচ */}
            <div className="relative z-20 flex items-center">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-[11px] top-1/2 h-[20px] w-[20px] -translate-y-1/2 rounded-full border border-emerald-400/30 bg-[#05070A] sm:-left-[15px] sm:h-[28px] sm:w-[28px]"
                style={{ clipPath: "inset(0 0 0 50%)" }}
              />
              <div className="mx-3.5 w-full border-t border-dashed border-emerald-300/25 sm:mx-5" />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-[11px] top-1/2 h-[20px] w-[20px] -translate-y-1/2 rounded-full border border-emerald-400/30 bg-[#05070A] sm:-right-[15px] sm:h-[28px] sm:w-[28px]"
                style={{ clipPath: "inset(0 50% 0 0)" }}
              />
            </div>

            {/* পাসের নিচের টিয়ার-অফ স্টাব */}
            <div className="relative z-10 rounded-b-[21px] bg-[#040807]/85 px-5 py-4 sm:rounded-b-[25px] sm:px-8 sm:py-5">
              <div className="flex flex-col items-center justify-between gap-3.5 sm:flex-row sm:gap-5">
                <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
                  <div className="flex items-center gap-2">
                    <svg
                      className="h-3.5 w-9 text-emerald-300/60"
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
                      className="text-[9.5px] font-semibold tracking-[0.14em] text-emerald-300/80 uppercase sm:text-[10px]"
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
              পাস ০২: প্রাইভেট টেলিগ্রাম VIP ইনভাইট পাস (ডার্ক এমারেল্ড-টিল রিবড গ্লাস)
             ========================================================= */}
          <section
            ref={step2Ref}
            className={`relative rounded-[22px] border transition-all duration-500 sm:rounded-[26px] ${
              focusStep2
                ? "border-emerald-300/65 shadow-[0_0_42px_rgba(16,185,129,0.26),inset_0_1px_0_rgba(167,243,208,0.3)]"
                : "border-teal-400/30 shadow-[0_22px_55px_rgba(0,0,0,0.68),inset_0_1px_0_rgba(153,246,228,0.2)] hover:border-teal-300/45"
            }`}
          >
            {/* ডার্ক অবসিডিয়ান + এমারেল্ড-টিল রিবড-গ্লাস গ্রাফিক্স লেয়ার */}
            <div
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-[22px] sm:rounded-[26px]"
              style={{
                background:
                  "linear-gradient(162deg, #081C1A 0%, #061012 40%, #05070A 100%)",
              }}
            >
              {/* ওপর থেকে নামা রিচ টিল-এমারেল্ড লাইট ওয়াশ */}
              <div
                className="absolute inset-x-0 top-0 h-[280px]"
                style={{
                  background:
                    "radial-gradient(115% 85% at 50% -12%, rgba(20, 184, 166, 0.34) 0%, rgba(16, 136, 98, 0.22) 38%, rgba(8, 38, 42, 0.08) 68%, transparent 88%)",
                }}
              />

              {/* ডায়াগোনাল মেটালিক লাইট বিম (মোবাইল স্ক্রিনে দারুণ স্পষ্ট দেখাবে) */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(122deg, transparent 18%, rgba(45, 212, 191, 0.07) 40%, rgba(153, 246, 228, 0.13) 48%, rgba(56, 189, 248, 0.05) 56%, transparent 76%)",
                }}
              />

              {/* ভার্টিকেল রিবড / ফ্লুটেড গ্লাস গ্রাফিক্স */}
              <div
                className="absolute inset-0 opacity-90"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(90deg, rgba(153, 246, 228, 0.065) 0px, rgba(153, 246, 228, 0.065) 1px, transparent 1px, transparent 8px, rgba(0, 0, 0, 0.34) 8px, rgba(0, 0, 0, 0.34) 10px)",
                  maskImage:
                    "linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.55) 55%, rgba(0,0,0,0.08) 92%)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.55) 55%, rgba(0,0,0,0.08) 92%)",
                }}
              />

              {/* বাম-নিচের সূক্ষ্ম সায়ান-টিল কর্নার গ্লো */}
              <div
                className="absolute -left-14 bottom-12 h-44 w-44 rounded-full blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(20, 184, 166, 0.2) 0%, transparent 70%)",
                }}
              />

              {/* ওপরের শার্প মেটালিক টিল রিম লাইন */}
              <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-teal-200/75 to-transparent" />
            </div>

            {/* পাসের ওপরের মূল অংশ */}
            <div className="relative z-10 px-5 pb-5 pt-4 sm:px-8 sm:pb-7 sm:pt-6">
              {/* পাস হেডার স্ট্রিপ */}
              <div className="mb-4 flex items-center justify-between border-b border-teal-200/[0.1] pb-3 sm:mb-6 sm:pb-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-300 shadow-[0_0_8px_#5EEAD4] sm:h-2 sm:w-2" />
                  <span
                    className="text-[9.5px] font-semibold tracking-[0.16em] text-teal-200/90 uppercase sm:text-[10.5px]"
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
                      : "border-teal-300/35 bg-teal-500/18 text-teal-200"
                  }`}
                  style={{
                    fontFamily:
                      "'Inter', system-ui, -apple-system, sans-serif",
                  }}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      step2Done ? "bg-emerald-400" : "bg-teal-300"
                    }`}
                  />
                  {step2Done ? "ACCESS JOINED" : "PRIVATE INVITE"}
                </span>
              </div>

              {/* টেলিগ্রাম আইকন + শিরোনাম */}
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
                  <p className="mt-1.5 text-[12.5px] font-normal leading-[1.72] tracking-normal text-[#B5C6C5] sm:mx-auto sm:mt-2 sm:max-w-md sm:text-[14.5px] sm:leading-[1.8]">
                    বইয়ের বাইরের ফ্রি আপডেট, পকেট চিট শিট ও নিয়মিত সাইকোলজি লেসন এখানেই আনলক করা আছে।
                  </p>
                </div>
              </div>

              {/* ৩টি বেনিফিট */}
              <div className="mx-auto mt-4 grid max-w-2xl grid-cols-1 divide-y divide-white/[0.07] rounded-xl border border-teal-200/[0.11] bg-[#040A0B]/70 backdrop-blur-md sm:mt-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:rounded-2xl sm:text-center">
                <div className="flex items-start gap-2.5 px-3.5 py-3 text-left sm:block sm:px-3.5 sm:py-4 sm:text-center">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-teal-400/15 text-teal-300 sm:hidden">
                    <Check className="h-2.5 w-2.5 stroke-[2.6]" />
                  </span>
                  <div>
                    <p className="text-[13px] font-semibold leading-snug tracking-normal text-white sm:text-[13.5px]">
                      আজীবন ফ্রি আপডেট
                    </p>
                    <p className="mt-0.5 text-[11.5px] leading-relaxed tracking-normal text-[#9DB3B5] sm:mt-1 sm:text-[12px]">
                      নতুন অধ্যায় ও সংস্করণ সবার আগে
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 px-3.5 py-3 text-left sm:block sm:px-3.5 sm:py-4 sm:text-center">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-teal-400/15 text-teal-300 sm:hidden">
                    <Check className="h-2.5 w-2.5 stroke-[2.6]" />
                  </span>
                  <div>
                    <p className="text-[13px] font-semibold leading-snug tracking-normal text-white sm:text-[13.5px]">
                      ২-মিনিটের চিট শিট
                    </p>
                    <p className="mt-0.5 text-[11.5px] leading-relaxed tracking-normal text-[#9DB3B5] sm:mt-1 sm:text-[12px]">
                      পিন পোস্টে রেডি পকেট গাইড
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 px-3.5 py-3 text-left sm:block sm:px-3.5 sm:py-4 sm:text-center">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-teal-400/15 text-teal-300 sm:hidden">
                    <Check className="h-2.5 w-2.5 stroke-[2.6]" />
                  </span>
                  <div>
                    <p className="text-[13px] font-semibold leading-snug tracking-normal text-white sm:text-[13.5px]">
                      নিয়মিত MIND BRIEF
                    </p>
                    <p className="mt-0.5 text-[11.5px] leading-relaxed tracking-normal text-[#9DB3B5] sm:mt-1 sm:text-[12px]">
                      সাপ্তাহিক রিয়েল-লাইফ লেসন
                    </p>
                  </div>
                </div>
              </div>

              {/* পাস স্ট্যাটাস লাইন */}
              <div className="mx-auto mt-4 max-w-2xl sm:mt-5">
                <div className="flex items-center justify-between text-[10px] font-medium text-teal-200/80 sm:text-[11px]">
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
                      step2Done ? "text-emerald-300" : "text-teal-300"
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
                        ? "w-full bg-gradient-to-r from-emerald-400 to-teal-300 shadow-[0_0_10px_rgba(52,211,153,0.7)]"
                        : "w-3/4 bg-gradient-to-r from-[#0D9488] via-[#2DD4BF] to-[#38BDF8] shadow-[0_0_10px_rgba(45,212,191,0.6)]"
                    }`}
                  />
                </div>
              </div>
            </div>

            {/* টিকেট পারফোরেশন লাইন ও দুই পাশের কাটআউট নচ */}
            <div className="relative z-20 flex items-center">
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute -left-[11px] top-1/2 h-[20px] w-[20px] -translate-y-1/2 rounded-full border bg-[#05070A] transition-colors duration-500 sm:-left-[15px] sm:h-[28px] sm:w-[28px] ${
                  focusStep2 ? "border-emerald-300/65" : "border-teal-400/30"
                }`}
                style={{ clipPath: "inset(0 0 0 50%)" }}
              />
              <div className="mx-3.5 w-full border-t border-dashed border-teal-300/25 sm:mx-5" />
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute -right-[11px] top-1/2 h-[20px] w-[20px] -translate-y-1/2 rounded-full border bg-[#05070A] transition-colors duration-500 sm:-right-[15px] sm:h-[28px] sm:w-[28px] ${
                  focusStep2 ? "border-emerald-300/65" : "border-teal-400/30"
                }`}
                style={{ clipPath: "inset(0 50% 0 0)" }}
              />
            </div>

            {/* পাসের নিচের টিয়ার-অফ স্টাব */}
            <div className="relative z-10 rounded-b-[21px] bg-[#04080A]/85 px-5 py-4 sm:rounded-b-[25px] sm:px-8 sm:py-6">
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
        <div className="relative overflow-hidden rounded-2xl border border-emerald-400/20 bg-[#070D0C]/95 px-3.5 py-2.5 shadow-[0_14px_36px_rgba(0,0,0,0.85),0_0_22px_rgba(16,185,129,0.18),inset_0_1px_0_rgba(167,243,208,0.14)] backdrop-blur-2xl">
          <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-emerald-300/50 to-transparent" />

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
                allDone ? "text-emerald-300" : "text-emerald-400"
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
              className="h-full rounded-full bg-gradient-to-r from-[#16A34A] via-[#22C55E] to-[#34D399] shadow-[0_0_10px_rgba(34,197,94,0.65)] transition-all duration-700 ease-out"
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
                    : "bg-emerald-500/30 text-emerald-200 ring-1 ring-emerald-400/45"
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
                    ? "text-teal-300"
                    : "text-zinc-400"
              }`}
            >
              <span
                className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full text-[8.5px] font-semibold ${
                  step2Done
                    ? "bg-emerald-500/15 text-emerald-400"
                    : step1Done
                      ? "animate-pulse bg-teal-400/20 text-teal-200 ring-1 ring-teal-300/45"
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
