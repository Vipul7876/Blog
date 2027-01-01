import axios from "axios";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { addUser } from "../Utils/UserSlice";

export default function useCheckLogin () {
  const dispatch = useDispatch();

  useEffect( () => {
    const token = localStorage.getItem( 'Token' );
    if ( !token ) return;

    const controller = new AbortController();
    axios.post( import.meta.env.VITE_APP_LOGININFO, {}, {
      headers: { Authorization: token },
      signal: controller.signal,
    } ).then( ( { data } ) => {
      if ( localStorage.getItem( 'Token' ) !== token ) return;
      if ( data?.status === 'success' ) {
        dispatch( addUser( data.User.username ) );
      } else {
        localStorage.removeItem( 'Token' );
      }
    } ).catch( error => {
      if ( [ 400, 401 ].includes( error.response?.status ) && localStorage.getItem( 'Token' ) === token ) {
        localStorage.removeItem( 'Token' );
      }
    } );

    return () => controller.abort();
  }, [ dispatch ] );
}
