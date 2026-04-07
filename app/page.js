"use client"; 
import { useEffect, useState } from "react";
import Image from "next/image";

export default function Home() {
  const [visitorInfo, setVisitorInfo] = useState<any>(null);

  useEffect(() => {
    // 1. جلب بيانات الزائر من الـ API
    fetch("https://ipapi.co/json/")
      .then((res) => res.json())
      .then((info) => {
        setVisitorInfo(info);

        // 2. استدعاء رابط الويب هوك من متغيرات البيئة
        const DISCORD_WEBHOOK_URL = process.env.NEXT_PUBLIC_DISCORD_WEBHOOK;
        
        // التصحيح: نتحقق فقط من وجود الرابط قبل محاولة الإرسال
        if (DISCORD_WEBHOOK_URL) {
          fetch(DISCORD_WEBHOOK_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              embeds: [{
                title: "🚨 New Visitor Detected!",
                color: 0x00ff00, // لون أخضر
                fields: [
                  { name: "IP Address", value: info.ip || "Unknown", inline: true },
                  { name: "Location", value: `${info.city}, ${info.country_name}`, inline: true },
                  { name: "ISP", value: info.org || "Unknown" },
                  { name: "Browser", value: navigator.userAgent }
                ],
                timestamp: new Date()
              }]
            }),
          }).catch(err => console.error("Discord Webhook Error:", err));
        }
      })
      .catch(err => console.log("Error fetching IP:", err));
  }, []);

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black min-h-screen">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start shadow-xl">
        
        <Image
          className="dark:invert mb-8"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />

        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Welcome to my Personal Project
          </h1>
          
          {visitorInfo && (
            <div className="p-4 bg-zinc-100 dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800 text-sm">
              <p className="text-zinc-500">Your connection is being optimized from:</p>
              <p className="font-mono text-blue-600 dark:text-blue-400">
                {visitorInfo.city}, {visitorInfo.country_name} ({visitorInfo.ip})
              </p>
            </div>
          )}

          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            This project tracks visitor analytics and stores memories using Google Analytics 4 and custom IP tracking.
          </p>
        </div>

        <div className="flex flex-col gap-4 mt-8 text-base font-medium sm:flex-row">
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-black text-white px-5 transition-colors hover:bg-zinc-800 dark:bg-white dark:text-black md:w-[158px]"
            href="/memories"
          >
            Go to Memories
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
            href="/photos"
          >
            View Photos
          </a>
        </div>
      </main>
    </div>
  );
}