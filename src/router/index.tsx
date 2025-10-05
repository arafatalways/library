
import { FrontLayout } from "@/components/layout/FrontLayout";
import { ClassicBooksPage } from "@/pages/ClassicBooksPage";
import { ContactPage } from "@/pages/ContactPage";
import { HomePage } from "@/pages/HomePage";
import { TrendingBooksPage } from "@/pages/TrendingBooksPage";
import { createBrowserRouter } from "react-router";

export const router = createBrowserRouter([
    {
        path: "/",
        Component: FrontLayout,
        children:[
            {
                path: "/",
                Component: HomePage
            },
            {
                path: "/classic-books",
                Component: ClassicBooksPage
            },
            {
                path: "/trending-books",
                Component: TrendingBooksPage 
            },
            {
                path: "/contact",
                Component: ContactPage 
            },
        ]
    },
])
