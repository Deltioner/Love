import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { GoogleAnalytics } from '@next/third-parties/google';
import { Analytics } from '@vercel/analytics/react'; // استيراد Vercel Analytics

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "My Memories App",
  description: "A professional database for people and memories",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* محتوى الصفحة (page.tsx) سيظهر هنا */}
        {children}

        {/* تتبع أداء الزوار عبر Vercel */}
        <Analytics />
      </body>

      {/* تتبع إحصائيات جوجل */}
      <GoogleAnalytics gaId="G-N45V7XYMR5" />
    </html>
  );
}