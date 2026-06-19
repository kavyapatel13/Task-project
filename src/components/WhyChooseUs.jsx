function WhyChooseUs() {
  const features = [
    "Affordable Packages",
    "Expert Guides",
    "24/7 Support",
    "Trusted Services",
  ];

  return (
    <section className="bg-blue-600 py-16 text-white">
      <div className="mx-auto max-w-7xl px-6 text-center">
        <h2 className="mb-8 text-3xl font-bold">
          Why Travel With Us?
        </h2>

        <div className="grid gap-6 md:grid-cols-4">
          {features.map((item) => (
            <div
              key={item}
              className="rounded-lg bg-white/10 p-6"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;