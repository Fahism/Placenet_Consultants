import React from 'react';

// Architecture Stub: PlaceNet Consultants Dual-Portal Platform
export default function PlaceNetHome() {
  return (
    <main className="min-h-screen bg-white">
      {/* 1. Header & Dynamic Navigation */}
      <header className="fixed top-4 inset-x-0 z-50 flex justify-center px-4">
        <nav className="flex items-center gap-6 rounded-full border border-gray-200/80 bg-white/80 px-6 py-2.5 backdrop-blur-md shadow-sm">
          <span className="font-bold text-blue-900 tracking-tight">PlaceNet</span>
          <div className="hidden md:flex items-center gap-5 text-sm font-medium text-gray-600">
            <a href="#about" className="hover:text-blue-600">About</a>
            <a href="#journey" className="hover:text-blue-600">Journey</a>
            <a href="#services" className="hover:text-blue-600">Services</a>
            <a href="#process" className="hover:text-blue-600">Process</a>
            <a href="#career" className="hover:text-blue-600">Career</a>
            <a href="#testimonials" className="hover:text-blue-600">Testimonials</a>
            <a href="#contact" className="hover:text-blue-600">Contact</a>
          </div>
          <a
            href="/international"
            className="rounded-full bg-blue-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 transition"
          >
            International ↗
          </a>
        </nav>
      </header>

      {/* 2. Hero & Value Proposition */}
      <section className="pt-32 pb-20 text-center px-4">
        <h1 className="text-5xl md:text-6xl font-serif text-slate-900 tracking-tight">
          We Invest. <br />
          We Bring You <span className="underline decoration-blue-500">the Best.</span>
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-slate-600 text-lg">
          Your trusted global talent partner since 2005. Connecting businesses with exceptional
          professionals through personalised recruitment and proven expertise.
        </p>
      </section>

      {/* 3. Representative Core Modules */}
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-8 border border-slate-200 rounded-2xl bg-slate-50">
          <h2 className="text-xl font-bold text-slate-900">Domestic Recruitment Engine</h2>
          <p className="mt-2 text-slate-600 text-sm">
            Permanent Hiring, C-Suite Executive Search, and RPO solutions across India.
          </p>
        </div>
        <div className="p-8 border border-slate-200 rounded-2xl bg-slate-50">
          <h2 className="text-xl font-bold text-slate-900">International Representation</h2>
          <p className="mt-2 text-slate-600 text-sm">
            Cross-Border Sourcing and In-Country University Representation.
          </p>
        </div>
      </div>
    </main>
  );
}
