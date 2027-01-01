import { useDispatch, useSelector } from 'react-redux';
import { addUserblogs } from '../Utils/BlogSlice';
import { useEffect } from 'react';
import { getUserBlogs } from '../Utils/api';

export default function useUserBlogs () {
  const dispatch = useDispatch();
  const data = useSelector( ( store ) => store?.blogs?.userBlogs );
  const username = useSelector( ( store ) => store?.user?.User );

  useEffect( () => {
    if ( data || !username ) return;

    const controller = new AbortController();
    getUserBlogs( username, controller.signal ).then( blogs => {
      if ( !controller.signal.aborted ) dispatch( addUserblogs( blogs ) );
    } ).catch( error => {
      if ( !controller.signal.aborted ) console.error( 'Error fetching user blogs:', error.message );
    } );

    return () => controller.abort();
  }, [ data, dispatch, username ] );
}
