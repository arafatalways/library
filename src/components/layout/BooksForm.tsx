import { useState } from "react";

export const BooksForm = () => {
  const [formData, setFormData] = useState({
    bookTitle: "",
    bookISBN: "",
    author: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // ----- এখানে তুমি Redux এ পাঠাতে পারবে -----
    // dispatch(addBook(formData));

    alert("Form Submitted Successfully!");

    // ---- Reset Form ----
    setFormData({
      bookTitle: "",
      bookISBN: "",
      author: "",
    });
  };

  return (
    <section className=" container mx-auto w-full py-16 px-6 md:px-12">
      <div className=" flex flex-col justify-between md:flex-row items-center md:items-start gap-10">
        {/* Left Text */}
        <div className="flex flex-col gap-4 text-gray-900 md:max-w-[400px]">
          <h2 className="text-4xl sm:text-5xl dark:text-white font-extrabold">
            YOU CAN’T
          </h2>
          <h2 className="text-4xl sm:text-5xl dark:text-white font-extrabold">
            FIND YOUR
          </h2>
          <div className="flex items-center gap-3">
            <h2 className="text-4xl dark:text-white sm:text-5xl font-extrabold">
              BOOK?
            </h2>
            <img
              className="w-16 sm:w-20"
              src="/images/Vector-2.svg"
              alt="Vector"
            />
          </div>
          <h5 className="text-2xl text-indigo-600 font-semibold">
            Submit a request
          </h5>
          <h5 className="text-2xl text-indigo-600 font-semibold">for a book</h5>
        </div>

        {/* Right Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-muted shadow-2xl rounded-3xl p-8 sm:p-12 w-full md:max-w-[400px] lg:max-w-[600px]"
        >
          <h5 className="text-2xl font-bold mb-8 text-indigo-500 text-center">
            Request a Book
          </h5>

          {/* Book Title */}
          <div className="flex flex-col mb-4">
            <label
              htmlFor="bookTitle"
              className="text-gray-700 font-semibold mb-2"
            >
              Book Title <span className="text-red-500">*</span>
            </label>
            <input
              id="bookTitle"
              type="text"
              placeholder="Enter the book title"
              value={formData.bookTitle}
              onChange={handleChange}
              className="border border-gray-300 py-2 px-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all duration-300"
              required
            />
          </div>

          {/* Book ISBN */}
          <div className="flex flex-col mb-4">
            <label
              htmlFor="bookISBN"
              className="text-gray-700 font-semibold mb-2"
            >
              Book ISBN <span className="text-red-500">*</span>
            </label>
            <input
              id="bookISBN"
              type="text"
              placeholder="Enter ISBN number"
              value={formData.bookISBN}
              onChange={handleChange}
              className="border border-gray-300 py-2 px-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all duration-300"
              required
            />
          </div>

          {/* Author */}
          <div className="flex flex-col mb-6">
            <label
              htmlFor="author"
              className="text-gray-700 font-semibold mb-2"
            >
              Author (optional)
            </label>
            <input
              id="author"
              type="text"
              placeholder="Enter author's name"
              value={formData.author}
              onChange={handleChange}
              className="border border-gray-300 py-2 px-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all duration-300"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3 px-6 rounded-full w-full transition-all duration-300 shadow-lg hover:shadow-indigo-500/50"
          >
            Submit
          </button>
        </form>
      </div>
    </section>
  );
};
