'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function TermsAndConditionsPage() {
  const lastUpdated = 'March 18, 2026';

  return (
    <div className="min-h-screen bg-white text-[#0B1A30]">
      <Navbar />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Terms & Conditions</h1>
        <p className="text-gray-500 mb-12 text-sm italic">Last Updated: {lastUpdated}</p>

        <section className="space-y-8 prose prose-slate max-w-none">
          <div>
            <h2 className="text-2xl font-bold mb-4">1. Agreement to Terms</h2>
            <p className="text-gray-600 leading-relaxed">
              By accessing our website at techversoft.com, you are agreeing to be bound by these terms of service, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-4">2. Use License</h2>
            <p className="text-gray-600 leading-relaxed">
              Permission is granted to temporarily download one copy of the materials (information or software) on Techversoft Innovations' website for personal, non-commercial transitory viewing only.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-4">3. Disclaimer</h2>
            <p className="text-gray-600 leading-relaxed">
              The materials on Techversoft Innovations' website are provided on an 'as is' basis. Techversoft Innovations makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-4">4. Limitations</h2>
            <p className="text-gray-600 leading-relaxed">
              In no event shall Techversoft Innovations or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Techversoft Innovations' website.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-4">5. Governing Law</h2>
            <p className="text-gray-600 leading-relaxed">
              These terms and conditions are governed by and construed in accordance with the laws of India and you irrevocably submit to the exclusive jurisdiction of the courts in Hyderabad, Telangana.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
