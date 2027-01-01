import { useSelector } from "react-redux";
import useGetData from "../Hooks/useGetData";
import { BlogCards } from "./Exports";
import { NavLink } from "react-router-dom";
import { FadeLoader } from "react-spinners";

export default function Home () {
  const { blogs, failed, retry } = useGetData();
  const isLoggedIn = useSelector( store => store.user.isLoggedIn );

  if ( failed ) {
    return (
      <div role="alert" className="flex flex-col justify-center items-center gap-4 min-h-[60vh] font-ubuntu">
        <p>We couldn’t load the posts.</p>
        <button onClick={ retry } className="bg-[#4c3290] text-white px-5 py-2 rounded-full">Try again</button>
      </div>
    );
  }

  if ( !blogs ) {
    return <div className="flex justify-center items-center h-[40rem]"><FadeLoader color="#4c3290" /></div>;
  }

  if ( blogs.length === 0 ) {
    return (
      <div className="flex flex-col justify-center items-center gap-4 min-h-[60vh] font-ubuntu">
        <h1 className="text-2xl font-medium">No posts yet</h1>
        <NavLink className="bg-[#4c3290] text-white px-5 py-2 rounded-full" to={ isLoggedIn ? '/myblogs' : '/login' }>
          { isLoggedIn ? 'Write a post' : 'Log in to write a post' }
        </NavLink>
      </div>
    );
  }

  return (
    <div className="flex pl-[20%] md:pl-[30%] pt-[5%]">
      <div className="flex flex-col justify-start gap-y-6 w-3/4 md:w-2/5 mb-[5rem] md:mb-[10rem]">
        { blogs?.map( ( blog ) => {
          return ( <NavLink key={ blog?.blogId } to={ `/blog/${ blog?.blogId }` } >
            <BlogCards title={ blog?.title } author={ blog?.username } timeDate={ blog?.timeDate } description={ blog?.description } />
          </NavLink> );
        } )
        }
      </div>
    </div>
  );
}
