"use client";

import { useState } from "react";

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Security Inquiry from ${formData.company || formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nCompany: ${formData.company}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:admin@rayanhalabi.com?subject=${subject}&body=${body}`;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <main className="min-h-screen bg-[#0a0a0f] text-[#e8e8f0]">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0f]/90 backdrop-blur-sm border-b border-[#1e2030]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-[#00b4d8] flex items-center justify-center">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0a0a0f" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
            </div>
            <span className="font-bold text-lg tracking-tight text-white">Velvox</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-[#9ca3af]">
            <a href="#services" className="hover:text-[#00b4d8] transition-colors">Services</a>
            <a href="#about" className="hover:text-[#00b4d8] transition-colors">About</a>
            <a href="#why-velvox" className="hover:text-[#00b4d8] transition-colors">Why Velvox</a>
            <a href="#contact" className="hover:text-[#00b4d8] transition-colors">Contact</a>
          </div>
          <a
            href="#contact"
            className="text-sm px-4 py-2 rounded border border-[#00b4d8] text-[#00b4d8] hover:bg-[#00b4d8] hover:text-[#0a0a0f] transition-all"
          >
            Get in Touch
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#00b4d8]/10 border border-[#00b4d8]/20 text-[#00b4d8] text-xs font-medium mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00b4d8] animate-pulse"></span>
              Serving Dubai &amp; UAE Businesses
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Protecting Dubai Businesses{" "}
              <span className="text-[#00b4d8]">from Cyber Threats</span>
            </h1>
            <p className="text-lg text-[#9ca3af] mb-8 max-w-2xl leading-relaxed">
              Enterprise-grade cybersecurity tailored for the UAE market. From cloud security to 
              penetration testing — we secure your infrastructure so you can focus on growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-[#00b4d8] text-[#0a0a0f] font-semibold hover:bg-[#0096c7] transition-colors"
              >
                Get a Free Security Audit
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"/>
                  <polyline points="12 5 19 12 12 19"/>
                </svg>
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg border border-[#1e2030] text-[#9ca3af] hover:border-[#00b4d8]/40 hover:text-white transition-all"
              >
                View Services
              </a>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-20 pt-12 border-t border-[#1e2030]">
            {[
              { value: "100+", label: "Audits Completed" },
              { value: "99.9%", label: "Client Satisfaction" },
              { value: "24/7", label: "Incident Response" },
              { value: "ISO 27001", label: "Certified Standards" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-[#6b7280]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-4 sm:px-6 bg-[#0d0d17]">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <div className="text-[#00b4d8] text-sm font-semibold tracking-wider uppercase mb-3">Services</div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Comprehensive Security Solutions
            </h2>
            <p className="text-[#9ca3af] max-w-2xl">
              End-to-end cybersecurity services designed for modern UAE businesses, 
              from startups to enterprises.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                  </svg>
                ),
                title: "Cloud Security",
                description: "Secure your AWS, Azure, and GCP environments with architecture reviews, IAM hardening, and continuous monitoring.",
                tags: ["AWS", "Azure", "GCP"],
              },
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8"/>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                    <line x1="11" y1="8" x2="11" y2="14"/>
                    <line x1="8" y1="11" x2="14" y2="11"/>
                  </svg>
                ),
                title: "Penetration Testing",
                description: "Identify vulnerabilities before attackers do. Web apps, networks, APIs, and social engineering assessments.",
                tags: ["Web Apps", "Network", "API"],
              },
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                    <line x1="8" y1="21" x2="16" y2="21"/>
                    <line x1="12" y1="17" x2="12" y2="21"/>
                  </svg>
                ),
                title: "AI Security",
                description: "Protect AI/ML systems from adversarial attacks, data poisoning, model theft, and prompt injection vulnerabilities.",
                tags: ["LLMs", "ML Models", "Data"],
              },
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                    <polyline points="14 2 14 8 20 8"/>
                    <line x1="16" y1="13" x2="8" y2="13"/>
                    <line x1="16" y1="17" x2="8" y2="17"/>
                    <polyline points="10 9 9 9 8 9"/>
                  </svg>
                ),
                title: "Compliance",
                description: "Navigate UAE regulatory requirements including NCA Essential Cybersecurity Controls and ISO 27001 certification.",
                tags: ["ISO 27001", "NCA", "PDPL"],
              },
            ].map((service) => (
              <div
                key={service.title}
                className="group p-6 rounded-xl bg-[#0a0a0f] border border-[#1e2030] hover:border-[#00b4d8]/30 transition-all hover:bg-[#0a0a14]"
              >
                <div className="w-12 h-12 rounded-lg bg-[#00b4d8]/10 text-[#00b4d8] flex items-center justify-center mb-5 group-hover:bg-[#00b4d8]/20 transition-colors">
                  {service.icon}
                </div>
                <h3 className="font-semibold text-white text-lg mb-3">{service.title}</h3>
                <p className="text-[#6b7280] text-sm leading-relaxed mb-4">{service.description}</p>
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span key={tag} className="text-xs px-2 py-1 rounded bg-[#1e2030] text-[#9ca3af]">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="text-[#00b4d8] text-sm font-semibold tracking-wider uppercase mb-3">About</div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                Deep Expertise,<br />Real-World Experience
              </h2>
              <p className="text-[#9ca3af] leading-relaxed mb-6">
                Velvox was founded by a senior infrastructure security engineer with hands-on 
                experience securing large-scale cloud environments at AWS. With an MSc in 
                Networks &amp; Security, we combine academic rigor with practical knowledge.
              </p>
              <p className="text-[#9ca3af] leading-relaxed mb-8">
                Having worked at the intersection of cloud infrastructure and security at 
                enterprise scale, we understand the threat landscape that modern businesses face — 
                and more importantly, how to defend against it effectively.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { label: "Background", value: "Ex-AWS Security Engineer" },
                  { label: "Education", value: "MSc Networks & Security" },
                  { label: "Specialization", value: "Cloud & Infrastructure" },
                  { label: "Base", value: "Dubai, UAE" },
                ].map((item) => (
                  <div key={item.label} className="p-4 rounded-lg bg-[#0d0d17] border border-[#1e2030]">
                    <div className="text-xs text-[#6b7280] mb-1">{item.label}</div>
                    <div className="text-sm font-medium text-white">{item.value}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="p-8 rounded-2xl bg-[#0d0d17] border border-[#1e2030]">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#00b4d8] to-[#0077b6] flex items-center justify-center">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0a0a0f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                      <circle cx="12" cy="7" r="4"/>
                    </svg>
                  </div>
                  <div>
                    <div className="font-bold text-white text-lg">Founder &amp; Lead Consultant</div>
                    <div className="text-[#00b4d8] text-sm">Senior Security Engineer</div>
                  </div>
                </div>

                <div className="space-y-4">
                  {[
                    { icon: "🏢", text: "Former AWS Cloud Security" },
                    { icon: "🎓", text: "MSc Networks & Security" },
                    { icon: "🔐", text: "Cloud Architecture Expert" },
                    { icon: "📋", text: "ISO 27001 Lead Implementer" },
                    { icon: "🇦🇪", text: "UAE Regulatory Specialist" },
                  ].map((item) => (
                    <div key={item.text} className="flex items-center gap-3">
                      <span className="text-lg">{item.icon}</span>
                      <span className="text-[#9ca3af] text-sm">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Velvox Section */}
      <section id="why-velvox" className="py-24 px-4 sm:px-6 bg-[#0d0d17]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-[#00b4d8] text-sm font-semibold tracking-wider uppercase mb-3">Why Choose Us</div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Why Velvox
            </h2>
            <p className="text-[#9ca3af] max-w-2xl mx-auto">
              We&apos;re not a generic global firm. We&apos;re a focused, local cybersecurity partner 
              that understands the Dubai and UAE business environment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/>
                    <line x1="2" y1="12" x2="22" y2="12"/>
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                  </svg>
                ),
                title: "Local Dubai Expertise",
                description: "We understand UAE regulations, local threat actors, and the specific compliance requirements for businesses operating in Dubai and across the Emirates. NCA, NESA, PDPL — we know them inside out.",
              },
              {
                icon: (
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12 6 12 12 16 14"/>
                  </svg>
                ),
                title: "Rapid Response",
                description: "Cyber incidents don&apos;t wait for business hours. We provide 24/7 incident response support, with same-day engagement for critical situations. When you need us, we&apos;re there.",
              },
              {
                icon: (
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                  </svg>
                ),
                title: "No Jargon",
                description: "We translate complex security findings into clear, actionable business language. You&apos;ll always know what the risk is, what it means for your business, and exactly what needs to be done.",
              },
            ].map((item) => (
              <div key={item.title} className="p-8 rounded-xl bg-[#0a0a0f] border border-[#1e2030] hover:border-[#00b4d8]/30 transition-all">
                <div className="w-14 h-14 rounded-xl bg-[#00b4d8]/10 text-[#00b4d8] flex items-center justify-center mb-6">
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">{item.title}</h3>
                <p className="text-[#6b7280] leading-relaxed text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <div className="text-[#00b4d8] text-sm font-semibold tracking-wider uppercase mb-3">Contact</div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                Let&apos;s Secure Your Business
              </h2>
              <p className="text-[#9ca3af] leading-relaxed mb-8">
                Ready to strengthen your security posture? Get in touch for a free initial 
                consultation and security audit. No commitment required.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#00b4d8]/10 text-[#00b4d8] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm text-[#6b7280] mb-1">Email</div>
                    <a href="mailto:admin@rayanhalabi.com" className="text-white hover:text-[#00b4d8] transition-colors">
                      admin@rayanhalabi.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#00b4d8]/10 text-[#00b4d8] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm text-[#6b7280] mb-1">Location</div>
                    <div className="text-white">Dubai, United Arab Emirates</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#00b4d8]/10 text-[#00b4d8] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10"/>
                      <polyline points="12 6 12 12 16 14"/>
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm text-[#6b7280] mb-1">Response Time</div>
                    <div className="text-white">Within 24 hours</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 rounded-2xl bg-[#0d0d17] border border-[#1e2030]">
              <h3 className="text-xl font-semibold text-white mb-6">Send a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm text-[#9ca3af] mb-2">
                    Full Name <span className="text-[#00b4d8]">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Smith"
                    className="w-full px-4 py-3 rounded-lg bg-[#0a0a0f] border border-[#1e2030] text-white placeholder-[#374151] focus:outline-none focus:border-[#00b4d8] transition-colors text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm text-[#9ca3af] mb-2">
                    Email Address <span className="text-[#00b4d8]">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@company.com"
                    className="w-full px-4 py-3 rounded-lg bg-[#0a0a0f] border border-[#1e2030] text-white placeholder-[#374151] focus:outline-none focus:border-[#00b4d8] transition-colors text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="company" className="block text-sm text-[#9ca3af] mb-2">
                    Company
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Your company name"
                    className="w-full px-4 py-3 rounded-lg bg-[#0a0a0f] border border-[#1e2030] text-white placeholder-[#374151] focus:outline-none focus:border-[#00b4d8] transition-colors text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm text-[#9ca3af] mb-2">
                    Message <span className="text-[#00b4d8]">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your security needs..."
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg bg-[#0a0a0f] border border-[#1e2030] text-white placeholder-[#374151] focus:outline-none focus:border-[#00b4d8] transition-colors text-sm resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-lg bg-[#00b4d8] text-[#0a0a0f] font-semibold hover:bg-[#0096c7] transition-colors text-sm"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 bg-[#0d0d17] border-t border-[#1e2030]">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-[#00b4d8] flex items-center justify-center">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#0a0a0f" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
            </div>
            <span className="font-bold text-sm text-white">Velvox</span>
          </div>
          <div className="text-sm text-[#6b7280]">
            © 2026 Velvox. All rights reserved.
          </div>
          <div className="flex items-center gap-6 text-xs text-[#6b7280]">
            <a href="mailto:admin@rayanhalabi.com" className="hover:text-[#00b4d8] transition-colors">
              admin@rayanhalabi.com
            </a>
            <span>velvox.io</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
