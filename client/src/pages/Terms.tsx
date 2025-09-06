import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useEffect } from "react";

const Terms = () => {
  useEffect(() => {
    document.title = "Terms of Service — Speedom Studio";
  }, []);

  return (
    <div className="min-h-screen">
      <Header />
      
      <main>
        <div className="container-speedom py-20">
          <div className="max-w-4xl mx-auto">
            <h1 className="font-space-grotesk font-bold text-5xl mb-8">Terms of Service</h1>
            
            <div className="prose prose-lg prose-invert max-w-none space-y-8">
              <div className="bg-surface-200 rounded-2xl p-6 border border-white/10">
                <p className="text-text-secondary mb-0">
                  <strong>Last updated:</strong> January 1, 2024
                </p>
              </div>

              <section>
                <h2 className="font-space-grotesk font-bold text-3xl mb-4">1. Acceptance of Terms</h2>
                <p className="text-text-secondary leading-relaxed">
                  By accessing and using Speedom Studio's services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
                </p>
              </section>

              <section>
                <h2 className="font-space-grotesk font-bold text-3xl mb-4">2. Services Description</h2>
                <p className="text-text-secondary leading-relaxed mb-4">
                  Speedom Studio provides comprehensive digital marketing services including but not limited to:
                </p>
                
                <ul className="list-disc list-inside text-text-secondary space-y-2">
                  <li>Social media content creation and management</li>
                  <li>Video production and editing services</li>
                  <li>Paid advertising campaign management</li>
                  <li>Web development and optimization</li>
                  <li>SEO and analytics services</li>
                  <li>Content strategy consulting</li>
                </ul>
              </section>

              <section>
                <h2 className="font-space-grotesk font-bold text-3xl mb-4">3. Client Responsibilities</h2>
                <p className="text-text-secondary leading-relaxed mb-4">
                  To ensure successful project delivery, clients agree to:
                </p>
                
                <ul className="list-disc list-inside text-text-secondary space-y-2">
                  <li>Provide accurate and complete information about their business</li>
                  <li>Grant necessary access to social media accounts and platforms</li>
                  <li>Respond to requests for feedback within agreed timeframes</li>
                  <li>Provide brand assets, guidelines, and materials as needed</li>
                  <li>Make timely payments according to agreed schedules</li>
                  <li>Comply with all applicable laws and platform policies</li>
                </ul>
              </section>

              <section>
                <h2 className="font-space-grotesk font-bold text-3xl mb-4">4. Payment Terms</h2>
                
                <h3 className="font-space-grotesk font-bold text-xl mb-3">Payment Schedule</h3>
                <ul className="list-disc list-inside text-text-secondary space-y-2 mb-6">
                  <li>Services are billed monthly in advance unless otherwise agreed</li>
                  <li>One-time projects require 50% payment upfront</li>
                  <li>Invoices are due within 15 days of receipt</li>
                  <li>Late payments may incur a 2% monthly service charge</li>
                </ul>

                <h3 className="font-space-grotesk font-bold text-xl mb-3">Refund Policy</h3>
                <p className="text-text-secondary leading-relaxed">
                  Refunds are considered on a case-by-case basis for unused services. Work already completed or in progress is non-refundable. Clients unsatisfied with our services within the first 30 days may request a review and potential refund of unused services.
                </p>
              </section>

              <section>
                <h2 className="font-space-grotesk font-bold text-3xl mb-4">5. Intellectual Property</h2>
                
                <h3 className="font-space-grotesk font-bold text-xl mb-3">Client Content</h3>
                <p className="text-text-secondary leading-relaxed mb-4">
                  Clients retain all rights to their original content, brand assets, and proprietary information. By engaging our services, clients grant Speedom Studio a license to use, modify, and distribute their content for the purpose of providing agreed services.
                </p>

                <h3 className="font-space-grotesk font-bold text-xl mb-3">Created Content</h3>
                <p className="text-text-secondary leading-relaxed mb-4">
                  Content created by Speedom Studio for clients (videos, graphics, copy, etc.) becomes the property of the client upon full payment. However, Speedom Studio retains the right to:
                </p>
                <ul className="list-disc list-inside text-text-secondary space-y-2">
                  <li>Showcase work in portfolios and case studies</li>
                  <li>Use anonymized data for analytics and improvement</li>
                  <li>Reference successful campaigns in marketing materials</li>
                </ul>
              </section>

              <section>
                <h2 className="font-space-grotesk font-bold text-3xl mb-4">6. Confidentiality</h2>
                <p className="text-text-secondary leading-relaxed">
                  Both parties agree to maintain confidentiality of all proprietary information shared during the course of the business relationship. This includes but is not limited to business strategies, financial information, customer data, and unreleased product information.
                </p>
              </section>

              <section>
                <h2 className="font-space-grotesk font-bold text-3xl mb-4">7. Performance and Results</h2>
                <p className="text-text-secondary leading-relaxed mb-4">
                  While we strive to deliver exceptional results, Speedom Studio cannot guarantee specific outcomes such as:
                </p>
                
                <ul className="list-disc list-inside text-text-secondary space-y-2">
                  <li>Specific follower growth or engagement rates</li>
                  <li>Guaranteed website traffic or conversion increases</li>
                  <li>Viral content or specific view counts</li>
                  <li>Return on advertising spend (ROAS) targets</li>
                </ul>
                
                <p className="text-text-secondary leading-relaxed mt-4">
                  Our commitment is to apply industry best practices, data-driven strategies, and our expertise to maximize the likelihood of achieving your goals.
                </p>
              </section>

              <section>
                <h2 className="font-space-grotesk font-bold text-3xl mb-4">8. Termination</h2>
                
                <h3 className="font-space-grotesk font-bold text-xl mb-3">By Client</h3>
                <p className="text-text-secondary leading-relaxed mb-4">
                  Clients may terminate services with 30 days written notice. All work completed up to the termination date must be paid for in full.
                </p>

                <h3 className="font-space-grotesk font-bold text-xl mb-3">By Speedom Studio</h3>
                <p className="text-text-secondary leading-relaxed">
                  We reserve the right to terminate services immediately if clients violate platform policies, engage in illegal activities, or fail to make payments according to agreed terms.
                </p>
              </section>

              <section>
                <h2 className="font-space-grotesk font-bold text-3xl mb-4">9. Limitation of Liability</h2>
                <p className="text-text-secondary leading-relaxed">
                  Speedom Studio's liability is limited to the amount paid for services in the 12 months preceding any claim. We are not liable for indirect, incidental, or consequential damages including but not limited to lost profits, business interruption, or reputational damage.
                </p>
              </section>

              <section>
                <h2 className="font-space-grotesk font-bold text-3xl mb-4">10. Force Majeure</h2>
                <p className="text-text-secondary leading-relaxed">
                  Neither party shall be liable for any failure or delay in performance due to circumstances beyond their reasonable control, including but not limited to natural disasters, government actions, or platform policy changes.
                </p>
              </section>

              <section>
                <h2 className="font-space-grotesk font-bold text-3xl mb-4">11. Governing Law</h2>
                <p className="text-text-secondary leading-relaxed">
                  These terms shall be governed by and construed in accordance with the laws of Pakistan. Any disputes arising from these terms or our services shall be resolved through binding arbitration in Lahore, Pakistan.
                </p>
              </section>

              <section>
                <h2 className="font-space-grotesk font-bold text-3xl mb-4">12. Changes to Terms</h2>
                <p className="text-text-secondary leading-relaxed">
                  We reserve the right to modify these terms at any time. Clients will be notified of significant changes via email. Continued use of our services after changes constitutes acceptance of the new terms.
                </p>
              </section>

              <section>
                <h2 className="font-space-grotesk font-bold text-3xl mb-4">13. Contact Information</h2>
                <p className="text-text-secondary leading-relaxed mb-4">
                  For questions about these terms or our services, please contact us:
                </p>
                
                <div className="bg-surface-200 rounded-2xl p-6 border border-white/10">
                  <ul className="text-text-secondary space-y-2">
                    <li><strong>Email:</strong> legal@speedomstudio.com</li>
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

export default Terms;
