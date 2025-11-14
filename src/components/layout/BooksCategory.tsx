import { BooksItem } from "@/components/BooksItem";
import { BooksData } from "@/components/data/data";

export const BooksCategory = () => {
  return (
    <>
      <div className="container mx-auto">
        <div className=" pb-14 pt-5 px-4 rounded-[8px] mb-10">
          <h4 className="hover:scale-105 transition-all duration-500 col-span-6 mb-8 text-center text-3xl text-slate-400 font-bold">
            Classic Books
          </h4>
          <div className=" grid lg:grid-cols-6 md:grid-cols-3 gap-3 sm:grid-cols-2 xs:grid-cols-1 justify-items-center">
            {BooksData.map((BooksData) => (
              <BooksItem key={BooksData.id} BooksData={BooksData} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
