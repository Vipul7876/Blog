import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { addUserBio } from '../Utils/UserSlice';
import { getUserBio } from '../Utils/api';

export default function useGetUserBio () {
  const dispatch = useDispatch();
  const Bio = useSelector( ( store ) => store?.user?.userBio );
  const username = useSelector( ( store ) => store?.user?.User );

  useEffect( () => {
    if ( Bio || !username ) return;

    const controller = new AbortController();
    getUserBio( username, controller.signal ).then( data => {
      if ( !controller.signal.aborted && typeof data?.bio === 'string' ) {
        dispatch( addUserBio( data.bio ) );
      }
    } ).catch( error => {
      if ( !controller.signal.aborted ) console.error( 'Error fetching user bio:', error.message );
    } );

    return () => controller.abort();
  }, [ Bio, dispatch, username ] );
}
