import type { Metadata } from "next";
import SuggestForm from "@/components/SuggestForm";
import { TOTAL_GAMES } from "@/data/games";
import { toBn } from "@/lib/bn";

export const metadata: Metadata = {
  title: "সম্পর্কে | খেলাকোষ",
  description:
    "খেলাকোষ কী, তথ্য কোথা থেকে নেওয়া হয়েছে, আর কীভাবে নতুন খেলা সাজেস্ট করবেন।",
};

export default function AboutPage() {
  return (
    <div className="wrap">
      <section className="section">
        <h1 style={{ fontSize: 32, margin: "0 0 6px", color: "var(--green-deep)" }}>
          খেলাকোষ সম্পর্কে
        </h1>
        <p className="section-sub">
          বাংলাদেশের গ্রাম্য খেলার সংগ্রহশালা — যাতে হারিয়ে যাওয়া খেলাগুলো
          ভুলে না যাই।
        </p>

        <div className="about-box">
          <h2>খেলাকোষ কী?</h2>
          <p>
            খেলাকোষ বাংলাদেশের প্রাচীন, ঐতিহ্যবাহী ও আধুনিক গ্রাম্য খেলার
            একটি সংগ্রহশালা। এখানে মোট {toBn(TOTAL_GAMES)}টি খেলা আছে — কাবাডি
            ও ডাংগুলির মতো দলগত খেলা, কানামাছি ও লুকোচুরির মতো শিশুদের খেলা,
            লুডু ও ক্যারামের মতো বোর্ড খেলা, আর পাড়ার টেপ-টেনিস ক্রিকেটের মতো
            আধুনিক গ্রামীণ খেলা। প্রতিটি খেলার পাতায় আছে এর নিয়ম, খেলোয়াড়
            সংখ্যা, প্রয়োজনীয় সরঞ্জাম, ইতিহাস ও বর্তমান অবস্থা — সব বাংলায়।
          </p>
          <p>
            এই সাইটের একটি নীতি আছে: <strong>যা যাচাই করা যায়নি, তা বানিয়ে
            লেখা হয় না।</strong> যেসব খেলার পূর্ণ নিয়মের নির্ভরযোগ্য সূত্র
            পাওয়া যায়নি, সেগুলো “যাচাই-অসম্পূর্ণ” চিহ্নসহ রাখা হয়েছে, শুধু
            যাচাই করা তথ্যটুকু দিয়ে। আর কিছু স্থানীয় নামের নির্ভরযোগ্য সূত্র
            পাওয়া যায়নি বলে সেগুলো এখনো অন্তর্ভুক্ত করা হয়নি — আপনি যদি
            সেসব খেলার নিয়ম জানেন, নিচের ফর্ম থেকে সাজেস্ট করতে পারেন।
          </p>
        </div>

        <div className="about-box">
          <h2>তথ্যসূত্র</h2>
          <p>এই সাইটের তথ্য যাচাই করা হয়েছে এই সূত্রগুলো থেকে:</p>
          <ul>
            <li>বাংলাপিডিয়া — Folk Games (en.banglapedia.org)</li>
            <li>
              UNESCO ঢাকা — <em>Traditional Games of Bangladesh</em> (Lipon ও
              Chakroborthy, ২০১৭)
            </li>
            <li>দ্য ডেইলি স্টার (The Daily Star)</li>
            <li>দ্য ফাইন্যান্সিয়াল এক্সপ্রেস (The Financial Express)</li>
            <li>বাংলাদেশ পোস্ট (Bangladesh Post)</li>
            <li>উইকিপিডিয়া — Bengali traditional games ও সংশ্লিষ্ট নিবন্ধ</li>
          </ul>
          <p>
            প্রতিটি খেলার পাতার নিচে সেই খেলার নির্দিষ্ট সূত্রগুলোর লিংক
            দেওয়া আছে।
          </p>
        </div>

        <div className="about-box">
          <h2>খেলা সাজেস্ট করুন</h2>
          <p>
            আপনার গ্রামে এমন কোনো খেলা কি আছে, যা এখানে নেই? বা কোনো খেলার
            নিয়মে ভুল দেখছেন? নিচে লিখে জানান।
          </p>
          <SuggestForm />
        </div>
      </section>
    </div>
  );
}
