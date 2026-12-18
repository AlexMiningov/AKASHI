"use client";

import { useState } from "react";
import { USDT_TRC20 } from "@/lib/content";

export function UsdtPayment({ column = false }: { column?: boolean }) {
  const [copied, setCopied] = useState(false);

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(USDT_TRC20.address);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="payment"
      data-settle
      className="rounded-[28px] border border-white/12 bg-black/75 p-5 text-white shadow-[0_16px_50px_rgba(0,0,0,0.28)] backdrop-blur-md md:p-8"
    >
      <p className="text-sm text-[#D7BC8A]">Оплата</p>
      <h2 className="mt-3 font-serif text-2xl leading-tight font-medium tracking-[-0.03em] lg:text-3xl">
        Оплата сессии в USDT
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-white/75">
        Переводите после короткого согласования задачи в Telegram. Токен USDT
        (TRC-20). Перевод в другой сети не зачисляется.
      </p>

      <div
        className={`mt-5 flex gap-4 rounded-2xl bg-[#f4f1ea] p-4 text-[#141414] ${column ? "flex-col" : "flex-col sm:flex-row sm:items-center sm:p-5"}`}
      >
        <img
          src="/payment/usdt-trc20.svg"
          alt="QR-код для перевода USDT в сети Tron"
          width={168}
          height={168}
          className="size-40 shrink-0 bg-white p-2"
        />
        <div className="min-w-0">
          <p className="text-sm font-medium tracking-[0.04em] text-[#5c5348] uppercase">
            {USDT_TRC20.token} · {USDT_TRC20.standard}
          </p>
          <p className="mt-2 text-sm text-[#5c5348]">Адрес</p>
          <p className="mt-1 font-mono text-sm leading-relaxed break-all text-[#141414]">
            {USDT_TRC20.address}
          </p>
          <button
            type="button"
            onClick={copyAddress}
            className="mt-4 inline-flex h-11 cursor-pointer items-center rounded-full bg-[#141414] px-5 text-sm font-medium text-[#D7BC8A]"
          >
            {copied ? "Адрес скопирован" : "Скопировать адрес"}
          </button>
        </div>
      </div>
    </section>
  );
}
