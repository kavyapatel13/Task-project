import adminData from "../admin/adminData";
import { FaClock, FaRupeeSign } from "react-icons/fa";

function PackageCard({ item }) {
  return (
    <div className="rounded-xl bg-white p-6 shadow-lg">
      <h3 className="mb-3 text-2xl font-bold">
        {item.destination}
      </h3>

      <p className="mb-4 text-gray-600">
        {item.description}
      </p>

      <div className="mb-2 flex items-center gap-2">
        <FaRupeeSign />
        <span>{item.price}</span>
      </div>

      <div className="mb-5 flex items-center gap-2">
        <FaClock />
        <span>{item.duration}</span>
      </div>

      <button className="w-full rounded-lg bg-blue-600 py-3 text-white hover:bg-blue-700">
        {adminData.enquiryButtonText}
      </button>
    </div>
  );
}

export default PackageCard;