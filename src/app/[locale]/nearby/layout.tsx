import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function NearbyLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header solid />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-24 sm:py-28">
        {children}
      </main>
      <Footer />
    </>
  );
}
