import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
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
  const personalFacebookUrl = "https://www.facebook.com/AbdullahMaraab";
  const whatsappSupportUrl =
    "https://wa.me/8801853252222?text=%E0%A6%86%E0%A6%B8%E0%A6%B8%E0%A6%BE%E0%A6%B2%E0%A6%BE%E0%A6%AE%E0%A7%81%20%E0%A6%86%E0%A6%B2%E0%A6%BE%E0%A6%87%E0%A6%95%E0%A7%81%E0%A6%AE%2C%20Octavelo%20%E0%A6%87-%E0%A6%AC%E0%A7%81%E0%A6%95%20%E0%A6%B8%E0%A6%82%E0%A6%97%E0%A7%8D%E0%A6%B0%E0%A6%B9%20%E0%A6%A8%E0%A6%BF%E0%A7%9F%E0%A7%87%20%E0%A6%B8%E0%A6%B9%E0%A6%BE%E0%A7%9F%E0%A6%A4%E0%A6%BE%20%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A7%9F%E0%A7%8B%E0%A6%9C%E0%A6%A8%E0%A5%A4";

  // TODO: Octavelo অফিসিয়াল ফেসবুক পেজের আসল লিংক ভিন্ন হলে এখানে বদলে নেবেন
  const facebookPageUrl = "https://www.facebook.com/octavelo";

  // ইন্টার‍্যাক্টিভ অনবোর্ডিং স্টেট
  const [step1Done, setStep1Done] = useState(false);
  const [step2Done, setStep2Done] = useState(false);
  const [focusStep2, setFocusStep2] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const step1Ref = useRef<HTMLElement>(null);
  const step2Ref = useRef<HTMLElement>(null);

  // ৩ডি প্যারালাক্স ও মাউস/স্ক্রল-রিঅ্যাক্টিভ মাইক্রো-ডট ব্যাকগ্রাউন্ড রেফস (৬০/১২০fps স্মুথ GPU মোশন)
  const bgWrapperRef = useRef<HTMLDivElement>(null);
  const dotLayer1Ref = useRef<HTMLDivElement>(null);
  const dotLayer2Ref = useRef<HTMLDivElement>(null);
  const spotlightMaskRef = useRef<HTMLDivElement>(null);
  const spotlightDotsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;
    let isRunning = false;
    let hasPointerMoved = false;

    let targetScrollY = window.scrollY;
    let currScrollY = window.scrollY;

    let targetNormX = 0;
    let targetNormY = 0;
    let currNormX = 0;
    let currNormY = 0;

    let targetSpotX = window.innerWidth * 0.5;
    let targetSpotY = 260;
    let currSpotX = targetSpotX;
    let currSpotY = targetSpotY;

    const updateMobileScrollSpotlight = () => {
      if (!bgWrapperRef.current || hasPointerMoved) return;
      const rect = bgWrapperRef.current.getBoundingClientRect();
      targetSpotX = rect.width * 0.5;
      targetSpotY = Math.max(120, window.innerHeight * 0.54 - rect.top);
    };

    const animate = () => {
      currScrollY += (targetScrollY - currScrollY) * 0.1;
      currNormX += (targetNormX - currNormX) * 0.08;
      currNormY += (targetNormY - currNormY) * 0.08;
      currSpotX += (targetSpotX - currSpotX) * 0.11;
      currSpotY += (targetSpotY - currSpotY) * 0.11;

      // ইনফিনিট সিমলেস প্যারালাক্স (প্যাটার্ন সাইজের সাথে মিলে যাওয়ায় কখনোই ঝাঁকুনি বা গ্যাপ হবে না)
      const layer1Y = -((currScrollY * 0.14) % 16) + currNormY * -10;
      const layer1X = currNormX * -12;

      const layer2Y = -((currScrollY * 0.34) % 16) + currNormY * -24;
      const layer2X = currNormX * -28;

      const t1 = `translate3d(${layer1X.toFixed(2)}px, ${layer1Y.toFixed(2)}px, 0)`;
      const t2 = `translate3d(${layer2X.toFixed(2)}px, ${layer2Y.toFixed(2)}px, 0)`;

      if (dotLayer1Ref.current) {
        dotLayer1Ref.current.style.transform = t1;
      }
      if (spotlightDotsRef.current) {
        spotlightDotsRef.current.style.transform = t1;
      }
      if (dotLayer2Ref.current) {
        dotLayer2Ref.current.style.transform = t2;
      }
      if (spotlightMaskRef.current) {
        spotlightMaskRef.current.style.setProperty(
          "--spot-x",
          `${currSpotX.toFixed(1)}px`
        );
        spotlightMaskRef.current.style.setProperty(
          "--spot-y",
          `${currSpotY.toFixed(1)}px`
        );
      }

      const settled =
        Math.abs(targetScrollY - currScrollY) < 0.08 &&
        Math.abs(targetNormX - currNormX) < 0.001 &&
        Math.abs(targetNormY - currNormY) < 0.001 &&
        Math.abs(targetSpotX - currSpotX) < 0.3 &&
        Math.abs(targetSpotY - currSpotY) < 0.3;

      if (!settled) {
        rafId = window.requestAnimationFrame(animate);
      } else {
        isRunning = false;
      }
    };

    const startLoop = () => {
      if (!isRunning) {
        isRunning = true;
        rafId = window.requestAnimationFrame(animate);
      }
    };

    const handleScroll = () => {
      targetScrollY = window.scrollY;
      updateMobileScrollSpotlight();
      startLoop();
    };

    const handleMouseMove = (e: MouseEvent) => {
      hasPointerMoved = true;
      targetNormX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetNormY = (e.clientY / window.innerHeight - 0.5) * 2;

      if (bgWrapperRef.current) {
        const rect = bgWrapperRef.current.getBoundingClientRect();
        targetSpotX = e.clientX - rect.left;
        targetSpotY = e.clientY - rect.top;
      }
      startLoop();
    };

    const handleMouseLeave = () => {
      targetNormX = 0;
      targetNormY = 0;
      startLoop();
    };

    updateMobileScrollSpotlight();
    startLoop();

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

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
      {/* ১. ওপরের সবুজ হিরো ব্যাকগ্রাউন্ড (সম্পূর্ণ অক্ষত — নিচে সরাসরি কালো #05060A-এ মিশে যাবে) */}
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

      {/* ২. রেফারেন্স স্টাইল ঘন কার্বন মাইক্রো-ডট ম্যাট্রিক্স + স্মুথ ৩ডি প্যারালাক্স ও মাউস/স্ক্রল ইলুমিনেশন */}
      <div
        ref={bgWrapperRef}
        className="pointer-events-none absolute inset-x-0 top-[415px] bottom-0 overflow-hidden sm:top-[465px]"
        style={{
          maskImage:
            "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 11%, rgba(0,0,0,1) 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 11%, rgba(0,0,0,1) 100%)",
        }}
      >
        {/* লেয়ার ১: প্রাইমারি ঘন স্ট্যাগার্ড কার্বন মাইক্রো-ডট (মোবাইলে স্পষ্ট, ডেস্কটপে ডার্ক ও সংযত) */}
        <div className="absolute inset-0 opacity-95 sm:opacity-60">
          <div
            ref={dotLayer1Ref}
            className="absolute -inset-x-14 -inset-y-12 will-change-transform"
            style={{
              backgroundImage:
                "radial-gradient(circle, rgba(215, 224, 238, 0.16) 0.9px, transparent 1.05px), radial-gradient(circle, rgba(215, 224, 238, 0.16) 0.9px, transparent 1.05px)",
              backgroundSize: "8px 8px",
              backgroundPosition: "0 0, 4px 4px",
            }}
          />
        </div>

        {/* লেয়ার ২: ৩ডি ডেপথ প্যারালাক্স ডট ফিল্ড (স্ক্রল ও মাউসের সাথে ২.৪ গুণ দ্রুত সরে গভীরতা তৈরি করবে) */}
        <div className="absolute inset-0 opacity-85 sm:opacity-55">
          <div
            ref={dotLayer2Ref}
            className="absolute -inset-x-16 -inset-y-14 will-change-transform"
            style={{
              backgroundImage:
                "radial-gradient(circle, rgba(226, 236, 250, 0.14) 1.15px, transparent 1.35px), radial-gradient(circle, rgba(226, 236, 250, 0.14) 1.15px, transparent 1.35px)",
              backgroundSize: "16px 16px",
              backgroundPosition: "0 0, 8px 8px",
            }}
          />
        </div>

        {/* লেয়ার ৩: ইন্টার‍্যাক্টিভ স্পটলাইট ডট রিফ্লেকশন (পিসিতে মাউস ফলো করবে, মোবাইলে স্ক্রলের সাথে গ্লাইড করবে) */}
        <div
          ref={spotlightMaskRef}
          className="absolute inset-0 opacity-85 sm:opacity-95"
          style={
            {
              "--spot-x": "50%",
              "--spot-y": "260px",
              maskImage:
                "radial-gradient(290px circle at var(--spot-x) var(--spot-y), rgba(0,0,0,1) 0%, rgba(0,0,0,0.42) 44%, rgba(0,0,0,0) 74%)",
              WebkitMaskImage:
                "radial-gradient(290px circle at var(--spot-x) var(--spot-y), rgba(0,0,0,1) 0%, rgba(0,0,0,0.42) 44%, rgba(0,0,0,0) 74%)",
            } as React.CSSProperties
          }
        >
          <div
            ref={spotlightDotsRef}
            className="absolute -inset-x-14 -inset-y-12 will-change-transform"
            style={{
              backgroundImage:
                "radial-gradient(circle, rgba(235, 245, 255, 0.36) 1px, transparent 1.15px), radial-gradient(circle, rgba(235, 245, 255, 0.36) 1px, transparent 1.15px)",
              backgroundSize: "8px 8px",
              backgroundPosition: "0 0, 4px 4px",
            }}
          />
        </div>
      </div>

      {/* মিনিমাল গ্লসি ফ্লোটিং টোস্ট */}
      {showToast && (
        <div className="fixed bottom-[110px] left-1/2 z-50 w-[calc(100%-32px)] max-w-md -translate-x-1/2 sm:bottom-6">
          <div className="flex items-start gap-2.5 rounded-2xl border border-[#2AABEE]/35 bg-[#08101C]/95 px-3.5 py-3 shadow-[0_14px_38px_rgba(0,0,0,0.7)] backdrop-blur-2xl sm:gap-3 sm:px-4 sm:py-3.5">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
              <Check className="h-3.5 w-3.5" />
            </span>
            <p className="text-[12.5px] font-medium leading-relaxed tracking-normal text-zinc-100 sm:text-[13px]">
              ই-বুক ওপেন হচ্ছে! এবার আপনার ফ্রি আপডেট ও ২-মিনিটের চিট শিট নিতে নিচের কমিউনিটিতে যুক্ত হয়ে নিন।
            </p>
          </div>
        </div>
      )}

      {/* ফ্লোটিং গ্লাস ক্যাপসুল হেডার */}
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
      <main className="relative z-10 mx-auto max-w-3xl px-5 pb-32 pt-9 sm:px-6 sm:pb-16 sm:pt-12">
        {/* হিরো সেকশন (অক্ষত) */}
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

        {/* ডেস্কটপ সবুজ প্রগ্রেস বার */}
        <section className="mt-10 hidden sm:block">
          <div className="relative overflow-hidden rounded-xl border border-emerald-400/[0.16] bg-[#070C0B]/88 px-5 py-3 shadow-[inset_0_1px_0_rgba(167,243,208,0.1)] backdrop-blur-xl">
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

                <div className="mt-2 grid grid-cols-3 gap-2">
                  <div className="flex items-center gap-1.5 text-[12px] font-medium tracking-normal text-emerald-400">
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                      <Check className="h-2.5 w-2.5" />
                    </span>
                    <span className="truncate py-0.5 leading-[1.5]">
                      পেমেন্ট সম্পন্ন
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={scrollToStep1}
                    className={`flex items-center gap-1.5 text-left text-[12px] font-medium tracking-normal transition-colors hover:text-white ${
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
                    <span className="truncate py-0.5 leading-[1.5]">
                      ই-বুক ডাউনলোড
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={scrollToStep2}
                    className={`flex items-center gap-1.5 text-left text-[12px] font-medium tracking-normal transition-colors hover:text-white ${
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
                    <span className="truncate py-0.5 leading-[1.5]">
                      টেলিগ্রাম অ্যাক্সেস
                    </span>
                  </button>
                </div>
              </div>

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

        {/* দুটি থিম-ম্যাচড ডার্ক অবসিডিয়ান VIP পাস কার্ড */}
        <div className="mt-9 space-y-7 sm:mt-11 sm:space-y-8">
          {/* =========================================================
              পাস ০১: ই-বুক ডিজিটাল অ্যাক্সেস পাস
             ========================================================= */}
          <section
            ref={step1Ref}
            className="relative rounded-[22px] border border-[#38BDF8]/28 shadow-[0_22px_55px_rgba(0,0,0,0.68),inset_0_1px_0_rgba(147,197,253,0.22)] transition-colors duration-300 hover:border-[#38BDF8]/45 sm:rounded-[26px]"
          >
            <div
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-[22px] sm:rounded-[26px]"
              style={{
                background:
                  "linear-gradient(160deg, #091326 0%, #060B16 42%, #05060A 100%)",
              }}
            >
              <div
                className="absolute inset-x-0 top-0 h-[260px]"
                style={{
                  background:
                    "radial-gradient(110% 82% at 50% -14%, rgba(0, 102, 255, 0.24) 0%, rgba(0, 180, 255, 0.10) 38%, rgba(8, 22, 48, 0.04) 68%, transparent 88%)",
                }}
              />

              {/* আর্কিটেকচারাল স্কয়ার গ্রিড */}
              <div
                className="absolute inset-0 opacity-75"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(125, 211, 252, 0.048) 1px, transparent 1px), linear-gradient(to bottom, rgba(125, 211, 252, 0.048) 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
                  maskImage:
                    "radial-gradient(100% 90% at 50% 15%, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.42) 55%, rgba(0,0,0,0.04) 92%)",
                  WebkitMaskImage:
                    "radial-gradient(100% 90% at 50% 15%, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.42) 55%, rgba(0,0,0,0.04) 92%)",
                }}
              />

              {/* ডায়াগোনাল মেটালিক লাইটিং শাইন */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(122deg, transparent 20%, rgba(0, 136, 255, 0.032) 39%, rgba(186, 230, 253, 0.068) 48%, rgba(0, 224, 255, 0.028) 56%, transparent 74%)",
                }}
              />

              <div
                className="absolute -right-14 bottom-12 h-44 w-44 rounded-full blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(0, 168, 255, 0.13) 0%, transparent 70%)",
                }}
              />

              <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/65 to-transparent" />
            </div>

            {/* পাসের ওপরের অংশ */}
            <div className="relative z-10 px-4 pb-5 pt-4 sm:px-8 sm:pb-7 sm:pt-6">
              <div className="mb-4 flex items-center justify-between border-b border-sky-200/[0.1] pb-3 sm:mb-6 sm:pb-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8] shadow-[0_0_8px_#38BDF8] sm:h-2 sm:w-2" />
                  <span
                    className="text-[9.5px] font-semibold tracking-[0.16em] text-[#BAE6FD]/90 uppercase sm:text-[10.5px]"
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

              <div className="flex flex-row items-center gap-3.5 sm:gap-7">
                <div className="relative shrink-0">
                  <div className="pointer-events-none absolute -inset-2 rounded-2xl bg-[#0066FF]/22 blur-xl" />
                  <img
                    src={coverUrl}
                    alt="তর্কে জেতার সাইকোলজি: দ্য আল্টিমেট মাস্টারক্লাস ই-বুক কভার"
                    className="relative h-[130px] w-auto rounded-xl border border-sky-200/20 object-contain shadow-[0_14px_30px_rgba(0,0,0,0.6)] sm:h-[196px]"
                  />
                </div>

                <div className="min-w-0 flex-1 text-left">
                  <h2 className="text-[15.5px] font-semibold leading-[1.36] tracking-normal text-white sm:text-[22px]">
                    আপনার কপিটি সংগ্রহ করুন
                  </h2>

                  <p className="mt-1.5 text-[12px] font-normal leading-[1.7] tracking-normal text-[#B3C2DC] sm:mt-2.5 sm:text-[14.5px] sm:leading-[1.85]">
                    ‘তর্কে জেতার সাইকোলজি: দ্য আল্টিমেট মাস্টারক্লাস’ বইটির পূর্ণাঙ্গ সংস্করণ আপনার জন্য প্রস্তুত। নিচের বাটনে ক্লিক করে আপনার কপিটি ডাউনলোড করুন এবং শুরু করুন প্রথম অধ্যায়।
                  </p>

                  <div className="mt-5 hidden sm:block">
                    <div className="flex items-center justify-between text-[11px] font-medium text-[#93C5FD]/85">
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
                            ? "w-full bg-gradient-to-r from-emerald-400 to-[#38BDF8] shadow-[0_0_10px_rgba(52,211,153,0.7)]"
                            : "w-3/4 bg-gradient-to-r from-[#0052FF] via-[#0EA5E9] to-[#00F0FF] shadow-[0_0_10px_rgba(0,180,255,0.6)]"
                        }`}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 sm:hidden">
                <div className="flex items-center justify-between text-[10px] font-medium text-[#93C5FD]/85">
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
                        ? "w-full bg-gradient-to-r from-emerald-400 to-[#38BDF8] shadow-[0_0_10px_rgba(52,211,153,0.7)]"
                        : "w-3/4 bg-gradient-to-r from-[#0052FF] via-[#0EA5E9] to-[#00F0FF] shadow-[0_0_10px_rgba(0,180,255,0.6)]"
                    }`}
                  />
                </div>
              </div>
            </div>

            {/* টিকেট পারফোরেশন লাইন ও দুই পাশের কাটআউট নচ */}
            <div className="relative z-20 flex items-center">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-[11px] top-1/2 h-[20px] w-[20px] -translate-y-1/2 rounded-full border border-[#38BDF8]/28 bg-[#05060A] sm:-left-[15px] sm:h-[28px] sm:w-[28px]"
                style={{ clipPath: "inset(0 0 0 50%)" }}
              />
              <div className="mx-3.5 w-full border-t border-dashed border-[#7DD3FC]/22 sm:mx-5" />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-[11px] top-1/2 h-[20px] w-[20px] -translate-y-1/2 rounded-full border border-[#38BDF8]/28 bg-[#05060A] sm:-right-[15px] sm:h-[28px] sm:w-[28px]"
                style={{ clipPath: "inset(0 50% 0 0)" }}
              />
            </div>

            {/* পাসের নিচের টিয়ার-অফ স্টাব */}
            <div className="relative z-10 rounded-b-[21px] bg-[#04070E]/88 px-4 py-4 sm:rounded-b-[25px] sm:px-8 sm:py-5">
              <div className="flex flex-col items-center justify-between gap-3.5 sm:flex-row sm:gap-5">
                <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
                  <div className="flex items-center gap-2">
                    <svg
                      className="h-3.5 w-9 text-[#38BDF8]/65"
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
                      className="text-[9.5px] font-semibold tracking-[0.14em] text-[#7DD3FC]/85 uppercase sm:text-[10px]"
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
              পাস ০২: প্রাইভেট টেলিগ্রাম VIP ইনভাইট পাস
             ========================================================= */}
          <section
            ref={step2Ref}
            className={`relative rounded-[22px] border transition-all duration-500 sm:rounded-[26px] ${
              focusStep2
                ? "border-[#2AABEE]/70 shadow-[0_0_42px_rgba(42,171,238,0.28),inset_0_1px_0_rgba(186,230,253,0.3)]"
                : "border-[#2AABEE]/30 shadow-[0_22px_55px_rgba(0,0,0,0.68),inset_0_1px_0_rgba(186,230,253,0.22)] hover:border-[#2AABEE]/50"
            }`}
          >
            <div
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-[22px] sm:rounded-[26px]"
              style={{
                background:
                  "linear-gradient(160deg, #071726 0%, #060E18 42%, #05060A 100%)",
              }}
            >
              <div
                className="absolute inset-x-0 top-0 h-[270px]"
                style={{
                  background:
                    "radial-gradient(112% 85% at 50% -14%, rgba(42, 171, 238, 0.26) 0%, rgba(0, 136, 204, 0.14) 38%, rgba(7, 30, 52, 0.05) 68%, transparent 88%)",
                }}
              />

              {/* মাইক্রো ডট-ম্যাট্রিক্স */}
              <div
                className="absolute inset-0 opacity-80"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(125, 211, 252, 0.12) 1px, transparent 1px)",
                  backgroundSize: "16px 16px",
                  maskImage:
                    "radial-gradient(95% 85% at 50% 18%, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.42) 55%, rgba(0,0,0,0.03) 92%)",
                  WebkitMaskImage:
                    "radial-gradient(95% 85% at 50% 18%, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.42) 55%, rgba(0,0,0,0.03) 92%)",
                }}
              />

              {/* ডায়াগোনাল মেটালিক লাইটিং শাইন */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(122deg, transparent 20%, rgba(42, 171, 238, 0.035) 39%, rgba(186, 230, 253, 0.072) 48%, rgba(0, 136, 204, 0.028) 56%, transparent 74%)",
                }}
              />

              <div
                className="absolute -left-14 bottom-12 h-44 w-44 rounded-full blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(42, 171, 238, 0.13) 0%, transparent 70%)",
                }}
              />

              <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#2AABEE]/70 to-transparent" />
            </div>

            {/* পাসের ওপরের মূল অংশ */}
            <div className="relative z-10 px-4 pb-5 pt-4 sm:px-8 sm:pb-7 sm:pt-6">
              <div className="mb-5 flex items-center justify-between border-b border-[#2AABEE]/[0.14] pb-3 sm:mb-6 sm:pb-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2AABEE] shadow-[0_0_8px_#2AABEE] sm:h-2 sm:w-2" />
                  <span
                    className="text-[9.5px] font-semibold tracking-[0.16em] text-[#93D8FA] uppercase sm:text-[10.5px]"
                    style={{
                      fontFamily:
                        "'Inter', system-ui, -apple-system, sans-serif",
                    }}
                  >
                    TELEGRAM VIP • PASS 02
                  </span>
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 rounded-[4px] border px-2 py-0.5 text-[9px] font-semibold tracking-[0.12em] uppercase sm:text-[10px] ${
                    step2Done
                      ? "border-emerald-400/40 bg-emerald-500/20 text-emerald-200"
                      : "border-[#2AABEE]/40 bg-[#2AABEE]/16 text-[#BAE6FD]"
                  }`}
                  style={{
                    fontFamily:
                      "'Inter', system-ui, -apple-system, sans-serif",
                  }}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      step2Done ? "bg-emerald-400" : "bg-[#2AABEE]"
                    }`}
                  />
                  {step2Done ? "ACCESS JOINED" : "PRIVATE INVITE"}
                </span>
              </div>

              {/* মোবাইল ও পিসি দুটোতেই টেলিগ্রাম লোগো শিরোনামের ওপরে সেন্টার্ড থাকবে */}
              <div className="flex flex-col items-center text-center">
                <div className="relative mx-auto flex h-12 w-12 shrink-0 items-center justify-center sm:h-[52px] sm:w-[52px]">
                  <div className="pointer-events-none absolute -inset-2.5 rounded-full bg-[#2AABEE]/30 blur-lg" />
                  <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-[#7DD3FC]/55 bg-gradient-to-b from-[#34B7F1] via-[#2AABEE] to-[#0088CC] shadow-[0_0_24px_rgba(42,171,238,0.45),inset_0_1px_1px_rgba(255,255,255,0.55)] sm:h-[52px] sm:w-[52px]">
                    <Send className="h-5 w-5 -translate-x-0.5 translate-y-0.5 text-white" />
                  </div>
                </div>

                <div className="mt-4 w-full">
                  <h2 className="mx-auto max-w-xl text-[18px] font-semibold leading-[1.38] tracking-normal text-white sm:text-[23px]">
                    আপনার প্রাইভেট ইনভাইটটি এখনই অ্যাক্টিভেট করুন
                  </h2>
                  <p className="mx-auto mt-2.5 max-w-[580px] text-[13px] font-normal leading-[1.82] tracking-normal text-[#B3C4D8] sm:text-[14.5px] sm:leading-[1.85]">
                    বইটির পরবর্তী সব ফ্রি আপডেট, ২-মিনিটের পকেট চিট শিট এবং নিয়মিত প্র্যাকটিক্যাল সাইকোলজি লেসন কেবল আমাদের ভেরিফায়েড পাঠকদের এই প্রাইভেট চ্যানেলেই শেয়ার করা হয়। বাইরে কোনো প্ল্যাটফর্মে এগুলো পাবেন না। এখনই যুক্ত হয়ে আপনার সম্পূর্ণ অ্যাক্সেস নিশ্চিত করুন।
                  </p>
                </div>
              </div>

              <div className="mx-auto mt-5 grid max-w-2xl grid-cols-1 divide-y divide-white/[0.07] rounded-xl border border-[#2AABEE]/[0.16] bg-[#040A12]/72 backdrop-blur-md sm:mt-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:rounded-2xl sm:text-center">
                <div className="flex items-start gap-2.5 px-3.5 py-3 text-left sm:block sm:px-3.5 sm:py-4 sm:text-center">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#2AABEE]/18 text-[#38BDF8] sm:hidden">
                    <Check className="h-2.5 w-2.5 stroke-[2.6]" />
                  </span>
                  <div>
                    <p className="text-[13px] font-semibold leading-snug tracking-normal text-white sm:text-[13.5px]">
                      আজীবন ফ্রি আপডেট
                    </p>
                    <p className="mt-0.5 text-[11.5px] leading-relaxed tracking-normal text-[#9BB2C9] sm:mt-1 sm:text-[12px]">
                      নতুন অধ্যায় ও সংস্করণ সবার আগে
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 px-3.5 py-3 text-left sm:block sm:px-3.5 sm:py-4 sm:text-center">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#2AABEE]/18 text-[#38BDF8] sm:hidden">
                    <Check className="h-2.5 w-2.5 stroke-[2.6]" />
                  </span>
                  <div>
                    <p className="text-[13px] font-semibold leading-snug tracking-normal text-white sm:text-[13.5px]">
                      ২-মিনিটের চিট শিট
                    </p>
                    <p className="mt-0.5 text-[11.5px] leading-relaxed tracking-normal text-[#9BB2C9] sm:mt-1 sm:text-[12px]">
                      পিন পোস্টে রেডি পকেট গাইড
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 px-3.5 py-3 text-left sm:block sm:px-3.5 sm:py-4 sm:text-center">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#2AABEE]/18 text-[#38BDF8] sm:hidden">
                    <Check className="h-2.5 w-2.5 stroke-[2.6]" />
                  </span>
                  <div>
                    <p className="text-[13px] font-semibold leading-snug tracking-normal text-white sm:text-[13.5px]">
                      নিয়মিত MIND BRIEF
                    </p>
                    <p className="mt-0.5 text-[11.5px] leading-relaxed tracking-normal text-[#9BB2C9] sm:mt-1 sm:text-[12px]">
                      সাপ্তাহিক রিয়েল-লাইফ লেসন
                    </p>
                  </div>
                </div>
              </div>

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
                      step2Done ? "text-emerald-300" : "text-[#38BDF8]"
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
                        ? "w-full bg-gradient-to-r from-emerald-400 to-[#38BDF8] shadow-[0_0_10px_rgba(52,211,153,0.7)]"
                        : "w-3/4 bg-gradient-to-r from-[#0088CC] via-[#2AABEE] to-[#7DD3FC] shadow-[0_0_10px_rgba(42,171,238,0.65)]"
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
                  focusStep2 ? "border-[#2AABEE]/70" : "border-[#2AABEE]/30"
                }`}
                style={{ clipPath: "inset(0 0 0 50%)" }}
              />
              <div className="mx-3.5 w-full border-t border-dashed border-[#2AABEE]/28 sm:mx-5" />
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute -right-[11px] top-1/2 h-[20px] w-[20px] -translate-y-1/2 rounded-full border bg-[#05060A] transition-colors duration-500 sm:-right-[15px] sm:h-[28px] sm:w-[28px] ${
                  focusStep2 ? "border-[#2AABEE]/70" : "border-[#2AABEE]/30"
                }`}
                style={{ clipPath: "inset(0 50% 0 0)" }}
              />
            </div>

            {/* পাসের নিচের টিয়ার-অফ স্টাব */}
            <div className="relative z-10 rounded-b-[21px] bg-[#040810]/88 px-4 py-5 sm:rounded-b-[25px] sm:px-8 sm:py-6">
              <div className="flex flex-col items-center">
                <div className="group relative w-full sm:w-auto">
                  <div className="pointer-events-none absolute -inset-0.5 rounded-xl bg-gradient-to-r from-[#0088CC] via-[#2AABEE] to-[#38BDF8] opacity-55 blur-lg transition-all duration-300 group-hover:opacity-90 group-hover:blur-xl" />
                  <a
                    href={telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleTelegramClick}
                    className="relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl border border-[#BAE6FD]/55 bg-gradient-to-r from-[#0088CC] via-[#229ED9] to-[#2AABEE] px-6 py-3.5 text-[14.5px] font-bold leading-none tracking-[0.015em] text-white shadow-[0_8px_24px_rgba(42,171,238,0.44),inset_0_1px_0_rgba(255,255,255,0.5)] transition-all duration-300 hover:brightness-110 active:scale-[0.98] sm:min-w-[300px] sm:gap-2.5 sm:px-8 sm:text-[15px]"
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
              </div>
            </div>
          </section>
        </div>

        {/* =========================================================
            কম্প্যাক্ট, স্লিম ও প্রফেশনাল মিনিমাল ফুটার
           ========================================================= */}
        <footer className="mt-10 sm:mt-12">
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#080A10]/92 px-4 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl sm:px-5 sm:py-4">
            <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="relative h-6 w-6 shrink-0 overflow-hidden rounded-full border border-white/20">
                  <img
                    src={logoUrl}
                    alt="Octavelo"
                    className="h-full w-full rounded-full object-cover"
                  />
                </div>
                <span className="text-[12.5px] font-medium tracking-normal text-zinc-200 sm:text-[13px]">
                  আমাদের সাথে সংযুক্ত থাকুন
                </span>
              </div>

              <span
                className="hidden text-[10px] font-medium tracking-[0.12em] text-zinc-500 uppercase sm:inline"
                style={{
                  fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
                }}
              >
                OCTAVELO HUB
              </span>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {/* ১. ফেসবুক পেজ */}
              <a
                href={facebookPageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-white/[0.025] px-3 py-2 transition-all duration-200 hover:border-[#1877F2]/45 hover:bg-[#1877F2]/[0.09] active:scale-[0.98]"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <svg
                    className="h-3.5 w-3.5 shrink-0 text-[#4B9BFF]"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M13.5 22v-8.2h2.75l.41-3.2H13.5V8.56c0-.93.26-1.56 1.59-1.56h1.7V4.14c-.29-.04-1.31-.14-2.49-.14-2.46 0-4.15 1.5-4.15 4.26v2.34H7.35v3.2h2.8V22h3.35z" />
                  </svg>
                  <span className="truncate text-[11.5px] font-medium text-zinc-200 group-hover:text-white">
                    Facebook Page
                  </span>
                </span>
                <ArrowUpRight className="h-3 w-3 shrink-0 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#60A5FA]" />
              </a>

              {/* ২. টেলিগ্রাম */}
              <a
                href={telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-white/[0.025] px-3 py-2 transition-all duration-200 hover:border-[#2AABEE]/45 hover:bg-[#2AABEE]/[0.09] active:scale-[0.98]"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <svg
                    className="h-3.5 w-3.5 shrink-0 text-[#2AABEE]"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M21.9 4.6c.3-1.2-.5-1.7-1.5-1.3L2.8 10.1c-1.2.5-1.2 1.2-.2 1.5l4.5 1.4 10.5-6.6c.5-.3.9-.1.6.2l-8.5 7.7-.3 4.6c.5 0 .7-.2 1-.5l2.3-2.2 4.8 3.5c.9.5 1.5.2 1.7-.8l2.7-14.3z" />
                  </svg>
                  <span className="truncate text-[11.5px] font-medium text-zinc-200 group-hover:text-white">
                    Telegram
                  </span>
                </span>
                <ArrowUpRight className="h-3 w-3 shrink-0 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#38BDF8]" />
              </a>

              {/* ৩. হোয়াটসঅ্যাপ (+880 1853-252222) */}
              <a
                href={whatsappSupportUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-white/[0.025] px-3 py-2 transition-all duration-200 hover:border-[#25D366]/45 hover:bg-[#25D366]/[0.09] active:scale-[0.98]"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <svg
                    className="h-3.5 w-3.5 shrink-0 text-[#25D366]"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12.031 2C6.508 2 2.016 6.492 2.016 12.015c0 1.765.462 3.488 1.339 5.004L2 22l5.118-1.342a9.975 9.975 0 0 0 4.913 1.296h.004c5.522 0 10.015-4.492 10.015-10.015A9.953 9.953 0 0 0 19.12 4.91 9.954 9.954 0 0 0 12.031 2zm5.882 14.234c-.246.693-1.434 1.326-1.98 1.408-.506.076-1.148.108-1.855-.118-.428-.136-.978-.318-1.685-.623-2.966-1.28-4.902-4.277-5.05-4.474-.148-.197-1.206-1.606-1.206-3.064 0-1.458.763-2.174 1.034-2.47.271-.296.591-.37.788-.37.197 0 .394.002.567.01.182.009.426-.069.667.509.246.591.838 2.044.912 2.192.074.148.123.32.025.517-.099.197-.148.32-.296.493-.148.172-.311.385-.444.517-.148.148-.302.308-.13.604.172.296.766 1.263 1.644 2.046 1.13 1.008 2.083 1.32 2.379 1.468.296.148.468.123.641-.074.172-.197.739-.862.936-1.158.197-.296.394-.246.665-.148.271.099 1.725.813 2.021.961.296.148.493.222.567.345.074.123.074.714-.172 1.407z" />
                  </svg>
                  <span className="truncate text-[11.5px] font-medium text-zinc-200 group-hover:text-white">
                    WhatsApp
                  </span>
                </span>
                <ArrowUpRight className="h-3 w-3 shrink-0 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#25D366]" />
              </a>

              {/* ৪. পার্সোনাল ফেসবুক (Abdullah Maraab) */}
              <a
                href={personalFacebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-white/[0.025] px-3 py-2 transition-all duration-200 hover:border-[#38BDF8]/45 hover:bg-[#0052FF]/[0.1] active:scale-[0.98]"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <svg
                    className="h-3.5 w-3.5 shrink-0 text-[#7DD3FC]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                  <span
                    className="truncate text-[11.5px] font-medium text-zinc-200 group-hover:text-white"
                    style={{
                      fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
                    }}
                  >
                    Abdullah Maraab
                  </span>
                </span>
                <ArrowUpRight className="h-3 w-3 shrink-0 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#7DD3FC]" />
              </a>
            </div>
          </div>

          <p className="mt-4 text-center text-[11px] tracking-normal text-zinc-500">
            © {new Date().getFullYear()} Octavelo • All Rights Reserved
          </p>
        </footer>
      </main>

      {/* মোবাইল সম্পূর্ণ ফ্রোজেন সবুজ বটম প্রগ্রেস বার */}
      <div className="fixed inset-x-3.5 bottom-3 z-40 sm:hidden">
        <div className="relative overflow-hidden rounded-2xl border border-emerald-400/20 bg-[#070D0C]/95 px-3 py-2.5 shadow-[0_14px_36px_rgba(0,0,0,0.85),0_0_22px_rgba(16,185,129,0.18),inset_0_1px_0_rgba(167,243,208,0.14)] backdrop-blur-2xl">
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

          <div className="mt-2 flex items-center justify-between gap-1.5">
            <div className="flex min-w-0 items-center gap-1 text-[10px] font-medium tracking-normal text-emerald-400">
              <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                <Check className="h-2.5 w-2.5" />
              </span>
              <span className="whitespace-nowrap py-0.5 leading-[1.5]">
                পেমেন্ট সম্পন্ন
              </span>
            </div>

            <button
              type="button"
              onClick={scrollToStep1}
              className={`flex min-w-0 items-center gap-1 text-[10px] font-medium tracking-normal transition-colors ${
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
              <span className="whitespace-nowrap py-0.5 leading-[1.5]">
                ই-বুক ডাউনলোড
              </span>
            </button>

            <button
              type="button"
              onClick={scrollToStep2}
              className={`flex min-w-0 items-center gap-1 text-[10px] font-medium tracking-normal transition-colors ${
                step2Done
                  ? "text-emerald-400"
                  : step1Done
                    ? "text-[#38BDF8]"
                    : "text-zinc-400"
              }`}
            >
              <span
                className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full text-[8.5px] font-semibold ${
                  step2Done
                    ? "bg-emerald-500/15 text-emerald-400"
                    : step1Done
                      ? "animate-pulse bg-[#2AABEE]/25 text-[#7DD3FC] ring-1 ring-[#2AABEE]/50"
                      : "bg-white/[0.07] text-zinc-400"
                }`}
              >
                {step2Done ? <Check className="h-2.5 w-2.5" /> : "২"}
              </span>
              <span className="whitespace-nowrap py-0.5 leading-[1.5]">
                টেলিগ্রাম অ্যাক্সেস
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
