import Hero from "@/components/Hero";
// import Testimonials from "@/components/Testimonials";
// import Pricing from "@/components/Pricing/Pricing";
import FAQ from "@/components/FAQ";
import Logos from "@/components/Logos";
import Benefits from "@/components/Benefits/Benefits";
import Container from "@/components/Container";
// import Section from "@/components/Section";
import Stats from "@/components/Stats";
import CTA from "@/components/CTA";
import Head from 'next/head';

const HomePage: React.FC = () => {
  return (
    <>
      <Head>
        <title>Restock App</title>
        <meta name="description" content="With Restock, say goodbye to market stress. Shop groceries online and get fast doorstep delivery. Save time, cut stress, and stay stocked effortlessly." />

        {/* Open Graph (for Facebook, LinkedIn, etc.) */}
        {/* <meta property="og:title" content="Restock App" />
        <meta property="og:description" content="With Restock, say goodbye to market stress. Shop groceries online and get fast doorstep delivery. Save time, cut stress, and stay stocked effortlessly." />
        <meta property="og:image" content="https://6llmf9wdbzq7ebao.public.blob.vercel-storage.com/Social-card-bannerArtboard-1.png" />
        <meta property="og:url" content="https://restock.kulvix.com" />
        <meta property="og:type" content="website" /> */}

        {/* Twitter Card */}
        {/* <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Restock App" />
        <meta name="twitter:description" content="With Restock, say goodbye to market stress. Shop groceries online and get fast doorstep delivery. Save time, cut stress, and stay stocked effortlessly." />
        <meta name="twitter:image" content="https://6llmf9wdbzq7ebao.public.blob.vercel-storage.com/Social-card-bannerArtboard-1.png" /> */}

        <meta name="theme-color" content="#3BAF4F" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="author" content="Kulvix Technologies" />
        <meta name="twitter:site" content="@MyRestockApp" />
        <meta name="twitter:creator" content="@kulvix" />
      </Head>

      <Hero />
      <Logos />
      <Container>
        <Benefits />

        {/* <Section
          id="pricing"
          title="Pricing"
          description="Simple, transparent pricing. No surprises."
        >
          <Pricing />
        </Section> */}

        {/* <Section
          id="testimonials"
          title="How customers are enjoying Restock"
          description="Hear from those who have used our app."
        >
          <Testimonials />
        </Section> */}

        <FAQ />

        <Stats />
        
        <CTA />
      </Container>
    </>
  );
};

export default HomePage;
