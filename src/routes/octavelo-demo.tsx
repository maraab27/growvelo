import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCircle2,
  Download,
  FileText,
  MessageCircle,
  Send,
  ShieldCheck,
  Sparkles,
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

  const step2Ref = useRef<HTMLDivElement>(null);

  // প্রগ্রেস পার্সেন্টেজ ক্যালকুলেশন (৩৩% -> ৬৭% -> ১০০%)
  const completedSteps = 1 + (step1Done ? 1 : 0) + (step2Done ? 1 : 0);
  const progressPercent =
    completedSteps === 1 ? 33 : completedSteps === 2 ? 67 : 100;
  const progressBn =
    completedSteps === 1 ? "৩৩%" : completedSteps === 2 ? "৬৭%" : "১০০%";

  const handleDownloadClick = () => {
    setStep1Done(true);
    setShowToast(true);
    setFocusStep2(true);

    setTimeout(() => {
      step2Ref.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 800);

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
    <div className="relative min-h-screen overflow-x-hidden bg-[#050609] text-white antialiased selection:bg-[#0052FF]/35 selection:text-white">
      {/* একদম হালকা ও সূক্ষ্ম হিরো ব্যাকগ্রাউন্ড গ্লো (কোনো শার্প রিং বা ভারী গ্রাফিক্স ছাড়া) */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[560px] overflow-hidden">
        <div
          className="absolute -top-36 left-1/2 h-[440px] w-[880px] -translate-x-1/2 rounded-full opacity-45 blur-[115px]"
          style={{
            background:
              "radial-gradient(ellipse at 50% 35%, rgba(0, 120, 255, 0.32) 0%, rgba(0, 82, 255, 0.16) 42%, rgba(5, 6, 9, 0) 75%)",
          }}
        />
        {/* অতি হালকা ইক্লিপস আভাস (খুবই কম অপাসিটি) */}
        <div className="absolute top-[72px] left-1/2 h-[480px] w-[480px] -translate-x-1/2 rounded-full border-t border-[#7DD3FC]/[0.09] bg-[radial-gradient(circle_at_50%_10%,rgba(56,189,248,0.08)_0%,rgba(0,82,255,0.04)_35%,transparent_65%)] blur-[1px] sm:h-[580px] sm:w-[580px]" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#050609] via-[#050609]/80 to-transparent" />
      </div>

      {/* নিচের অংশের অতি সূক্ষ্ম অ্যাম্বিয়েন্ট আলো */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[340px] overflow-hidden">
        <div
          className="absolute -bottom-36 left-1/2 h-[320px] w-[720px] -translate-x-1/2 rounded-full opacity-35 blur-[110px]"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(0, 82, 255, 0.2) 0%, rgba(0, 240, 255, 0.06) 48%, rgba(5, 6, 9, 0) 75%)",
          }}
        />
      </div>

      {/* মিনিমাল ফ্লোটিং টোস্ট */}
      {showToast && (
        <div className="fixed bottom-5 left-1/2 z-50 w-[92%] max-w-md -translate-x-1/2">
          <div className="flex items-start gap-3 rounded-2xl border border-[#00F0FF]/25 bg-[#0A0D16]/95 px-4 py-3.5 shadow-[0_10px_30px_rgba(0,0,0,0.45)] backdrop-blur-xl">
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
      <header className="relative z-10 border-b border-white/[0.06] bg-[#050609]/65 backdrop-blur-xl">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3.5 sm:px-6">
          <img
            src={logoUrl}
            alt="Octavelo"
            className="h-7 w-auto object-contain sm:h-8"
          />

          <a
            href={whatsappSupportUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-[#38BDF8]/35 bg-gradient-to-b from-[#1D6BFF] to-[#0047E0] px-3.5 py-2 text-[12.5px] font-semibold tracking-normal text-white shadow-[0_0_18px_rgba(0,82,255,0.35),inset_0_1px_0_rgba(255,255,255,0.3)] transition-all hover:brightness-110 active:scale-[0.98] sm:px-4 sm:text-[13px]"
          >
            <MessageCircle className="h-3.5 w-3.5 text-white" />
            <span>সহায়তা প্রয়োজন?</span>
          </a>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-3xl px-4 pb-20 pt-10 sm:px-6 sm:pt-12">
        {/* ২. হিরো সেকশন */}
        <section className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#00F0FF]/20 bg-white/[0.03] px-3.5 py-1.5 backdrop-blur-md">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00F0FF] opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#00F0FF]" />
            </span>
            <span className="text-[10.5px] font-semibold tracking-[0.14em] text-[#BAE6FD] uppercase">
              PAYMENT VERIFIED • ACCESS UNLOCKED
            </span>
          </div>

          <h1 className="mt-4 bg-gradient-to-b from-white via-white to-[#B8C4DC] bg-clip-text text-[26px] font-semibold leading-[1.35] tracking-normal text-transparent sm:text-[38px] sm:leading-[1.25]">
            অভিনন্দন! আপনার নতুন যাত্রা শুরু হলো
          </h1>

          <p className="mx-auto mt-3.5 max-w-xl text-[14px] font-normal leading-[1.85] tracking-normal text-[#9DA5B9] sm:text-[15px]">
            আপনার পেমেন্ট সফলভাবে সম্পন্ন হয়েছে। বেশিরভাগ মানুষ তর্কে গলার জোর আর রাগ দিয়ে পরিস্থিতি নষ্ট করে, কিন্তু আপনি বেছে নিয়েছেন শান্ত মাথা আর সাইকোলজির পথ। নিজের ব্যক্তিত্ব ও যোগাযোগের দক্ষতায় এই বিনিয়োগের জন্য আপনাকে আন্তরিক অভিনন্দন। আপনার পূর্ণাঙ্গ এক্সেস নিচে আনলক করে দেওয়া হয়েছে।
          </p>
        </section>

        {/* ৩. প্রগ্রেস বার কার্ড (হালকা, ক্রিস্প স্ট্যান্ডার্ড স্টাইল) */}
        <section className="mt-8 sm:mt-9">
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0A0C12]/80 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl sm:p-5">
            <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#00F0FF]/40 to-transparent" />

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex-1">
                <div className="flex items-center justify-between text-[12.5px] font-medium tracking-normal">
                  <span className="text-[#CBD5E1]">
                    অ্যাক্সেস সেটআপ প্রগ্রেস
                  </span>
                  <span className="font-semibold text-[#7DD3FC]">
                    {progressBn} সম্পন্ন
                  </span>
                </div>

                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-white/[0.06] p-[1px]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#0052FF] via-[#0EA5E9] to-[#00F0FF] shadow-[0_0_14px_rgba(0,240,255,0.55)] transition-all duration-700 ease-out"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>

                <div className="mt-3.5 grid grid-cols-3 gap-2">
                  <div className="flex items-center gap-1.5 text-[11.5px] font-medium tracking-normal text-[#38BDF8] sm:text-[12.5px]">
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#00F0FF]/15 text-[#00F0FF]">
                      <Check className="h-2.5 w-2.5" />
                    </span>
                    <span className="truncate">পেমেন্ট সম্পন্ন</span>
                  </div>

                  <div
                    className={`flex items-center gap-1.5 text-[11.5px] font-medium tracking-normal transition-colors sm:text-[12.5px] ${
                      step1Done ? "text-[#38BDF8]" : "text-white"
                    }`}
                  >
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold ${
                        step1Done
                          ? "bg-[#00F0FF]/15 text-[#00F0FF]"
                          : "bg-[#0052FF]/35 text-[#7DD3FC] ring-1 ring-[#00F0FF]/30"
                      }`}
                    >
                      {step1Done ? <Check className="h-2.5 w-2.5" /> : "১"}
                    </span>
                    <span className="truncate">ই-বুক সংগ্রহ</span>
                  </div>

                  <div
                    className={`flex items-center gap-1.5 text-[11.5px] font-medium tracking-normal transition-colors sm:text-[12.5px] ${
                      step2Done
                        ? "text-[#38BDF8]"
                        : step1Done
                          ? "text-[#00F0FF]"
                          : "text-zinc-500"
                    }`}
                  >
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold ${
                        step2Done
                          ? "bg-[#00F0FF]/15 text-[#00F0FF]"
                          : step1Done
                            ? "bg-[#00F0FF]/20 text-[#00F0FF]"
                            : "bg-white/[0.06] text-zinc-500"
                      }`}
                    >
                      {step2Done ? <Check className="h-2.5 w-2.5" /> : "২"}
                    </span>
                    <span className="truncate">বোনাস আনলক</span>
                  </div>
                </div>
              </div>

              {/* সার্কুলার কমপ্লিশন রিং */}
              <div className="hidden shrink-0 sm:flex sm:items-center sm:border-l sm:border-white/[0.07] sm:pl-5">
                <div className="relative flex h-14 w-14 items-center justify-center">
                  <svg className="h-14 w-14 -rotate-90" viewBox="0 0 64 64">
                    <circle
                      cx="32"
                      cy="32"
                      r="27"
                      fill="none"
                      stroke="rgba(255,255,255,0.07)"
                      strokeWidth="4"
                    />
                    <circle
                      cx="32"
                      cy="32"
                      r="27"
                      fill="none"
                      stroke="url(#octavelo-ring-grad)"
                      strokeWidth="4"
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
                  <div className="absolute flex flex-col items-center leading-none">
                    <span className="text-[12px] font-semibold text-white">
                      {progressBn}
                    </span>
                    <span className="mt-0.5 text-[7.5px] font-medium tracking-wider text-zinc-400 uppercase">
                      DONE
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ৪. ধাপ ০১ ও ধাপ ০২ — ওপরে-নিচে, পাশে বড় ও লম্বায় ছোট (হালকা বর্ডার-ফোকাসড কার্ড) */}
        <div className="mt-6 space-y-5">
          {/* কার্ড ০১: ই-বুক ডাউনলোড (হরিজন্টাল কম্প্যাক্ট কার্ড) */}
          <section className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0A0C12]/80 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl transition-colors duration-300 hover:border-white/[0.15] sm:p-6">
            <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/35 to-transparent" />

            <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center sm:gap-7">
              {/* বাম পাশে বইয়ের কভার (কম্প্যাক্ট হাইট, কোনো ভারী শ্যাডো ছাড়া) */}
              <div className="relative shrink-0">
                <div className="pointer-events-none absolute inset-2 rounded-xl bg-[#0052FF]/15 blur-xl" />
                <img
                  src={coverUrl}
                  alt="তর্কে জেতার মনস্তাত্ত্বিক মাস্টারক্লাস ই-বুক কভার"
                  className="relative h-44 w-auto rounded-xl border border-white/[0.08] object-contain sm:h-48"
                />
              </div>

              {/* ডান পাশে কন্টেন্ট ও ডাউনলোড বাটন */}
              <div className="flex-1 text-center sm:text-left">
                <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 text-[11.5px] font-medium tracking-normal text-[#7DD3FC]">
                    <BookOpen className="h-3.5 w-3.5 text-[#38BDF8]" />
                    ধাপ ০১ • আপনার ডিজিটাল ই-বুক
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.07] bg-white/[0.02] px-2.5 py-1 text-[11px] font-medium tracking-normal text-zinc-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#00F0FF]" />
                    PDF • আজীবন এক্সেস
                  </span>
                </div>

                <h2 className="mt-3 text-[19px] font-semibold leading-[1.4] tracking-normal text-white sm:text-[21px]">
                  আপনার ডিজিটাল কপিটি সংগ্রহ করুন
                </h2>

                <p className="mt-2 text-[13.5px] font-normal leading-[1.75] tracking-normal text-[#9DA5B9] sm:text-[14px]">
                  ডাউনলোড করে আপনার ফোন বা কম্পিউটারে সেভ করে রাখুন। যেকোনো সময় ইন্টারনেট ছাড়াই খুব সহজে পড়তে পারবেন।
                </p>

                <div className="mt-4">
                  <a
                    href={pdfDownloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleDownloadClick}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#38BDF8]/40 bg-gradient-to-b from-[#1A75FF] via-[#0057FF] to-[#0044D6] px-5 py-3 text-[14px] font-semibold tracking-normal text-white shadow-[0_0_24px_rgba(0,102,255,0.35),inset_0_1px_1px_rgba(255,255,255,0.35)] transition-all hover:brightness-110 active:scale-[0.98] sm:w-auto sm:min-w-[260px]"
                  >
                    {step1Done ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : (
                      <Download className="h-4 w-4" />
                    )}
                    <span>
                      {step1Done
                        ? "ই-বুকটি আবার ওপেন করুন (PDF)"
                        : "ই-বুকটি ডাউনলোড করুন (PDF)"}
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* কার্ড ০২: প্রাইভেট টেলিগ্রাম কমিউনিটি (ওয়াইড ও কম্প্যাক্ট, হালকা ফিচার্ড গ্লাস) */}
          <section
            ref={step2Ref}
            className={`relative overflow-hidden rounded-2xl border p-5 backdrop-blur-xl transition-all duration-500 sm:p-6 ${
              focusStep2
                ? "border-[#00F0FF]/55 bg-[#0A0F1A]/90 shadow-[0_0_32px_rgba(0,140,255,0.2),inset_0_1px_0_rgba(255,255,255,0.14)]"
                : "border-[#0088FF]/25 bg-[#0A0D16]/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] hover:border-[#00F0FF]/35"
            }`}
            style={{
              backgroundImage:
                "radial-gradient(90% 55% at 50% 0%, rgba(0, 102, 255, 0.14) 0%, rgba(10, 12, 18, 0) 75%)",
            }}
          >
            <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#7DD3FC]/55 to-transparent" />

            {/* টপ রো: ব্যাজ ও মেম্বার কাউন্ট পাশাপাশি */}
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00F0FF]/20 bg-[#0052FF]/15 px-3 py-1 text-[11.5px] font-medium tracking-normal text-[#BAE6FD]">
                  <Send className="h-3 w-3 text-[#38BDF8]" />
                  ধাপ ০২ • এক্সক্লুসিভ বোনাস
                </span>
                <span className="rounded-full border border-[#00F0FF]/25 bg-[#00F0FF]/10 px-2.5 py-1 text-[11px] font-medium tracking-normal text-[#7DD3FC]">
                  গুরুত্বপূর্ণ • বাদ দেবেন না
                </span>
              </div>

              {/* কম্প্যাক্ট মেম্বার অ্যাভাটার পিল */}
              <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] py-1 pl-1.5 pr-3">
                <div className="flex -space-x-1.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#0A0D16] bg-gradient-to-br from-[#0052FF] to-[#00C8FF] text-[9px] font-semibold text-white">
                    আ
                  </span>
                  <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#0A0D16] bg-gradient-to-br from-[#0284C7] to-[#38BDF8] text-[9px] font-semibold text-white">
                    রা
                  </span>
                  <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#0A0D16] bg-gradient-to-br from-[#2563EB] to-[#60A5FA] text-[9px] font-semibold text-white">
                    সা
                  </span>
                </div>
                <span className="flex items-center gap-1.5 text-[11.5px] font-medium tracking-normal text-zinc-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00F0FF]" />
                  ২৫০+ পাঠক যুক্ত আছেন
                </span>
              </div>
            </div>

            {/* টাইটেল ও সংক্ষিপ্ত বর্ণনা */}
            <div className="mt-3.5">
              <h2 className="text-[19px] font-semibold leading-[1.4] tracking-normal text-white sm:text-[21px]">
                আমাদের প্রাইভেট টেলিগ্রাম কমিউনিটিতে যুক্ত হোন
              </h2>
              <p className="mt-1.5 text-[13.5px] font-normal leading-[1.75] tracking-normal text-[#9DA5B9] sm:text-[14px]">
                বইটি পড়া শুরু করার আগেই আমাদের প্রাইভেট কমিউনিটিতে যুক্ত হয়ে নিন। এটি আপনার প্যাকেজেরই গুরুত্বপূর্ণ অংশ—এখানে যা যা পাচ্ছেন:
              </p>
            </div>

            {/* ৩টি বেনিফিট পাশাপাশি ৩-কলামে (যাতে কার্ডটি লম্বায় ছোট ও চওড়ায় ব্যালেন্সড থাকে) */}
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-[#00F0FF]/20 bg-[#0052FF]/15 text-[#00F0FF]">
                    <Sparkles className="h-3.5 w-3.5" />
                  </span>
                  <h3 className="text-[13px] font-semibold leading-snug tracking-normal text-white">
                    পরবর্তী সব আপডেট
                  </h3>
                </div>
                <p className="mt-2 text-[12.5px] leading-[1.7] tracking-normal text-[#A8B2C8]">
                  ভবিষ্যতে নতুন অধ্যায় বা পরিবর্ধিত সংস্করণ এলে এখানেই সবার আগে একদম ফ্রিতে দেওয়া হবে।
                </p>
              </div>

              <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-[#00F0FF]/20 bg-[#0052FF]/15 text-[#00F0FF]">
                    <FileText className="h-3.5 w-3.5" />
                  </span>
                  <h3 className="text-[13px] font-semibold leading-snug tracking-normal text-white">
                    ২-মিনিটের চিট শিট
                  </h3>
                </div>
                <p className="mt-2 text-[12.5px] leading-[1.7] tracking-normal text-[#A8B2C8]">
                  পুরো বইয়ের সারসংক্ষেপ গ্রুপের পিন পোস্টে দেওয়া আছে, যা জরুরি আলোচনার আগে কাজে লাগবে।
                </p>
              </div>

              <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-[#00F0FF]/20 bg-[#0052FF]/15 text-[#00F0FF]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                  </span>
                  <h3 className="text-[13px] font-semibold leading-snug tracking-normal text-white">
                    নিয়মিত MIND BRIEF
                  </h3>
                </div>
                <p className="mt-2 text-[12.5px] leading-[1.7] tracking-normal text-[#A8B2C8]">
                  প্রতি সপ্তাহে বাস্তব জীবনের নতুন সাইকোলজিক্যাল কৌশল ও কেস-স্টাডি এখানে শেয়ার করা হবে।
                </p>
              </div>
            </div>

            {/* বটম অ্যাকশন রো: বাটন + লস অ্যাভার্সন নোট */}
            <div className="mt-5 flex flex-col items-center gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
              <a
                href={telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleTelegramClick}
                className="flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-[14px] font-semibold tracking-normal text-[#050814] shadow-[0_0_24px_rgba(0,220,255,0.28)] transition-all hover:bg-[#EBF8FF] active:scale-[0.98] sm:w-auto sm:min-w-[290px]"
              >
                {step2Done ? (
                  <CheckCircle2 className="h-4 w-4 text-[#0052FF]" />
                ) : (
                  <Send className="h-4 w-4 text-[#0052FF]" />
                )}
                <span>প্রাইভেট টেলিগ্রাম কমিউনিটিতে যুক্ত হোন</span>
                <ArrowUpRight className="h-4 w-4 text-[#0052FF]" />
              </a>

              <p className="text-center text-[12px] leading-relaxed tracking-normal text-zinc-400 sm:text-left">
                এই পেজটি বন্ধ করে দিলে পরবর্তীতে এক্সক্লুসিভ লিংকটি খুঁজে পেতে অসুবিধা হতে পারে, তাই এখনই যুক্ত হয়ে নিন।
              </p>
            </div>
          </section>
        </div>

        {/* ৫. লেখকের ব্যক্তিগত বার্তা (হালকা বর্ডার-ফোকাসড কার্ড) */}
        <section className="mt-6">
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0A0C12]/80 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl sm:p-6">
            <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#00F0FF]/25 to-transparent" />

            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6">
              {/* লেখকের প্রোফাইল */}
              <div className="flex shrink-0 items-center gap-3.5 sm:w-36 sm:flex-col sm:items-center sm:text-center">
                {authorPhotoUrl ? (
                  <img
                    src={authorPhotoUrl}
                    alt="আব্দুল্লাহ মারাব"
                    className="h-14 w-14 rounded-2xl border border-white/[0.12] object-cover sm:h-16 sm:w-16"
                  />
                ) : (
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#38BDF8]/25 bg-gradient-to-br from-[#0052FF]/25 to-[#00F0FF]/10 text-base font-semibold text-white sm:h-16 sm:w-16">
                    AM
                  </div>
                )}

                <div>
                  <p className="text-[14px] font-semibold tracking-normal text-white">
                    আব্দুল্লাহ মারাব
                  </p>
                  <p className="text-[11.5px] tracking-normal text-zinc-400">
                    লেখক ও প্রতিষ্ঠাতা, Octavelo
                  </p>
                </div>
              </div>

              {/* বার্তা */}
              <div className="flex-1 sm:border-l sm:border-white/[0.07] sm:pl-6">
                <span className="inline-block text-[12px] font-medium tracking-normal text-[#38BDF8]">
                  লেখকের পক্ষ থেকে ছোট্ট একটি কথা
                </span>

                <blockquote className="mt-2 text-[14px] font-normal leading-[1.8] tracking-normal text-zinc-200 sm:text-[14.5px]">
                  “মানুষ তর্কে যুক্তির অভাবে নয়, বরং প্রতিপক্ষের মনস্তত্ত্ব না বোঝার কারণে হারে। আমার অনুরোধ থাকবে, বইটি শুধু পড়ে রেখে দেবেন না। প্রথম অধ্যায়টি পড়ার পর থেকেই একটি করে কৌশল বাস্তব জীবনে প্রয়োগ করে দেখুন। আপনার অভিজ্ঞতা কিংবা যেকোনো প্রশ্ন আমাদের টেলিগ্রাম কমিউনিটিতে জানাতে ভুলবেন না। আপনার শান্ত ও প্রভাবশালী পথচলার জন্য শুভকামনা।”
                </blockquote>
              </div>
            </div>
          </div>
        </section>

        {/* ৬. কুইক স্টার্ট গাইড (হালকা ও মিনিমাল ৩-কার্ড রো) */}
        <section className="mt-10">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00F0FF]/20 bg-[#0052FF]/10 px-3 py-1 text-[10.5px] font-semibold tracking-[0.14em] text-[#7DD3FC] uppercase">
              QUICK START GUIDE
            </span>
            <h3 className="mt-2.5 text-[19px] font-semibold leading-[1.4] tracking-normal text-white sm:text-[22px]">
              সর্বোচ্চ ফলাফল পেতে যেভাবে শুরু করবেন
            </h3>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/[0.08] bg-[#0A0C12]/80 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors hover:border-white/[0.15]">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#00F0FF]/20 bg-[#0052FF]/15 text-[12px] font-semibold text-[#7DD3FC]">
                ০১
              </span>
              <h4 className="mt-3 text-[14.5px] font-semibold leading-[1.45] tracking-normal text-white">
                আজ রাতে শুরু করুন
              </h4>
              <p className="mt-1.5 text-[13px] leading-[1.7] tracking-normal text-zinc-400">
                মাত্র ১৫ মিনিট সময় নিয়ে ১ম অধ্যায়টি মনোযোগ দিয়ে পড়ে শেষ করুন।
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#0A0C12]/80 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors hover:border-white/[0.15]">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#00F0FF]/20 bg-[#0052FF]/15 text-[12px] font-semibold text-[#7DD3FC]">
                ০২
              </span>
              <h4 className="mt-3 text-[14.5px] font-semibold leading-[1.45] tracking-normal text-white">
                কাল বাস্তবে প্রয়োগ করুন
              </h4>
              <p className="mt-1.5 text-[13px] leading-[1.7] tracking-normal text-zinc-400">
                কাজের বা ব্যক্তিগত আলোচনায় ‘৩-সেকেন্ড নীরবতা’ রুলটি অন্তত একবার প্রয়োগ করে দেখুন।
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#0A0C12]/80 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors hover:border-white/[0.15]">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#00F0FF]/20 bg-[#0052FF]/15 text-[12px] font-semibold text-[#7DD3FC]">
                ০৩
              </span>
              <h4 className="mt-3 text-[14.5px] font-semibold leading-[1.45] tracking-normal text-white">
                গ্রুপে অভিজ্ঞতা শেয়ার করুন
              </h4>
              <p className="mt-1.5 text-[13px] leading-[1.7] tracking-normal text-zinc-400">
                ফলাফল কিংবা যেকোনো প্রশ্ন আমাদের প্রাইভেট টেলিগ্রাম কমিউনিটিতে জানান।
              </p>
            </div>
          </div>
        </section>

        {/* ফুটার */}
        <footer className="mt-12 border-t border-white/[0.06] pt-6 text-center">
          <p className="text-[12px] tracking-normal text-zinc-500">
            © {new Date().getFullYear()} Octavelo • VIP Onboarding Preview
          </p>
        </footer>
      </main>
    </div>
  );
}
