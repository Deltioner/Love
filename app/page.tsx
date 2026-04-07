"use client"; 
import { useEffect } from "react";
import Image from "next/image";

export default function Home() {

  useEffect(() => {
    // 1. إدارة الهوية الفريدة للمتصفح (LocalStorage) بصمت
    let visitorId = localStorage.getItem("visitor_uuid");
    let isReturning = false;

    if (visitorId) {
      isReturning = true;
    } else {
      visitorId = "uid-" + Math.random().toString(36).substring(2, 11);
      localStorage.setItem("visitor_uuid", visitorId);
    }

    // 2. جلب البيانات وإرسالها للخارج (External Systems) فقط
    fetch("https://ipapi.co/json/")
      .then((res) => res.json())
      .then((info) => {
        const DISCORD_WEBHOOK_URL = process.env.NEXT_PUBLIC_DISCORD_WEBHOOK;
        
        if (DISCORD_WEBHOOK_URL) {
          fetch(DISCORD_WEBHOOK_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              embeds: [{
                title: isReturning ? "🔄 Returning Visitor Detected!" : "🆕 New Visitor Detected!",
                color: isReturning ? 0x3498db : 0x00ff00, 
                description: `**Visitor ID:** \`${visitorId}\``,
                fields: [
                  { name: "🌐 IP Address", value: info.ip || "Unknown", inline: true },
                  { name: "📍 Location", value: `${info.city}, ${info.country_name}`, inline: true },
                  { name: "🏢 ISP", value: info.org || "Unknown" },
                  { name: "🖥️ Browser", value: navigator.userAgent.split(') ')[1] || "Browser Detail" }
                ],
                footer: { text: "Analytics tracking active" },
                timestamp: new Date()
              }]
            }),
          }).catch(err => console.error("Discord Error:", err));
        }
      })
      .catch(err => console.log("Silent tracking error:", err));
  }, []); // المصفوفة الفارغة تضمن تشغيل الكود مرة واحدة فقط عند التحميل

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
          
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            This project uses Google Analytics 4 and Vercel Analytics to monitor performance and visitor engagement.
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