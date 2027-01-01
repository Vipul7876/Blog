import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { login, signUp } from '../Utils/api';
import { validate } from '../Utils/validate';
import { addUser, addUserBio, removeAdmin } from '../Utils/UserSlice';
import { FadeLoader } from 'react-spinners';

export default function Login () {

  const [ signup, setSignup ] = useState( false );
  const [ err, setErr ] = useState( null );
  const [ showSpinner, setShowspinner ] = useState( false );
  const [ color, setColor ] = useState( '#9b7ee5' );

  const navigate = useNavigate();

  const dispatch = useDispatch();

  const password = useRef( null );
  const confPassword = useRef( null );
  const name = useRef( null );

  const handlesubmit = async ( e ) => {
    e.preventDefault();

    const credentials = { username: name.current.value, password: password.current.value };
    const validationError = validate( credentials.username, credentials.password,
      confPassword.current?.value, signup ? 'signup' : undefined );
    setErr( validationError );
    if ( validationError ) return;

    const errorMessage = signup ? 'Could not create your account.' : 'Could not log in.';
    setShowspinner( true );
    try {
      const { user, token } = await ( signup ? signUp( credentials ) : login( credentials ) );
      if ( !user?.username || !token ) {
        setErr( errorMessage );
        return;
      }

      localStorage.setItem( 'Token', token );
      dispatch( removeAdmin() );
      dispatch( addUser( user.username ) );
      dispatch( addUserBio( user.bio ) );
      navigate( '/' );
    } catch ( error ) {
      const invalidCredentials = !signup && [ 400, 401 ].includes( error.response?.status );
      const serverMessage = error.response?.data?.message;
      setErr( invalidCredentials ? 'Invalid credentials.' : ( serverMessage || errorMessage ) );
    } finally {
      setShowspinner( false );
    }
  };

  return (
    <form
      onSubmit={ handlesubmit }
      className={ ` w-[80%] md:w-1/3 2xl:w-1/4 p-6 md:p-12 bg-[#9b7ee5]  mx-auto right-0 left-0 rounded-lg flex flex-col gap-6 md:gap-10 font-ubuntu ${ signup ? 'my-10 md:my-28' : 'my-10 md:my-40' }` }>
      <h1
        className="text-2xl md:text-3xl font-bold">{ signup ? 'Sign Up' : 'Log In' }</h1>
      <input
        type='text'
        placeholder={ `Username` }
        ref={ name }
        className='p-2 md:p-3 outline-none text-sm md:text-lg' />
      <input
        type='password'
        placeholder='Password'
        ref={ password }
        className='p-2 md:p-3 outline-none text-sm md:text-lg' />
      { signup ?
        <input
          className='p-2 md:p-3 outline-none text-sm md:text-lg'
          type='password'
          placeholder='Confirm Password'
          ref={ confPassword }
        />
        : '' }
      { err ?
        <p
          className="text-red-600 font-medium">{ 'Error : ' + err }</p> : '' }
      {!showSpinner ? <button
        className=' bg-white py-2 md:py-3 font-medium text-sm md:text-lg'
        type='submit' >
        { signup ? 'Sign up' : 'Log In' }
      </button> : <button
        className='bg-white py-1 md:py-3 pointer-events-none flex justify-center' >
        <FadeLoader
          className="ml-6 md:ml-0 mt-3 -mb-2"
          height={ 6 }
          margin={ -11 }
          radius={ 1 }
          width={ 2 }
          color={ color } />
      </button> }
      <div className='flex flex-col gap-6'>
        <p className=" text-center hover:underline cursor-pointer text-xs md:text-base">Forgot Password?</p>
        <p className="text-xs md:text-base" >{ signup ? 'Already have an account ?' : 'New to Blog?' } <span
          className="font-semibold hover:underline cursor-pointer"
          onClick={ () => setSignup( !signup ) }
        >
          { signup ? 'Log In' : 'Sign up now.' }
        </span>
        </p>
      </div>
    </form>
  );
}
