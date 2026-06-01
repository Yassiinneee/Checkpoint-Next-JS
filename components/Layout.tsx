// components/Layout.tsx
import Head from 'next/head';
import Navbar from './Navbar';
import Footer from './Footer';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
}

export default function Layout({
  children,
  title = 'Yassine KLT — Network & Software Engineer | Cybersecurity Expert',
  description = 'Full-stack engineer specializing in Next.js, React & Angular. Network architect & Cisco-certified cybersecurity professional.',
}: LayoutProps) {
  return (
        

    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Navbar />
      <main>{children}</main>
      <Footer />
      
    </>
  );
}
