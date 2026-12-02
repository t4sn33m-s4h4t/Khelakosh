import type { Metadata } from "next";
import Link from "next/link";
import { Hind_Siliguri, Noto_Serif_Bengali } from "next/font/google";
import "./globals.css";

const hind = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind",
  display: "swap",
});

const serifBn = Noto_Serif_Bengali({
  subsets: ["bengali", "latin"],
  weight: ["600", "700"],
  variable: "--font-serif-bn",
  display: "swap",
});

export const metadata: Metadata = {
  title: "খেলাকোষ — বাংলাদেশের গ্রাম্য খেলা",
  description:
    "বাংলাদেশের প্রাচীন, ঐতিহ্যবাহী ও আধুনিক গ্রাম্য খেলার সংগ্রহশালা — প্রতিটি খেলার নিয়ম, খেলোয়াড় সংখ্যা ও প্রয়োজনীয় সরঞ্জাম বাংলায়।",
  icons: { icon: "/favicon.svg" },
  metadataBase: new URL("https://khelakosh.vercel.app"),
  openGraph: {
    title: "খেলাকোষ — বাংলাদেশের গ্রাম্য খেলা",
    description:
      "কাবাডি, ডাংগুলি, কানামাছি, লুকোচুরি, সাত চারা, লুডু, ক্যারামসহ ৪৫টি গ্রাম্য খেলার নিয়ম ও সরঞ্জাম।",
    url: "https://khelakosh.vercel.app",
    siteName: "খেলাকোষ",
    type: "website",
    locale: "bn_BD",
    images: [
      {
        url: "https://raw.githubusercontent.com/t4sn33m-s4h4t/Khelakosh/main/screenshot.png",
        width: 1280,
        height: 800,
        alt: "খেলাকোষ — বাংলাদেশের গ্রাম্য খেলা",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "খেলাকোষ — বাংলাদেশের গ্রাম্য খেলা",
    description:
      "কাবাডি, ডাংগুলি, কানামাছি, লুকোচুরি, সাত চারা, লুডু, ক্যারামসহ ৪৫টি গ্রাম্য খেলার নিয়ম ও সরঞ্জাম।",
    images: ["https://raw.githubusercontent.com/t4sn33m-s4h4t/Khelakosh/main/screenshot.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="bn">
      <body className={`${hind.variable} ${serifBn.variable}`}>
        <header className="site-header">
          <div className="wrap header-inner">
            <Link href="/" className="logo">
              <span className="logo-mark">খে</span>
              <span>
                <span className="logo-name">খেলাকোষ</span>
                <span className="logo-sub">বাংলাদেশের গ্রাম্য খেলা</span>
              </span>
            </Link>
            <nav className="nav">
              <Link href="/">হোম</Link>
              <Link href="/khela">সব খেলা</Link>
              <Link href="/sompor-ke">সম্পর্কে</Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <div className="wrap">
            <p>
              <strong>খেলাকোষ</strong> — বাংলাদেশের গ্রাম্য খেলার সংগ্রহশালা।
              তথ্যসূত্র: বাংলাপিডিয়া (Folk Games), UNESCO ঢাকা — Traditional
              Games of Bangladesh (২০১৭), দ্য ডেইলি স্টার, দ্য ফাইন্যান্সিয়াল
              এক্সপ্রেস, বাংলাদেশ পোস্ট।
            </p>
            <p className="footer-note">
              যেসব খেলার পূর্ণ নিয়মের নির্ভরযোগ্য সূত্র পাওয়া যায়নি, সেগুলো
              “যাচাই-অসম্পূর্ণ” চিহ্নসহ রাখা হয়েছে — নিয়ম অনুমান করে লেখা হয়নি।
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
