import Banner from "@/components/layout/Banner"
import { BooksCategory } from "@/components/layout/BooksCategory"
import { BooksForm } from "@/components/layout/BooksForm"
import { ClassicBooksCategory } from "@/components/layout/ClassicBooksCategory"



export const HomePage = () => {
  return (
    <>
    <Banner />
    <BooksCategory />
    <ClassicBooksCategory />
    <BooksForm />

    </>
  )
}
