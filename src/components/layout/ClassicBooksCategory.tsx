import { BooksData2 } from "@/components/data/data2";
import { BooksItem2 } from "@/components/ui/BooksItem2";


export const ClassicBooksCategory = () => {
  return (
    <>
    <div className=" mx-20 mb-10 bg-[#f3edd7]/30 pb-14 pt-5 px-4 rounded-[8px]">
        <h4 className="col-span-6 text-center text-3xl mb-8 text-slate-400 font-bold">Trending Books</h4>
    <div className="grid lg:grid-cols-6 md:grid-cols-3 gap-3 sm:grid-cols-2 xs:grid-cols-1 justify-items-center">
    
       {BooksData2.map(BooksData2 => <BooksItem2 key={BooksData2.id} BooksData2={BooksData2} />)}
   
    </div>
       
        </div>
    </>
  )
};
