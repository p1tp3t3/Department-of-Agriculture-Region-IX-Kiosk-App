import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, KeyRound, ArrowLeft, RefreshCw, MailIcon } from "lucide-react";
import { router } from "@inertiajs/react";
import { APICall } from "@/helpers/api-caller";

const OTP = (props) => {
  const {
    length = 6,
    title = "Verify code",
    subtitle = "Enter the one-time code we sent to you.",
    maskedDestination = "••••••••@gmail.com",
    autoFocus = true,
    disabled = false,
    error = "",
    onBack = () => router.visit('/login'),
    onResend,
    onSubmit = (code) => {
        setIsSubmitting(true)
        new APICall({
            link: '/otp-verification/verify',
            data: { pin: code },
            onSuccess: () => {
                router.visit('/password-recovery')
            },
            onError: (e) => {
                setIsSubmitting(false)
            }
        }).send()
    },
  } = props;

  const [digits, setDigits] = useState(Array.from({ length }, () => ""));
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [shake, setShake] = useState(false);

  const inputsRef = useRef([]);
  const code = useMemo(() => digits.join(""), [digits]);
  const isComplete = useMemo(() => digits.every((d) => d !== ""), [digits]);

  useEffect(() => {
    if (autoFocus && inputsRef.current?.[0]) inputsRef.current[0].focus();
  }, [autoFocus]);

  useEffect(() => {
    if (error) {
      setShake(true);
      const t = setTimeout(() => setShake(false), 500);
      return () => clearTimeout(t);
    }
  }, [error]);

  const focusIndex = (i) => {
    const el = inputsRef.current?.[i];
    if (el) el.focus();
  };

  const updateAt = (i, val) => {
    setDigits((prev) => {
      const next = [...prev];
      next[i] = val;
      return next;
    });
  };

  const clearAll = () => {
    setDigits(Array.from({ length }, () => ""));
    focusIndex(0);
  };

  const handleChange = (i, e) => {
    if (disabled) return;
    const raw = e.target.value ?? "";
    const onlyDigits = raw.replace(/\D/g, "");

    if (onlyDigits.length <= 1) {
      updateAt(i, onlyDigits);
      if (onlyDigits && i < length - 1) focusIndex(i + 1);
      return;
    }

    const chunk = onlyDigits.slice(0, length);
    setDigits((prev) => {
      const next = [...prev];
      for (let idx = 0; idx < length; idx++) {
        next[idx] = chunk[idx] ?? next[idx] ?? "";
      }
      return next;
    });
    const nextFocus = Math.min(chunk.length, length - 1);
    focusIndex(nextFocus);
  };

  const handleKeyDown = (i, e) => {
    if (disabled) return;

    if (e.key === "Backspace") {
      if (digits[i]) {
        updateAt(i, "");
        return;
      }
      if (i > 0) {
        focusIndex(i - 1);
        updateAt(i - 1, "");
      }
      return;
    }

    if (e.key === "ArrowLeft") {
      e.preventDefault();
      if (i > 0) focusIndex(i - 1);
      return;
    }

    if (e.key === "ArrowRight") {
      e.preventDefault();
      if (i < length - 1) focusIndex(i + 1);
      return;
    }

    if (e.key === "Enter") {
      e.preventDefault();
      if (isComplete) void handleSubmit();
    }
  };

  const handlePaste = (e) => {
    if (disabled) return;
    const pasted = (e.clipboardData?.getData("text") ?? "").replace(/\D/g, "");
    if (!pasted) return;

    e.preventDefault();
    const chunk = pasted.slice(0, length).split("");
    setDigits((prev) => {
      const next = [...prev];
      for (let i = 0; i < length; i++) next[i] = chunk[i] ?? "";
      return next;
    });
    focusIndex(Math.min(chunk.length, length - 1));
  };

  const handleSubmit = () => {
    if (disabled || isSubmitting) return;

    if (!isComplete) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }

    onSubmit?.(code);
  };

  return (
    <div className="min-h-[100vh] w-full flex items-center justify-center px-4 py-10 bg-green-700">
      <motion.div
        initial={{ opacity: 0, y: 10, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
        className="w-full max-w-md"
      >
        <div className="rounded-2xl border-[2px] border-yellow-400 bg-white shadow-sm">
          {/* Header */}
          <div className="p-6 border-b border-zinc-100">
            <div className="flex items-start gap-3">
              <div className="h-11 w-11 rounded-2xl border border-zinc-200 bg-zinc-50 flex items-center justify-center">
                <ShieldCheck className="h-5 w-5 text-zinc-800" />
              </div>

              <div className="flex-1">
                <div className="flex items-center justify-between gap-3">
                  <h1 className="text-xl font-semibold text-zinc-900">{title}</h1>

                  <button
                    type="button"
                    onClick={onBack}
                    disabled={!onBack || disabled}
                    className="inline-flex items-center gap-2 text-sm text-zinc-600 hover:text-zinc-900 disabled:opacity-50 disabled:hover:text-zinc-600"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back
                  </button>
                </div>

                <p className="mt-1 text-sm text-zinc-600">{subtitle}</p>

                <div className="mt-3 inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm text-zinc-700">
                  <MailIcon className="h-4 w-4" />
                  <span className="font-medium">Sent to</span>
                  <span className="text-zinc-900">{maskedDestination}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="p-6">
            <motion.div
              animate={shake ? { x: [0, -8, 8, -6, 6, -3, 3, 0] } : { x: 0 }}
              transition={{ duration: 0.45 }}
              className="flex flex-col items-center"
            >
              <div className="w-full">
                <div className="flex items-center justify-center gap-2 sm:gap-3">
                  {digits.map((d, i) => {
                    const hasError = Boolean(error);
                    const base =
                      "h-12 w-11 sm:h-12 sm:w-12 rounded-2xl border text-center text-lg font-semibold outline-none transition";
                    const state = disabled
                      ? "bg-zinc-100 border-green-200 text-zinc-500"
                      : hasError
                      ? "border-green-300 bg-red-50 focus:border-red-400 focus:ring-4 focus:ring-red-100"
                      : d
                      ? "border-green-300 bg-white focus:border-green-400 focus:ring-4 focus:ring-zinc-100"
                      : "border-green-200 bg-white focus:border-green-400 focus:ring-4 focus:ring-zinc-100";

                    return (
                      <motion.input
                        key={i}
                        ref={(el) => (inputsRef.current[i] = el)}
                        value={d}
                        inputMode="numeric"
                        autoComplete="one-time-code"
                        onChange={(e) => handleChange(i, e)}
                        onKeyDown={(e) => handleKeyDown(i, e)}
                        onPaste={handlePaste}
                        disabled={disabled}
                        aria-label={`OTP digit ${i + 1}`}
                        className={`${base} ${state}`}
                        maxLength={length}
                        whileFocus={{ scale: 1.03 }}
                        transition={{ type: "spring", stiffness: 400, damping: 26 }}
                      />
                    );
                  })}
                </div>

                <AnimatePresence>
                  {error ? (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="mt-3 text-center text-sm text-red-600"
                    >
                      {error}
                    </motion.div>
                  ) : null}
                </AnimatePresence>

                <div className="mt-5 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={clearAll}
                    disabled={disabled}
                    className="inline-flex items-center gap-2 text-sm text-zinc-600 hover:text-zinc-900 disabled:opacity-50 disabled:hover:text-zinc-600"
                  >
                    <KeyRound className="h-4 w-4" />
                    Clear
                  </button>

                  <button
                    type="button"
                    onClick={onResend}
                    disabled={!onResend || disabled}
                    className="inline-flex items-center gap-2 text-sm text-zinc-600 hover:text-zinc-900 disabled:opacity-50 disabled:hover:text-zinc-600"
                  >
                    <RefreshCw className="h-4 w-4" />
                    Resend
                  </button>
                </div>
              </div>

              <motion.button
                type="button"
                onClick={handleSubmit}
                disabled={disabled || !isComplete || isSubmitting}
                whileTap={{ scale: 0.98 }}
                className="mt-6 w-full rounded-2xl bg-green-700 px-4 py-3 text-sm font-semibold text-white shadow-sm transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Verifying…" : "Verify"}
              </motion.button>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default OTP;