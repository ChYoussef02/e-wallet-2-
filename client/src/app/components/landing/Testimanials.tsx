"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { useState } from "react";
import user1 from "@/app/assets/Avatar.png";
import user2 from "@/app/assets/Avatar (1).png";
import user3 from "@/app/assets/Avatar (2).png";
import user4 from "@/app/assets/Avatar (3).png";

const testimonials = [
  {
    name: "Patricia Seli",
    feedback:
      "I really like this e-wallet app because it's incredibly convenient. I can easily send payments in just a few taps!",
    image: user1,
    rating: 5,
  },
  {
    name: "Farhan Ibrahim",
    feedback:
      "I feel secure using this wallet app. The encryption technology makes me confident that my data is always safe.",
    image: user2,
    rating: 5,
  },
  {
    name: "Ricky Emensyah",
    feedback:
      "I once encountered an issue, but customer support was amazing! They responded quickly and resolved my issue.",
    image: user3,
    rating: 4,
  },
  {
    name: "Maher Waladet",
    feedback:
      "This wallet app isn't limited to just payments; it tracks my expenses too. The analytics help me stay on top of my finances.",
    image: user4,
    rating: 5,
  },
];

const faqs = [
  {
    question: "What is E-wallet ?",
    answer:
      "  e-wallet is an app that allows you to store money, make payments, and perform other financial transactions electronically through your mobile device.",
  },
  { question: "How to Download the E-Wallet App ?", answer: "You can download the  E-wallet app from the Google Play Store for Android devices and the Apple App Store for iOS devices. Simply search for E-wallet, install the app, and follow the setup instructions to create your account." },
  { question: "Can I Transfer Money From E-Wallet To My Bank Account ?", answer: "Yes, you can transfer money from your E-wallet to your linked bank account. Go to the Transfer section in the app, select Withdraw to Bank, enter your bank details and the amount, and confirm the transaction. Processing times may vary depending on your bank." },
  { question: "Is E-wallet compatible with all types of Devices ?", answer: "E-wallet is compatible with most Android and iOS devices. To ensure a smooth experience, make sure your device meets the minimum system requirements and has an active internet connection." },
  { question: "How Can I Contact E-wallet If I had a Problem ?", answer: "If you encounter any issues, you can reach out to our customer support team through:   📧 Email: support@E-wallet.com 📞 Phone: +1 234 567 890 💬 Live Chat: Chat Bot is in the right corner where you can ask him any further questions "},



];

const TestimonialsFAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section>
    {/* Testimonials Section */}
    <div
      className="w-full bg-cover bg-center py-16 text-white"
      style={{
        backgroundImage: "url('/Frame.png')",
      }}
    >
      <div className="text-center mb-10">
        <p className="text-gray-200 font-semibold">⭐ Testimonial</p>
        <h2 className="text-3xl md:text-4xl font-bold">
          What Our Happy Users Say
        </h2>
      </div>

      <div className="px-6 md:px-20">
        <Swiper
          modules={[Pagination, Navigation]}
          pagination={{ clickable: true }}
          navigation
          spaceBetween={30}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {testimonials.map((testimonial, index) => (
            <SwiperSlide key={index}>
              <div className="bg-white text-black p-6 rounded-xl shadow-lg h-full">
                <p className="text-sm">{testimonial.feedback}</p>
                <div className="flex items-center gap-3 mt-4">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    width={40}
                    height={40}
                    className="rounded-full"
                  />
                  <div>
                    <h4 className="font-bold text-sm">{testimonial.name}</h4>
                    <p className="text-yellow-500 text-xs">
                      ⭐ {testimonial.rating}.0
                    </p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>

      {/* FAQ Section */}
      <div className="py-16 px-6 md:px-20 text-center text-black" id="faq">
        <p className="text-orange-500 font-semibold">⭐ Questions</p>
        <h2 className="text-3xl md:text-4xl font-bold mt-2">Frequently Asked Questions</h2>

        {/* FAQ Accordion */}
        <div className="mt-8 space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border rounded-lg overflow-hidden cursor-pointer"
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            >
              <div className="bg-white px-6 py-4 flex justify-between items-center">
                <h4 className="font-medium">{faq.question}</h4>
                <span className="text-gray-400">{openIndex === index ? "▲" : "▼"}</span>
              </div>
              {openIndex === index && faq.answer && (
                <div className="px-6 py-3 bg-gray-100 text-left">{faq.answer}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsFAQ;
