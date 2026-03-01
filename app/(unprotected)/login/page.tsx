"use client";
import React, { useState } from 'react'
import { User, Mail, ArrowRight, Zap } from "lucide-react";

interface FormData {
    fullName: string;
    email: string;
}

interface FieldProps {
    label: string;
    id: keyof FormData;
    icon: React.ElementType;
    type?: string;
    placeholder: string;
    value: string;
    onChange: (id: keyof FormData, value: string) => void;
}

const Field: React.FC<FieldProps> = ({
    label,
    id,
    icon: Icon,
    type = "text",
    placeholder,
    value,
    onChange,
}) => (
    <div className="flex flex-col gap-1.5">
        <label htmlFor={id} className="text-xs font-semibold text-zinc-400 tracking-wide uppercase">
            {label}
        </label>
        <div className="relative group">
            <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-violet-400 transition-colors duration-200" />
            <input
                id={id}
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={(e) => onChange(id, e.target.value)}
                className="w-full bg-[#111120] border border-[#1e1e32] rounded-xl pl-10 pr-4 py-3
          text-sm text-zinc-200 placeholder:text-zinc-600
          focus:outline-none focus:border-violet-500/60 focus:ring-1 focus:ring-violet-500/30
          hover:border-[#2e2e4a] transition-all duration-200"
            />
        </div>
    </div>
);

const Login: React.FC = () => {
    const [form, setForm] = useState<FormData>({ fullName: "", email: "" });

    const handleChange = (id: keyof FormData, value: string) => {
        setForm((prev) => ({ ...prev, [id]: value }));
    };

    const handleSubmit = () => {
        console.log("Submitting:", form);
    };

    return (
        <div className="grain min-h-screen flex items-center justify-center px-4 py-10 relative">
            <div className="glow-blob-1" />
            <div className="glow-blob-2" />

            {/* Card */}
            <div className="relative z-10 w-full max-w-[460px] animate-fade-up">

                {/* Top accent line */}
                <div className="h-px w-full bg-gradient-to-r from-transparent via-violet-500/50 to-transparent mb-0" />

                <div className="rounded-2xl border border-[#1e1e32] bg-[#0c0c15] overflow-hidden shadow-2xl shadow-black/60">

                    {/* Header */}
                    <div className="px-8 pt-8 pb-6 border-b border-[#1e1e32] relative overflow-hidden">
                        <div
                            className="absolute inset-0 opacity-100"
                            style={{
                                background:
                                    "radial-gradient(ellipse at top left, rgba(124,58,237,0.12) 0%, transparent 60%), radial-gradient(ellipse at bottom right, rgba(0,229,160,0.06) 0%, transparent 60%)",
                            }}
                        />
                        <div className="relative z-10">
                            {/* Brand */}
                            <div className="flex items-center gap-2 mb-5">
                                <div className="relative w-7 h-7 rounded-lg bg-gradient-to-br from-violet-600 to-emerald-400 flex items-center justify-center">
                                    <Zap className="w-3.5 h-3.5 text-white" />
                                </div>
                                <span className="text-sm font-bold tracking-wide text-zinc-300">CodeScreen</span>
                            </div>

                            <h1 className="text-2xl font-bold text-white leading-tight mb-1.5">
                                Let&apos;s get started 👋
                            </h1>
                            <p className="text-sm text-zinc-500">
                                Fill in your details to begin your technical interview
                            </p>
                        </div>
                    </div>

                    {/* Body */}
                    <div className="px-8 py-6 flex flex-col gap-4">
                        <Field
                            label="Full Name"
                            id="fullName"
                            icon={User}
                            placeholder="John Doe"
                            value={form.fullName}
                            onChange={handleChange}
                        />
                        <Field
                            label="Email Address"
                            id="email"
                            icon={Mail}
                            type="email"
                            placeholder="johndoe@gmail.com"
                            value={form.email}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Footer */}
                    <div className="px-8 pb-8">
                        <button
                            onClick={handleSubmit}
                            className="group w-full flex items-center justify-center gap-2 py-3.5 rounded-xl
                bg-gradient-to-r from-[#00e5a0] to-[#00c880] text-black font-bold text-sm
                transition-all duration-200 hover:shadow-lg hover:shadow-emerald-500/25
                hover:-translate-y-0.5 active:translate-y-0"
                        >
                            Continue to Interview
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </button>

                        {/* Step dots */}
                        <div className="flex justify-center gap-2 mt-5">
                            {[0, 1, 2, 3].map((i) => (
                                <div
                                    key={i}
                                    className={`h-1.5 rounded-full transition-all duration-300 ${i === 0 ? "w-6 bg-[#00e5a0]" : "w-1.5 bg-[#1e1e32]"
                                        }`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;