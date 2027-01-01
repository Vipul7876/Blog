/* eslint-disable no-useless-escape */
export const validate = ( name, password, confPassword, type ) => {
  const isPasswordValid = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#\$%\^&\*\(\)_\+\-=\[\]\{\};:'",<>\.\?\/])[A-Za-z\d!@#\$%\^&\*\(\)_\+\-=\[\]\{\};:'",<>\.\?\/]{8,16}$/.test( password );

  const inNameValid = /^.{4,}$/.test( name );
  if ( !inNameValid ) return 'Username is not Valid from validate';
  if ( !isPasswordValid ) return `Password is not Valid from validate${ isPasswordValid }`;
  switch ( type ) {
    case 'signup':
      if ( confPassword !== password ) {
        return 'Confirm Password is not same as Password from validate';
      }
      break;
    default:
      break;
  }
  return null;
};
