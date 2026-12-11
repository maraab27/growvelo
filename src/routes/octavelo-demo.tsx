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
    <div className="relative min-h-screen overflow-x-hidden bg-[#090E1E] text-[#F8FAFC] antialiased selection:bg-[#38BDF8]/25 selection:text-white">
      {/* অ্যাম্বিয়েন্ট মিডনাইট-ইন্ডিগো লাইটিং (রেফারেন্সের মতো সফট ডেপথ) */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        {/* ওপরের সফট ভায়োলেট-ইন্ডিগো গ্লো */}
        <div className="absolute -top-44 left-1/2 h-[480px] w-[860px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(79,70,229,0.22)_0%,rgba(37,99,235,0.1)_45%,transparent_72%)] blur-2xl" />
        {/* মাঝখানের হালকা ব্লু অ্যাটমোস্ফিয়ার */}
        <div className="absolute top-[36%] left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.08)_0%,rgba(79,70,229,0.06)_50%,transparent_75%)] blur-3xl" />
        {/* নিচের ভলিউমেট্রিক ইন্ডিগো-পার্পল গ্লো (EasyA বটম সেকশন স্টাইল) */}
        <div className="absolute -bottom-36 left-1/2 h-[440px] w-[920px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.22)_0%,rgba(37,99,235,0.1)_48%,transparent_74%)] blur-3xl" />
      </div>

      {/* মিনিমাল ফ্লোটিং গ্লাস টোস্ট */}
      {showToast && (
        <div className="fixed bottom-5 left-1/2 z-50 w-[92%] max-w-md -translate-x-1/2">
          <div className="flex items-start gap-3 rounded-2xl border border-white/[0.12] bg-[#131B33]/95 px-4 py-3.5 shadow-[0_20px_50px_rgba(2,6,23,0.75),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-2xl">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-400">
              <Check className="h-3.5 w-3.5" />
            </span>
            <p className="text-[13px] font-medium leading-relaxed tracking-normal text-[#E2E8F0]">
              ই-বুক ওপেন হচ্ছে! এবার আপনার ফ্রি আপডেট ও ২-মিনিটের চিট শিট নিতে নিচের কমিউনিটিতে যুক্ত হয়ে নিন।
            </p>
          </div>
        </div>
      )}

      {/* ১. টপ নেভিগেশন বার (EasyA ক্লিন স্টাইল) */}
      <header className="relative z-10 border-b border-white/[0.06] bg-[#090E1E]/65 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <img
            src={logoUrl}
            alt="Octavelo"
            className="h-7 w-auto object-contain sm:h-8"
          />

          <a
            href={whatsappSupportUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-3.5 py-2 text-[12.5px] font-semibold tracking-normal text-[#090E1E] shadow-[0_4px_16px_rgba(255,255,255,0.12)] transition-all hover:bg-[#E2E8F0] active:scale-[0.98] sm:px-4 sm:text-[13px]"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#090E1E]" />
            <span>সহায়তা প্রয়োজন?</span>
          </a>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-5xl px-4 pb-24 pt-10 sm:px-6 sm:pt-14">
        {/* ২. হিরো সেকশন (EasyA ক্লিন টাইপোগ্রাফি হায়ারার্কি) */}
        <section className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] px-3.5 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
            <span className="text-[10.5px] font-semibold tracking-[0.14em] text-emerald-300 uppercase">
              PAYMENT VERIFIED • ACCESS UNLOCKED
            </span>
          </div>

          <h1 className="mt-5 text-[28px] font-semibold leading-[1.35] tracking-normal text-white sm:text-[42px] sm:leading-[1.25]">
            অভিনন্দন! আপনার নতুন যাত্রা শুরু হলো
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-[14.5px] font-normal leading-[1.85] tracking-normal text-[#A8B5CF] sm:text-[15.5px]">
            আপনার পেমেন্ট সফলভাবে সম্পন্ন হয়েছে। বেশিরভাগ মানুষ তর্কে গলার জোর আর রাগ দিয়ে পরিস্থিতি নষ্ট করে, কিন্তু আপনি বেছে নিয়েছেন শান্ত মাথা আর সাইকোলজির পথ। নিজের ব্যক্তিত্ব ও যোগাযোগের দক্ষতায় এই বিনিয়োগের জন্য আপনাকে আন্তরিক অভিনন্দন। আপনার পূর্ণাঙ্গ এক্সেস নিচে আনলক করে দেওয়া হয়েছে।
          </p>
        </section>

        {/* ৩. হাই-কোয়ালিটি গ্লাস প্রগ্রেস বার (EasyA Rank + % Ring স্টাইল) */}
        <section className="mx-auto mt-9 max-w-3xl sm:mt-11">
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-b from-[#151D36]/85 to-[#0E1428]/90 p-4 shadow-[0_24px_48px_-14px_rgba(2,6,23,0.7),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-2xl sm:p-5">
            {/* ওপরের সূক্ষ্ম গ্লাস শিন */}
            <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              {/* বাম অংশ: প্রগ্রেস স্ট্যাটাস ও লুমিনাস বার */}
              <div className="flex-1">
                <div className="flex items-center justify-between text-[12.5px] font-medium tracking-normal">
                  <span className="text-[#CBD5E1]">
                    অ্যাক্সেস সেটআপ প্রগ্রেস
                  </span>
                  <span className="font-semibold text-white">
                    {progressBn} সম্পন্ন
                  </span>
                </div>

                {/* স্লিক লুমিনাস ট্র্যাক */}
                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-white/[0.07] p-[1px]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#6366F1] via-[#38BDF8] to-[#34D399] shadow-[0_0_14px_rgba(56,189,248,0.5)] transition-all duration-700 ease-out"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>

                {/* ৩টি ক্লিন ধাপ পিল */}
                <div className="mt-3.5 grid grid-cols-3 gap-2">
                  {/* ধাপ ০ */}
                  <div className="flex items-center gap-1.5 text-[11.5px] font-medium tracking-normal text-emerald-300 sm:text-[12.5px]">
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-400/20 text-emerald-300">
                      <Check className="h-2.5 w-2.5" />
                    </span>
                    <span className="truncate">পেমেন্ট সম্পন্ন</span>
                  </div>

                  {/* ধাপ ১ */}
                  <div
                    className={`flex items-center gap-1.5 text-[11.5px] font-medium tracking-normal transition-colors sm:text-[12.5px] ${
                      step1Done ? "text-emerald-300" : "text-white"
                    }`}
                  >
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold ${
                        step1Done
                          ? "bg-emerald-400/20 text-emerald-300"
                          : "bg-[#38BDF8]/20 text-[#38BDF8]"
                      }`}
                    >
                      {step1Done ? <Check className="h-2.5 w-2.5" /> : "১"}
                    </span>
                    <span className="truncate">ই-বুক সংগ্রহ</span>
                  </div>

                  {/* ধাপ ২ */}
                  <div
                    className={`flex items-center gap-1.5 text-[11.5px] font-medium tracking-normal transition-colors sm:text-[12.5px] ${
                      step2Done
                        ? "text-emerald-300"
                        : step1Done
                          ? "text-[#38BDF8]"
                          : "text-[#7A8AA8]"
                    }`}
                  >
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold ${
                        step2Done
                          ? "bg-emerald-400/20 text-emerald-300"
                          : step1Done
                            ? "bg-[#38BDF8]/20 text-[#38BDF8]"
                            : "bg-white/[0.08] text-[#7A8AA8]"
                      }`}
                    >
                      {step2Done ? <Check className="h-2.5 w-2.5" /> : "২"}
                    </span>
                    <span className="truncate">বোনাস আনলক</span>
                  </div>
                </div>
              </div>

              {/* ডান অংশ: সার্কুলার কমপ্লিশন রিং (রেফারেন্সের 32% COMPLETE ব্যাজ স্টাইল) */}
              <div className="hidden shrink-0 sm:flex sm:items-center sm:pl-4 sm:border-l sm:border-white/[0.07]">
                <div className="relative flex h-16 w-16 items-center justify-center">
                  <svg className="h-16 w-16 -rotate-90" viewBox="0 0 64 64">
                    <circle
                      cx="32"
                      cy="32"
                      r="27"
                      fill="none"
                      stroke="rgba(255,255,255,0.08)"
                      strokeWidth="4"
                    />
                    <circle
                      cx="32"
                      cy="32"
                      r="27"
                      fill="none"
                      stroke="url(#ring-grad)"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeDasharray={169.6}
                      strokeDashoffset={169.6 - (169.6 * progressPercent) / 100}
                      className="transition-all duration-700 ease-out"
                    />
                    <defs>
                      <linearGradient id="ring-grad" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#6366F1" />
                        <stop offset="50%" stopColor="#38BDF8" />
                        <stop offset="100%" stopColor="#34D399" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute flex flex-col items-center leading-none">
                    <span className="text-[13px] font-semibold text-white">
                      {progressBn}
                    </span>
                    <span className="mt-0.5 text-[8px] font-medium tracking-wider text-[#8E9DBB] uppercase">
                      DONE
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ৪. ২-ধাপের প্রিমিয়াম শোকেস কার্ড (Polkadot / Solana ফ্লোটিং এমব্লেম গ্লাস কার্ড স্টাইল) */}
        <section className="mt-14 grid grid-cols-1 items-stretch gap-10 md:grid-cols-2 md:gap-7">
          {/* কার্ড ০১: ই-বুক ডাউনলোড */}
          <div className="group relative flex flex-col rounded-[26px] border border-white/[0.08] bg-gradient-to-b from-[#161F3B]/90 via-[#111830]/95 to-[#0D1326]/95 px-6 pb-7 pt-12 shadow-[0_28px_60px_-16px_rgba(2,6,23,0.75),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-2xl transition-all duration-300 hover:border-white/[0.15] hover:-translate-y-0.5 sm:px-7">
            {/* ফ্লোটিং টপ অ্যাপ আইকন (Polkadot রেফারেন্স স্টাইল) */}
            <div className="absolute -top-7 left-1/2 -translate-x-1/2">
              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#3B82F6] via-[#2563EB] to-[#1D4ED8] shadow-[0_12px_28px_rgba(37,99,235,0.45),inset_0_1px_1px_rgba(255,255,255,0.4)]">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
            </div>

            {/* কার্ড হেডার */}
            <div className="text-center">
              <span className="inline-block rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 text-[11.5px] font-medium tracking-normal text-[#93C5FD]">
                ধাপ ০১ • আপনার ডিজিটাল ই-বুক
              </span>

              <h2 className="mt-3.5 text-[20px] font-semibold leading-[1.4] tracking-normal text-white sm:text-[22px]">
                আপনার ডিজিটাল কপিটি সংগ্রহ করুন
              </h2>
            </div>

            {/* বড় ও পরিচ্ছন্ন ই-বুক কভার প্রিভিউ */}
            <div className="relative my-6 flex justify-center">
              <div className="pointer-events-none absolute top-1/2 left-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3B82F6]/20 blur-2xl" />
              <img
                src={coverUrl}
                alt="তর্কে জেতার মনস্তাত্ত্বিক মাস্টারক্লাস ই-বুক কভার"
                className="relative h-56 w-auto rounded-xl object-contain shadow-[0_22px_45px_rgba(2,6,23,0.75)] transition-transform duration-500 group-hover:scale-[1.02] sm:h-60"
              />
            </div>

            {/* বর্ণনা */}
            <p className="text-center text-[14px] font-normal leading-[1.8] tracking-normal text-[#A8B5CF] sm:text-[14.5px]">
              ডাউনলোড করে আপনার ফোন বা কম্পিউটারে সেভ করে রাখুন। যেকোনো সময় ইন্টারনেট ছাড়াই খুব সহজে পড়তে পারবেন।
            </p>

            {/* ফরম্যাট মেটা পিল (রেফারেন্সের সাব-পিল স্টাইল) */}
            <div className="mt-5 flex justify-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#0B1021]/80 px-3.5 py-1.5 text-[12px] font-medium tracking-normal text-[#B8C4DC]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
                <span>পূর্ণাঙ্গ PDF সংস্করণ • আজীবন এক্সেস</span>
              </div>
            </div>

            {/* ক্লিন হাই-কন্ট্রাস্ট বাটন (অতিরিক্ত আউটার গ্লো ছাড়া) */}
            <div className="mt-auto pt-6">
              <a
                href={pdfDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleDownloadClick}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] px-5 py-3.5 text-[14.5px] font-semibold tracking-normal text-white shadow-[0_10px_24px_-6px_rgba(14,165,233,0.45),inset_0_1px_0_rgba(255,255,255,0.28)] transition-all hover:brightness-110 active:scale-[0.98]"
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

          {/* কার্ড ০২: প্রাইভেট টেলিগ্রাম কমিউনিটি (EasyA Featured Polkadot কার্ড স্টাইল) */}
          <div
            ref={step2Ref}
            className={`group relative flex flex-col rounded-[26px] border bg-gradient-to-b from-[#17213F]/95 via-[#111932]/95 to-[#0D1326]/95 px-6 pb-7 pt-12 backdrop-blur-2xl transition-all duration-500 hover:-translate-y-0.5 sm:px-7 ${
              focusStep2
                ? "border-[#34D399]/50 shadow-[0_28px_65px_-12px_rgba(52,211,153,0.22),inset_0_1px_0_rgba(255,255,255,0.18)]"
                : "border-white/[0.11] shadow-[0_28px_60px_-16px_rgba(2,6,23,0.75),inset_0_1px_0_rgba(255,255,255,0.14)] hover:border-white/[0.18]"
            }`}
          >
            {/* ফ্লোটিং টপ টেলিগ্রাম অ্যাপ আইকন */}
            <div className="absolute -top-7 left-1/2 -translate-x-1/2">
              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2AABEE] to-[#0088CC] shadow-[0_12px_28px_rgba(42,171,238,0.45),inset_0_1px_1px_rgba(255,255,255,0.45)]">
                <Send className="h-6 w-6 -translate-x-0.5 translate-y-0.5 text-white" />
              </div>
            </div>

            {/* কার্ড হেডার */}
            <div className="text-center">
              <div className="inline-flex flex-wrap items-center justify-center gap-2">
                <span className="rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 text-[11.5px] font-medium tracking-normal text-[#7DD3FC]">
                  ধাপ ০২ • এক্সক্লুসিভ বোনাস
                </span>
                <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[11px] font-medium tracking-normal text-emerald-300">
                  গুরুত্বপূর্ণ • বাদ দেবেন না
                </span>
              </div>

              <h2 className="mt-3.5 text-[20px] font-semibold leading-[1.4] tracking-normal text-white sm:text-[22px]">
                আমাদের প্রাইভেট টেলিগ্রাম কমিউনিটিতে যুক্ত হোন
              </h2>

              {/* রেফারেন্সের (• 20,100 builders) স্টাইলে অ্যাভাটার মেম্বার পিল */}
              <div className="mt-4 flex justify-center">
                <div className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.08] bg-[#0B1021]/85 py-1.5 pl-2 pr-3.5">
                  <div className="flex -space-x-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#0B1021] bg-gradient-to-br from-[#6366F1] to-[#3B82F6] text-[10px] font-semibold text-white">
                      আ
                    </span>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#0B1021] bg-gradient-to-br from-[#0EA5E9] to-[#2DD4BF] text-[10px] font-semibold text-white">
                      রা
                    </span>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#0B1021] bg-gradient-to-br from-[#8B5CF6] to-[#EC4899] text-[10px] font-semibold text-white">
                      সা
                    </span>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#0B1021] bg-gradient-to-br from-[#10B981] to-[#059669] text-[10px] font-semibold text-white">
                      তা
                    </span>
                  </div>
                  <span className="flex items-center gap-1.5 text-[12px] font-medium tracking-normal text-[#CBD5E1]">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    ২৫০+ পাঠক যুক্ত আছেন
                  </span>
                </div>
              </div>
            </div>

            {/* বর্ণনা */}
            <p className="mt-5 text-center text-[13.5px] font-normal leading-[1.75] tracking-normal text-[#A8B5CF] sm:text-[14px]">
              বইটি পড়া শুরু করার আগেই আমাদের প্রাইভেট কমিউনিটিতে যুক্ত হয়ে নিন। এটি আপনার প্যাকেজেরই গুরুত্বপূর্ণ অংশ—এখানে যা যা পাচ্ছেন:
            </p>

            {/* ৩টি ক্লিন বেনিফিট লিস্ট (অতিরিক্ত নেস্টেড বর্ডার ছাড়া) */}
            <div className="mt-5 space-y-3 rounded-2xl border border-white/[0.06] bg-[#0B1021]/65 p-4">
              <div className="flex items-start gap-3">
                <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#38BDF8]/10 text-[#38BDF8]">
                  <Sparkles className="h-3.5 w-3.5" />
                </span>
                <p className="text-[13.5px] leading-[1.75] tracking-normal text-[#B8C4DC]">
                  <span className="font-semibold text-white">
                    বইয়ের পরবর্তী সব আপডেট:
                  </span>{" "}
                  ভবিষ্যতে নতুন অধ্যায় বা পরিবর্ধিত সংস্করণ এলে এখানেই সবার আগে একদম ফ্রিতে দেওয়া হবে।
                </p>
              </div>

              <div className="h-px w-full bg-white/[0.05]" />

              <div className="flex items-start gap-3">
                <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#38BDF8]/10 text-[#38BDF8]">
                  <FileText className="h-3.5 w-3.5" />
                </span>
                <p className="text-[13.5px] leading-[1.75] tracking-normal text-[#B8C4DC]">
                  <span className="font-semibold text-white">
                    ২-মিনিটের পকেট চিট শিট:
                  </span>{" "}
                  পুরো বইয়ের সারসংক্ষেপ গ্রুপের পিন পোস্টে দেওয়া আছে, যা যেকোনো জরুরি আলোচনার আগে কাজে লাগবে।
                </p>
              </div>

              <div className="h-px w-full bg-white/[0.05]" />

              <div className="flex items-start gap-3">
                <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#38BDF8]/10 text-[#38BDF8]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                </span>
                <p className="text-[13.5px] leading-[1.75] tracking-normal text-[#B8C4DC]">
                  <span className="font-semibold text-white">
                    নিয়মিত সাইকোলজি লেসন (MIND BRIEF):
                  </span>{" "}
                  বইয়ের বাইরেও প্রতি সপ্তাহে বাস্তব জীবনের নতুন সাইকোলজিক্যাল কৌশল ও কেস-স্টাডি এখানে শেয়ার করা হবে।
                </p>
              </div>
            </div>

            {/* রেফারেন্সের Polkadot 'View Challenge' স্টাইলের ক্রিস্প বাটন */}
            <div className="mt-auto pt-5">
              <a
                href={telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleTelegramClick}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#2EE59D] px-5 py-3.5 text-[14.5px] font-semibold tracking-normal text-[#061812] shadow-[0_10px_24px_-6px_rgba(46,229,157,0.4),inset_0_1px_0_rgba(255,255,255,0.4)] transition-all hover:bg-[#4AEBA9] active:scale-[0.98]"
              >
                {step2Done ? (
                  <CheckCircle2 className="h-4 w-4" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
                <span>প্রাইভেট টেলিগ্রাম কমিউনিটিতে যুক্ত হোন</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <p className="mt-3 text-center text-[12px] leading-relaxed tracking-normal text-[#7A8AA8]">
                এই পেজটি বন্ধ করে দিলে পরবর্তীতে এক্সক্লুসিভ লিংকটি খুঁজে পেতে অসুবিধা হতে পারে, তাই এখনই যুক্ত হয়ে নিন।
              </p>
            </div>
          </div>
        </section>

        {/* ৫. লেখকের ব্যক্তিগত বার্তা (Author's Note — ক্লিন গ্লাস কার্ড) */}
        <section className="mx-auto mt-10 max-w-4xl">
          <div className="relative overflow-hidden rounded-[26px] border border-white/[0.08] bg-gradient-to-b from-[#141C35]/80 to-[#0E1428]/90 p-6 shadow-[0_24px_50px_-16px_rgba(2,6,23,0.7),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-2xl sm:p-8">
            <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-7">
              {/* লেখকের প্রোফাইল অ্যাভাটার */}
              <div className="flex shrink-0 items-center gap-3.5 sm:flex-col sm:items-center sm:text-center">
                {authorPhotoUrl ? (
                  <img
                    src={authorPhotoUrl}
                    alt="আব্দুল্লাহ মারাব"
                    className="h-14 w-14 rounded-2xl border border-white/[0.14] object-cover shadow-[0_10px_24px_rgba(2,6,23,0.6)] sm:h-16 sm:w-16"
                  />
                ) : (
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/[0.12] bg-gradient-to-br from-[#3B82F6]/30 to-[#6366F1]/20 text-base font-semibold text-white shadow-[0_10px_24px_rgba(2,6,23,0.5),inset_0_1px_0_rgba(255,255,255,0.2)] sm:h-16 sm:w-16">
                    AM
                  </div>
                )}

                <div className="sm:mt-1">
                  <p className="text-[14.5px] font-semibold tracking-normal text-white">
                    আব্দুল্লাহ মারাব
                  </p>
                  <p className="text-[12px] tracking-normal text-[#8E9DBB]">
                    লেখক ও প্রতিষ্ঠাতা, Octavelo
                  </p>
                </div>
              </div>

              {/* বার্তা */}
              <div className="flex-1 sm:border-l sm:border-white/[0.07] sm:pl-7">
                <span className="inline-block text-[12px] font-medium tracking-normal text-[#7DD3FC]">
                  লেখকের পক্ষ থেকে ছোট্ট একটি কথা
                </span>

                <blockquote className="mt-2.5 text-[14.5px] font-normal leading-[1.85] tracking-normal text-[#D5DFF0] sm:text-[15.5px]">
                  “মানুষ তর্কে যুক্তির অভাবে নয়, বরং প্রতিপক্ষের মনস্তত্ত্ব না বোঝার কারণে হারে। আমার অনুরোধ থাকবে, বইটি শুধু পড়ে রেখে দেবেন না। প্রথম অধ্যায়টি পড়ার পর থেকেই একটি করে কৌশল বাস্তব জীবনে প্রয়োগ করে দেখুন। আপনার অভিজ্ঞতা কিংবা যেকোনো প্রশ্ন আমাদের টেলিগ্রাম কমিউনিটিতে জানাতে ভুলবেন না। আপনার শান্ত ও প্রভাবশালী পথচলার জন্য শুভকামনা।”
                </blockquote>
              </div>
            </div>
          </div>
        </section>

        {/* ৬. কুইক স্টার্ট গাইড (৩টি মিনিমাল গ্লাস কার্ড) */}
        <section className="mx-auto mt-12 max-w-4xl">
          <div className="text-center">
            <span className="text-[11px] font-semibold tracking-[0.14em] text-[#7DD3FC] uppercase">
              QUICK START GUIDE
            </span>
            <h3 className="mt-2 text-[20px] font-semibold leading-[1.4] tracking-normal text-white sm:text-[24px]">
              সর্বোচ্চ ফলাফল পেতে যেভাবে শুরু করবেন
            </h3>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/[0.08] bg-gradient-to-b from-[#141C34]/75 to-[#0E1427]/85 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.05] text-[12.5px] font-semibold text-[#93C5FD]">
                ০১
              </span>
              <h4 className="mt-4 text-[15px] font-semibold leading-[1.45] tracking-normal text-white">
                আজ রাতে শুরু করুন
              </h4>
              <p className="mt-2 text-[13.5px] leading-[1.75] tracking-normal text-[#9AA8C5]">
                মাত্র ১৫ মিনিট সময় নিয়ে ১ম অধ্যায়টি মনোযোগ দিয়ে পড়ে শেষ করুন।
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-gradient-to-b from-[#141C34]/75 to-[#0E1427]/85 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.05] text-[12.5px] font-semibold text-[#93C5FD]">
                ০২
              </span>
              <h4 className="mt-4 text-[15px] font-semibold leading-[1.45] tracking-normal text-white">
                কাল বাস্তবে প্রয়োগ করুন
              </h4>
              <p className="mt-2 text-[13.5px] leading-[1.75] tracking-normal text-[#9AA8C5]">
                কাজের বা ব্যক্তিগত আলোচনায় ‘৩-সেকেন্ড নীরবতা’ রুলটি অন্তত একবার প্রয়োগ করে দেখুন।
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-gradient-to-b from-[#141C34]/75 to-[#0E1427]/85 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.05] text-[12.5px] font-semibold text-[#93C5FD]">
                ০৩
              </span>
              <h4 className="mt-4 text-[15px] font-semibold leading-[1.45] tracking-normal text-white">
                গ্রুপে অভিজ্ঞতা শেয়ার করুন
              </h4>
              <p className="mt-2 text-[13.5px] leading-[1.75] tracking-normal text-[#9AA8C5]">
                ফলাফল কিংবা যেকোনো প্রশ্ন আমাদের প্রাইভেট টেলিগ্রাম কমিউনিটিতে জানান।
              </p>
            </div>
          </div>
        </section>

        {/* ফুটার */}
        <footer className="mt-16 border-t border-white/[0.06] pt-8 text-center">
          <p className="text-[12px] tracking-normal text-[#6B7A99]">
            © {new Date().getFullYear()} Octavelo • VIP Onboarding Preview
          </p>
        </footer>
      </main>
    </div>
  );
}
