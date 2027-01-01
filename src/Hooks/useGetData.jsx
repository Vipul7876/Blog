import { useDispatch, useSelector } from 'react-redux';
import { addBlogs } from '../Utils/BlogSlice';
import { useEffect, useState } from 'react';
import { getBlogs } from '../Utils/api';

export default function useGetData () {

  const dispatch = useDispatch();
  const data = useSelector( ( store ) => store?.blogs?.allBlogs );

  const [ failed, setFailed ] = useState( false );

  useEffect( () => {
    if ( data || failed ) return;

    const controller = new AbortController();
    getBlogs( controller.signal ).then( blogs => {
      if ( !Array.isArray( blogs ) ) throw new Error( 'Invalid blog feed' );
      dispatch( addBlogs( blogs ) );
    } ).catch( () => {
      if ( !controller.signal.aborted ) setFailed( true );
    } );

    return () => controller.abort();
  }, [ data, dispatch, failed ] );

  return { blogs: data, failed, retry: () => setFailed( false ) };
}
