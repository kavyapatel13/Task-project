import adminData from "../admin/adminData";

function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <h1 className="text-2xl font-bold text-blue-600">
          {adminData.agencyName}
        </h1>

        <nav className="hidden gap-6 md:flex">
          <a href="#destinations">Destinations</a>
          <a href="#packages">Packages</a>
          <a href="#reviews">Reviews</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}

export default Header;