"use client";

import { useState, useEffect } from "react";

export default function Page() {
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({
    "name": "",
    "email": "",
    "wedding_date": "",
    "venue": "",
    "guest_count": "",
    "budget": "",
    "planning_needs": "",
    "style_preferences": ""
});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (result.success) {
        setSubmitStatus('success');
        setFormData({
    "name": "",
    "email": "",
    "wedding_date": "",
    "venue": "",
    "guest_count": "",
    "budget": "",
    "planning_needs": "",
    "style_preferences": ""
});
      } else {
        throw new Error(result.message);
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen">

      <nav className="fixed top-0 w-full backdrop-blur-xl z-50 border-b py-4" style={{ borderColor: "#334155", background: "#0f172add" }}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold gradient-text">Wedding Planner Pro</h1>
          <div className="hidden md:flex gap-6 items-center">
            <a href="#features">Features</a>
            <a href="#testimonials">Reviews</a>
            <a href="#contact">Contact</a>
            <button className="rounded-xl px-6 py-2 font-semibold" style={{ background: "#6366f1" }}>Get Started</button>
          </div>
        </div>
      </nav>

      <main className="pt-20">
        <section className="text-center py-32 min-h-screen flex items-center justify-center">
          <div className="max-w-6xl mx-auto px-6">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">Your Dream Wedding, Expertly Crafted</h1>
            <p className="text-xl md:text-3xl opacity-90 mb-10">From full-service planning to day-of coordination and destination weddings, Wedding Planner Pro makes your special day unforgettable.</p>
            <div className="flex gap-4 justify-center">
              <button className="rounded-xl px-12 py-6 text-xl font-bold" style={{ background: "linear-gradient(135deg, #6366f1 0%, #ec4899 100%)" }}>Start Planning Your Wedding</button>
              <button className="rounded-xl border-2 px-12 py-6 text-xl font-semibold glass-effect" style={{ borderColor: "#334155" }}>Explore Our Services</button>
            </div>
          </div>
        </section>

        <section id="features" className="py-24 max-w-7xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4 gradient-text">Features</h2>
          <p className="text-xl text-center opacity-80 mb-12">Everything you need</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="glass-effect rounded-xl p-8 shadow-lg"><div className="text-5xl mb-4">calendar-alt</div><h3 className="text-2xl font-bold mb-3">Personalized Planning Timeline</h3><p className="opacity-80">Get a customized timeline tailored to your wedding date, ensuring every detail is planned and executed seamlessly.</p></div><div className="glass-effect rounded-xl p-8 shadow-lg"><div className="text-5xl mb-4">camera</div><h3 className="text-2xl font-bold mb-3">Real Wedding Galleries</h3><p className="opacity-80">Explore inspiring galleries from real weddings we've planned to visualize your dream celebration.</p></div><div className="glass-effect rounded-xl p-8 shadow-lg"><div className="text-5xl mb-4">users</div><h3 className="text-2xl font-bold mb-3">Trusted Vendor Partnerships</h3><p className="opacity-80">Access our network of reliable, high-quality vendors for photography, catering, décor, and more.</p></div><div className="glass-effect rounded-xl p-8 shadow-lg"><div className="text-5xl mb-4">map-marker-alt</div><h3 className="text-2xl font-bold mb-3">Destination Wedding Expertise</h3><p className="opacity-80">Specialized planning services for destination weddings, simplifying the process wherever you envision saying 'I do.'</p></div><div className="glass-effect rounded-xl p-8 shadow-lg"><div className="text-5xl mb-4">gift</div><h3 className="text-2xl font-bold mb-3">Tailored Budget Management</h3><p className="opacity-80">We help you create and stick to a budget designed around your unique needs and priorities.</p></div>
          </div>
        </section>

        <section id="testimonials" className="py-24 max-w-7xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4 gradient-text">Reviews</h2>
          <p className="text-xl text-center opacity-80 mb-12">What people say</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-effect rounded-xl p-8 shadow-lg"><div className="text-2xl mb-4">⭐⭐⭐⭐⭐</div><p className="mb-6 italic">"Wedding Planner Pro exceeded our expectations! They handled every detail perfectly, allowing us to relax and truly enjoy our special day."</p><div><div className="font-bold">Emily Thompson</div><div className="opacity-70">Bride</div></div></div><div className="glass-effect rounded-xl p-8 shadow-lg"><div className="text-2xl mb-4">⭐⭐⭐⭐⭐</div><p className="mb-6 italic">"The team was incredible in making our destination wedding a dream come true. They thought of everything we hadn’t even considered!"</p><div><div className="font-bold">James Carter</div><div className="opacity-70">Groom</div></div></div><div className="glass-effect rounded-xl p-8 shadow-lg"><div className="text-2xl mb-4">⭐⭐⭐⭐⭐</div><p className="mb-6 italic">"Working with Wedding Planner Pro is always seamless. Their professionalism and dedication to excellence are unmatched."</p><div><div className="font-bold">Sarah Wilson</div><div className="opacity-70">Event Manager</div></div></div>
          </div>
        </section>

        <section id="contact" className="py-24 max-w-4xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4 gradient-text">Get In Touch</h2>
          <div className="glass-effect rounded-2xl p-12 shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div><label className="block mb-2 font-semibold">Full Name</label><input type="text" name="name" required value={formData.name} onChange={handleFormChange} className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none" placeholder="John Doe" /></div>
<div><label className="block mb-2 font-semibold">Email Address</label><input type="email" name="email" required value={formData.email} onChange={handleFormChange} className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none" placeholder="email@example.com" /></div>
<div><label className="block mb-2 font-semibold">Wedding Date</label><input type="text" name="wedding_date" required value={formData.wedding_date} onChange={handleFormChange} className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none" placeholder="MM/DD/YYYY" /></div>
<div><label className="block mb-2 font-semibold">Venue (if selected)</label><input type="text" name="venue"  value={formData.venue} onChange={handleFormChange} className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none" placeholder="Venue name" /></div>
<div><label className="block mb-2 font-semibold">Guest Count</label><input type="number" name="guest_count" required value={formData.guest_count} onChange={handleFormChange} className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none" placeholder="Approximate number of guests" /></div>
<div><label className="block mb-2 font-semibold">Budget</label><input type="text" name="budget" required value={formData.budget} onChange={handleFormChange} className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none" placeholder="Estimated budget" /></div>
<div><label className="block mb-2 font-semibold">Planning Needs</label><textarea name="planning_needs" required value={formData.planning_needs} onChange={handleFormChange} rows="5" className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none" placeholder="Describe your planning requirements"></textarea></div>
<div><label className="block mb-2 font-semibold">Style Preferences</label><textarea name="style_preferences" required value={formData.style_preferences} onChange={handleFormChange} rows="5" className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none" placeholder="Describe your preferred style/theme"></textarea></div>
              {submitStatus === "success" && <div className="rounded-xl p-5 text-center font-semibold" style={{ background: "#10b981", color: "white" }}>✓ Submitted!</div>}
              {submitStatus === "error" && <div className="rounded-xl p-5 text-center font-semibold" style={{ background: "#ef4444", color: "white" }}>✗ Error!</div>}
              <button type="submit" disabled={isSubmitting} className="w-full rounded-xl px-8 py-5 text-xl font-bold" style={{ background: "linear-gradient(135deg, #6366f1 0%, #ec4899 100%)" }}>
                {isSubmitting ? "⏳ Submitting..." : "🚀 Submit"}
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t py-12" style={{ borderColor: "#334155" }}>
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="opacity-60">© 2024 Wedding Planner Pro • Built with AI</p>
        </div>
      </footer>
    </div>
  );
}
