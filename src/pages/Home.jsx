import Header from "../components/Header";
import Hero from "../components/Hero";
import DestinationCard from "../components/DestinationCard";
import PackageCard from "../components/PackageCard";
import WhyChooseUs from "../components/WhyChooseUs";
import ReviewCard from "../components/ReviewCard";
import Enquiry from "../components/Enquiry";
import Footer from "../components/Footer";

import destinations from "../data/destinations";
import packages from "../data/packages";
import reviews from "../data/reviews";

function Home() {
  return (
    <>
      <Header />
      <Hero />

      <section className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="mb-8 text-3xl font-bold">
          Popular Destinations
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          {destinations.map((item) => (
            <DestinationCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-8 text-3xl font-bold">
            Tour Packages
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            {packages.map((item) => (
              <PackageCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      <WhyChooseUs />

      <section className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="mb-8 text-3xl font-bold">
          Customer Reviews
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          {reviews.map((item) => (
            <ReviewCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <Enquiry />
      <Footer />
    </>
  );
}

export default Home;