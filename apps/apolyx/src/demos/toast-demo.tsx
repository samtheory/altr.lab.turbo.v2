"use client";

import { ToastCustomizer } from "@altr/apolyx";

export default function ToastDemo() {
  return (
    <div className="flex h-full min-h-72 w-full items-stretch justify-center self-stretch">
      <ToastCustomizer className="h-full w-full max-w-lg" />
    </div>
  );
}
