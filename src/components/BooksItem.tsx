import type { IBooksData } from "@/components/data/data";

export const BooksItem = ({ BooksData }: { BooksData: IBooksData }) => {
  const goToRokomari = () => {
    window.open("https://www.rokomari.com", "_blank");
  };

  return (
    <>
      <div className="max-w-[160px] mb-8 lg:mb-0">
        <img className="rounded-[4px]" src={BooksData.img} alt="book here" />
        <button
          onClick={goToRokomari}
          className="bg-[#8ec5ff] w-full py-1.5 mt-2 rounded-[8px]"
        >
          Read
        </button>
      </div>
    </>
  );
};
