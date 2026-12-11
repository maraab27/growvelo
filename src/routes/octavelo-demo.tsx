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
    <div className="relative min-h-screen overflow-x-hidden bg-[#050508] text-white antialiased selection:bg-[#0052FF]/40 selection:text-white">
      {/* Workly স্টাইল হিরো ইক্লিপস গ্লো ও পিওর ব্ল্যাক ব্যাকগ্রাউন্ড সিন */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[720px] overflow-hidden">
        {/* ওপরের ওয়াইড ইলেকট্রিক-ব্লু অ্যাটমোস্ফিয়ার */}
        <div
          className="absolute -top-32 left-1/2 h-[540px] w-[1120px] -translate-x-1/2 rounded-full blur-[95px]"
          style={{
            background:
              "radial-gradient(ellipse at 50% 30%, rgba(0, 128, 255, 0.42) 0%, rgba(0, 82, 255, 0.28) 38%, rgba(0, 34, 120, 0.12) 64%, rgba(5, 5, 8, 0) 80%)",
          }}
        />

        {/* কনসেন্ট্রিক ইক্লিপস অরব ও গ্লোয়িং আর্ক (হিরো টেক্সটের ঠিক পেছনে) */}
        <div className="absolute top-[74px] left-1/2 -translate-x-1/2">
          {/* বাইরের সফট হ্যালো রিং */}
          <div className="h-[520px] w-[520px] rounded-full border border-[#00F0FF]/[0.07] bg-[radial-gradient(circle_at_50%_18%,rgba(0,180,255,0.22)_0%,rgba(0,82,255,0.16)_34%,rgba(5,5,8,0)_68%)] shadow-[0_0_120px_rgba(0,82,255,0.28)] sm:h-[640px] sm:w-[640px]" />
          {/* ভেতরের শার্প গ্লোয়িং ক্রিসেন্ট আর্ক */}
          <div
            className="absolute inset-[52px] rounded-full border-t border-[#7DD3FC]/45"
            style={{
              background:
                "radial-gradient(circle at 50% 8%, rgba(125, 211, 252, 0.34) 0%, rgba(0, 102, 255, 0.24) 28%, rgba(5, 5, 8, 0.94) 62%)",
              boxShadow:
                "0 -18px 65px rgba(0, 160, 255, 0.35), inset 0 24px 55px rgba(0, 210, 255, 0.18)",
            }}
          />
          {/* একদম ওপরের কেন্দ্রীয় উজ্জ্বল ফ্লেয়ার বিন্দু */}
          <div className="absolute top-[48px] left-1/2 h-3 w-44 -translate-x-1/2 rounded-full bg-[#38BDF8]/70 blur-md sm:w-56" />
        </div>

        {/* নিচের দিকে পিওর ব্ল্যাক (#050508)-এ স্মুথ ফেড */}
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#050508] via-[#050508]/85 to-transparent" />
      </div>

      {/* নিচের সেকশনের জন্য সাবটল অ্যাম্বিয়েন্ট ব্লু হরাইজন গ্লো */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[440px] overflow-hidden">
        <div
          className="absolute -bottom-44 left-1/2 h-[420px] w-[880px] -translate-x-1/2 rounded-full blur-[110px]"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(0, 82, 255, 0.22) 0%, rgba(0, 240, 255, 0.08) 45%, rgba(5, 5, 8, 0) 75%)",
          }}
        />
      </div>

      {/* মিনিমাল গ্লসি ফ্লোটিং টোস্ট */}
      {showToast && (
        <div className="fixed bottom-5 left-1/2 z-50 w-[92%] max-w-md -translate-x-1/2">
          <div className="flex items-start gap-3 rounded-2xl border border-[#00F0FF]/25 bg-[#0A0D16]/95 px-4 py-3.5 shadow-[0_18px_45px_rgba(0,0,0,0.85),0_0_28px_rgba(0,82,255,0.3),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-2xl">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#00F0FF]/15 text-[#00F0FF] shadow-[0_0_12px_rgba(0,240,255,0.45)]">
              <Check className="h-3.5 w-3.5" />
            </span>
            <p className="text-[13px] font-medium leading-relaxed tracking-normal text-zinc-100">
              ই-বুক ওপেন হচ্ছে! এবার আপনার ফ্রি আপডেট ও ২-মিনিটের চিট শিট নিতে নিচের কমিউনিটিতে যুক্ত হয়ে নিন।
            </p>
          </div>
        </div>
      )}

      {/* ১. টপ নেভিগেশন বার (Workly গ্লাস হেডার + গ্লোয়িং অ্যাকশন বাটন) */}
      <header className="relative z-10 border-b border-white/[0.06] bg-[#050508]/55 backdrop-blur-xl">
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
            className="inline-flex items-center gap-2 rounded-xl border border-[#38BDF8]/40 bg-gradient-to-b from-[#1D6BFF] to-[#0047E0] px-3.5 py-2 text-[12.5px] font-semibold tracking-normal text-white shadow-[0_0_24px_rgba(0,82,255,0.55),inset_0_1px_1px_rgba(255,255,255,0.4)] transition-all hover:brightness-110 active:scale-[0.98] sm:px-4 sm:text-[13px]"
          >
            <MessageCircle className="h-3.5 w-3.5 text-white" />
            <span>সহায়তা প্রয়োজন?</span>
          </a>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-5xl px-4 pb-24 pt-12 sm:px-6 sm:pt-16">
        {/* ২. হিরো সেকশন (ইক্লিপস গ্লো-এর ওপর ক্রিস্প মেটালিক টাইপোগ্রাফি) */}
        <section className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#00F0FF]/25 bg-[#080B14]/75 px-3.5 py-1.5 shadow-[0_0_25px_rgba(0,82,255,0.28),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-xl">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00F0FF] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00F0FF] shadow-[0_0_10px_#00F0FF]" />
            </span>
            <span className="text-[10.5px] font-semibold tracking-[0.14em] text-[#BAE6FD] uppercase">
              PAYMENT VERIFIED • ACCESS UNLOCKED
            </span>
          </div>

          <h1 className="mt-5 bg-gradient-to-b from-white via-white to-[#B8C4DC] bg-clip-text text-[28px] font-semibold leading-[1.35] tracking-normal text-transparent drop-shadow-[0_6px_28px_rgba(0,82,255,0.25)] sm:text-[42px] sm:leading-[1.25]">
            অভিনন্দন! আপনার নতুন যাত্রা শুরু হলো
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-[14.5px] font-normal leading-[1.85] tracking-normal text-[#A1A8BD] sm:text-[15.5px]">
            আপনার পেমেন্ট সফলভাবে সম্পন্ন হয়েছে। বেশিরভাগ মানুষ তর্কে গলার জোর আর রাগ দিয়ে পরিস্থিতি নষ্ট করে, কিন্তু আপনি বেছে নিয়েছেন শান্ত মাথা আর সাইকোলজির পথ। নিজের ব্যক্তিত্ব ও যোগাযোগের দক্ষতায় এই বিনিয়োগের জন্য আপনাকে আন্তরিক অভিনন্দন। আপনার পূর্ণাঙ্গ এক্সেস নিচে আনলক করে দেওয়া হয়েছে।
          </p>
        </section>

        {/* ৩. হাই-ক্রাফট অবসিডিয়ান প্রগ্রেস বার (গ্লোয়িং ইলেকট্রিক-ব্লু-সায়ান ট্র্যাক) */}
        <section className="mx-auto mt-10 max-w-3xl sm:mt-12">
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#090A10]/85 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.85),0_0_40px_rgba(0,82,255,0.12),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-2xl sm:p-5">
            {/* ওপরের শার্প লুমিনাস লাইন */}
            <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#00F0FF]/55 to-transparent" />

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              {/* বাম অংশ: প্রগ্রেস স্ট্যাটাস ও গ্লোয়িং বার */}
              <div className="flex-1">
                <div className="flex items-center justify-between text-[12.5px] font-medium tracking-normal">
                  <span className="text-[#CBD5E1]">
                    অ্যাক্সেস সেটআপ প্রগ্রেস
                  </span>
                  <span className="font-semibold text-[#7DD3FC]">
                    {progressBn} সম্পন্ন
                  </span>
                </div>

                {/* গ্লোয়িং লুমিনাস ট্র্যাক */}
                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-white/[0.06] p-[1px]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#0052FF] via-[#0EA5E9] to-[#00F0FF] shadow-[0_0_18px_rgba(0,240,255,0.7)] transition-all duration-700 ease-out"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>

                {/* ৩টি ক্লিন ধাপ পিল */}
                <div className="mt-3.5 grid grid-cols-3 gap-2">
                  {/* ধাপ ০ */}
                  <div className="flex items-center gap-1.5 text-[11.5px] font-medium tracking-normal text-[#38BDF8] sm:text-[12.5px]">
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#00F0FF]/15 text-[#00F0FF] shadow-[0_0_10px_rgba(0,240,255,0.35)]">
                      <Check className="h-2.5 w-2.5" />
                    </span>
                    <span className="truncate">পেমেন্ট সম্পন্ন</span>
                  </div>

                  {/* ধাপ ১ */}
                  <div
                    className={`flex items-center gap-1.5 text-[11.5px] font-medium tracking-normal transition-colors sm:text-[12.5px] ${
                      step1Done ? "text-[#38BDF8]" : "text-white"
                    }`}
                  >
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold ${
                        step1Done
                          ? "bg-[#00F0FF]/15 text-[#00F0FF] shadow-[0_0_10px_rgba(0,240,255,0.35)]"
                          : "bg-[#0052FF]/35 text-[#7DD3FC] ring-1 ring-[#00F0FF]/35"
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
                        ? "text-[#38BDF8]"
                        : step1Done
                          ? "text-[#00F0FF]"
                          : "text-zinc-500"
                    }`}
                  >
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold ${
                        step2Done
                          ? "bg-[#00F0FF]/15 text-[#00F0FF] shadow-[0_0_10px_rgba(0,240,255,0.35)]"
                          : step1Done
                            ? "bg-[#00F0FF]/20 text-[#00F0FF] shadow-[0_0_12px_rgba(0,240,255,0.5)]"
                            : "bg-white/[0.06] text-zinc-500"
                      }`}
                    >
                      {step2Done ? <Check className="h-2.5 w-2.5" /> : "২"}
                    </span>
                    <span className="truncate">বোনাস আনলক</span>
                  </div>
                </div>
              </div>

              {/* ডান অংশ: গ্লোয়িং সার্কুলার কমপ্লিশন রিং */}
              <div className="hidden shrink-0 sm:flex sm:items-center sm:border-l sm:border-white/[0.07] sm:pl-5">
                <div className="relative flex h-16 w-16 items-center justify-center">
                  <svg className="h-16 w-16 -rotate-90 drop-shadow-[0_0_10px_rgba(0,240,255,0.35)]" viewBox="0 0 64 64">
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
                    <span className="text-[13px] font-semibold text-white">
                      {progressBn}
                    </span>
                    <span className="mt-0.5 text-[8px] font-medium tracking-wider text-zinc-400 uppercase">
                      DONE
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ৪. ২-ধাপের মূল অ্যাকশন কার্ড (Workly অবসিডিয়ান বেন্টো + ফিচার্ড ব্লু-গ্লো Pro কার্ড স্টাইল) */}
        <section className="mt-14 grid grid-cols-1 items-stretch gap-10 md:grid-cols-2 md:gap-7">
          {/* কার্ড ০১: ই-বুক ডাউনলোড (অবসিডিয়ান ব্ল্যাক গ্লাস + ইনার সায়ান অরা) */}
          <div className="group relative flex flex-col rounded-[26px] border border-white/[0.08] bg-gradient-to-b from-[#0E111B] via-[#090A0F] to-[#07080C] px-6 pb-7 pt-12 shadow-[0_28px_70px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-2xl transition-all duration-300 hover:border-[#00F0FF]/25 hover:-translate-y-0.5 sm:px-7">
            {/* কার্ডের ওপরের সূক্ষ্ম গ্লসি রিফ্লেকশন */}
            <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/40 to-transparent" />

            {/* ফ্লোটিং টপ গ্লোয়িং অ্যাপ আইকন */}
            <div className="absolute -top-7 left-1/2 -translate-x-1/2">
              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-[#38BDF8]/45 bg-gradient-to-br from-[#0EA5E9] via-[#0052FF] to-[#0033B3] shadow-[0_0_32px_rgba(0,115,255,0.6),inset_0_1px_1px_rgba(255,255,255,0.5)]">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
            </div>

            {/* কার্ড হেডার */}
            <div className="text-center">
              <span className="inline-block rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-[11.5px] font-medium tracking-normal text-[#7DD3FC]">
                ধাপ ০১ • আপনার ডিজিটাল ই-বুক
              </span>

              <h2 className="mt-3.5 text-[20px] font-semibold leading-[1.4] tracking-normal text-white sm:text-[22px]">
                আপনার ডিজিটাল কপিটি সংগ্রহ করুন
              </h2>
            </div>

            {/* বড় ই-বুক কভার প্রিভিউ ও পেছনের সফট সায়ান-ব্লু ব্যাকলাইট */}
            <div className="relative my-6 flex justify-center">
              <div className="pointer-events-none absolute top-1/2 left-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,140,255,0.3)_0%,rgba(0,240,255,0.12)_45%,transparent_72%)] blur-2xl" />
              <img
                src={coverUrl}
                alt="তর্কে জেতার মনস্তাত্ত্বিক মাস্টারক্লাস ই-বুক কভার"
                className="relative h-56 w-auto rounded-xl object-contain shadow-[0_24px_50px_rgba(0,0,0,0.85)] transition-transform duration-500 group-hover:scale-[1.02] sm:h-60"
              />
            </div>

            {/* বর্ণনা */}
            <p className="text-center text-[14px] font-normal leading-[1.8] tracking-normal text-[#9DA5B9] sm:text-[14.5px]">
              ডাউনলোড করে আপনার ফোন বা কম্পিউটারে সেভ করে রাখুন। যেকোনো সময় ইন্টারনেট ছাড়াই খুব সহজে পড়তে পারবেন।
            </p>

            {/* ফরম্যাট মেটা পিল */}
            <div className="mt-5 flex justify-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#06070B] px-3.5 py-1.5 text-[12px] font-medium tracking-normal text-zinc-300">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00F0FF] shadow-[0_0_8px_#00F0FF]" />
                <span>পূর্ণাঙ্গ PDF সংস্করণ • আজীবন এক্সেস</span>
              </div>
            </div>

            {/* Workly 'Get Started' স্টাইল গ্লোয়িং প্রাইমারি বাটন */}
            <div className="mt-auto pt-6">
              <a
                href={pdfDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleDownloadClick}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#38BDF8]/45 bg-gradient-to-b from-[#1A75FF] via-[#0057FF] to-[#0044D6] px-5 py-3.5 text-[14.5px] font-semibold tracking-normal text-white shadow-[0_0_32px_rgba(0,102,255,0.52),0_10px_24px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.45)] transition-all hover:brightness-110 hover:shadow-[0_0_40px_rgba(0,180,255,0.65)] active:scale-[0.98]"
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

          {/* কার্ড ০২: প্রাইভেট টেলিগ্রাম কমিউনিটি (Workly ফিচার্ড গ্লোয়িং ব্লু Pro কার্ড স্টাইল) */}
          <div
            ref={step2Ref}
            className={`group relative flex flex-col overflow-visible rounded-[26px] border px-6 pb-7 pt-12 backdrop-blur-2xl transition-all duration-500 hover:-translate-y-0.5 sm:px-7 ${
              focusStep2
                ? "border-[#00F0FF]/65 shadow-[0_0_65px_rgba(0,140,255,0.42),0_28px_70px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.28)]"
                : "border-[#0088FF]/35 shadow-[0_0_45px_rgba(0,82,255,0.2),0_28px_70px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.18)] hover:border-[#00F0FF]/50"
            }`}
            style={{
              background:
                "radial-gradient(120% 70% at 50% 0%, rgba(0, 102, 255, 0.34) 0%, rgba(0, 58, 175, 0.14) 36%, rgba(9, 10, 16, 0.96) 72%, #07080C 100%)",
            }}
          >
            {/* ওপরের উজ্জ্বল সায়ান-হোয়াইট স্পেকুলার বর্ডার */}
            <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#7DD3FC]/75 to-transparent" />

            {/* ফ্লোটিং টপ গ্লোয়িং টেলিগ্রাম আইকন */}
            <div className="absolute -top-7 left-1/2 -translate-x-1/2">
              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-[#7DD3FC]/55 bg-gradient-to-br from-[#00F0FF] via-[#0099FF] to-[#0052FF] shadow-[0_0_36px_rgba(0,200,255,0.6),inset_0_1px_1px_rgba(255,255,255,0.55)]">
                <Send className="h-6 w-6 -translate-x-0.5 translate-y-0.5 text-white" />
              </div>
            </div>

            {/* কার্ড হেডার */}
            <div className="text-center">
              <div className="inline-flex flex-wrap items-center justify-center gap-2">
                <span className="rounded-full border border-[#00F0FF]/25 bg-[#0052FF]/20 px-3 py-1 text-[11.5px] font-medium tracking-normal text-[#BAE6FD]">
                  ধাপ ০২ • এক্সক্লুসিভ বোনাস
                </span>
                <span className="rounded-full border border-[#00F0FF]/30 bg-[#00F0FF]/12 px-2.5 py-1 text-[11px] font-semibold tracking-normal text-[#7DD3FC] shadow-[0_0_16px_rgba(0,240,255,0.2)]">
                  গুরুত্বপূর্ণ • বাদ দেবেন না
                </span>
              </div>

              <h2 className="mt-3.5 text-[20px] font-semibold leading-[1.4] tracking-normal text-white sm:text-[22px]">
                আমাদের প্রাইভেট টেলিগ্রাম কমিউনিটিতে যুক্ত হোন
              </h2>

              {/* মেম্বার অ্যাভাটার পিল */}
              <div className="mt-4 flex justify-center">
                <div className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.1] bg-[#060810]/85 py-1.5 pl-2 pr-3.5 backdrop-blur-md">
                  <div className="flex -space-x-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#060810] bg-gradient-to-br from-[#0052FF] to-[#00C8FF] text-[10px] font-semibold text-white">
                      আ
                    </span>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#060810] bg-gradient-to-br from-[#0284C7] to-[#38BDF8] text-[10px] font-semibold text-white">
                      রা
                    </span>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#060810] bg-gradient-to-br from-[#2563EB] to-[#60A5FA] text-[10px] font-semibold text-white">
                      সা
                    </span>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#060810] bg-gradient-to-br from-[#0088CC] to-[#00F0FF] text-[10px] font-semibold text-white">
                      তা
                    </span>
                  </div>
                  <span className="flex items-center gap-1.5 text-[12px] font-medium tracking-normal text-zinc-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#00F0FF] shadow-[0_0_8px_#00F0FF]" />
                    ২৫০+ পাঠক যুক্ত আছেন
                  </span>
                </div>
              </div>
            </div>

            {/* বর্ণনা */}
            <p className="mt-5 text-center text-[13.5px] font-normal leading-[1.75] tracking-normal text-[#B0B8CC] sm:text-[14px]">
              বইটি পড়া শুরু করার আগেই আমাদের প্রাইভেট কমিউনিটিতে যুক্ত হয়ে নিন। এটি আপনার প্যাকেজেরই গুরুত্বপূর্ণ অংশ—এখানে যা যা পাচ্ছেন:
            </p>

            {/* ৩টি বেনিফিট লিস্ট (ডিপ অবসিডিয়ান গ্লাস ইনসেট) */}
            <div className="mt-5 space-y-3 rounded-2xl border border-white/[0.08] bg-[#06080F]/75 p-4 backdrop-blur-md">
              <div className="flex items-start gap-3">
                <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-[#00F0FF]/20 bg-[#0052FF]/15 text-[#00F0FF]">
                  <Sparkles className="h-3.5 w-3.5" />
                </span>
                <p className="text-[13.5px] leading-[1.75] tracking-normal text-[#B4BCD0]">
                  <span className="font-semibold text-white">
                    বইয়ের পরবর্তী সব আপডেট:
                  </span>{" "}
                  ভবিষ্যতে নতুন অধ্যায় বা পরিবর্ধিত সংস্করণ এলে এখানেই সবার আগে একদম ফ্রিতে দেওয়া হবে।
                </p>
              </div>

              <div className="h-px w-full bg-white/[0.06]" />

              <div className="flex items-start gap-3">
                <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-[#00F0FF]/20 bg-[#0052FF]/15 text-[#00F0FF]">
                  <FileText className="h-3.5 w-3.5" />
                </span>
                <p className="text-[13.5px] leading-[1.75] tracking-normal text-[#B4BCD0]">
                  <span className="font-semibold text-white">
                    ২-মিনিটের পকেট চিট শিট:
                  </span>{" "}
                  পুরো বইয়ের সারসংক্ষেপ গ্রুপের পিন পোস্টে দেওয়া আছে, যা যেকোনো জরুরি আলোচনার আগে কাজে লাগবে।
                </p>
              </div>

              <div className="h-px w-full bg-white/[0.06]" />

              <div className="flex items-start gap-3">
                <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-[#00F0FF]/20 bg-[#0052FF]/15 text-[#00F0FF]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                </span>
                <p className="text-[13.5px] leading-[1.75] tracking-normal text-[#B4BCD0]">
                  <span className="font-semibold text-white">
                    নিয়মিত সাইকোলজি লেসন (MIND BRIEF):
                  </span>{" "}
                  বইয়ের বাইরেও প্রতি সপ্তাহে বাস্তব জীবনের নতুন সাইকোলজিক্যাল কৌশল ও কেস-স্টাডি এখানে শেয়ার করা হবে।
                </p>
              </div>
            </div>

            {/* Workly Pro কার্ড স্টাইল আল্ট্রা-কনট্রাস্ট গ্লোয়িং CTA বাটন */}
            <div className="mt-auto pt-5">
              <a
                href={telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleTelegramClick}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-[14.5px] font-semibold tracking-normal text-[#050814] shadow-[0_0_32px_rgba(0,220,255,0.4),0_10px_24px_rgba(0,0,0,0.45),inset_0_-2px_0_rgba(0,82,255,0.12)] transition-all hover:bg-[#EBF8FF] hover:shadow-[0_0_42px_rgba(0,240,255,0.58)] active:scale-[0.98]"
              >
                {step2Done ? (
                  <CheckCircle2 className="h-4 w-4 text-[#0052FF]" />
                ) : (
                  <Send className="h-4 w-4 text-[#0052FF]" />
                )}
                <span>প্রাইভেট টেলিগ্রাম কমিউনিটিতে যুক্ত হোন</span>
                <ArrowUpRight className="h-4 w-4 text-[#0052FF]" />
              </a>

              <p className="mt-3 text-center text-[12px] leading-relaxed tracking-normal text-zinc-400">
                এই পেজটি বন্ধ করে দিলে পরবর্তীতে এক্সক্লুসিভ লিংকটি খুঁজে পেতে অসুবিধা হতে পারে, তাই এখনই যুক্ত হয়ে নিন।
              </p>
            </div>
          </div>
        </section>

        {/* ৫. লেখকের ব্যক্তিগত বার্তা (Author's Note — অবসিডিয়ান বেন্টো গ্লাস কার্ড) */}
        <section className="mx-auto mt-10 max-w-4xl">
          <div className="relative overflow-hidden rounded-[26px] border border-white/[0.08] bg-gradient-to-b from-[#0D1019] to-[#08090E] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-2xl sm:p-8">
            <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#00F0FF]/35 to-transparent" />
            <div className="pointer-events-none absolute -right-20 -bottom-20 h-56 w-56 rounded-full bg-[#0052FF]/[0.12] blur-3xl" />

            <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-7">
              {/* লেখকের প্রোফাইল অ্যাভাটার */}
              <div className="flex shrink-0 items-center gap-3.5 sm:flex-col sm:items-center sm:text-center">
                {authorPhotoUrl ? (
                  <img
                    src={authorPhotoUrl}
                    alt="আব্দুল্লাহ মারাব"
                    className="h-14 w-14 rounded-2xl border border-[#00F0FF]/30 object-cover shadow-[0_0_24px_rgba(0,82,255,0.35)] sm:h-16 sm:w-16"
                  />
                ) : (
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#38BDF8]/30 bg-gradient-to-br from-[#0052FF]/35 to-[#00F0FF]/10 text-base font-semibold text-white shadow-[0_0_26px_rgba(0,82,255,0.3),inset_0_1px_0_rgba(255,255,255,0.25)] sm:h-16 sm:w-16">
                    AM
                  </div>
                )}

                <div className="sm:mt-1">
                  <p className="text-[14.5px] font-semibold tracking-normal text-white">
                    আব্দুল্লাহ মারাব
                  </p>
                  <p className="text-[12px] tracking-normal text-zinc-400">
                    লেখক ও প্রতিষ্ঠাতা, Octavelo
                  </p>
                </div>
              </div>

              {/* বার্তা */}
              <div className="flex-1 sm:border-l sm:border-white/[0.07] sm:pl-7">
                <span className="inline-block text-[12px] font-medium tracking-normal text-[#38BDF8]">
                  লেখকের পক্ষ থেকে ছোট্ট একটি কথা
                </span>

                <blockquote className="mt-2.5 text-[14.5px] font-normal leading-[1.85] tracking-normal text-zinc-200 sm:text-[15.5px]">
                  “মানুষ তর্কে যুক্তির অভাবে নয়, বরং প্রতিপক্ষের মনস্তত্ত্ব না বোঝার কারণে হারে। আমার অনুরোধ থাকবে, বইটি শুধু পড়ে রেখে দেবেন না। প্রথম অধ্যায়টি পড়ার পর থেকেই একটি করে কৌশল বাস্তব জীবনে প্রয়োগ করে দেখুন। আপনার অভিজ্ঞতা কিংবা যেকোনো প্রশ্ন আমাদের টেলিগ্রাম কমিউনিটিতে জানাতে ভুলবেন না। আপনার শান্ত ও প্রভাবশালী পথচলার জন্য শুভকামনা।”
                </blockquote>
              </div>
            </div>
          </div>
        </section>

        {/* ৬. কুইক স্টার্ট গাইড (Workly অবসিডিয়ান মিনিমাল ৩-কার্ড রো) */}
        <section className="mx-auto mt-14 max-w-4xl">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00F0FF]/20 bg-[#0052FF]/10 px-3 py-1 text-[10.5px] font-semibold tracking-[0.14em] text-[#7DD3FC] uppercase">
              QUICK START GUIDE
            </span>
            <h3 className="mt-3 bg-gradient-to-b from-white to-[#B8C4DC] bg-clip-text text-[20px] font-semibold leading-[1.4] tracking-normal text-transparent sm:text-[24px]">
              সর্বোচ্চ ফলাফল পেতে যেভাবে শুরু করবেন
            </h3>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-b from-[#0E1018] to-[#08090D] p-5 shadow-[0_16px_40px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.08)] transition-colors hover:border-[#00F0FF]/25">
              <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[#00F0FF]/25 bg-[#0052FF]/15 text-[12.5px] font-semibold text-[#7DD3FC] shadow-[0_0_16px_rgba(0,82,255,0.3)]">
                ০১
              </span>
              <h4 className="mt-4 text-[15px] font-semibold leading-[1.45] tracking-normal text-white">
                আজ রাতে শুরু করুন
              </h4>
              <p className="mt-2 text-[13.5px] leading-[1.75] tracking-normal text-zinc-400">
                মাত্র ১৫ মিনিট সময় নিয়ে ১ম অধ্যায়টি মনোযোগ দিয়ে পড়ে শেষ করুন।
              </p>
            </div>

            <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-b from-[#0E1018] to-[#08090D] p-5 shadow-[0_16px_40px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.08)] transition-colors hover:border-[#00F0FF]/25">
              <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[#00F0FF]/25 bg-[#0052FF]/15 text-[12.5px] font-semibold text-[#7DD3FC] shadow-[0_0_16px_rgba(0,82,255,0.3)]">
                ০২
              </span>
              <h4 className="mt-4 text-[15px] font-semibold leading-[1.45] tracking-normal text-white">
                কাল বাস্তবে প্রয়োগ করুন
              </h4>
              <p className="mt-2 text-[13.5px] leading-[1.75] tracking-normal text-zinc-400">
                কাজের বা ব্যক্তিগত আলোচনায় ‘৩-সেকেন্ড নীরবতা’ রুলটি অন্তত একবার প্রয়োগ করে দেখুন।
              </p>
            </div>

            <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-b from-[#0E1018] to-[#08090D] p-5 shadow-[0_16px_40px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.08)] transition-colors hover:border-[#00F0FF]/25">
              <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[#00F0FF]/25 bg-[#0052FF]/15 text-[12.5px] font-semibold text-[#7DD3FC] shadow-[0_0_16px_rgba(0,82,255,0.3)]">
                ০৩
              </span>
              <h4 className="mt-4 text-[15px] font-semibold leading-[1.45] tracking-normal text-white">
                গ্রুপে অভিজ্ঞতা শেয়ার করুন
              </h4>
              <p className="mt-2 text-[13.5px] leading-[1.75] tracking-normal text-zinc-400">
                ফলাফল কিংবা যেকোনো প্রশ্ন আমাদের প্রাইভেট টেলিগ্রাম কমিউনিটিতে জানান।
              </p>
            </div>
          </div>
        </section>

        {/* ফুটার */}
        <footer className="mt-16 border-t border-white/[0.06] pt-8 text-center">
          <p className="text-[12px] tracking-normal text-zinc-500">
            © {new Date().getFullYear()} Octavelo • VIP Onboarding Preview
          </p>
        </footer>
      </main>
    </div>
  );
}
