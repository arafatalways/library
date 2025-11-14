import { MdOutlineSearch } from "react-icons/md";

function Banner() {
  return (
    <section className="container mx-auto w-full py-16 px-6 md:px-12">
      <div className="max-w-7xl grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="flex flex-col gap-8">
          <h1 className="dark:text-white text-4xl sm:text-5xl md:text-6xl font-extrabold leading-snug text-gray-900">
            <div className="flex items-center gap-3">
              <span>Nothing</span>
              <img
                className="w-36 sm:w-40 md:w-44"
                src="/images/Vector.svg"
                alt="Vector"
              />
            </div>
            Better Than
            <div className="flex items-center gap-3 mt-2">
              <img
                className="w-24 sm:w-28 md:w-32"
                src="/images/Component 1.svg"
                alt="Component"
              />
              <span>To Read</span>
            </div>
          </h1>

          <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-12">
            <div className="flex flex-col gap-1 text-gray-700 text-sm sm:text-base">
              <p>Start reading at our library now!</p>
              <span>Search your book by name or ISBN</span>
            </div>
            <img
              className="w-20 sm:w-24 md:w-28"
              src="/images/Vector-2.svg"
              alt="Illustration"
            />
          </div>

          {/* Search Box */}
          <div className="flex items-center bg-white shadow-lg rounded-full px-4 py-2 w-full sm:w-[380px] focus-within:ring-2 focus-within:ring-indigo-500 transition-all duration-300">
            <MdOutlineSearch className="text-2xl text-gray-400 mr-3" />
            <input
              type="search"
              placeholder="Search your book..."
              className="w-full text-gray-700 placeholder-gray-400 focus:outline-none text-sm sm:text-base"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-5 items-center text-gray-700 text-sm sm:text-base">
            <button className=" dark:text-white px-4 py-2 rounded-full shadow transition-colors duration-300">
              Search Book
            </button>
            <span>
              Don’t Find Your Book?{" "}
              <strong className="text-indigo-600">Submit a request</strong>
            </span>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex justify-center items-center">
          <img
            src="/images/pexels.jpg"
            alt="Books"
            className="w-full max-w-md md:max-w-lg lg:max-w-xl rounded-2xl shadow-2xl transform transition-transform duration-500 hover:scale-105"
          />
        </div>
      </div>
    </section>
  );
}

export default Banner;
