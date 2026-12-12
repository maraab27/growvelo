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
    <div className="relative min-h-screen overflow-x-clip bg-[#05060A] text-white antialiased selection:bg-[#0052FF]/40 selection:text-white">
      {/* হিরো সেকশনের এমারেল্ড-ব্লু স্যাটিসফ্যাকশন অ্যাটমোস্ফিয়ার (ভেরিফাইড ফিল + থিম ব্যালেন্স) */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[560px] overflow-hidden sm:h-[620px]">
        {/* শীর্ষে সূক্ষ্ম সবুজ ভেরিফাইড আভা */}
        <div
          className="absolute -top-24 left-1/2 h-[320px] w-[520px] -translate-x-1/2 rounded-full blur-[95px] sm:h-[360px] sm:w-[680px]"
          style={{
            background:
              "radial-gradient(ellipse at 50% 40%, rgba(16, 185, 129, 0.24) 0%, rgba(14, 165, 233, 0.16) 45%, rgba(5, 6, 10, 0) 75%)",
          }}
        />
        {/* নিচে থিমের রিচ ইলেকট্রিক-ব্লু অ্যাটমোস্ফিয়ার */}
        <div
          className="absolute top-[56px] left-1/2 h-[360px] w-[760px] -translate-x-1/2 rounded-full blur-[110px] sm:h-[420px] sm:w-[1040px]"
          style={{
            background:
              "radial-gradient(ellipse at 50% 35%, rgba(0, 118, 255, 0.26) 0%, rgba(0, 62, 190, 0.14) 45%, rgba(5, 6, 10, 0) 76%)",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#05060A] via-[#05060A]/90 to-transparent" />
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

      {/* ১. টপ নেভিগেশন বার */}
      <header className="relative z-20 border-b border-white/[0.07] bg-[#05060A]/65 backdrop-blur-xl">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-3 sm:px-6 sm:py-3.5">
          {/* পুরো ইমেজটাই গোল (ফুল সার্কুলার ক্রপ + রিম হাইলাইট) */}
          <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-white/25 shadow-[0_0_18px_rgba(56,189,248,0.25),0_0_0_1px_rgba(56,189,248,0.18)] sm:h-11 sm:w-11">
            <img
              src={logoUrl}
              alt="Octavelo"
              className="h-full w-full rounded-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_1px_2px_rgba(255,255,255,0.45),inset_0_-1px_3px_rgba(0,240,255,0.25)]" />
          </div>

          {/* অভিজাত ডার্ক-গ্লাস Direct Support বাটন (সবুজ হোয়াটসঅ্যাপ অনলাইন ডটসহ) */}
          <a
            href={whatsappSupportUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl border border-white/[0.12] bg-[#0B0F18]/85 px-3 py-1.5 text-[12px] font-medium tracking-wide text-zinc-100 shadow-[0_4px_18px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl transition-all duration-300 hover:border-[#25D366]/45 hover:bg-[#0D1615]/90 hover:text-white active:scale-[0.98] sm:gap-2.5 sm:px-4 sm:py-2 sm:text-[13px]"
          >
            <span className="relative flex h-2 w-2 shrink-0 sm:h-2.5 sm:w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#25D366] shadow-[0_0_8px_#25D366] sm:h-2.5 sm:w-2.5" />
            </span>

            <span>Direct Support</span>

            <svg
              className="h-3.5 w-3.5 text-[#25D366]/90 transition-transform duration-300 group-hover:scale-110"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12.031 2C6.508 2 2.016 6.492 2.016 12.015c0 1.765.462 3.488 1.339 5.004L2 22l5.118-1.342a9.975 9.975 0 0 0 4.913 1.296h.004c5.522 0 10.015-4.492 10.015-10.015A9.953 9.953 0 0 0 19.12 4.91 9.954 9.954 0 0 0 12.031 2zm5.882 14.234c-.246.693-1.434 1.326-1.98 1.408-.506.076-1.148.108-1.855-.118-.428-.136-.978-.318-1.685-.623-2.966-1.28-4.902-4.277-5.05-4.474-.148-.197-1.206-1.606-1.206-3.064 0-1.458.763-2.174 1.034-2.47.271-.296.591-.37.788-.37.197 0 .394.002.567.01.182.009.426-.069.667.509.246.591.838 2.044.912 2.192.074.148.123.32.025.517-.099.197-.148.32-.296.493-.148.172-.311.385-.444.517-.148.148-.302.308-.13.604.172.296.766 1.263 1.644 2.046 1.13 1.008 2.083 1.32 2.379 1.468.296.148.468.123.641-.074.172-.197.739-.862.936-1.158.197-.296.394-.246.665-.148.271.099 1.725.813 2.021.961.296.148.493.222.567.345.074.123.074.714-.172 1.407z" />
            </svg>
          </a>
        </div>
      </header>

      {/* মেইন কন্টেন্ট — মোবাইলে দুই পাশে সুন্দর মার্জিন (px-5) ও ব্যালেন্সড টপ স্পেসিং */}
      <main className="relative z-10 mx-auto max-w-3xl px-5 pb-32 pt-9 sm:px-6 sm:pb-24 sm:pt-14">
        {/* ২. হিরো সেকশন: তাৎক্ষণিক পেমেন্ট ভেরিফাইড ও স্যাটিসফ্যাকশন সিল */}
        <section className="mx-auto max-w-2xl text-center">
          {/* ভেরিফাইড চেকমার্ক সিল (পেমেন্ট নিশ্চিত হওয়ার তাৎক্ষণিক ভিজ্যুয়াল ফিল) */}
          <div className="relative mx-auto flex h-12 w-12 items-center justify-center sm:h-14 sm:w-14">
            <span className="pointer-events-none absolute -inset-3 rounded-full bg-emerald-500/20 blur-xl" />
            <span className="pointer-events-none absolute -inset-1.5 rounded-full border border-emerald-400/20" />
            <div className="relative flex h-12 w-12 items-center justify-center rounded-full border border-emerald-300/50 bg-gradient-to-b from-emerald-400/35 via-emerald-500/25 to-emerald-700/30 shadow-[0_0_30px_rgba(16,185,129,0.4),inset_0_1px_2px_rgba(209,250,229,0.65)] backdrop-blur-xl sm:h-14 sm:w-14">
              <Check className="h-6 w-6 stroke-[2.8] text-emerald-200 drop-shadow-[0_0_8px_rgba(52,211,153,0.85)] sm:h-7 sm:w-7" />
            </div>
          </div>

          {/* গ্লসি সবুজ ভেরিফাইড প্লেট (কম কার্ভ: rounded-[4px]) */}
          <div className="mt-4 inline-flex items-center gap-2 overflow-hidden rounded-[4px] border border-emerald-400/45 bg-gradient-to-b from-emerald-500/30 via-emerald-500/20 to-emerald-700/25 px-3 py-1.5 shadow-[0_0_24px_rgba(16,185,129,0.24),inset_0_1px_1px_rgba(167,243,208,0.4)] backdrop-blur-xl sm:px-3.5">
            <span className="relative flex h-1.5 w-1.5 shrink-0 sm:h-2 sm:w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-80" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_8px_rgba(110,231,183,0.95)] sm:h-2 sm:w-2" />
            </span>
            <span className="relative text-[9.5px] font-bold tracking-[0.13em] text-emerald-100 uppercase sm:text-[11px]">
              PAYMENT VERIFIED • ACCESS UNLOCKED
            </span>
          </div>

          {/* বোল্ড ও লিডিং ইংলিশ মেইন হেডলাইন (মোবাইলে চমৎকার ফিট হবে) */}
          <h1
            className="mt-4 bg-gradient-to-b from-white via-white to-[#DCE6F5] bg-clip-text text-[26px] font-extrabold leading-[1.16] tracking-[-0.03em] text-transparent drop-shadow-[0_6px_28px_rgba(0,120,255,0.26)] sm:mt-5 sm:text-[46px] md:text-[52px]"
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
        <div className="mt-8 space-y-6 sm:mt-11 sm:space-y-8">
          {/* =========================================================
              পাস ০১: ই-বুক ডিজিটাল অ্যাক্সেস পাস (মেটালিক কোবাল্ট-অবসিডিয়ান ফিনিশ)
             ========================================================= */}
          <section
            ref={step1Ref}
            className="relative rounded-[20px] border border-[#60A5FA]/30 shadow-[0_20px_50px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(191,219,254,0.24)] transition-colors duration-300 hover:border-[#60A5FA]/45 sm:rounded-[26px]"
          >
            {/* মেটালিক কোবাল্ট-ব্লু পাস বেস ও ফয়েল শিন */}
            <div
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-[20px] sm:rounded-[26px]"
              style={{
                background:
                  "linear-gradient(150deg, #0E1F47 0%, #091229 44%, #060B18 100%)",
              }}
            >
              {/* ডায়াগোনাল মেটালিক লাইট রিফ্লেকশন */}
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
              {/* সূক্ষ্ম পাস টেক্সচার গ্রিড */}
              <div
                className="absolute inset-0 opacity-[0.06]"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(191,219,254,0.7) 0.75px, transparent 0.75px)",
                  backgroundSize: "18px 18px",
                }}
              />
              {/* ওপরের মেটালিক রিম লাইন */}
              <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#93C5FD]/65 to-transparent" />
            </div>

            {/* পাসের ওপরের অংশ */}
            <div className="relative z-10 px-4 pb-5 pt-4 sm:px-8 sm:pb-7 sm:pt-6">
              {/* পাস হেডার স্ট্রিপ (বোর্ডিং পাস / অ্যাপল ওয়ালেট স্টাইল) */}
              <div className="mb-4 flex items-center justify-between border-b border-white/[0.08] pb-3 sm:mb-6 sm:pb-3.5">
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

              {/* কভার + মূল কন্টেন্ট (কোনো বাড়তি ওপরের বক্স ছাড়া ক্লিন ও ফোকাসড) */}
              <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:gap-7">
                {/* বইয়ের কভার (মোবাইলে ব্যালেন্সড সাইজ) */}
                <div className="relative shrink-0">
                  <div className="pointer-events-none absolute -inset-2 rounded-2xl bg-[#2563EB]/25 blur-xl" />
                  <img
                    src={coverUrl}
                    alt="তর্কে জেতার সাইকোলজি: দ্য আল্টিমেট মাস্টারক্লাস ই-বুক কভার"
                    className="relative h-[148px] w-auto rounded-xl border border-white/[0.16] object-contain shadow-[0_14px_28px_rgba(0,0,0,0.5)] sm:h-[196px]"
                  />
                </div>

                {/* ডান পাশের টেক্সট */}
                <div className="w-full flex-1 text-center sm:text-left">
                  <h2 className="text-[17.5px] font-semibold leading-[1.38] tracking-normal text-white sm:text-[22px]">
                    আপনার ডিজিটাল কপিটি সংগ্রহ করুন
                  </h2>

                  <p className="mt-2 text-[13px] font-normal leading-[1.78] tracking-normal text-[#B3C2DE] sm:mt-2.5 sm:text-[14.5px] sm:leading-[1.85]">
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

            {/* পাসের নিচের টিয়ার-অফ স্টাব (এখানেই আপনার বলা লেখাটি রিপ্লেস করা হয়েছে) */}
            <div className="relative z-10 rounded-b-[19px] bg-[#050A17]/80 px-4 py-4 sm:rounded-b-[25px] sm:px-8 sm:py-5">
              <div className="flex flex-col items-center justify-between gap-3.5 sm:flex-row sm:gap-5">
                <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
                  <div className="flex items-center gap-2">
                    {/* মিনিমাল রিয়েল পাস বারকোড অ্যাকসেন্ট */}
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
                  <p className="mt-1.5 text-[12px] font-medium leading-snug tracking-normal text-[#CBD5E1] sm:text-[13px]">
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
                    className="relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl border border-[#7DD3FC]/55 bg-gradient-to-r from-[#0047FF] via-[#006FFF] to-[#00A8FF] px-5 py-3 text-[14px] font-bold leading-none tracking-[0.015em] text-white shadow-[0_8px_24px_rgba(0,115,255,0.42),inset_0_1px_0_rgba(255,255,255,0.45)] transition-all duration-300 hover:brightness-110 active:scale-[0.98] sm:min-w-[240px] sm:gap-2.5 sm:px-7 sm:py-3.5 sm:text-[15px]"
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
              পাস ০২: প্রাইভেট টেলিগ্রাম VIP ইনভাইট পাস (ডিপ টিল-স্যাফায়ার মেটালিক ফিনিশ)
             ========================================================= */}
          <section
            ref={step2Ref}
            className={`relative rounded-[20px] border transition-all duration-500 sm:rounded-[26px] ${
              focusStep2
                ? "border-[#00F0FF]/65 shadow-[0_0_40px_rgba(0,185,255,0.24),inset_0_1px_0_rgba(186,230,253,0.3)]"
                : "border-[#38BDF8]/30 shadow-[0_20px_50px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(186,230,253,0.2)] hover:border-[#38BDF8]/45"
            }`}
          >
            {/* মেটালিক ডিপ-সায়ান ও স্যাফায়ার ফয়েল ব্যাকগ্রাউন্ড */}
            <div
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-[20px] sm:rounded-[26px]"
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
              {/* সূক্ষ্ম পাস টেক্সচার গ্রিড */}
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
            <div className="relative z-10 px-4 pb-5 pt-4 sm:px-8 sm:pb-7 sm:pt-6">
              {/* পাস হেডার স্ট্রিপ */}
              <div className="mb-5 flex items-center justify-between border-b border-white/[0.08] pb-3 sm:mb-6 sm:pb-3.5">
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

              {/* সেন্টার্ড মিনিমাল টেলিগ্রাম আইকন ও শিরোনাম */}
              <div className="text-center">
                <div className="relative mx-auto flex h-11 w-11 items-center justify-center sm:h-12 sm:w-12">
                  <div className="pointer-events-none absolute -inset-2.5 rounded-full bg-[#00B4FF]/25 blur-xl" />
                  <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-[#7DD3FC]/45 bg-gradient-to-b from-[#1DB5FF] via-[#0094E8] to-[#006ACC] shadow-[0_0_22px_rgba(0,175,255,0.4),inset_0_1px_1px_rgba(255,255,255,0.5)] sm:h-12 sm:w-12 sm:rounded-2xl">
                    <Send className="h-5 w-5 -translate-x-0.5 translate-y-0.5 text-white" />
                  </div>
                </div>

                <h2 className="mx-auto mt-3.5 max-w-lg text-[17.5px] font-semibold leading-[1.38] tracking-normal text-white sm:mt-4 sm:text-[23px]">
                  প্রাইভেট টেলিগ্রাম কমিউনিটিতে যুক্ত হোন
                </h2>
                <p className="mx-auto mt-1.5 max-w-md text-[13px] font-normal leading-[1.75] tracking-normal text-[#B3C2DC] sm:mt-2 sm:text-[14.5px] sm:leading-[1.8]">
                  বইয়ের বাইরের ফ্রি আপডেট, পকেট চিট শিট ও নিয়মিত সাইকোলজি লেসন এখানেই আনলক করা আছে।
                </p>
              </div>

              {/* ৩টি বেনিফিট — মোবাইলে আঁটসাঁট ও পরিচ্ছন্ন, ডেস্কটপে ৩-কলাম স্ট্রিপ */}
              <div className="mx-auto mt-5 grid max-w-2xl grid-cols-1 divide-y divide-white/[0.08] rounded-xl border border-white/[0.08] bg-[#060C1A]/55 text-center backdrop-blur-md sm:mt-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:rounded-2xl">
                <div className="px-3 py-2.5 sm:px-3.5 sm:py-4">
                  <p className="text-[13px] font-semibold tracking-normal text-white sm:text-[13.5px]">
                    আজীবন ফ্রি আপডেট
                  </p>
                  <p className="mt-0.5 text-[11.5px] leading-relaxed tracking-normal text-[#9FB0CE] sm:mt-1 sm:text-[12px]">
                    নতুন অধ্যায় ও সংস্করণ সবার আগে
                  </p>
                </div>

                <div className="px-3 py-2.5 sm:px-3.5 sm:py-4">
                  <p className="text-[13px] font-semibold tracking-normal text-white sm:text-[13.5px]">
                    ২-মিনিটের চিট শিট
                  </p>
                  <p className="mt-0.5 text-[11.5px] leading-relaxed tracking-normal text-[#9FB0CE] sm:mt-1 sm:text-[12px]">
                    পিন পোস্টে রেডি পকেট গাইড
                  </p>
                </div>

                <div className="px-3 py-2.5 sm:px-3.5 sm:py-4">
                  <p className="text-[13px] font-semibold tracking-normal text-white sm:text-[13.5px]">
                    নিয়মিত MIND BRIEF
                  </p>
                  <p className="mt-0.5 text-[11.5px] leading-relaxed tracking-normal text-[#9FB0CE] sm:mt-1 sm:text-[12px]">
                    সাপ্তাহিক রিয়েল-লাইফ লেসন
                  </p>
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
            <div className="relative z-10 rounded-b-[19px] bg-[#050A15]/80 px-4 py-4 sm:rounded-b-[25px] sm:px-8 sm:py-6">
              <div className="flex flex-col items-center">
                <div className="group relative w-full sm:w-auto">
                  <div className="pointer-events-none absolute -inset-0.5 rounded-xl bg-gradient-to-r from-[#0077CC] via-[#00A8E8] to-[#00D8FF] opacity-55 blur-lg transition-all duration-300 group-hover:opacity-90 group-hover:blur-xl" />
                  <a
                    href={telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleTelegramClick}
                    className="relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl border border-[#BAE6FD]/55 bg-gradient-to-r from-[#0077CC] via-[#009EE0] to-[#00C8FF] px-6 py-3 text-[14px] font-bold leading-none tracking-[0.015em] text-white shadow-[0_8px_24px_rgba(0,180,255,0.42),inset_0_1px_0_rgba(255,255,255,0.5)] transition-all duration-300 hover:brightness-110 active:scale-[0.98] sm:min-w-[300px] sm:gap-2.5 sm:px-8 sm:py-3.5 sm:text-[15px]"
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

      {/* মোবাইল সম্পূর্ণ ফ্রোজেন বটম প্রগ্রেস বার (স্ক্রিনের দুই পাশ থেকে সুন্দর গ্যাপ ও পরিচ্ছন্ন সাইজ) */}
      <div className="fixed inset-x-4 bottom-3 z-40 sm:hidden">
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.14] bg-[#080D18]/95 px-3.5 py-2.5 shadow-[0_14px_36px_rgba(0,0,0,0.85),0_0_22px_rgba(0,110,255,0.2),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-2xl">
          <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#00F0FF]/50 to-transparent" />

          {/* ওপরের লাইন */}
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

          {/* প্রগ্রেস বার */}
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

          {/* ৩টি সম্পূর্ণ ধাপ */}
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
