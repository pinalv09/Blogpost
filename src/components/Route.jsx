import { createBrowserRouter } from "react-router-dom";
import { Homepage } from "../pages/Home";
import { Createpage } from "../pages/CreatePost";
import Rootlayout from "../pages/Rootlayout";
import Loginpage from "../pages/Loginpage";
import PostDetail from "./PostDetail";
import AuthGuard from "../Guard/AuthGuard";
import NotFound from "./NotFound";
import ExplorePost from "./ExplorePost";
import Explore_Post from "../pages/ExplorePostPage";




 export const router = createBrowserRouter([
    {
        path:"/login",
        element:<Loginpage/>
    },
    {
        path:"/",
        element: <AuthGuard/>,
        children : [
            {
                path:"/new-post",
                element:<Createpage/>
            },
            {
                path:"/",
                element:<Homepage/>
            },
            {
                path:"/posts/:postId",
                element:<PostDetail/>
            },
            {
                path:"/explorepost",
                element:<Explore_Post/>
            }
        ],
    },
     {
        path:"*",
        element:<NotFound/>,
     } ,
   

])