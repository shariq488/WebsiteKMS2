import { useState, useEffect } from 'react';

export default function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-x-hidden">
      {/* Grain texture overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] mix-blend-overlay z-50"
        style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 400 400\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")',
        }}
      />

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled ? 'bg-background/80 backdrop-blur-xl border-b border-border' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
            <span className="text-xl font-bold tracking-tight">
              <span className="text-accent">KAI</span> Marketing Studios
            </span>
          </div>
          <a
            href="#contact"
            className="px-6 py-2.5 bg-accent text-accent-foreground rounded-full hover:opacity-90 transition-opacity duration-300"
          >
            Get Started
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative px-6 lg:px-12">
        {/* Background gradient orbs */}
        <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

        <div className="max-w-5xl mx-auto text-center relative z-10 py-32">
          <div className="animate-fade-in">
            <div className="inline-block px-4 py-2 bg-secondary border border-border rounded-full mb-8 text-sm text-muted-foreground">
              Digital Marketing That Works
            </div>
            <h1 className="text-6xl lg:text-8xl font-bold mb-8 leading-[1.1] tracking-tight">
              We turn brands<br />into{' '}
              <span className="text-accent">revenue engines</span>
            </h1>
            <p className="text-xl lg:text-2xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed">
              Strategic digital marketing for companies ready to grow.
              No fluff. No long-term contracts. Just results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#contact"
                className="px-8 py-4 bg-accent text-accent-foreground rounded-full hover:opacity-90 transition-all duration-300 hover:scale-105"
              >
                Start Growing Today
              </a>
              <a
                href="#services"
                className="px-8 py-4 border border-border rounded-full hover:bg-secondary transition-all duration-300"
              >
                View Services
              </a>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-24 pt-24 border-t border-border">
            <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="text-4xl lg:text-5xl font-bold text-accent mb-2">4.2x</div>
              <div className="text-sm text-muted-foreground">Average ROAS</div>
            </div>
            <div className="animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <div className="text-4xl lg:text-5xl font-bold text-accent mb-2">98%</div>
              <div className="text-sm text-muted-foreground">Client Satisfaction</div>
            </div>
            <div className="animate-fade-in" style={{ animationDelay: '0.6s' }}>
              <div className="text-4xl lg:text-5xl font-bold text-accent mb-2">50+</div>
              <div className="text-sm text-muted-foreground">Brands Scaled</div>
            </div>
          </div>
        </div>
      </section>

      {/* Showcase Section with Video */}
      <section className="py-32 px-6 lg:px-12 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-sm text-accent mb-4 tracking-wider uppercase">Our Work</div>
            <h2 className="text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Campaigns that convert
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We create high-impact marketing experiences across every platform
            </p>
          </div>

          {/* Video Showcase Grid */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Video 1 */}
            <div className="group relative aspect-video bg-secondary rounded-2xl overflow-hidden border border-border hover:border-accent/50 transition-all duration-500">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-all duration-500 group-hover:scale-110">
                    <svg className="w-10 h-10 text-accent" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Meta Ads Campaign</h3>
                  <p className="text-muted-foreground">6-figure launch in 30 days</p>
                </div>
              </div>
              {/* Animated border effect */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: 'linear-gradient(90deg, transparent, rgba(110, 231, 183, 0.3), transparent)',
                  animation: 'shimmer 2s infinite',
                }}
              />
            </div>

            {/* Video 2 */}
            <div className="group relative aspect-video bg-secondary rounded-2xl overflow-hidden border border-border hover:border-accent/50 transition-all duration-500">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-all duration-500 group-hover:scale-110">
                    <svg className="w-10 h-10 text-accent" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">TikTok Viral Strategy</h3>
                  <p className="text-muted-foreground">10M+ organic reach</p>
                </div>
              </div>
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: 'linear-gradient(90deg, transparent, rgba(110, 231, 183, 0.3), transparent)',
                  animation: 'shimmer 2s infinite',
                }}
              />
            </div>

            {/* Video 3 */}
            <div className="group relative aspect-video bg-secondary rounded-2xl overflow-hidden border border-border hover:border-accent/50 transition-all duration-500">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-all duration-500 group-hover:scale-110">
                    <svg className="w-10 h-10 text-accent" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">E-commerce Growth</h3>
                  <p className="text-muted-foreground">3x revenue in 90 days</p>
                </div>
              </div>
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: 'linear-gradient(90deg, transparent, rgba(110, 231, 183, 0.3), transparent)',
                  animation: 'shimmer 2s infinite',
                }}
              />
            </div>

            {/* Video 4 */}
            <div className="group relative aspect-video bg-secondary rounded-2xl overflow-hidden border border-border hover:border-accent/50 transition-all duration-500">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-all duration-500 group-hover:scale-110">
                    <svg className="w-10 h-10 text-accent" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Brand Storytelling</h3>
                  <p className="text-muted-foreground">Award-winning creative</p>
                </div>
              </div>
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: 'linear-gradient(90deg, transparent, rgba(110, 231, 183, 0.3), transparent)',
                  animation: 'shimmer 2s infinite',
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 px-6 lg:px-12 relative">
        <div className="max-w-6xl mx-auto">
          <div className="mb-20">
            <div className="text-sm text-accent mb-4 tracking-wider uppercase">What We Do</div>
            <h2 className="text-5xl lg:text-6xl font-bold tracking-tight">
              Services built for scale
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="group bg-secondary border border-border rounded-2xl p-8 hover:border-accent/50 transition-all duration-500 hover:-translate-y-1">
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors duration-500">
                <svg className="w-6 h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">Paid Advertising</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Meta, Google, TikTok. We run campaigns that convert browsers into buyers.
                Data-driven targeting, creative testing, and continuous optimization.
              </p>
              <div className="text-sm text-accent">Learn more →</div>
            </div>

            {/* Service 2 */}
            <div className="group bg-secondary border border-border rounded-2xl p-8 hover:border-accent/50 transition-all duration-500 hover:-translate-y-1">
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors duration-500">
                <svg className="w-6 h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">Social Media Marketing</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Build an audience that actually cares. Strategic content, community management,
                and influencer partnerships that drive engagement and sales.
              </p>
              <div className="text-sm text-accent">Learn more →</div>
            </div>

            {/* Service 3 */}
            <div className="group bg-secondary border border-border rounded-2xl p-8 hover:border-accent/50 transition-all duration-500 hover:-translate-y-1">
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors duration-500">
                <svg className="w-6 h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">Content Creation</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Scroll-stopping creative that sells. Video ads, static designs, and copy
                engineered to capture attention and drive action across every platform.
              </p>
              <div className="text-sm text-accent">Learn more →</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-32 px-6 lg:px-12 relative">
        <div className="max-w-4xl mx-auto">
          <div className="bg-secondary border border-border rounded-3xl p-12 lg:p-16">
            <div className="text-sm text-accent mb-4 tracking-wider uppercase">About Us</div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-8 tracking-tight">
              Small team. Big results.
            </h2>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                We're an international digital marketing agency working with clients across multiple
                continents. Performance-focused, results-driven. No account managers who've never run
                an ad. No junior staff learning on your budget.
              </p>
              <p>
                Just experienced marketers who know what actually drives revenue. We work with a select
                number of clients at a time so we can obsess over the details that matter—from London
                to New York, Riyadh to Dubai, and Singapore.
              </p>
              <p>
                Our approach is simple: understand your business, test relentlessly, scale what works,
                and kill what doesn't. We're accountable to your bottom line, not hours logged.
              </p>
            </div>

            <div className="mt-12 pt-12 border-t border-border">
              <div className="grid sm:grid-cols-3 gap-8">
                <div>
                  <div className="text-sm text-muted-foreground mb-2">Clients</div>
                  <div className="text-xl font-semibold">International</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-2">Location</div>
                  <div className="text-xl font-semibold">Global</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-2">Team Size</div>
                  <div className="text-xl font-semibold">8 Experts</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Get a Quote Section */}
      <section className="py-32 px-6 lg:px-12 relative">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="text-sm text-accent mb-4 tracking-wider uppercase">Let's Work Together</div>
            <h2 className="text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
              Start your growth story
            </h2>
            <p className="text-xl text-muted-foreground">
              Tell us about your goals. We'll craft a custom strategy to get you there.
            </p>
          </div>

          <div className="bg-secondary border border-border rounded-3xl p-8 lg:p-12">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">Your Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:border-accent focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">Email Address</label>
                  <input
                    type="email"
                    placeholder="john@company.com"
                    className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:border-accent focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">Company</label>
                  <input
                    type="text"
                    placeholder="Your Company Ltd."
                    className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:border-accent focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">Monthly Budget</label>
                  <select className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:border-accent focus:outline-none transition-colors">
                    <option>Select range</option>
                    <option>$1K - $5K</option>
                    <option>$5K - $10K</option>
                    <option>$10K - $25K</option>
                    <option>$25K+</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm text-muted-foreground mb-2">What are you looking for?</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
                  {['Paid Ads', 'Social Media', 'Content Creation', 'SEO', 'Brand Strategy', 'Full Package'].map((service) => (
                    <label key={service} className="flex items-center gap-2 px-4 py-3 bg-background border border-border rounded-xl cursor-pointer hover:border-accent transition-colors">
                      <input type="checkbox" className="w-4 h-4 accent-accent" />
                      <span className="text-sm">{service}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm text-muted-foreground mb-2">Tell us about your goals</label>
                <textarea
                  placeholder="I want to scale my e-commerce brand from $50K to $200K/month..."
                  rows={4}
                  className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:border-accent focus:outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full px-8 py-4 bg-accent text-accent-foreground rounded-full hover:opacity-90 transition-all duration-300 hover:scale-[1.02] font-semibold"
              >
                Get Your Custom Strategy →
              </button>

              <p className="text-center text-sm text-muted-foreground">
                We'll respond within 24 hours with a tailored growth plan
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Join Us Section */}
      <section className="py-32 px-6 lg:px-12 relative">
        <div className="max-w-5xl mx-auto">
          <div className="bg-gradient-to-br from-accent/10 via-secondary to-secondary border border-accent/30 rounded-3xl p-12 lg:p-16 text-center relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />

            <div className="relative z-10">
              <div className="inline-block px-4 py-2 bg-accent/20 border border-accent/30 rounded-full mb-6 text-sm text-accent">
                We're Hiring
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold mb-6 tracking-tight">
                Join the team
              </h2>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                We're always looking for talented marketers, designers, and strategists who want to
                work with ambitious brands and make an impact.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
                <a
                  href="mailto:info@kaimarketingstudios.com?subject=Career Opportunity - I'd like to join KAI"
                  className="px-8 py-4 bg-accent text-accent-foreground rounded-full hover:opacity-90 transition-all duration-300 hover:scale-105 flex items-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Send Your Application
                </a>
              </div>

              <div className="grid md:grid-cols-3 gap-6 text-left max-w-3xl mx-auto">
                <div className="p-4 bg-background/50 rounded-xl border border-border/50">
                  <div className="text-accent mb-2">💼</div>
                  <div className="font-semibold mb-1">Remote-First</div>
                  <div className="text-sm text-muted-foreground">Work from anywhere in the world</div>
                </div>
                <div className="p-4 bg-background/50 rounded-xl border border-border/50">
                  <div className="text-accent mb-2">🚀</div>
                  <div className="font-semibold mb-1">High Impact</div>
                  <div className="text-sm text-muted-foreground">Work with international brands</div>
                </div>
                <div className="p-4 bg-background/50 rounded-xl border border-border/50">
                  <div className="text-accent mb-2">📈</div>
                  <div className="font-semibold mb-1">Growth Focused</div>
                  <div className="text-sm text-muted-foreground">Learn from the best in the industry</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 lg:px-12 relative">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-sm text-accent mb-4 tracking-wider uppercase">Get In Touch</div>
          <h2 className="text-5xl lg:text-6xl font-bold mb-8 tracking-tight">
            Ready to grow?
          </h2>
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            Let's talk about your business goals and how we can help you hit them.
            No hard sell, just an honest conversation about what's possible.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <a
              href="mailto:info@kaimarketingstudios.com"
              className="group px-8 py-4 bg-accent text-accent-foreground rounded-full hover:opacity-90 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              info@kaimarketingstudios.com
            </a>
            <a
              href="https://wa.me/447782280371"
              target="_blank"
              rel="noopener noreferrer"
              className="group px-8 py-4 border border-border rounded-full hover:bg-secondary transition-all duration-300 flex items-center justify-center gap-3"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp Us
            </a>
            <a
              href="https://instagram.com/kaimarketingstudios"
              target="_blank"
              rel="noopener noreferrer"
              className="group px-8 py-4 border border-border rounded-full hover:bg-secondary transition-all duration-300 flex items-center justify-center gap-3"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
              @kaimarketingstudios
            </a>
          </div>

          <div className="text-sm text-muted-foreground">
            Average response time: 2 hours during business hours
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-accent rounded-full" />
            <span className="font-bold tracking-tight">
              <span className="text-accent">KAI</span> Marketing Studios
            </span>
          </div>
          <div className="text-sm text-muted-foreground">
            © 2026 KAI Marketing Studios. All rights reserved.
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
          opacity: 0;
        }

        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
      `}</style>
    </div>
  );
}
