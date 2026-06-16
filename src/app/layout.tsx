import type { Metadata } from 'next';
import '../styles/globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: {
    default: 'Dr Dhaval Kulkarni – Senior Consultant Radiologist, Bangalore',
    template: '%s | Dr Dhaval Kulkarni – Radiologist',
  },
  description: 'Professional knowledge platform by Dr Dhaval Kulkarni, MBBS MD Radiodiagnosis, Lead Consultant Radiologist at KIMS Hospitals Bangalore. Radiology education, structured reporting templates, and imaging guidance.',
  keywords: ['radiologist Bangalore', 'radiology education', 'structured reporting', 'KIMS Hospitals', 'CT MRI radiology', 'Dr Dhaval Kulkarni'],
  authors: [{ name: 'Dr Dhaval Kulkarni' }],
  openGraph: {
    siteName: 'Dr Dhaval Kulkarni – Radiology Knowledge Platform',
    type: 'website',
    locale: 'en_IN',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "name": "Dr Dhaval Kulkarni",
              "honorificPrefix": "Dr",
              "jobTitle": "Lead and Senior Consultant Radiologist",
              "worksFor": {
                "@type": "Hospital",
                "name": "KIMS Hospitals",
                "address": { "@type": "PostalAddress", "addressLocality": "Bangalore", "addressCountry": "IN" }
              },
              "knowsAbout": ["Radiology", "Radiodiagnosis", "CT Scan", "MRI", "Structured Reporting", "Interventional Radiology"],
              "url": "https://yourdomain.com"
            })
          }}
        />
      </head>
      <body>
        <a href="#main-content" className="sr-only" style={{
          position:'absolute', left:'-9999px', top:'auto', width:'1px', height:'1px', overflow:'hidden',
          background:'white', padding:'1rem', zIndex:9999
        }}>
          Skip to main content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
