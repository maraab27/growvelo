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
    <div className="relative min-h-screen overflow-x-hidden bg-[#05060A] text-white antialiased selection:bg-[#0052FF]/40 selection:text-white">
      {/* রিচ অ্যাম্বিয়েন্ট ব্লু-সায়ান ব্যাকগ্রাউন্ড গ্লো (কোনো কড়া বৃত্তাকার লাইন ছাড়া স্মুথ ডেপথ) */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[760px] overflow-hidden">
        {/* মূল ওপরের ইলেকট্রিক-ব্লু অ্যাটমোস্ফিয়ারিক ওয়াশ */}
        <div
          className="absolute -top-28 left-1/2 h-[560px] w-[1140px] -translate-x-1/2 rounded-full blur-[110px]"
          style={{
            background:
              "radial-gradient(ellipse at 50% 32%, rgba(0, 148, 255, 0.42) 0%, rgba(0, 82, 255, 0.28) 38%, rgba(0, 38, 130, 0.14) 62%, rgba(5, 6, 10, 0) 80%)",
          }}
        />
        {/* হিরোর পেছনে সফট সায়ান-ব্লু অরব শ্যাডো (অবয়বটা মোলায়েম থাকবে) */}
        <div
          className="absolute top-[70px] left-1/2 h-[440px] w-[620px] -translate-x-1/2 rounded-full blur-[70px]"
          style={{
            background:
              "radial-gradient(circle at 50% 28%, rgba(56, 189, 248, 0.28) 0%, rgba(0, 95, 255, 0.2) 38%, rgba(5, 6, 10, 0) 72%)",
          }}
        />
        {/* নিচের দিকে পিওর ডার্কে স্মুথ ট্রানজিশন */}
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#05060A] via-[#05060A]/80 to-transparent" />
      </div>

      {/* মাঝখান ও নিচের সেকশনের সফট কালার অ্যাটমোস্ফিয়ার */}
      <div className="pointer-events-none absolute inset-x-0 top-[920px] h-[520px] overflow-hidden">
        <div
          className="absolute top-1/2 left-1/2 h-[420px] w-[860px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[130px]"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(0, 102, 255, 0.16) 0%, rgba(0, 224, 255, 0.08) 45%, rgba(5, 6, 10, 0) 75%)",
          }}
        />
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[420px] overflow-hidden">
        <div
          className="absolute -bottom-36 left-1/2 h-[380px] w-[840px] -translate-x-1/2 rounded-full blur-[120px]"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(0, 82, 255, 0.24) 0%, rgba(0, 210, 255, 0.1) 46%, rgba(5, 6, 10, 0) 76%)",
          }}
        />
      </div>

      {/* মিনিমাল গ্লসি ফ্লোটিং টোস্ট */}
      {showToast && (
        <div className="fixed bottom-5 left-1/2 z-50 w-[92%] max-w-md -translate-x-1/2">
          <div className="flex items-start gap-3 rounded-2xl border border-[#00F0FF]/30 bg-[#0A1020]/95 px-4 py-3.5 shadow-[0_14px_38px_rgba(0,0,0,0.6),0_0_26px_rgba(0,130,255,0.3)] backdrop-blur-2xl">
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
      <header className="relative z-10 border-b border-white/[0.07] bg-[#05060A]/60 backdrop-blur-xl">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3.5 sm:px-6">
          {/* পুরো ইমেজটাই গোল (কোনো চারকোণা কোণা ছাড়াই ফুল সার্কুলার ক্রপ + রিম হাইলাইট) */}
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

      {/* মেইন কন্টেন্ট — ওপরে পর্যাপ্ত ব্রিদিং স্পেস */}
      <main className="relative z-10 mx-auto max-w-3xl px-4 pb-24 pt-14 sm:px-6 sm:pt-20">
        {/* ২. হিরো সেকশন */}
        <section className="mx-auto max-w-2xl text-center">
          {/* গ্লসি সবুজ ভেরিফাইড প্লেট (অতি সামান্য কার্ভ: rounded-[4px]) */}
          <div className="relative inline-flex items-center gap-2 overflow-hidden rounded-[4px] border border-emerald-400/45 bg-gradient-to-b from-emerald-500/30 via-emerald-500/20 to-emerald-700/25 px-3.5 py-1.5 shadow-[0_0_26px_rgba(16,185,129,0.28),inset_0_1px_1px_rgba(167,243,208,0.4)] backdrop-blur-xl">
            {/* ওপরের সূক্ষ্ম গ্লাস শিন */}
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
        {/* ৩. প্রগ্রেস বার কার্ড (হিরো থেকে সুন্দর গ্যাপে) */}
        <section className="mt-12 sm:mt-14">
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0B0E18]/80 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-xl sm:p-6">
            <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#00F0FF]/50 to-transparent" />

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

                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/[0.07] p-[1px]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#0052FF] via-[#0EA5E9] to-[#00F0FF] shadow-[0_0_16px_rgba(0,240,255,0.65)] transition-all duration-700 ease-out"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2">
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
                          : "bg-[#0052FF]/35 text-[#7DD3FC] ring-1 ring-[#00F0FF]/35"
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
              <div className="hidden shrink-0 sm:flex sm:items-center sm:border-l sm:border-white/[0.08] sm:pl-6">
                <div className="relative flex h-16 w-16 items-center justify-center">
                  <svg className="h-16 w-16 -rotate-90 drop-shadow-[0_0_8px_rgba(0,240,255,0.35)]" viewBox="0 0 64 64">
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
                    <span className="text-[12.5px] font-semibold text-white">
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

        {/* ৪. মূল ২-ধাপের অ্যাকশন সেকশন (প্রগ্রেস বার থেকে স্পষ্ট ফাঁকা mt-14 sm:mt-16) */}
        <div className="mt-14 space-y-7 sm:mt-16">
          {/* ধাপ ০১ কার্ড: ই-বুক ডাউনলোড */}
          <section className="relative overflow-hidden rounded-3xl border border-white/[0.1] bg-[#0B0F1A]/80 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-xl transition-colors duration-300 hover:border-[#38BDF8]/30 sm:p-8">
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
                  alt="তর্কে জেতার মনস্তাত্ত্বিক মাস্টারক্লাস ই-বুক কভার"
                  className="relative h-48 w-auto rounded-xl border border-white/[0.12] object-contain sm:h-52"
                />
              </div>

              {/* ডান পাশে টেক্সট ও টপ-নচ গ্লোয়িং ডাউনলোড বাটন */}
              <div className="flex-1 text-center sm:text-left">
                <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/25 bg-[#0052FF]/15 px-3 py-1 text-[11.5px] font-medium tracking-normal text-[#93C5FD]">
                    <BookOpen className="h-3.5 w-3.5 text-[#38BDF8]" />
                    ধাপ ০১ • আপনার ডিজিটাল ই-বুক
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-[11px] font-medium tracking-normal text-zinc-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#00F0FF] shadow-[0_0_8px_#00F0FF]" />
                    PDF • আজীবন এক্সেস
                  </span>
                </div>

                <h2 className="mt-4 text-[20px] font-semibold leading-[1.4] tracking-normal text-white sm:text-[23px]">
                  আপনার ডিজিটাল কপিটি সংগ্রহ করুন
                </h2>

                <p className="mt-2.5 text-[14px] font-normal leading-[1.8] tracking-normal text-[#A8B4CC] sm:text-[14.5px]">
                  ডাউনলোড করে আপনার ফোন বা কম্পিউটারে সেভ করে রাখুন। যেকোনো সময় ইন্টারনেট ছাড়াই খুব সহজে পড়তে পারবেন।
                </p>

                {/* আল্ট্রা-গ্লসি গ্লোয়িং প্রাইমারি ডাউনলোড বাটন */}
                <div className="mt-6 flex justify-center sm:justify-start">
                  <div className="group relative w-full sm:w-auto">
                    {/* ডুয়াল-লেয়ার ডিফিউজড আউটার গ্লো */}
                    <div className="pointer-events-none absolute -inset-1 rounded-2xl bg-gradient-to-r from-[#0052FF] via-[#0099FF] to-[#00F0FF] opacity-55 blur-lg transition-all duration-300 group-hover:opacity-90 group-hover:blur-xl" />
                    <a
                      href={pdfDownloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={handleDownloadClick}
                      className="relative flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-xl border border-[#7DD3FC]/60 bg-gradient-to-r from-[#0052FF] via-[#0084FF] to-[#00C8FF] px-6 py-3.5 text-[14.5px] font-semibold tracking-normal text-white shadow-[0_0_30px_rgba(0,140,255,0.5),inset_0_1px_1px_rgba(255,255,255,0.6)] transition-all duration-300 hover:brightness-110 active:scale-[0.98] sm:min-w-[270px]"
                    >
                      {/* ওপরের সূক্ষ্ম গ্লাস শিন লেয়ার */}
                      <span className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/20 to-transparent" />
                      {step1Done ? (
                        <CheckCircle2 className="relative h-4 w-4" />
                      ) : (
                        <Download className="relative h-4 w-4" />
                      )}
                      <span className="relative">
                        {step1Done
                          ? "ই-বুকটি আবার ওপেন করুন (PDF)"
                          : "ই-বুকটি ডাউনলোড করুন (PDF)"}
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ধাপ ০২ কার্ড: প্রাইভেট টেলিগ্রাম কমিউনিটি */}
          <section
            ref={step2Ref}
            className={`relative overflow-hidden rounded-3xl border p-6 backdrop-blur-xl transition-all duration-500 sm:p-8 ${
              focusStep2
                ? "border-[#00F0FF]/65 bg-[#0A1120]/90 shadow-[0_0_40px_rgba(0,180,255,0.25),inset_0_1px_0_rgba(255,255,255,0.18)]"
                : "border-[#00A8FF]/30 bg-[#0A0F1C]/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] hover:border-[#00D4FF]/45"
            }`}
            style={{
              backgroundImage:
                "radial-gradient(95% 60% at 50% 0%, rgba(0, 128, 255, 0.2) 0%, rgba(0, 60, 180, 0.06) 45%, rgba(10, 15, 28, 0) 80%)",
            }}
          >
            <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#7DD3FC]/70 to-transparent" />

            {/* টপ রো: ব্যাজ + মেম্বার কাউন্ট */}
            <div className="relative flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00F0FF]/25 bg-[#0077FF]/20 px-3 py-1 text-[11.5px] font-medium tracking-normal text-[#BAE6FD]">
                  <Send className="h-3 w-3 text-[#38BDF8]" />
                  ধাপ ০২ • এক্সক্লুসিভ বোনাস
                </span>
                <span className="rounded-full border border-[#00F0FF]/30 bg-[#00F0FF]/12 px-3 py-1 text-[11px] font-medium tracking-normal text-[#7DD3FC]">
                  গুরুত্বপূর্ণ • বাদ দেবেন না
                </span>
              </div>

              {/* মেম্বার অ্যাভাটার পিল */}
              <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-[#070B14]/80 py-1 pl-1.5 pr-3">
                <div className="flex -space-x-1.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#070B14] bg-gradient-to-br from-[#0052FF] to-[#00C8FF] text-[9px] font-semibold text-white">
                    আ
                  </span>
                  <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#070B14] bg-gradient-to-br from-[#0284C7] to-[#38BDF8] text-[9px] font-semibold text-white">
                    রা
                  </span>
                  <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#070B14] bg-gradient-to-br from-[#2563EB] to-[#60A5FA] text-[9px] font-semibold text-white">
                    সা
                  </span>
                </div>
                <span className="flex items-center gap-1.5 text-[11.5px] font-medium tracking-normal text-zinc-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00F0FF] shadow-[0_0_8px_#00F0FF]" />
                  ২৫০+ পাঠক যুক্ত আছেন
                </span>
              </div>
            </div>

            {/* হেডলাইন ও বর্ণনা */}
            <div className="relative mt-5">
              <h2 className="text-[20px] font-semibold leading-[1.4] tracking-normal text-white sm:text-[23px]">
                আমাদের প্রাইভেট টেলিগ্রাম কমিউনিটিতে যুক্ত হোন
              </h2>
              <p className="mt-2 text-[14px] font-normal leading-[1.8] tracking-normal text-[#A8B4CC] sm:text-[14.5px]">
                বইটি পড়া শুরু করার আগেই আমাদের প্রাইভেট কমিউনিটিতে যুক্ত হয়ে নিন। এটি আপনার প্যাকেজেরই গুরুত্বপূর্ণ অংশ—এখানে যা যা পাচ্ছেন:
              </p>
            </div>

            {/* ৩টি বেনিফিট বক্স */}
            <div className="relative mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/[0.08] bg-[#070A12]/65 p-4 backdrop-blur-md">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#00F0FF]/25 bg-[#0066FF]/15 text-[#38BDF8]">
                    <Sparkles className="h-3.5 w-3.5" />
                  </span>
                  <h3 className="text-[13.5px] font-semibold leading-snug tracking-normal text-white">
                    পরবর্তী সব আপডেট
                  </h3>
                </div>
                <p className="mt-2.5 text-[13px] leading-[1.7] tracking-normal text-[#A8B4CC]">
                  ভবিষ্যতে নতুন অধ্যায় বা পরিবর্ধিত সংস্করণ এলে এখানেই সবার আগে একদম ফ্রিতে দেওয়া হবে।
                </p>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-[#070A12]/65 p-4 backdrop-blur-md">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#00F0FF]/25 bg-[#0066FF]/15 text-[#38BDF8]">
                    <FileText className="h-3.5 w-3.5" />
                  </span>
                  <h3 className="text-[13.5px] font-semibold leading-snug tracking-normal text-white">
                    ২-মিনিটের চিট শিট
                  </h3>
                </div>
                <p className="mt-2.5 text-[13px] leading-[1.7] tracking-normal text-[#A8B4CC]">
                  পুরো বইয়ের সারসংক্ষেপ গ্রুপের পিন পোস্টে দেওয়া আছে, যা জরুরি আলোচনার আগে কাজে লাগবে।
                </p>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-[#070A12]/65 p-4 backdrop-blur-md">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#00F0FF]/25 bg-[#0066FF]/15 text-[#38BDF8]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                  </span>
                  <h3 className="text-[13.5px] font-semibold leading-snug tracking-normal text-white">
                    নিয়মিত MIND BRIEF
                  </h3>
                </div>
                <p className="mt-2.5 text-[13px] leading-[1.7] tracking-normal text-[#A8B4CC]">
                  প্রতি সপ্তাহে বাস্তব জীবনের নতুন সাইকোলজিক্যাল কৌশল ও কেস-স্টাডি এখানে শেয়ার করা হবে।
                </p>
              </div>
            </div>

            {/* বটম অ্যাকশন রো: টপ-নচ গ্লোয়িং টেলিগ্রাম CTA বাটন + নোট */}
            <div className="relative mt-7 flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
              <div className="group relative w-full shrink-0 sm:w-auto">
                {/* ডুয়াল-লেয়ার ডিফিউজড সায়ান-স্কাই আউটার গ্লো */}
                <div className="pointer-events-none absolute -inset-1 rounded-2xl bg-gradient-to-r from-[#0077CC] via-[#00B4FF] to-[#00F0FF] opacity-60 blur-lg transition-all duration-300 group-hover:opacity-95 group-hover:blur-xl" />
                <a
                  href={telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleTelegramClick}
                  className="relative flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-xl border border-[#BAE6FD]/65 bg-gradient-to-r from-[#0077CC] via-[#00A8E8] to-[#00D8FF] px-6 py-3.5 text-[14.5px] font-semibold tracking-normal text-white shadow-[0_0_32px_rgba(0,200,255,0.5),inset_0_1px_1px_rgba(255,255,255,0.65)] transition-all duration-300 hover:brightness-110 active:scale-[0.98] sm:min-w-[300px]"
                >
                  {/* ওপরের সূক্ষ্ম গ্লাস শিন লেয়ার */}
                  <span className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/25 to-transparent" />
                  {step2Done ? (
                    <CheckCircle2 className="relative h-4 w-4 text-white" />
                  ) : (
                    <Send className="relative h-4 w-4 text-white" />
                  )}
                  <span className="relative">
                    প্রাইভেট টেলিগ্রাম কমিউনিটিতে যুক্ত হোন
                  </span>
                  <ArrowUpRight className="relative h-4 w-4 text-white" />
                </a>
              </div>

              <p className="text-center text-[12px] leading-relaxed tracking-normal text-zinc-400 sm:text-left">
                এই পেজটি বন্ধ করে দিলে পরবর্তীতে এক্সক্লুসিভ লিংকটি খুঁজে পেতে অসুবিধা হতে পারে, তাই এখনই যুক্ত হয়ে নিন।
              </p>
            </div>
          </section>
        </div>

        {/* ৫. লেখকের ব্যক্তিগত বার্তা (স্পষ্ট সেকশন গ্যাপ mt-16 sm:mt-20) */}
        <section className="mt-16 sm:mt-20">
          <div className="relative overflow-hidden rounded-3xl border border-white/[0.09] bg-[#0B0E18]/80 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.09)] backdrop-blur-xl sm:p-8">
            <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#00F0FF]/35 to-transparent" />

            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-7">
              {/* লেখকের প্রোফাইল */}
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

              {/* বার্তা */}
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

        {/* ৬. কুইক স্টার্ট গাইড (স্পষ্ট সেকশন গ্যাপ mt-16 sm:mt-20) */}
        <section className="mt-16 sm:mt-20">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00F0FF]/25 bg-[#0052FF]/15 px-3.5 py-1 text-[10.5px] font-semibold tracking-[0.14em] text-[#7DD3FC] uppercase">
              QUICK START GUIDE
            </span>
            <h3 className="mt-3.5 text-[20px] font-semibold leading-[1.4] tracking-normal text-white sm:text-[24px]">
              সর্বোচ্চ ফলাফল পেতে যেভাবে শুরু করবেন
            </h3>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/[0.09] bg-[#0B0E18]/80 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-colors hover:border-[#38BDF8]/30">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[#00F0FF]/25 bg-[#0052FF]/20 text-[12.5px] font-semibold text-[#7DD3FC]">
                ০১
              </span>
              <h4 className="mt-4 text-[15px] font-semibold leading-[1.45] tracking-normal text-white">
                আজ রাতে শুরু করুন
              </h4>
              <p className="mt-2 text-[13.5px] leading-[1.75] tracking-normal text-[#9DA8C2]">
                মাত্র ১৫ মিনিট সময় নিয়ে ১ম অধ্যায়টি মনোযোগ দিয়ে পড়ে শেষ করুন।
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.09] bg-[#0B0E18]/80 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-colors hover:border-[#38BDF8]/30">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[#00F0FF]/25 bg-[#0052FF]/20 text-[12.5px] font-semibold text-[#7DD3FC]">
                ০২
              </span>
              <h4 className="mt-4 text-[15px] font-semibold leading-[1.45] tracking-normal text-white">
                কাল বাস্তবে প্রয়োগ করুন
              </h4>
              <p className="mt-2 text-[13.5px] leading-[1.75] tracking-normal text-[#9DA8C2]">
                কাজের বা ব্যক্তিগত আলোচনায় ‘৩-সেকেন্ড নীরবতা’ রুলটি অন্তত একবার প্রয়োগ করে দেখুন।
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.09] bg-[#0B0E18]/80 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-colors hover:border-[#38BDF8]/30">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[#00F0FF]/25 bg-[#0052FF]/20 text-[12.5px] font-semibold text-[#7DD3FC]">
                ০৩
              </span>
              <h4 className="mt-4 text-[15px] font-semibold leading-[1.45] tracking-normal text-white">
                গ্রুপে অভিজ্ঞতা শেয়ার করুন
              </h4>
              <p className="mt-2 text-[13.5px] leading-[1.75] tracking-normal text-[#9DA8C2]">
                ফলাফল কিংবা যেকোনো প্রশ্ন আমাদের প্রাইভেট টেলিগ্রাম কমিউনিটিতে জানান।
              </p>
            </div>
          </div>
        </section>

        {/* ফুটার */}
        <footer className="mt-20 border-t border-white/[0.07] pt-8 text-center">
          <p className="text-[12px] tracking-normal text-zinc-500">
            © {new Date().getFullYear()} Octavelo • VIP Onboarding Preview
          </p>
        </footer>
      </main>
    </div>
  );
}
