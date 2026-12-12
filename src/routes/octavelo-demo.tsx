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

  // TODO: ফাইনাল করার সময় আসল হোয়াটসঅ্যাপ নম্বর ও লেখকের ছবির লিংক বসাবেন
  const whatsappSupportUrl =
    "https://wa.me/8801XXXXXXXXX?text=%E0%A6%86%E0%A6%B8%E0%A6%B8%E0%A6%BE%E0%A6%B2%E0%A6%BE%E0%A6%AE%E0%A7%81%20%E0%A6%86%E0%A6%B2%E0%A6%BE%E0%A6%87%E0%A6%95%E0%A7%81%E0%A6%AE%2C%20Octavelo%20%E0%A6%87-%E0%A6%AC%E0%A7%81%E0%A6%95%20%E0%A6%B8%E0%A6%82%E0%A6%97%E0%A7%8D%E0%A6%B0%E0%A6%B9%20%E0%A6%A8%E0%A6%BF%E0%A7%9F%E0%A7%87%20%E0%A6%B8%E0%A6%B9%E0%A6%BE%E0%A7%9F%E0%A6%A4%E0%A6%BE%20%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A7%9F%E0%A7%8B%E0%A6%9C%E0%A6%A8%E0%A5%A4";
  const authorPhotoUrl = "";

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
      {/* রিচ অ্যাম্বিয়েন্ট ব্লু-সায়ান ব্যাকগ্রাউন্ড গ্লো */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[760px] overflow-hidden">
        <div
          className="absolute -top-28 left-1/2 h-[560px] w-[1140px] -translate-x-1/2 rounded-full blur-[110px]"
          style={{
            background:
              "radial-gradient(ellipse at 50% 32%, rgba(0, 148, 255, 0.42) 0%, rgba(0, 82, 255, 0.28) 38%, rgba(0, 38, 130, 0.14) 62%, rgba(5, 6, 10, 0) 80%)",
          }}
        />
        <div
          className="absolute top-[70px] left-1/2 h-[440px] w-[620px] -translate-x-1/2 rounded-full blur-[70px]"
          style={{
            background:
              "radial-gradient(circle at 50% 28%, rgba(56, 189, 248, 0.28) 0%, rgba(0, 95, 255, 0.2) 38%, rgba(5, 6, 10, 0) 72%)",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#05060A] via-[#05060A]/80 to-transparent" />
      </div>

      {/* নিচের সেকশনের সফট কালার অ্যাটমোস্ফিয়ার */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[420px] overflow-hidden">
        <div
          className="absolute -bottom-36 left-1/2 h-[380px] w-[840px] -translate-x-1/2 rounded-full blur-[120px]"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(0, 82, 255, 0.22) 0%, rgba(0, 210, 255, 0.09) 46%, rgba(5, 6, 10, 0) 76%)",
          }}
        />
      </div>

      {/* মিনিমাল গ্লসি ফ্লোটিং টোস্ট (মোবাইল বটম ডকের ঠিক ওপরে ভাসবে) */}
      {showToast && (
        <div className="fixed bottom-28 left-1/2 z-50 w-[92%] max-w-md -translate-x-1/2 sm:bottom-6">
          <div className="flex items-start gap-3 rounded-2xl border border-[#00F0FF]/30 bg-[#0A1020]/95 px-4 py-3.5 shadow-[0_14px_38px_rgba(0,0,0,0.65),0_0_26px_rgba(0,130,255,0.3)] backdrop-blur-2xl">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#00F0FF]/15 text-[#00F0FF]">
              <Check className="h-3.5 w-3.5" />
            </span>
            <p className="text-[13px] font-medium leading-relaxed tracking-normal text-zinc-100">
              ই-বুক ওপেন হচ্ছে! এবার আপনার ফ্রি আপডেট ও ২-মিনিটের চিট শিট নিতে নিচের কমিউনিটিতে যুক্ত হয়ে নিন।
            </p>
          </div>
        </div>
      )}

      {/* ১. টপ নেভিগেশন বার */}
      <header className="relative z-20 border-b border-white/[0.07] bg-[#05060A]/60 backdrop-blur-xl">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3.5 sm:px-6">
          {/* পুরো ইমেজটাই গোল (ফুল সার্কুলার ক্রপ + রিম হাইলাইট) */}
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-white/25 shadow-[0_0_20px_rgba(56,189,248,0.28),0_0_0_1px_rgba(56,189,248,0.2)] sm:h-11 sm:w-11">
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
            className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-xl border border-white/[0.12] bg-[#0B0F18]/80 px-3.5 py-2 text-[12.5px] font-medium tracking-wide text-zinc-100 shadow-[0_4px_20px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl transition-all duration-300 hover:border-[#25D366]/45 hover:bg-[#0D1615]/90 hover:text-white hover:shadow-[0_0_22px_rgba(37,211,102,0.18),inset_0_1px_0_rgba(255,255,255,0.16)] active:scale-[0.98] sm:px-4 sm:text-[13px]"
          >
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#25D366] shadow-[0_0_10px_#25D366]" />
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

      {/* মেইন কন্টেন্ট (মোবাইলে সম্পূর্ণ ফ্রোজেন বটম প্রগ্রেস বারের জন্য pb-36) */}
      <main className="relative z-10 mx-auto max-w-3xl px-4 pb-36 pt-14 sm:px-6 sm:pb-24 sm:pt-20">
        {/* ২. হিরো সেকশন */}
        <section className="mx-auto max-w-2xl text-center">
          {/* গ্লসি সবুজ ভেরিফাইড প্লেট (অতি সামান্য কার্ভ: rounded-[4px]) */}
          <div className="relative inline-flex items-center gap-2 overflow-hidden rounded-[4px] border border-emerald-400/45 bg-gradient-to-b from-emerald-500/30 via-emerald-500/20 to-emerald-700/25 px-3.5 py-1.5 shadow-[0_0_26px_rgba(16,185,129,0.28),inset_0_1px_1px_rgba(167,243,208,0.4)] backdrop-blur-xl">
            <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-200/75 to-transparent" />
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-80" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_8px_rgba(110,231,183,0.95)]" />
            </span>
            <span className="relative text-[10.5px] font-bold tracking-[0.14em] text-emerald-100 uppercase sm:text-[11px]">
              PAYMENT VERIFIED • ACCESS UNLOCKED
            </span>
          </div>

          {/* বোল্ড ও লিডিং ইংলিশ মেইন হেডলাইন */}
          <h1
            className="mt-6 bg-gradient-to-b from-white via-white to-[#DCE6F5] bg-clip-text text-[34px] font-extrabold leading-[1.12] tracking-[-0.035em] text-transparent drop-shadow-[0_8px_32px_rgba(0,120,255,0.3)] sm:text-[52px] md:text-[56px]"
            style={{
              fontFamily:
                "'Inter', 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
            }}
          >
            You Made a Rare Choice
          </h1>

          <p className="mx-auto mt-5 max-w-[600px] text-[14.5px] font-normal leading-[1.9] tracking-normal text-[#B3BDD4] sm:text-[15.5px]">
            পৃথিবীর ৯৯% মানুষ সারাজীবন শুধু আবেগ আর গলার জোরে তর্ক করে, আর দিনশেষে সম্পর্ক ও মানসিক শান্তি দুটোই হারায়। জীবনের সবচেয়ে গুরুত্বপূর্ণ কাজ হলো নিজেকে গড়ে তোলা, অথচ খুব কম মানুষই সেটার পেছনে সত্যিকারের গুরুত্ব দেয়। আজ নিজের ব্যক্তিত্ব গঠনে আপনি যে ছোট্ট বিনিয়োগটি করলেন, সেটিই আপনাকে চারপাশের সবার চেয়ে কয়েক ধাপ এগিয়ে রাখবে। আজকের এই সিদ্ধান্তের প্রভাব আপনি আগামী বহু বছর অনুভব করবেন, আর ভবিষ্যতের আপনি এর জন্য নিজেকেই ধন্যবাদ দেবেন।
          </p>
        </section>

        {/* ৩. ডেস্কটপ প্রগ্রেস বার (নরমাল ফ্লো — স্ক্রল করলে ওপরে আটকে থাকবে না) */}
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

        {/* ৪. মূল ২-ধাপের অ্যাকশন সেকশন */}
        <div className="mt-10 space-y-8 sm:mt-12">
          {/* ধাপ ০১ কার্ড: ই-বুক ডাউনলোড */}
          <section
            ref={step1Ref}
            className="relative overflow-hidden rounded-3xl border border-white/[0.1] bg-[#0B0F1A]/80 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-xl transition-colors duration-300 hover:border-[#38BDF8]/30 sm:p-8"
          >
            <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/45 to-transparent" />
            <div
              className="pointer-events-none absolute -top-24 -left-20 h-52 w-52 rounded-full blur-3xl"
              style={{ background: "rgba(0, 102, 255, 0.14)" }}
            />

            <div className="relative flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:gap-8">
              {/* বাম পাশে বইয়ের কভার */}
              <div className="relative shrink-0">
                <div className="pointer-events-none absolute -inset-2 rounded-2xl bg-[#0077FF]/20 blur-xl" />
                <img
                  src={coverUrl}
                  alt="তর্কে জেতার সাইকোলজি: দ্য আল্টিমেট মাস্টারক্লাস ই-বুক কভার"
                  className="relative h-48 w-auto rounded-xl border border-white/[0.12] object-contain sm:h-52"
                />
              </div>

              {/* ডান পাশে টেক্সট ও গ্লোয়িং ডাউনলোড বাটন */}
              <div className="w-full flex-1 text-center sm:text-left">
                {/* ফুল-উইডথ স্ট্রিপ (মোবাইল ও পিসি দুটোতেই মাঝখানে অ্যালাইন, কম কার্ভ rounded-[6px]) */}
                <div className="w-full rounded-[6px] border border-[#38BDF8]/30 bg-gradient-to-r from-[#0052FF]/15 via-[#0077FF]/18 to-[#0052FF]/15 px-3.5 py-2 text-center shadow-[inset_0_1px_0_rgba(125,211,252,0.15)]">
                  <span className="block text-[12px] font-medium leading-snug tracking-normal text-[#A5D8FF] sm:text-[12.5px]">
                    আপনার পার্সোনাল কপি - লাইফটাইম ডিজিটাল অ্যাক্সেস
                  </span>
                </div>

                <h2 className="mt-4 text-[20px] font-semibold leading-[1.4] tracking-normal text-white sm:text-[23px]">
                  আপনার ডিজিটাল কপিটি সংগ্রহ করুন
                </h2>

                <p className="mt-2.5 text-[14px] font-normal leading-[1.85] tracking-normal text-[#A8B4CC] sm:text-[14.5px]">
                  ‘তর্কে জেতার সাইকোলজি: দ্য আল্টিমেট মাস্টারক্লাস’ বইটির পূর্ণাঙ্গ সংস্করণ আপনার জন্য প্রস্তুত। নিচের বাটনে ক্লিক করে আপনার কপিটি ডাউনলোড করুন এবং শুরু করুন প্রথম অধ্যায়।
                </p>

                {/* ক্রিস্প বোল্ড গ্লোয়িং ডাউনলোড বাটন (লেখার পেছনে কোনো কালো শ্যাডো ছাড়া) */}
                <div className="mt-6 flex justify-center sm:justify-start">
                  <div className="group relative w-full sm:w-auto">
                    <div className="pointer-events-none absolute -inset-0.5 rounded-xl bg-gradient-to-r from-[#0052FF] via-[#0088FF] to-[#00D4FF] opacity-55 blur-lg transition-all duration-300 group-hover:opacity-85 group-hover:blur-xl" />
                    <a
                      href={pdfDownloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={handleDownloadClick}
                      className="relative flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-xl border border-[#7DD3FC]/55 bg-gradient-to-r from-[#0047FF] via-[#006FFF] to-[#00A8FF] px-7 py-3.5 text-[15.5px] font-bold leading-none tracking-[0.015em] text-white shadow-[0_8px_28px_rgba(0,115,255,0.45),inset_0_1px_0_rgba(255,255,255,0.45)] transition-all duration-300 hover:brightness-110 active:scale-[0.98] sm:min-w-[260px]"
                      style={{
                        fontFamily:
                          "'Hind Siliguri', 'Noto Sans Bengali', 'Inter', system-ui, sans-serif",
                      }}
                    >
                      <span className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent" />
                      {step1Done ? (
                        <CheckCircle2 className="h-[18px] w-[18px] shrink-0 stroke-[2.4]" />
                      ) : (
                        <Download className="h-[18px] w-[18px] shrink-0 stroke-[2.4]" />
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
            </div>
          </section>

          {/* ধাপ ০২ কার্ড: আল্ট্রা-সিম্পল ও গর্জিয়াস VIP স্পটলাইট টেলিগ্রাম কার্ড */}
          <section
            ref={step2Ref}
            className={`relative overflow-hidden rounded-[28px] border px-6 py-9 text-center backdrop-blur-2xl transition-all duration-500 sm:px-10 sm:py-11 ${
              focusStep2
                ? "border-[#00F0FF]/65 bg-[#080F1D]/92 shadow-[0_0_50px_rgba(0,185,255,0.24),inset_0_1px_0_rgba(255,255,255,0.2)]"
                : "border-white/[0.11] bg-[#080C16]/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] hover:border-[#38BDF8]/40"
            }`}
          >
            {/* ওপর থেকে নামা সফট স্পটলাইট ও সূক্ষ্ম কনসেন্ট্রিক আভা */}
            <div
              className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[480px] -translate-x-1/2 rounded-full blur-3xl"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(0, 178, 255, 0.28) 0%, rgba(0, 92, 255, 0.1) 52%, transparent 78%)",
              }}
            />
            <div className="pointer-events-none absolute inset-x-16 top-0 h-px bg-gradient-to-r from-transparent via-[#7DD3FC]/75 to-transparent" />
            <div className="pointer-events-none absolute inset-x-24 bottom-0 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/30 to-transparent" />

            {/* সেন্টার্ড গ্লোয়িং টেলিগ্রাম এম্বলেম */}
            <div className="relative mx-auto flex h-14 w-14 items-center justify-center">
              <div className="pointer-events-none absolute -inset-3 rounded-full bg-[#00B4FF]/25 blur-xl" />
              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-[#7DD3FC]/45 bg-gradient-to-b from-[#1DB5FF] via-[#0094E8] to-[#006ACC] shadow-[0_0_28px_rgba(0,175,255,0.45),inset_0_1px_1px_rgba(255,255,255,0.55)]">
                <Send className="h-6 w-6 -translate-x-0.5 translate-y-0.5 text-white" />
              </div>
            </div>

            {/* পরিচ্ছন্ন শিরোনাম ও সংক্ষিপ্ত ১-লাইনের ইন্ট্রো */}
            <h2 className="relative mx-auto mt-5 max-w-lg text-[21px] font-semibold leading-[1.35] tracking-normal text-white sm:text-[26px]">
              প্রাইভেট টেলিগ্রাম কমিউনিটিতে যুক্ত হোন
            </h2>
            <p className="relative mx-auto mt-2.5 max-w-md text-[14px] font-normal leading-[1.8] tracking-normal text-[#A8B4CC] sm:text-[15px]">
              বইয়ের বাইরের ফ্রি আপডেট, পকেট চিট শিট ও নিয়মিত সাইকোলজি লেসন এখানেই আনলক করা আছে।
            </p>

            {/* ৩টি বেনিফিট — একদম মিনিমাল ও খোলামেলা ৩-কলাম স্ট্রিপ (কোনো ভারী বক্স বা হিজিবিজি ছাড়া) */}
            <div className="relative mx-auto mt-7 grid max-w-2xl grid-cols-1 divide-y divide-white/[0.07] border-y border-white/[0.08] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="px-3 py-4 sm:py-4.5">
                <p className="text-[14px] font-semibold tracking-normal text-white">
                  আজীবন ফ্রি আপডেট
                </p>
                <p className="mt-1 text-[12.5px] leading-relaxed tracking-normal text-[#94A3B8]">
                  নতুন অধ্যায় ও সংস্করণ সবার আগে
                </p>
              </div>

              <div className="px-3 py-4 sm:py-4.5">
                <p className="text-[14px] font-semibold tracking-normal text-white">
                  ২-মিনিটের চিট শিট
                </p>
                <p className="mt-1 text-[12.5px] leading-relaxed tracking-normal text-[#94A3B8]">
                  পিন পোস্টে রেডি পকেট গাইড
                </p>
              </div>

              <div className="px-3 py-4 sm:py-4.5">
                <p className="text-[14px] font-semibold tracking-normal text-white">
                  নিয়মিত MIND BRIEF
                </p>
                <p className="mt-1 text-[12.5px] leading-relaxed tracking-normal text-[#94A3B8]">
                  সাপ্তাহিক রিয়েল-লাইফ লেসন
                </p>
              </div>
            </div>

            {/* সেন্টার্ড গ্লোয়িং টেলিগ্রাম CTA বাটন (কোনো কালো টেক্সট শ্যাডো ছাড়া) */}
            <div className="relative mt-8 flex flex-col items-center">
              <div className="group relative w-full sm:w-auto">
                <div className="pointer-events-none absolute -inset-0.5 rounded-xl bg-gradient-to-r from-[#0077CC] via-[#00A8E8] to-[#00D8FF] opacity-60 blur-lg transition-all duration-300 group-hover:opacity-95 group-hover:blur-xl" />
                <a
                  href={telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleTelegramClick}
                  className="relative flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-xl border border-[#BAE6FD]/55 bg-gradient-to-r from-[#0077CC] via-[#009EE0] to-[#00C8FF] px-8 py-3.5 text-[15.5px] font-bold leading-none tracking-[0.015em] text-white shadow-[0_8px_28px_rgba(0,180,255,0.45),inset_0_1px_0_rgba(255,255,255,0.5)] transition-all duration-300 hover:brightness-110 active:scale-[0.98] sm:min-w-[320px]"
                  style={{
                    fontFamily:
                      "'Hind Siliguri', 'Noto Sans Bengali', 'Inter', system-ui, sans-serif",
                  }}
                >
                  <span className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/75 to-transparent" />
                  {step2Done ? (
                    <CheckCircle2 className="h-[18px] w-[18px] shrink-0 stroke-[2.4]" />
                  ) : (
                    <Send className="h-[17px] w-[17px] shrink-0 stroke-[2.4]" />
                  )}
                  <span>কমিউনিটিতে যুক্ত হোন</span>
                  <ArrowUpRight className="h-[18px] w-[18px] shrink-0 stroke-[2.4]" />
                </a>
              </div>

              <p className="mt-4 max-w-md text-[12px] leading-relaxed tracking-normal text-zinc-400">
                পেজটি বন্ধ করলে এই এক্সক্লুসিভ ইনভাইট লিংকটি হারিয়ে যেতে পারে, তাই এখনই যুক্ত হয়ে নিন।
              </p>
            </div>
          </section>
        </div>

        {/* ৫. লেখকের ব্যক্তিগত বার্তা */}
        <section className="mt-14 sm:mt-16">
          <div className="relative overflow-hidden rounded-3xl border border-white/[0.09] bg-[#0B0E18]/80 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.09)] backdrop-blur-xl sm:p-8">
            <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#00F0FF]/35 to-transparent" />

            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-7">
              <div className="flex shrink-0 items-center gap-4 sm:w-40 sm:flex-col sm:items-center sm:text-center">
                {authorPhotoUrl ? (
                  <img
                    src={authorPhotoUrl}
                    alt="আব্দুল্লাহ মারাব"
                    className="h-14 w-14 rounded-2xl border border-[#38BDF8]/30 object-cover sm:h-16 sm:w-16"
                  />
                ) : (
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#38BDF8]/30 bg-gradient-to-br from-[#0052FF]/35 to-[#00F0FF]/15 text-base font-semibold text-white shadow-[0_0_20px_rgba(0,110,255,0.25)] sm:h-16 sm:w-16">
                    AM
                  </div>
                )}

                <div>
                  <p className="text-[14.5px] font-semibold tracking-normal text-white">
                    আব্দুল্লাহ মারাব
                  </p>
                  <p className="mt-0.5 text-[12px] tracking-normal text-zinc-400">
                    লেখক ও প্রতিষ্ঠাতা, Octavelo
                  </p>
                </div>
              </div>

              <div className="flex-1 sm:border-l sm:border-white/[0.08] sm:pl-7">
                <span className="inline-block text-[12px] font-semibold tracking-normal text-[#38BDF8]">
                  লেখকের পক্ষ থেকে ছোট্ট একটি কথা
                </span>

                <blockquote className="mt-3 text-[14px] font-normal leading-[1.85] tracking-normal text-zinc-200 sm:text-[15px]">
                  “মানুষ তর্কে যুক্তির অভাবে নয়, বরং প্রতিপক্ষের মনস্তত্ত্ব না বোঝার কারণে হারে। আমার অনুরোধ থাকবে, বইটি শুধু পড়ে রেখে দেবেন না। প্রথম অধ্যায়টি পড়ার পর থেকেই একটি করে কৌশল বাস্তব জীবনে প্রয়োগ করে দেখুন। আপনার অভিজ্ঞতা কিংবা যেকোনো প্রশ্ন আমাদের টেলিগ্রাম কমিউনিটিতে জানাতে ভুলবেন না। আপনার শান্ত ও প্রভাবশালী পথচলার জন্য শুভকামনা।”
                </blockquote>
              </div>
            </div>
          </div>
        </section>

        {/* ফুটার */}
        <footer className="mt-16 border-t border-white/[0.07] pt-8 text-center">
          <p className="text-[12px] tracking-normal text-zinc-500">
            © {new Date().getFullYear()} Octavelo • VIP Onboarding Preview
          </p>
        </footer>
      </main>

      {/* মোবাইল সম্পূর্ণ ফ্রোজেন বটম প্রগ্রেস বার (৩টি ধাপসহ সম্পূর্ণ তথ্য) */}
      <div className="fixed inset-x-3 bottom-3 z-40 sm:hidden">
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.14] bg-[#090E1B]/95 px-3.5 py-3 shadow-[0_14px_38px_rgba(0,0,0,0.85),0_0_24px_rgba(0,110,255,0.22),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-2xl">
          <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#00F0FF]/55 to-transparent" />

          {/* ওপরের লাইন: ACCESS SETUP PROGRESS + পার্সেন্টেজ */}
          <div className="flex items-center justify-between gap-2">
            <span
              className="text-[9.5px] font-semibold tracking-[0.14em] text-zinc-300 uppercase"
              style={{
                fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
              }}
            >
              ACCESS SETUP PROGRESS
            </span>
            <span
              className={`text-[10.5px] font-bold tracking-[0.04em] ${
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

          {/* মাঝের লুমিনাস প্রগ্রেস ট্র্যাক */}
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
            <div
              className={`h-full rounded-full transition-all duration-700 ease-out ${
                allDone
                  ? "bg-gradient-to-r from-emerald-500 to-emerald-300 shadow-[0_0_10px_rgba(52,211,153,0.7)]"
                  : "bg-gradient-to-r from-[#0052FF] via-[#0EA5E9] to-[#00F0FF] shadow-[0_0_10px_rgba(0,240,255,0.65)]"
              }`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* নিচের লাইন: ৩টি সম্পূর্ণ ধাপ (ট্যাপ করলেই সরাসরি সেই কার্ডে যাবে) */}
          <div className="mt-2.5 grid grid-cols-3 gap-1.5">
            <div className="flex items-center justify-center gap-1 text-[10.5px] font-medium leading-none tracking-normal text-emerald-400">
              <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                <Check className="h-2.5 w-2.5" />
              </span>
              <span className="truncate">পেমেন্ট সম্পন্ন</span>
            </div>

            <button
              type="button"
              onClick={scrollToStep1}
              className={`flex items-center justify-center gap-1 text-[10.5px] font-medium leading-none tracking-normal transition-colors ${
                step1Done ? "text-emerald-400" : "text-white"
              }`}
            >
              <span
                className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full text-[9px] font-semibold ${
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
              className={`flex items-center justify-center gap-1 text-[10.5px] font-medium leading-none tracking-normal transition-colors ${
                step2Done
                  ? "text-emerald-400"
                  : step1Done
                    ? "text-[#00F0FF]"
                    : "text-zinc-400"
              }`}
            >
              <span
                className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full text-[9px] font-semibold ${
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
