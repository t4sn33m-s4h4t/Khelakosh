"use client";
import { useState } from "react";

export default function SuggestForm() {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [details, setDetails] = useState("");

  if (sent) {
    return (
      <div className="form-ok">
        <strong>ধন্যবাদ!</strong> আপনার সাজেশনটি লেখা হয়েছে — তবে এটি এখনো
        কোথাও পাঠানো বা সংরক্ষণ করা হয়নি, কারণ এই সাইটে কোনো সার্ভার বা
        ডেটাবেস নেই। ভবিষ্যতে সাজেশন পাঠানোর ব্যবস্থা যুক্ত হলে এটি কাজ
        করবে।
      </div>
    );
  }

  return (
    <form
      className="suggest-form"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <div>
        <label htmlFor="sg-name">খেলার নাম</label>
        <input
          id="sg-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="যেমন: বাঘবন্দি"
          required
        />
      </div>
      <div>
        <label htmlFor="sg-details">নিয়ম, খেলোয়াড় সংখ্যা ও সরঞ্জাম (যা জানেন)</label>
        <textarea
          id="sg-details"
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="খেলাটি কীভাবে খেলা হয়, কতজন খেলে, কী কী লাগে — সংক্ষেপে লিখুন।"
          required
        />
      </div>
      <div>
        <button type="submit" className="btn">
          সাজেশন জমা দিন
        </button>
      </div>
      <p style={{ fontSize: 13, color: "var(--muted)", margin: 0 }}>
        এই ফর্মটি এখন শুধু আপনার ব্রাউজারে কাজ করে — সাজেশন কোথাও পাঠানো
        হয় না।
      </p>
    </form>
  );
}
