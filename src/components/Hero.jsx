import adminData from "../admin/adminData";

function Hero() {
  return (
    <section
      className="flex h-[80vh] items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: "url(https://i.pinimg.com/736x/7e/dd/94/7edd94e91980cbc7c66f967f9f159d96.jpg)",
      }}
    >
      <div className="rounded-xl bg-black/50 p-8 text-center text-white">
        <p className="mb-3 text-yellow-400">
          {adminData.offerText}
        </p>

        <h2 className="mb-6 text-4xl font-bold md:text-6xl">
          {adminData.heroTitle}
        </h2>

        <button className="rounded-lg bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-700">
          {adminData.enquiryButtonText}
        </button>
      </div>
    </section>
  );
}

export default Hero;