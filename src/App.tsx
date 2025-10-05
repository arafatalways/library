
import Banner from "@/components/layout/Banner"
import { BooksCategory } from "@/components/layout/BooksCategory"
import { BooksForm } from "@/components/layout/BooksForm"
import { ClassicBooksCategory } from "@/components/layout/ClassicBooksCategory"
import Footer from "@/components/layout/Footer"
import Navbar from "@/components/layout/Navbar"





function App() {
  return (
    <>
    <Navbar />
    <Banner />
    <BooksCategory />
    <ClassicBooksCategory />
    <BooksForm />
    <Footer />
    </>
    
  )
}

export default App
