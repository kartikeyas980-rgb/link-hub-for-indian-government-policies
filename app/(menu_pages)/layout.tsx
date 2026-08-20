'use client';

import '@/app/globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import VoiceAI from '@/components/gov-resources/VoiceAI';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white">
        <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50">
          <Navbar />
          <main className="pt-16">{children}</main>
          <Footer />
          <VoiceAI />
        </div>
      </body>
    </html>
  );
}
