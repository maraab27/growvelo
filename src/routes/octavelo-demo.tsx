import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import {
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
  // আসল অ্যাসেট ও লিংক (আগের পেজ থেকে নেওয়া)
  const logoUrl =
    "https://zqjgnoycsiwwcklapelt.supabase.co/storage/v1/object/public/octavelo-assets/Octavelo.webp";
  const coverUrl =
    "https://zqjgnoycsiwwcklapelt.supabase.co/storage/v1/object/public/octavelo-assets/Ecoverrr.webp";
  const pdfDownloadUrl =
    "https://drive.google.com/file/d/1IENj2fMVU3l1l4X1gOAjO1UYxs1YW6lR/view";
  const telegramUrl = "https://t.me/+qhG2bNvc6sM0MjZl";

  // TODO: ফাইনাল করার সময় এখানে আপনার আসল হোয়াটসঅ্যাপ নম্বর ও ছবির লিংক বসাবেন
  const whatsappSupportUrl =
    "https://wa.me/8801XXXXXXXXX?text=%E0%A6%86%E0%A6%B8%E0%A6%B8%E0%A6%BE%E0%A6%B2%E0%A6%BE%E0%A6%AE%E0%A7%81%20%E0%A6%86%E0%A6%B2%E0%A6%BE%E0%A6%87%E0%A6%95%E0%A7%81%E0%A6%AE%2C%20Octavelo%20%E0%A6%87-%E0%A6%AC%E0%A7%81%E0%A6%95%20%E0%A6%B8%E0%A6%82%E0%A6%97%E0%A7%8D%E0%A6%B0%E0%A6%B9%20%E0%A6%A8%E0%A6%BF%E0%A7%9F%E0%A7%87%20%E0%A6%B8%E0%A6%B9%E0%A6%BE%E0%A7%9F%E0%A6%A4%E0%A6%BE%20%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A7%9F%E0%A7%8B%E0%A6%9C%E0%A6%A8%E0%A5%A4";
  const authorPhotoUrl = ""; // ছবির লিংক দিলে অটোমেটিক ছবি দেখাবে, ফাঁকা থাকলে প্রিমিয়াম মনোগ্রাম দেখাবে

  // ইন্টার‍্যাক্টিভ অনবোর্ডিং স্টেট (Zeigarnik Progress + Smart Highlight)
  const [step1Done, setStep1Done] = useState(false);
  const [step2Done, setStep2Done] = useState(false);
  const [highlightStep2, setHighlightStep2] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const step2Ref = useRef<HTMLDivElement>(null);

  const handleDownloadClick = () => {
    setStep1Done(true);
    setShowToast(true);
    setHighlightStep2(true);

    // ১ সেকেন্ড পর স্মুথলি ধাপ ০২ (টেলিগ্রাম কার্ড)-এ ফোকাস করা
    setTimeout(() => {
      step2Ref.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 900);

    // ৬.৫ সেকেন্ড পর টোস্ট অটো হাইড
    setTimeout(() => {
      setShowToast(false);
    }, 6500);

    // হাইলাইট গ্লো ৪.৫ সেকেন্ড রাখা
    setTimeout(() => {
      setHighlightStep2(false);
    }, 4500);
  };

  const handleTelegramClick = () => {
    setStep2Done(true);
    setHighlightStep2(false);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#05070C] text-white selection:bg-[#00F0FF]/30 selection:text-white">
      {/* অ্যাম্বিয়েন্ট ব্যাকগ্রাউন্ড গ্লো ও সূক্ষ্ম ডট গ্রিড */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-36 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#0052FF]/15 blur-[130px]" />
        <div className="absolute top-1/3 -right-32 h-[340px] w-[340px] rounded-full bg-[#00F0FF]/[0.08] blur-[120px]" />
        <div className="absolute bottom-0 -left-32 h-[320px] w-[320px] rounded-full bg-[#0052FF]/[0.1] blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      {/* স্মার্ট ফ্লোটিং নোটিফিকেশন টোস্ট (ডাউনলোডে ক্লিকের পর ভাসবে) */}
      {showToast && (
        <div className="fixed bottom-5 left-1/2 z-50 w-[92%] max-w-md -translate-x-1/2 animate-bounce">
          <div className="flex items-start gap-3 rounded-2xl border border-[#00F0FF]/40 bg-[#0A1326]/95 px-4 py-3.5 shadow-[0_14px_40px_rgba(0,82,255,0.45)] backdrop-blur-xl">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#00F0FF]/20 text-[#00F0FF]">
              <Check className="h-3.5 w-3.5" />
            </span>
            <p className="text-xs sm:text-[13px] font-medium leading-relaxed text-zinc-100">
              ই-বুক ওপেন হচ্ছে! এবার আপনার ফ্রি আপডেট ও ২-মিনিটের চিট শিট নিতে নিচের কমিউনিটিতে যুক্ত হয়ে নিন।
            </p>
          </div>
        </div>
      )}

      {/* ১. টপ নেভিগেশন বার */}
      <header className="relative z-10 border-b border-white/[0.06] bg-[#05070C]/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3.5 sm:px-6">
          <img
            src={logoUrl}
            alt="Octavelo"
            className="h-7 w-auto object-contain sm:h-8"
          />

          <a
            href={whatsappSupportUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-zinc-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-md transition-all hover:border-[#00F0FF]/40 hover:bg-white/[0.08] hover:text-white sm:px-4 sm:text-[13px]"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#00F0FF]" />
            <span>সহায়তা প্রয়োজন?</span>
          </a>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-3xl px-4 pb-20 pt-7 sm:px-6 sm:pt-10">
        {/* ২. ৩-ধাপের প্রগ্রেস বার (Zeigarnik Hook) */}
        <div className="mb-8 sm:mb-10">
          <div className="rounded-2xl border border-white/[0.08] bg-[#0B0E17]/80 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl sm:px-5 sm:py-3.5">
            <div className="grid grid-cols-3 items-center gap-2 text-center">
              {/* ধাপ ০: পেমেন্ট সম্পন্ন */}
              <div className="flex flex-col items-center gap-1.5 sm:flex-row sm:justify-center sm:gap-2">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-500/20 text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.3)]">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <span className="text-[11px] font-semibold leading-tight text-emerald-300 sm:text-xs">
                  পেমেন্ট সম্পন্ন
                </span>
              </div>

              {/* ধাপ ১: ই-বুক সংগ্রহ */}
              <div className="relative flex flex-col items-center gap-1.5 sm:flex-row sm:justify-center sm:gap-2">
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[11px] font-bold transition-all duration-300 ${
                    step1Done
                      ? "border-emerald-400/40 bg-emerald-500/20 text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.3)]"
                      : "border-[#00F0FF]/50 bg-[#00F0FF]/15 text-[#00F0FF] shadow-[0_0_14px_rgba(0,240,255,0.3)]"
                  }`}
                >
                  {step1Done ? <Check className="h-3.5 w-3.5" /> : "১"}
                </span>
                <span
                  className={`text-[11px] font-semibold leading-tight transition-colors sm:text-xs ${
                    step1Done ? "text-emerald-300" : "text-white"
                  }`}
                >
                  ১. ই-বুক সংগ্রহ
                </span>
              </div>

              {/* ধাপ ২: বোনাস ও আপডেট আনলক */}
              <div className="flex flex-col items-center gap-1.5 sm:flex-row sm:justify-center sm:gap-2">
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[11px] font-bold transition-all duration-300 ${
                    step2Done
                      ? "border-emerald-400/40 bg-emerald-500/20 text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.3)]"
                      : step1Done
                        ? "animate-pulse border-[#00F0FF]/60 bg-[#00F0FF]/20 text-[#00F0FF] shadow-[0_0_16px_rgba(0,240,255,0.4)]"
                        : "border-white/15 bg-white/[0.04] text-zinc-400"
                  }`}
                >
                  {step2Done ? <Check className="h-3.5 w-3.5" /> : "২"}
                </span>
                <span
                  className={`text-[11px] font-semibold leading-tight transition-colors sm:text-xs ${
                    step2Done
                      ? "text-emerald-300"
                      : step1Done
                        ? "text-[#00F0FF]"
                        : "text-zinc-400"
                  }`}
                >
                  ২. বোনাস আনলক
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ৩. হিরো সেকশন (অভিনন্দন ও ভ্যালিডেশন) */}
        <section className="mb-9 text-center sm:mb-11">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1.5 shadow-[0_0_24px_rgba(16,185,129,0.15)] backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="text-[10.5px] font-bold tracking-[0.12em] text-emerald-300 uppercase sm:text-[11px]">
              PAYMENT VERIFIED • ACCESS UNLOCKED
            </span>
          </div>

          <h1 className="mx-auto max-w-2xl text-2xl font-bold leading-snug tracking-tight text-white sm:text-4xl sm:leading-tight">
            অভিনন্দন! আপনার নতুন যাত্রা শুরু হলো
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-[14px] leading-[1.8] text-zinc-300 sm:text-[15.5px]">
            আপনার পেমেন্ট সফলভাবে সম্পন্ন হয়েছে। বেশিরভাগ মানুষ তর্কে গলার জোর আর রাগ দিয়ে পরিস্থিতি নষ্ট করে, কিন্তু আপনি বেছে নিয়েছেন শান্ত মাথা আর সাইকোলজির পথ। নিজের ব্যক্তিত্ব ও যোগাযোগের দক্ষতায় এই বিনিয়োগের জন্য আপনাকে আন্তরিক অভিনন্দন। আপনার পূর্ণাঙ্গ এক্সেস নিচে আনলক করে দেওয়া হয়েছে।
          </p>
        </section>

        {/* ৪. ২-ধাপের মূল অ্যাকশন কার্ড */}
        <div className="space-y-6">
          {/* ধাপ ০১ কার্ড: ই-বুক ডাউনলোড (বড় ৩ডি কভার মকআপসহ) */}
          <section className="relative overflow-hidden rounded-3xl border border-white/[0.11] bg-gradient-to-b from-[#0E1424]/95 via-[#090D18]/95 to-[#070A12]/95 p-5 shadow-[0_20px_55px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl sm:p-7">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00F0FF]/55 to-transparent" />
            <div className="pointer-events-none absolute -left-16 -top-16 h-44 w-44 rounded-full bg-[#0052FF]/15 blur-3xl" />

            <div className="relative flex flex-col items-center gap-6 md:flex-row md:items-center md:gap-8">
              {/* বড় ঝকঝকে বইয়ের কভার প্রিভিউ */}
              <div className="relative shrink-0">
                <div className="pointer-events-none absolute -inset-3 rounded-2xl bg-gradient-to-tr from-[#0052FF]/35 via-[#00F0FF]/20 to-transparent blur-xl" />
                <div className="relative overflow-hidden rounded-2xl border border-white/[0.16] bg-[#0B0F1A] p-2 shadow-[0_18px_40px_rgba(0,0,0,0.65)]">
                  <img
                    src={coverUrl}
                    alt="তর্কে জেতার মনস্তাত্ত্বিক মাস্টারক্লাস ই-বুক কভার"
                    className="h-52 w-auto rounded-xl object-contain sm:h-56"
                  />
                </div>
              </div>

              {/* ডান পাশের টেক্সট ও ডাউনলোড বাটন */}
              <div className="flex-1 text-center md:text-left">
                <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#00F0FF]/25 bg-[#00F0FF]/10 px-3 py-1 text-[11px] font-semibold text-[#00F0FF]">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>ধাপ ০১ • আপনার ই-বুক</span>
                </div>

                <h2 className="text-xl font-bold leading-snug text-white sm:text-2xl">
                  আপনার ডিজিটাল কপিটি সংগ্রহ করুন
                </h2>

                <p className="mt-2.5 text-[14px] leading-[1.75] text-zinc-300 sm:text-[15px]">
                  ডাউনলোড করে আপনার ফোন বা কম্পিউটারে সেভ করে রাখুন। যেকোনো সময় ইন্টারনেট ছাড়াই খুব সহজে পড়তে পারবেন।
                </p>

                <div className="relative mt-5">
                  <div className="pointer-events-none absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-[#0052FF] to-[#00F0FF] opacity-35 blur-md" />
                  <a
                    href={pdfDownloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleDownloadClick}
                    className="relative flex w-full items-center justify-center gap-2.5 rounded-2xl border border-[#00F0FF]/40 bg-gradient-to-r from-[#0052FF] to-[#00C8FF] px-6 py-4 text-[15px] font-bold text-white shadow-[0_10px_28px_rgba(0,120,255,0.35),inset_0_1px_1px_rgba(255,255,255,0.35)] transition-all hover:brightness-110 active:scale-[0.98] sm:text-base"
                  >
                    {step1Done ? (
                      <CheckCircle2 className="h-5 w-5" />
                    ) : (
                      <Download className="h-5 w-5" />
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

          {/* ধাপ ০২ কার্ড: প্রাইভেট টেলিগ্রাম কমিউনিটি (জয়েন রেট বাড়ানোর গেমচেঞ্জার) */}
          <section
            ref={step2Ref}
            className={`relative overflow-hidden rounded-3xl border p-5 backdrop-blur-xl transition-all duration-500 sm:p-7 ${
              highlightStep2
                ? "border-[#00F0FF]/75 bg-gradient-to-b from-[#0D1E38]/95 via-[#091224]/95 to-[#070B14]/95 shadow-[0_0_50px_rgba(0,240,255,0.28),inset_0_1px_0_rgba(255,255,255,0.2)] ring-2 ring-[#00F0FF]/35"
                : "border-[#00F0FF]/30 bg-gradient-to-b from-[#0C172B]/90 via-[#080E1C]/95 to-[#060912]/95 shadow-[0_20px_55px_rgba(0,82,255,0.16),inset_0_1px_0_rgba(255,255,255,0.12)]"
            }`}
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00F0FF]/70 to-transparent" />
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#00F0FF]/12 blur-3xl" />

            {/* টপ ব্যাজ রো */}
            <div className="relative flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/30 bg-[#0088CC]/15 px-3 py-1 text-[11px] font-semibold text-[#38BDF8]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>ধাপ ০২ • এক্সক্লুসিভ বোনাস ও আপডেট</span>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-500/15 px-3 py-1 text-[11px] font-bold text-amber-300 shadow-[0_0_14px_rgba(245,158,11,0.18)]">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                গুরুত্বপূর্ণ • বাদ দেবেন না
              </span>
            </div>

            <h2 className="relative mt-4 text-xl font-bold leading-snug text-white sm:text-2xl">
              আমাদের প্রাইভেট টেলিগ্রাম কমিউনিটিতে যুক্ত হোন
            </h2>

            <p className="relative mt-2.5 text-[14px] leading-[1.75] text-zinc-300 sm:text-[15px]">
              বইটি পড়া শুরু করার আগেই আমাদের প্রাইভেট কমিউনিটিতে যুক্ত হয়ে নিন। এটি শুধু সাধারণ কোনো গ্রুপ নয়, বরং আপনার প্যাকেজেরই গুরুত্বপূর্ণ অংশ। এখানে যা যা পাচ্ছেন:
            </p>

            {/* ৩টি বেনিফিট পয়েন্ট */}
            <div className="relative mt-5 space-y-3">
              <div className="flex items-start gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3.5">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#00F0FF]/25 bg-[#00F0FF]/10 text-[#00F0FF]">
                  <Sparkles className="h-4 w-4" />
                </span>
                <p className="text-[13.5px] leading-[1.7] text-zinc-300 sm:text-[14.5px]">
                  <span className="font-semibold text-white">
                    বইয়ের পরবর্তী সব আপডেট:
                  </span>{" "}
                  ভবিষ্যতে নতুন অধ্যায় বা পরিবর্ধিত সংস্করণ এলে এখানেই সবার আগে একদম ফ্রিতে দেওয়া হবে।
                </p>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3.5">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#00F0FF]/25 bg-[#00F0FF]/10 text-[#00F0FF]">
                  <FileText className="h-4 w-4" />
                </span>
                <p className="text-[13.5px] leading-[1.7] text-zinc-300 sm:text-[14.5px]">
                  <span className="font-semibold text-white">
                    ২-মিনিটের পকেট চিট শিট:
                  </span>{" "}
                  পুরো বইয়ের সারসংক্ষেপ গ্রুপের পিন পোস্টে দেওয়া আছে, যা যেকোনো জরুরি আলোচনার আগে কাজে লাগবে।
                </p>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3.5">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#00F0FF]/25 bg-[#00F0FF]/10 text-[#00F0FF]">
                  <ShieldCheck className="h-4 w-4" />
                </span>
                <p className="text-[13.5px] leading-[1.7] text-zinc-300 sm:text-[14.5px]">
                  <span className="font-semibold text-white">
                    নিয়মিত সাইকোলজি লেসন (MIND BRIEF):
                  </span>{" "}
                  বইয়ের বাইরেও প্রতি সপ্তাহে বাস্তব জীবনের নতুন সাইকোলজিক্যাল কৌশল ও কেস-স্টাডি এখানে শেয়ার করা হবে।
                </p>
              </div>
            </div>

            {/* উজ্জ্বল টেলিগ্রাম জয়েন বাটন */}
            <div className="relative mt-6">
              <div className="pointer-events-none absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-[#0088CC] via-[#26A5E4] to-[#00F0FF] opacity-35 blur-md" />
              <a
                href={telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleTelegramClick}
                className="relative flex w-full items-center justify-center gap-2.5 rounded-2xl border border-[#38BDF8]/50 bg-gradient-to-r from-[#0077B6] via-[#0096C7] to-[#00B4D8] px-6 py-4 text-[15px] font-bold text-white shadow-[0_10px_30px_rgba(0,136,204,0.4),inset_0_1px_1px_rgba(255,255,255,0.35)] transition-all hover:brightness-110 active:scale-[0.98] sm:text-base"
              >
                {step2Done ? (
                  <CheckCircle2 className="h-5 w-5" />
                ) : (
                  <Send className="h-5 w-5" />
                )}
                <span>প্রাইভেট টেলিগ্রাম কমিউনিটিতে যুক্ত হোন</span>
              </a>
            </div>

            {/* লস অ্যাভার্সন নোট */}
            <p className="relative mt-3.5 text-center text-[12px] leading-relaxed text-zinc-400 sm:text-[12.5px]">
              এই পেজটি বন্ধ করে দিলে পরবর্তীতে এক্সক্লুসিভ লিংকটি খুঁজে পেতে অসুবিধা হতে পারে, তাই এখনই যুক্ত হয়ে নিন।
            </p>
          </section>
        </div>

        {/* ৫. লেখকের ব্যক্তিগত বার্তা (Author's Note) */}
        <section className="relative mt-7 overflow-hidden rounded-3xl border border-white/[0.09] bg-[#0A0D16]/90 p-5 shadow-[0_16px_45px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl sm:p-7">
          <div className="pointer-events-none absolute inset-y-6 left-0 w-1 rounded-r-full bg-gradient-to-b from-[#0052FF] via-[#00F0FF] to-transparent" />

          <p className="text-xs font-semibold tracking-wide text-[#00F0FF] uppercase sm:text-[13px]">
            লেখকের পক্ষ থেকে ছোট্ট একটি কথা
          </p>

          <blockquote className="mt-3.5 text-[14px] leading-[1.85] text-zinc-200 sm:text-[15.5px]">
            “মানুষ তর্কে যুক্তির অভাবে নয়, বরং প্রতিপক্ষের মনস্তত্ত্ব না বোঝার কারণে হারে। আমার অনুরোধ থাকবে, বইটি শুধু পড়ে রেখে দেবেন না। প্রথম অধ্যায়টি পড়ার পর থেকেই একটি করে কৌশল বাস্তব জীবনে প্রয়োগ করে দেখুন। আপনার অভিজ্ঞতা কিংবা যেকোনো প্রশ্ন আমাদের টেলিগ্রাম কমিউনিটিতে জানাতে ভুলবেন না। আপনার শান্ত ও প্রভাবশালী পথচলার জন্য শুভকামনা।”
          </blockquote>

          <div className="mt-5 flex items-center gap-3.5 border-t border-white/[0.07] pt-4">
            {authorPhotoUrl ? (
              <img
                src={authorPhotoUrl}
                alt="আব্দুল্লাহ মারাব"
                className="h-12 w-12 rounded-full border border-[#00F0FF]/35 object-cover shadow-[0_0_16px_rgba(0,240,255,0.2)]"
              />
            ) : (
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#00F0FF]/35 bg-gradient-to-br from-[#0052FF]/35 to-[#00F0FF]/15 text-sm font-bold text-white shadow-[0_0_16px_rgba(0,82,255,0.25)]">
                AM
              </div>
            )}

            <div>
              <p className="text-[15px] font-bold text-white sm:text-base">
                — আব্দুল্লাহ মারাব
              </p>
              <p className="text-xs text-zinc-400 sm:text-[13px]">
                লেখক ও প্রতিষ্ঠাতা, Octavelo
              </p>
            </div>
          </div>
        </section>

        {/* ৬. কুইক স্টার্ট গাইড (৩-পয়েন্ট অ্যাকশন কার্ড) */}
        <section className="mt-7 rounded-3xl border border-white/[0.08] bg-[#090C14]/85 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl sm:p-7">
          <h3 className="text-center text-base font-bold text-white sm:text-lg">
            সর্বোচ্চ ফলাফল পেতে যেভাবে শুরু করবেন
          </h3>

          <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#00F0FF]/25 bg-[#00F0FF]/10 text-xs font-bold text-[#00F0FF]">
                ০১
              </span>
              <h4 className="mt-3 text-[14.5px] font-semibold text-white">
                আজ রাতে শুরু করুন
              </h4>
              <p className="mt-1.5 text-[13px] leading-relaxed text-zinc-400">
                মাত্র ১৫ মিনিট সময় নিয়ে ১ম অধ্যায়টি মনোযোগ দিয়ে পড়ে শেষ করুন।
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#00F0FF]/25 bg-[#00F0FF]/10 text-xs font-bold text-[#00F0FF]">
                ০২
              </span>
              <h4 className="mt-3 text-[14.5px] font-semibold text-white">
                কাল বাস্তবে প্রয়োগ করুন
              </h4>
              <p className="mt-1.5 text-[13px] leading-relaxed text-zinc-400">
                কাজের বা ব্যক্তিগত আলোচনায় ‘৩-সেকেন্ড নীরবতা’ রুলটি অন্তত একবার প্রয়োগ করে দেখুন।
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#00F0FF]/25 bg-[#00F0FF]/10 text-xs font-bold text-[#00F0FF]">
                ০৩
              </span>
              <h4 className="mt-3 text-[14.5px] font-semibold text-white">
                গ্রুপে অভিজ্ঞতা শেয়ার করুন
              </h4>
              <p className="mt-1.5 text-[13px] leading-relaxed text-zinc-400">
                ফলাফল কিংবা যেকোনো প্রশ্ন আমাদের প্রাইভেট টেলিগ্রাম কমিউনিটিতে জানান।
              </p>
            </div>
          </div>
        </section>

        {/* ডেমো মোড ফুটার ব্যাজ (লাইভ করার সময় বাদ যাবে) */}
        <footer className="mt-10 text-center text-xs text-zinc-500">
          © {new Date().getFullYear()} Octavelo • VIP Onboarding Preview Mode
        </footer>
      </main>
    </div>
  );
}
