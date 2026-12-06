"use client";

import { useEffect, useRef, useState } from "react";
import { identity } from "@/lib/site";

type Message = {
  role: "user" | "bot";
  text: string;
};

const CHIPS = ["Website design?", "Google My Business", "Pricing", "SEO help"];

function replyFor(input: string): string {
  const text = input.toLowerCase();

  if (/^(hi|hello|hey|namaste|good (morning|afternoon|evening))/.test(text)) {
    return `Hello! I'm the WebSetu Business Assistant. I can help with website design & development, e-commerce, Google My Business, SEO, Google Ads, branding and maintenance. What would you like to know?`;
  }

  if (/logo|branding|brand identity|graphic design/.test(text)) {
    return `We create logos, brand identity, colour and typography, and marketing creatives that keep your business consistent across web, social and print.`;
  }

  if (/google my business|gmb|google business|google maps|listing|business profile/.test(text)) {
    return `We create and optimise your Google Business Profile, complete verification, add categories, photos, services and posts, and guide you on reviews so nearby customers can find and contact you. Call ${identity.phone} for help.`;
  }

  if (/seo|ranking|search engine|local seo|organic/.test(text)) {
    return `Our SEO is technical + on-page + content-led, including local SEO and Google Business optimisation. Most businesses see movement in 2–4 months; we report monthly on rankings, traffic and leads.`;
  }

  if (/google ads|ppc|paid|ads|adwords/.test(text)) {
    return `We manage Google Search, display and local campaigns with conversion tracking and monthly reports, clearly separating our management fee from your ad spend.`;
  }

  if (/social|instagram|facebook|linkedin/.test(text)) {
    return `We manage social media with on-brand content, scheduling, engagement and monthly reporting across Instagram, Facebook, LinkedIn, X and Google Posts.`;
  }

  if (/ecommerce|e-commerce|online store|shop|store/.test(text)) {
    return `We build e-commerce stores with product catalogues, secure payments, shipping, order management and admin training. An e-commerce store starts at ₹34,999.`;
  }

  if (/website|web design|web development|redesign|webpage|website rebuild/.test(text)) {
    return `WebSetu builds fast, mobile-first websites tailored to your business. A standard business website takes 2–4 weeks and starts at ₹14,999. Share your goals or call ${identity.phone} for a free consultation.`;
  }

  if (/mobile app|android app|ios app|app development/.test(text)) {
    return `We build Android and iOS apps with UI/UX, API integration, testing, app store submission and ongoing support, starting at ₹49,999.`;
  }

  if (/maintenance|support|update|backup|security|hosting|domain/.test(text)) {
    return `Our maintenance plans cover software updates, backups, security scans, uptime monitoring, small content changes and monthly reports from ₹2,999/month. We can also manage your domain, hosting and business email.`;
  }

  if (/price|pricing|fees|fee|cost|charge|quote|how much/.test(text)) {
    return `Pricing depends on scope. A business website starts at ₹14,999, an e-commerce store at ₹34,999, Google My Business setup at ₹2,999, and maintenance from ₹2,999/month. We share a clear proposal. Call ${identity.phone} or WhatsApp us for an estimate.`;
  }

  if (/contact|call|phone|whatsapp|email|human|talk/.test(text)) {
    return `You can reach the WebSetu team at ${identity.phone}, WhatsApp ${identity.whatsapp}, or email ${identity.email}. We are available Monday to Saturday, 10:00 AM to 6:00 PM.`;
  }

  return `I can help with website design & development, e-commerce, Google My Business, local SEO, Google Ads, social media, branding, maintenance, domain and hosting. For a specific answer, call ${identity.phone} or email ${identity.email} — our team will assist you directly.`;
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "bot",
      text: `Hello! I'm the WebSetu Business Assistant — your web & digital growth assistant. Ask me anything about website design, Google My Business, SEO, Google Ads or maintenance, and I'll help you right away! 🙂`,
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const messagesRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    document.body.classList.toggle("ca-chat-open", open);
    return () => document.body.classList.remove("ca-chat-open");
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 80);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  useEffect(() => {
    const box = messagesRef.current;
    if (box) box.scrollTop = box.scrollHeight;
  }, [messages, typing, open]);

  function send(rawText: string) {
    const text = rawText.trim();
    if (!text || typing) return;

    setMessages((current) => [...current, { role: "user", text }]);
    setInput("");
    setTyping(true);

    window.setTimeout(() => {
      setMessages((current) => [
        ...current,
        { role: "bot", text: replyFor(text) },
      ]);
      setTyping(false);
    }, 650);
  }

  return (
    <div
      id="ca-chat"
      className={`ca-chat-widget print:hidden${open ? " ca-chat-open" : ""}`}
    >
      <div
        id="ca-chat-panel"
        className={`ca-chat-panel${open ? "" : " hidden"}`}
        role="dialog"
        aria-label="WebSetu Business Assistant"
      >
        <div className="ca-chat-header bg-navy px-4 py-3.5 flex items-center gap-3 shrink-0">
          <div className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/business-assistant.svg"
              alt="WebSetu Business Assistant"
              className="w-11 h-11 rounded-2xl bg-white shadow"
            />
            <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-accent border-2 border-navy" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-white font-bold text-sm leading-tight">
              WebSetu <span className="text-amberbrand">Business Assistant</span>
            </div>
            <div className="text-[11px] text-slate-300 truncate">
              Online · Web guidance
            </div>
          </div>
          <a
            href={identity.phoneLink}
            aria-label="Call WebSetu team"
            className="w-8 h-8 rounded-full bg-white/10 text-white hover:bg-white/20 flex items-center justify-center transition"
          >
            <i className="fa-solid fa-phone text-xs" />
          </a>
          <button
            type="button"
            aria-label="Close chat"
            onClick={() => setOpen(false)}
            className="w-8 h-8 rounded-full bg-white/10 text-white hover:bg-white/20 flex items-center justify-center transition"
          >
            <i className="fa-solid fa-minus text-sm" />
          </button>
        </div>

        <div className="px-3 pt-3 pb-1 flex gap-2 overflow-x-auto shrink-0">
          {CHIPS.map((chip) => (
            <button
              type="button"
              key={chip}
              onClick={() => send(chip)}
              className="ca-chip shrink-0 px-3 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-orange-700 text-[11px] font-medium hover:bg-orange-100"
            >
              {chip}
            </button>
          ))}
        </div>

        <div
          ref={messagesRef}
          id="ca-chat-messages"
          className="flex-1 overflow-y-auto px-3 py-3 space-y-3 bg-slate-50"
        >
          {messages.map((message, index) => (
            <div
              key={`${message.role}-${index}`}
              className={`flex gap-2 items-start ${
                message.role === "user" ? "justify-end" : ""
              }`}
            >
              {message.role === "bot" ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/business-assistant.svg"
                    alt=""
                    className="w-7 h-7 rounded-lg shrink-0"
                  />
                  <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-sm px-3 py-2 text-xs leading-5 text-slate-700 shadow-sm max-w-[85%]">
                    {message.text}
                  </div>
                </>
              ) : (
                <div className="bg-accent text-navy rounded-2xl rounded-tr-sm px-3 py-2 text-xs leading-5 shadow-sm max-w-[85%]">
                  {message.text}
                </div>
              )}
            </div>
          ))}

          {typing ? (
            <div className="flex gap-2 items-center" id="ca-typing">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/business-assistant.svg"
                alt=""
                className="w-7 h-7 rounded-lg"
              />
              <div className="bg-white border border-slate-200 rounded-2xl px-3 py-2.5 shadow-sm flex gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400 ca-dot" />
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400 ca-dot" />
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400 ca-dot" />
              </div>
            </div>
          ) : null}
        </div>

        <div className="px-3 pb-2 pt-1 border-t border-slate-100 bg-white shrink-0">
          <div className="text-[10px] text-slate-500 mb-1.5">
            Need a human? Reach us directly:
          </div>
          <div className="flex gap-2">
            <a
              href={`https://wa.me/${identity.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1 px-2 py-2 rounded-lg bg-[#25D366] text-white text-[11px] font-semibold hover:brightness-105 transition"
            >
              <i className="fa-brands fa-whatsapp" /> WhatsApp
            </a>
            <a
              href={identity.phoneLink}
              className="flex-1 inline-flex items-center justify-center gap-1 px-2 py-2 rounded-lg bg-navy text-white text-[11px] font-semibold hover:bg-slate-800 transition"
            >
              <i className="fa-solid fa-phone" /> Call
            </a>
            <a
              href={`mailto:${identity.email}?subject=Enquiry%20for%20WebSetu`}
              className="flex-1 inline-flex items-center justify-center gap-1 px-2 py-2 rounded-lg bg-accent text-navy text-[11px] font-semibold hover:brightness-105 transition"
            >
              <i className="fa-regular fa-envelope" /> Email
            </a>
          </div>
        </div>

        <form
          className="p-3 border-t border-slate-100 bg-white flex gap-2 shrink-0"
          onSubmit={(event) => {
            event.preventDefault();
            send(input);
          }}
        >
          <input
            ref={inputRef}
            type="text"
            maxLength={500}
            autoComplete="off"
            placeholder="Type your question..."
            value={input}
            onChange={(event) => setInput(event.target.value)}
            className="flex-1 min-w-0 rounded-xl border border-slate-300 px-3 py-2.5 text-xs outline-none focus:border-accent focus:ring-2 focus:ring-orange-100"
          />
          <button
            type="submit"
            aria-label="Send message"
            className="w-10 h-10 shrink-0 rounded-xl bg-accent text-navy flex items-center justify-center hover:brightness-105 transition"
          >
            <i className="fa-solid fa-paper-plane text-sm" />
          </button>
        </form>
      </div>

      <button
        type="button"
        aria-label="Open WebSetu Business Assistant chat"
        onClick={() => setOpen(true)}
        className={`group flex items-center gap-2 rounded-full bg-navy text-white shadow-2xl hover:brightness-110 transition pr-3 sm:pr-4 py-1.5 ${
          open ? "hidden" : ""
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/business-assistant.svg"
          alt="WebSetu Business Assistant"
          className="w-9 h-9 rounded-xl bg-white shrink-0"
        />
        <span className="text-xs font-semibold whitespace-nowrap">
          WebSetu <span className="text-amberbrand">Business Assistant</span>
        </span>
      </button>
    </div>
  );
}
