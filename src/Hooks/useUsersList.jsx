import { useDispatch, useSelector } from 'react-redux';
import { addUsers } from '../Utils/AdminSlice';
import { useEffect } from 'react';
import { getUsers } from '../Utils/api';

export default function useUsersList () {
  const dispatch = useDispatch();
  const data = useSelector( ( store ) => store?.admin?.allUsers );
  const isAdmin = useSelector( ( store ) => store?.user?.isAdmin );

  useEffect( () => {
    if ( data || !isAdmin ) return;

    const controller = new AbortController();
    getUsers( controller.signal ).then( users => {
      if ( !controller.signal.aborted ) dispatch( addUsers( users ) );
    } ).catch( error => {
      if ( !controller.signal.aborted ) console.error( 'Error fetching users:', error.message );
    } );

    return () => controller.abort();
  }, [ data, dispatch, isAdmin ] );
}
