import adminData from "../admin/adminData";

function Enquiry() {
  return (
    <section id="contact" className="bg-gray-100 py-16">
      <div className="mx-auto max-w-2xl rounded-xl bg-white p-8 shadow-lg">
        <h2 className="mb-6 text-center text-3xl font-bold">
          Enquire Now
        </h2>

        <form className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full rounded-lg border p-3"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="w-full rounded-lg border p-3"
          />

          <input
            type="tel"
            placeholder="Phone Number"
            className="w-full rounded-lg border p-3"
          />

          <textarea
            rows="4"
            placeholder="Your Message"
            className="w-full rounded-lg border p-3"
          />

          <button className="w-full rounded-lg bg-blue-600 py-3 text-white">
            {adminData.enquiryButtonText}
          </button>
        </form>
      </div>
    </section>
  );
}

export default Enquiry;