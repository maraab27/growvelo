{/* ১. টপ নেভিগেশন বার */}
      <header className="relative z-10 border-b border-white/[0.07] bg-[#05060A]/60 backdrop-blur-xl">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3.5 sm:px-6">
          {/* গোল হাইলাইটেড লোগো */}
          <div className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.16] bg-gradient-to-b from-[#141A2E] to-[#080B14] p-2 shadow-[0_0_22px_rgba(0,180,255,0.22),inset_0_1px_1px_rgba(255,255,255,0.28)] ring-1 ring-[#38BDF8]/25 sm:h-11 sm:w-11">
            <div className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_20%,rgba(56,189,248,0.24),transparent_65%)]" />
            <img
              src={logoUrl}
              alt="Octavelo"
              className="relative h-full w-full object-contain"
            />
          </div>

          {/* অভিজাত ডার্ক-গ্লাস Direct Support বাটন (সবুজ হোয়াটসঅ্যাপ অনলাইন ডটসহ) */}
          <a
            href={whatsappSupportUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-xl border border-white/[0.12] bg-[#0B0F18]/80 px-3.5 py-2 text-[12.5px] font-medium tracking-wide text-zinc-100 shadow-[0_4px_20px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl transition-all duration-300 hover:border-[#25D366]/45 hover:bg-[#0D1615]/90 hover:text-white hover:shadow-[0_0_22px_rgba(37,211,102,0.18),inset_0_1px_0_rgba(255,255,255,0.16)] active:scale-[0.98] sm:px-4 sm:text-[13px]"
          >
            {/* লাইভ হোয়াটসঅ্যাপ গ্রিন অনলাইন ডট */}
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#25D366] shadow-[0_0_10px_#25D366]" />
            </span>

            <span>Direct Support</span>

            {/* সূক্ষ্ম হোয়াটসঅ্যাপ আইকন */}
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
          {/* সবুজ ভেরিফাইড ব্যাজ (কম কার্ভ: rounded-lg) */}
          <div className="inline-flex items-center gap-2 rounded-lg border border-emerald-400/30 bg-emerald-500/[0.09] px-3.5 py-1.5 shadow-[0_0_24px_rgba(16,185,129,0.16),inset_0_1px_0_rgba(167,243,208,0.18)] backdrop-blur-xl">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
            </span>
            <span className="text-[10.5px] font-semibold tracking-[0.14em] text-emerald-300 uppercase sm:text-[11px]">
              PAYMENT VERIFIED • ACCESS UNLOCKED
            </span>
          </div>

          <h1 className="mt-6 bg-gradient-to-b from-white via-white to-[#CBD5E1] bg-clip-text text-[30px] font-semibold leading-[1.2] tracking-[-0.02em] text-transparent drop-shadow-[0_6px_28px_rgba(0,110,255,0.28)] sm:text-[46px]">
            You Made a Rare Choice
          </h1>

          <p className="mx-auto mt-5 max-w-[600px] text-[14.5px] font-normal leading-[1.9] tracking-normal text-[#B3BDD4] sm:text-[15.5px]">
            পৃথিবীর ৯৯% মানুষ সারাজীবন শুধু আবেগ আর গলার জোরে তর্ক করে, আর দিনশেষে সম্পর্ক ও মানসিক শান্তি দুটোই হারায়। জীবনের সবচেয়ে গুরুত্বপূর্ণ কাজ হলো নিজেকে গড়ে তোলা, অথচ খুব কম মানুষই সেটার পেছনে সত্যিকারের গুরুত্ব দেয়। আজ নিজের ব্যক্তিত্ব গঠনে আপনি যে ছোট্ট বিনিয়োগটি করলেন, সেটিই আপনাকে চারপাশের সবার চেয়ে কয়েক ধাপ এগিয়ে রাখবে। আজকের এই সিদ্ধান্তের প্রভাব আপনি আগামী বহু বছর অনুভব করবেন, আর ভবিষ্যতের আপনি এর জন্য নিজেকেই ধন্যবাদ দেবেন।
          </p>
        </section>
