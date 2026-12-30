import type { Metadata } from "next";
import { getPortfolioData } from "@/lib/portfolioData";
import { GITHUB_URL, LINKEDIN_URL, SITE_URL } from "@/lib/site";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Footer from "@/components/Footer";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const data = getPortfolioData();

  // Tells search engines who this site is about
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: `${data.hero.firstName} ${data.hero.lastName}`,
    jobTitle: data.hero.roles[0],
    description: data.hero.bio,
    url: SITE_URL,
    image: `${SITE_URL}/profile.jpg`,
    address: { "@type": "PostalAddress", addressLocality: "South Jakarta", addressCountry: "ID" },
    worksFor: { "@type": "Organization", name: data.experience[0]?.company },
    alumniOf: data.education.map((e) => ({ "@type": "EducationalOrganization", name: e.school })),
    sameAs: [LINKEDIN_URL, GITHUB_URL],
  };

  return (
    <main className="min-h-screen bg-black relative overflow-x-hidden selection:bg-white selection:text-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <Hero data={data.hero} />
      <About data={data.about} />
      <Experience data={data.experience} />
      <Projects data={data.projects} />
      <Skills data={data.skills} />
      <Education data={data.education} certs={data.educationCerts} />
      <Footer />
    </main>
  );
}
