import Hero from '../components/Hero';
import ReviewsSection from '../components/ReviewsSection';
import Categories from '../components/Categories';
import ReasonsToJoin from '../components/ReasonsToJoin';
import Courses from '../components/Courses';
import About from '../components/About';
import FeaturedSection from '../components/FeaturedSection';
import CertificateSection from '../components/CertificateSection';
import TrustedByLearners from '../components/TrustedByLearners';
import FAQSection from '../components/FAQSection';
import Testimonials from '../components/Testimonials';

export default function Home() {
  return (
    <>
      <Hero />
      <ReviewsSection />
      <Categories />
      <ReasonsToJoin />
      <Courses />
      <About />
      <FeaturedSection />
      <CertificateSection />
      <TrustedByLearners />
      <FAQSection />
      <Testimonials />
    </>
  );
}
