import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { GoogleAnalytics } from '@next/third-parties/google'; // استيراد المكون الرسمي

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
        {/* سيظهر المحتوى هنا */}
        {children}
      </body>

      {/* هذا المكون يقوم بإضافة كود التتبع الخاص بك G-N45V7XYMR5 بشكل احترافي */}
      <GoogleAnalytics gaId="G-N45V7XYMR5" />
    </html>
  );
}