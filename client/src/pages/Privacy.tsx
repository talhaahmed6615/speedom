import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useEffect } from "react";

const Privacy = () => {
  useEffect(() => {
    document.title = "Privacy Policy — Speedom Studio";
  }, []);

  return (
    <div className="min-h-screen">
      <Header />
      
      <main>
        <div className="container-speedom py-20">
          <div className="max-w-4xl mx-auto">
            <h1 className="font-space-grotesk font-bold text-5xl mb-8">Privacy Policy</h1>
            
            <div className="prose prose-lg prose-invert max-w-none space-y-8">
              <div className="bg-surface-200 rounded-2xl p-6 border border-white/10">
                <p className="text-text-secondary mb-0">
                  <strong>Last updated:</strong> January 1, 2024
                </p>
              </div>

              <section>
                <h2 className="font-space-grotesk font-bold text-3xl mb-4">1. Information We Collect</h2>
                <p className="text-text-secondary leading-relaxed mb-4">
                  We collect information you provide directly to us, such as when you create or modify your account, request on-demand services, contact customer support, or otherwise communicate with us.
                </p>
                
                <h3 className="font-space-grotesk font-bold text-xl mb-3">Personal Information</h3>
                <ul className="list-disc list-inside text-text-secondary space-y-2 mb-6">
                  <li>Name and contact information (email, phone number)</li>
                  <li>Company information and website details</li>
                  <li>Social media account information</li>
                  <li>Payment and billing information</li>
                  <li>Communications and feedback you provide</li>
                </ul>

                <h3 className="font-space-grotesk font-bold text-xl mb-3">Usage Information</h3>
                <ul className="list-disc list-inside text-text-secondary space-y-2">
                  <li>Information about how you use our website and services</li>
                  <li>Log data, including IP address, browser type, and pages visited</li>
                  <li>Device information and unique identifiers</li>
                  <li>Analytics data about your content performance</li>
                </ul>
              </section>

              <section>
                <h2 className="font-space-grotesk font-bold text-3xl mb-4">2. How We Use Your Information</h2>
                <p className="text-text-secondary leading-relaxed mb-4">
                  We use the information we collect to provide, maintain, and improve our services, including:
                </p>
                
                <ul className="list-disc list-inside text-text-secondary space-y-2">
                  <li>Creating and managing your content strategies</li>
                  <li>Producing and publishing content on your behalf</li>
                  <li>Providing customer support and responding to your requests</li>
                  <li>Sending you technical notices, updates, and marketing communications</li>
                  <li>Analyzing usage patterns to improve our services</li>
                  <li>Protecting against fraud and ensuring security</li>
                </ul>
              </section>

              <section>
                <h2 className="font-space-grotesk font-bold text-3xl mb-4">3. Information Sharing and Disclosure</h2>
                <p className="text-text-secondary leading-relaxed mb-4">
                  We do not sell, trade, or otherwise transfer your personal information to third parties except as described in this policy:
                </p>
                
                <h3 className="font-space-grotesk font-bold text-xl mb-3">Service Providers</h3>
                <p className="text-text-secondary leading-relaxed mb-4">
                  We may share your information with trusted third-party service providers who assist us in operating our website, conducting our business, or serving our users, including:
                </p>
                <ul className="list-disc list-inside text-text-secondary space-y-2 mb-6">
                  <li>Cloud hosting and storage providers</li>
                  <li>Payment processing services</li>
                  <li>Analytics and marketing tools</li>
                  <li>Communication platforms (email, messaging)</li>
                </ul>

                <h3 className="font-space-grotesk font-bold text-xl mb-3">Legal Requirements</h3>
                <p className="text-text-secondary leading-relaxed">
                  We may disclose your information if required to do so by law or in response to valid requests by public authorities.
                </p>
              </section>

              <section>
                <h2 className="font-space-grotesk font-bold text-3xl mb-4">4. Data Security</h2>
                <p className="text-text-secondary leading-relaxed mb-4">
                  We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. These measures include:
                </p>
                <ul className="list-disc list-inside text-text-secondary space-y-2">
                  <li>Encryption of data in transit and at rest</li>
                  <li>Regular security assessments and updates</li>
                  <li>Limited access to personal information on a need-to-know basis</li>
                  <li>Secure backup and recovery procedures</li>
                </ul>
              </section>

              <section>
                <h2 className="font-space-grotesk font-bold text-3xl mb-4">5. Your Rights and Choices</h2>
                <p className="text-text-secondary leading-relaxed mb-4">
                  You have the following rights regarding your personal information:
                </p>
                
                <ul className="list-disc list-inside text-text-secondary space-y-2">
                  <li><strong>Access:</strong> Request access to your personal information</li>
                  <li><strong>Correction:</strong> Request correction of inaccurate information</li>
                  <li><strong>Deletion:</strong> Request deletion of your personal information</li>
                  <li><strong>Portability:</strong> Request a copy of your data in a portable format</li>
                  <li><strong>Opt-out:</strong> Unsubscribe from marketing communications</li>
                </ul>
              </section>

              <section>
                <h2 className="font-space-grotesk font-bold text-3xl mb-4">6. Cookies and Tracking Technologies</h2>
                <p className="text-text-secondary leading-relaxed mb-4">
                  We use cookies and similar tracking technologies to enhance your experience on our website. These include:
                </p>
                
                <ul className="list-disc list-inside text-text-secondary space-y-2">
                  <li><strong>Essential cookies:</strong> Required for website functionality</li>
                  <li><strong>Analytics cookies:</strong> Help us understand website usage</li>
                  <li><strong>Marketing cookies:</strong> Enable personalized advertising</li>
                </ul>
                
                <p className="text-text-secondary leading-relaxed mt-4">
                  You can control cookie preferences through your browser settings or our cookie consent banner.
                </p>
              </section>

              <section>
                <h2 className="font-space-grotesk font-bold text-3xl mb-4">7. International Data Transfers</h2>
                <p className="text-text-secondary leading-relaxed">
                  Your information may be transferred to and processed in countries other than your country of residence. We ensure appropriate safeguards are in place to protect your information during international transfers.
                </p>
              </section>

              <section>
                <h2 className="font-space-grotesk font-bold text-3xl mb-4">8. Data Retention</h2>
                <p className="text-text-secondary leading-relaxed">
                  We retain your personal information for as long as necessary to provide our services, comply with legal obligations, resolve disputes, and enforce our agreements. When we no longer need your information, we securely delete or anonymize it.
                </p>
              </section>

              <section>
                <h2 className="font-space-grotesk font-bold text-3xl mb-4">9. Changes to This Policy</h2>
                <p className="text-text-secondary leading-relaxed">
                  We may update this privacy policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last updated" date. We encourage you to review this policy periodically.
                </p>
              </section>

              <section>
                <h2 className="font-space-grotesk font-bold text-3xl mb-4">10. Contact Us</h2>
                <p className="text-text-secondary leading-relaxed mb-4">
                  If you have any questions about this privacy policy or our privacy practices, please contact us:
                </p>
                
                <div className="bg-surface-200 rounded-2xl p-6 border border-white/10">
                  <ul className="text-text-secondary space-y-2">
                    <li><strong>Email:</strong> privacy@speedomstudio.com</li>
                    <li><strong>Phone:</strong> +92 300 0000000</li>
                    <li><strong>Address:</strong> Lahore, Pakistan</li>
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

export default Privacy;
