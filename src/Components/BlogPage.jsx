import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { deleteBlog } from "../Utils/api";
import { removeBlogs, removeUserBlogs } from "../Utils/BlogSlice";
import { Modal } from './Exports';
import './BlogPageCss.css';


export default function BlogPage () {

  const [ showModal, setShowModal ] = useState( false );
  const [ isDeleting, setIsDeleting ] = useState( false );
  const [ deleteError, setDeleteError ] = useState( null );

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const isLoggedIn = useSelector( store => store?.user?.isLoggedIn );
  const user = useSelector( store => store?.user?.User );
  const isAdmin = useSelector( store => store?.user?.isAdmin );

  const { id } = useParams();
  const blogs = useSelector( store => store?.blogs?.allBlogs );
  const post = blogs?.find( blog => blog?.blogId === id );
  const canEdit = post && ( isAdmin || ( isLoggedIn && user === post.username ) );

  const handleDelete = async () => {
    if ( !canEdit || isDeleting ) return;

    setIsDeleting( true );
    setDeleteError( null );
    try {
      const data = await deleteBlog( id, isAdmin ? post.username : user );
      if ( data?.status !== 'success' ) throw new Error( 'Delete failed' );

      setShowModal( false );
      dispatch( removeBlogs() );
      dispatch( removeUserBlogs() );
      navigate( '/' );
    } catch {
      setShowModal( false );
      setDeleteError( 'Could not delete the post. Please try again.' );
    } finally {
      setIsDeleting( false );
    }
  };
  
  const handleupdate = () => {
    navigate( `/blog/${ id }/update` );
  };

  useEffect( () => {
    if ( !blogs ) {
      navigate( '/' );
    }
  }, [] );

  return (
    <div className={ `relative flex flex-col justify-center items-center pt-6 gap-10 font-ubuntu min-h-[85vh]` }>
      <div className="w-[85%] md:max-w-[40%] flex flex-col items-center mb-10">
        <h1 className='font-semibold md:w-auto text-3xl md:text-4xl mx-4 md:mx-0 my-6'>{ post?.title }</h1>
        <p className='text-xl font-medium my-5'>{ post && `" ${ post.description } "` }</p>
        <div
          className=" editor"
          dangerouslySetInnerHTML={ { __html: post?.blog } }>
        </div>
        <p className='text-xl font-semibold my-4'>{ post && `~ ${ post.username }` }</p>
        { deleteError && <p role="alert" className="text-red-600">{ deleteError }</p> }
        { canEdit ? <div className="flex gap-4">
          <button
            onClick={ () => setShowModal( !showModal ) }
            className="bg-red-600 py-3 px-5 font-medium my-2 text-white rounded-full">
            Delete
          </button>
          <button
            onClick={ handleupdate }
            className="bg-green-500 py-3 px-5 font-medium my-2 text-white rounded-full">
            Update
          </button> </div> : '' }
      </div>
      <Modal show={ showModal } Delete={ handleDelete } Cancel={ () => setShowModal( false ) } message={ 'Sure you want to delete this blog ?'} />
    </div>
  );
}
