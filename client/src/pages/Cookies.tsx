import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useEffect } from "react";

const Cookies = () => {
  useEffect(() => {
    document.title = "Cookie Policy — Speedom Studio";
  }, []);

  return (
    <div className="min-h-screen">
      <Header />
      
      <main>
        <div className="container-speedom py-20">
          <div className="max-w-4xl mx-auto">
            <h1 className="font-space-grotesk font-bold text-5xl mb-8">Cookie Policy</h1>
            
            <div className="prose prose-lg prose-invert max-w-none space-y-8">
              <div className="bg-surface-200 rounded-2xl p-6 border border-white/10">
                <p className="text-text-secondary mb-0">
                  <strong>Last updated:</strong> January 1, 2024
                </p>
              </div>

              <section>
                <h2 className="font-space-grotesk font-bold text-3xl mb-4">What Are Cookies?</h2>
                <p className="text-text-secondary leading-relaxed">
                  Cookies are small text files that are stored on your computer or mobile device when you visit a website. They help websites remember information about your visit, which can make your next visit easier and the website more useful to you.
                </p>
              </section>

              <section>
                <h2 className="font-space-grotesk font-bold text-3xl mb-4">How We Use Cookies</h2>
                <p className="text-text-secondary leading-relaxed mb-4">
                  Speedom Studio uses cookies to enhance your browsing experience and provide you with personalized content. We use cookies for the following purposes:
                </p>
                
                <ul className="list-disc list-inside text-text-secondary space-y-2">
                  <li>To remember your preferences and settings</li>
                  <li>To analyze website traffic and usage patterns</li>
                  <li>To provide personalized content and recommendations</li>
                  <li>To enable social media features</li>
                  <li>To deliver targeted advertising</li>
                  <li>To improve website functionality and performance</li>
                </ul>
              </section>

              <section>
                <h2 className="font-space-grotesk font-bold text-3xl mb-4">Types of Cookies We Use</h2>
                
                <h3 className="font-space-grotesk font-bold text-xl mb-3">Essential Cookies</h3>
                <p className="text-text-secondary leading-relaxed mb-4">
                  These cookies are necessary for the website to function properly. They enable basic functions like page navigation, secure areas access, and form submissions. The website cannot function properly without these cookies.
                </p>
                
                <div className="bg-surface-200 rounded-2xl p-6 border border-white/10 mb-6">
                  <h4 className="font-space-grotesk font-bold mb-2">Examples:</h4>
                  <ul className="list-disc list-inside text-text-secondary space-y-1">
                    <li>Session cookies for form submissions</li>
                    <li>Security cookies for protected areas</li>
                    <li>Load balancing cookies</li>
                  </ul>
                </div>

                <h3 className="font-space-grotesk font-bold text-xl mb-3">Analytics Cookies</h3>
                <p className="text-text-secondary leading-relaxed mb-4">
                  These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously. This helps us improve our website's performance and user experience.
                </p>
                
                <div className="bg-surface-200 rounded-2xl p-6 border border-white/10 mb-6">
                  <h4 className="font-space-grotesk font-bold mb-2">Services we use:</h4>
                  <ul className="list-disc list-inside text-text-secondary space-y-1">
                    <li>Google Analytics 4</li>
                    <li>Internal analytics tools</li>
                    <li>Performance monitoring tools</li>
                  </ul>
                </div>

                <h3 className="font-space-grotesk font-bold text-xl mb-3">Marketing Cookies</h3>
                <p className="text-text-secondary leading-relaxed mb-4">
                  These cookies are used to deliver advertising that is more relevant to you and your interests. They may also be used to limit the number of times you see an advertisement and measure the effectiveness of advertising campaigns.
                </p>
                
                <div className="bg-surface-200 rounded-2xl p-6 border border-white/10">
                  <h4 className="font-space-grotesk font-bold mb-2">Services we use:</h4>
                  <ul className="list-disc list-inside text-text-secondary space-y-1">
                    <li>Meta Pixel (Facebook)</li>
                    <li>Google Ads conversion tracking</li>
                    <li>LinkedIn advertising pixels</li>
                  </ul>
                </div>
              </section>

              <section>
                <h2 className="font-space-grotesk font-bold text-3xl mb-4">Third-Party Cookies</h2>
                <p className="text-text-secondary leading-relaxed mb-4">
                  Some cookies on our site are set by third-party services. We have no control over these cookies and they are governed by the privacy policies of the respective third parties.
                </p>
                
                <h3 className="font-space-grotesk font-bold text-xl mb-3">Third-party services we use:</h3>
                <ul className="list-disc list-inside text-text-secondary space-y-2">
                  <li><strong>Google Analytics:</strong> Website analytics and performance tracking</li>
                  <li><strong>Meta (Facebook):</strong> Social media integration and advertising</li>
                  <li><strong>YouTube:</strong> Video embedding and analytics</li>
                  <li><strong>LinkedIn:</strong> Professional networking and advertising</li>
                  <li><strong>WhatsApp:</strong> Business messaging integration</li>
                </ul>
              </section>

              <section>
                <h2 className="font-space-grotesk font-bold text-3xl mb-4">Managing Your Cookie Preferences</h2>
                
                <h3 className="font-space-grotesk font-bold text-xl mb-3">Browser Settings</h3>
                <p className="text-text-secondary leading-relaxed mb-4">
                  Most web browsers allow you to control cookies through their settings preferences. However, if you disable cookies, some features of our website may not function properly.
                </p>
                
                <div className="bg-surface-200 rounded-2xl p-6 border border-white/10 mb-6">
                  <h4 className="font-space-grotesk font-bold mb-2">Browser cookie settings:</h4>
                  <ul className="list-disc list-inside text-text-secondary space-y-1">
                    <li><strong>Chrome:</strong> Settings → Privacy and security → Cookies and other site data</li>
                    <li><strong>Firefox:</strong> Options → Privacy & Security → Cookies and Site Data</li>
                    <li><strong>Safari:</strong> Preferences → Privacy → Cookies and website data</li>
                    <li><strong>Edge:</strong> Settings → Site permissions → Cookies and site data</li>
                  </ul>
                </div>

                <h3 className="font-space-grotesk font-bold text-xl mb-3">Opt-Out Options</h3>
                <p className="text-text-secondary leading-relaxed mb-4">
                  You can opt out of specific tracking services:
                </p>
                <ul className="list-disc list-inside text-text-secondary space-y-2">
                  <li><strong>Google Analytics:</strong> <a href="https://tools.google.com/dlpage/gaoptout" className="text-primary hover:underline">Google Analytics Opt-out Browser Add-on</a></li>
                  <li><strong>Facebook:</strong> <a href="https://www.facebook.com/settings?tab=ads" className="text-primary hover:underline">Facebook Ad Preferences</a></li>
                  <li><strong>Network Advertising:</strong> <a href="http://www.networkadvertising.org/choices/" className="text-primary hover:underline">NAI Consumer Opt-Out</a></li>
                </ul>
              </section>

              <section>
                <h2 className="font-space-grotesk font-bold text-3xl mb-4">Cookie Consent</h2>
                <p className="text-text-secondary leading-relaxed">
                  When you first visit our website, you'll see a cookie consent banner. You can choose to accept all cookies, reject non-essential cookies, or customize your preferences. Your choices will be remembered for future visits.
                </p>
              </section>

              <section>
                <h2 className="font-space-grotesk font-bold text-3xl mb-4">Updates to This Policy</h2>
                <p className="text-text-secondary leading-relaxed">
                  We may update this Cookie Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. We will notify you of any material changes by posting the updated policy on our website.
                </p>
              </section>

              <section>
                <h2 className="font-space-grotesk font-bold text-3xl mb-4">Contact Us</h2>
                <p className="text-text-secondary leading-relaxed mb-4">
                  If you have any questions about our use of cookies or this Cookie Policy, please contact us:
                </p>
                
                <div className="bg-surface-200 rounded-2xl p-6 border border-white/10">
                  <ul className="text-text-secondary space-y-2">
                    <li><strong>Email:</strong> privacy@speedomstudio.com</li>
                    <li><strong>Phone:</strong> +92 300 0000000</li>
                    <li><strong>Address:</strong> Speedom Studio, Lahore, Pakistan</li>
                  </ul>
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Cookies;
