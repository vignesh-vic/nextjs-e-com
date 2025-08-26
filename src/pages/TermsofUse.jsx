import React, { useState } from "react";

const Termsofuse = () => {
  const [modalContent, setModalContent] = useState({ title: "", details: [] });
  const [isOpen, setIsOpen] = useState(false);

  const openModal = (title, details) => {
    setModalContent({ title, details });
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  return (
    <div className="p-8 container mx-auto max-w-6xl">
      <h1 className="text-3xl font-semibold text-center mb-8 text-gray-900">
        ZetBazar Terms of Use
      </h1>
      <p className="text-lg text-center mb-12 text-gray-700">
        Learn about the terms and conditions that guide our online services.
      </p>
      <hr className="border-gray-300 mb-12" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {[
          {
            title: "Customer Service Policies",
            content:
              "Our policies ensure a smooth shopping experience. Learn about returns, delivery, and support.",
            details: [
              "24/7 Assistance: Our support team is available round the clock.",
              "Multiple Contact Options: Reach us via phone, email, or live chat.",
              "Quick Resolution: We prioritize resolving customer issues efficiently.",
              "Customer-Centric Approach: Your satisfaction is our priority.",
              "Comprehensive Guidance: Assistance from order placement to post-purchase support.",
            ],
          },
          {
            title: "Privacy Policy",
            content: "Your privacy matters. Understand how we collect, store, and protect your data.",
            details: [
              "We collect personal information to improve our services.",
              "All payment data is encrypted for secure transactions.",
              "We do not sell or share your data with third parties for marketing.",
              "Customers can update or request deletion of their data anytime.",
              "Our privacy policy is updated regularly as per regulations.",
            ],
          },
          {
            title: "Payment & Refund Policies",
            content: "Learn how transactions are processed and our refund guidelines for every purchase.",
            details: [
              "Accepted Payments: Credit/debit cards, UPI, digital wallets.",
              "Secure Payments: Encrypted transactions through trusted gateways.",
              "Refunds for defective, damaged, or incorrect items.",
              "Refunds processed within 7 business days after verification.",
              "Partial refunds may apply for specific cases.",
            ],
          },
          {
            title: "Shipping & Delivery Policies",
            content: "Understand our shipping timelines, delivery processes, and tracking options.",
            details: [
              "Standard delivery within 3-7 business days.",
              "Express delivery available in select locations.",
              "Real-time tracking available on all orders.",
              "Free shipping on orders above a certain value.",
              "Contactless delivery options available.",
            ],
          },
          {
            title: "User Responsibilities & Guidelines",
            content: "Learn about the guidelines for responsible usage of our platform. Violation of these guidelines may result in account  termination",
            details: [
              "Users must provide accurate and up-to-date information.",
              "Prohibited activities include fraud, spamming, and misuse of services.",
              "Respect community guidelines and other users.",
              "Unauthorized resale of products is strictly prohibited.",
              "Violations may result in account suspension or legal action.",
            ],
          },
          {
            title: "Intellectual Property & Copyright Policies",
            content: "Learn about the intellectual property rights and copyright policies on our platform.",
            details: [
              "All content on ZetBazar is protected by copyright laws.",
              "Users cannot copy, reproduce, or distribute content without permission.",
              "Trademarks and brand assets cannot be used without authorization.",
              "Copyright infringement may lead to content removal or legal action.",
              "Users can report intellectual property violations through our support channel.",
            ],
          },
        ].map((item, index) => (
          <div
            key={index}
            className="bg-white shadow-xl rounded-xl p-6 hover:shadow-2xl transition-shadow border border-gray-200"
          >
            <h2 className="text-2xl font-semibold mb-4 text-gray-800 ">
              {item.title}
            </h2>
            <p className="text-gray-600 mb-6">{item.content}</p>
            <button
              onClick={() => openModal(item.title, item.details)}
              className="text-blue-600 hover:underline font-medium"
            >
              Learn More &gt;
            </button>
          </div>
        ))}
      </div>

      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-8 rounded-2xl shadow-2xl max-w-3xl w-full border border-gray-300">
            <h2 className="text-3xl font-bold mb-6 text-gray-900 text-center border border-gray-300 py-4 rounded-md">
              {modalContent.title}
            </h2>
            <ul className="list-disc list-inside text-gray-700 mb-8">
              {modalContent.details.map((detail, index) => (
                <li key={index} className="mb-2">{detail}</li>
              ))}
            </ul>
            <div className="text-center">
              <button
                onClick={closeModal}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Termsofuse;