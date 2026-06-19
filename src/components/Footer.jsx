import adminData from "../admin/adminData";

function Footer() {
  return (
    <footer className="bg-slate-900 py-8 text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 md:flex-row">
        <h3 className="text-xl font-bold">
          {adminData.agencyName}
        </h3>

        <p>{adminData.contactNumber}</p>

        <p>
          © 2026 {adminData.agencyName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;