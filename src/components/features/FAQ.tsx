"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
  {
    question: "How do I find the cheapest flights?",
    answer: "Our search engine compares prices across hundreds of airlines and travel agencies. For the best deals, try to be flexible with your travel dates and book in advance."
  },
  {
    question: "Are there any hidden fees?",
    answer: "No, MW Travel is completely transparent. The price you see includes all mandatory taxes and fees. We earn a small commission from our partners at no extra cost to you."
  },
  {
    question: "Do you guarantee visa approval?",
    answer: "No, MW Travel does not guarantee visa approval. Approval is strictly at the discretion of the respective embassy or consulate. We provide guides and document checklists to help you prepare the strongest application possible."
  },
  {
    question: "How do eSIMs work?",
    answer: "An eSIM is a digital SIM card that allows you to activate a cellular plan without having to use a physical nano-SIM. Once purchased, you'll receive a QR code to scan and activate your data plan instantly."
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 bg-[#F8FAFC]">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="text-3xl font-bold text-center mb-12 text-[#0F172A]">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="bg-white rounded-xl shadow-sm border overflow-hidden"
            >
              <button
                className="w-full px-6 py-4 text-left flex justify-between items-center focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-medium text-[#0F172A]">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="h-5 w-5 text-[#D4AF37]" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-[#64748B]" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4 text-[#64748B] text-sm">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
