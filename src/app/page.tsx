import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Features from "@/components/Features";
import Stats from "@/components/Stats";
import Academics from "@/components/Academics";
import Facilities from "@/components/Facilities";
import Gallery from "@/components/Gallery";
import Leadership from "@/components/Leadership";
import Testimonials from "@/components/Testimonials";
import Events from "@/components/Events";
import Admissions from "@/components/Admissions";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import { school } from "@/lib/data";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "School",
  name: school.name,
  description:
    "A premier CBSE, English-medium school in Lonar, Buldhana, Maharashtra, offering education from Pre-Primary to Class 10.",
  foundingDate: String(school.established),
  email: school.email,
  telephone: school.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Hirdav Road",
    addressLocality: "Lonar",
    addressRegion: "Maharashtra",
    postalCode: "443302",
    addressCountry: "IN",
  },
  sameAs: [school.social.facebook, school.social.instagram, school.social.linkedin],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Features />
        <Stats />
        <Academics />
        <Facilities />
        <Gallery />
        <Leadership />
        <Testimonials />
        <Events />
        <Admissions />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
