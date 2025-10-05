import type { IBookData } from "@/components/data/data2"


export const BooksItem2 = ({BooksData2}: {BooksData2: IBookData}) => {
    
    const openPdf = () => {
    window.open("https://sg.docworkspace.com/d/sIAmt8NjGAtvW_8YG?sa=601.1205"); // PDF link
  };

  return (
    <div>
         <div className="max-w-[160px] mb-8 lg:mb-0">
            <img className="rounded-[4px]" src={BooksData2.img} alt="book here" />
            <button onClick={openPdf} className="bg-[#8ec5ff] w-full py-1.5 mt-2 rounded-[8px]">Read</button>              
        </div>
    </div>
  )
}
