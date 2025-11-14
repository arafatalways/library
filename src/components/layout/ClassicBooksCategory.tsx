import { BooksData2 } from "@/components/data/data2";
import { BooksItem2 } from "@/components/ui/BooksItem2";

export const ClassicBooksCategory = () => {
  return (
    <>
      <div className="container mx-auto">
        <div className=" mb-10 pb-14 pt-5 px-4 rounded-[8px]">
          <div className="">
            <h4 className="hover:scale-105 transition-all duration-500 col-span-6 text-center text-3xl mb-8 text-slate-400 font-bold">
              Trending Books
            </h4>
            <div className="grid lg:grid-cols-6 md:grid-cols-3 gap-3 sm:grid-cols-2 xs:grid-cols-1 justify-items-center">
              {BooksData2.map((BooksData2) => (
                <BooksItem2 key={BooksData2.id} BooksData2={BooksData2} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
