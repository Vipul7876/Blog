import axios from 'axios';

const client = axios.create( {
  baseURL: import.meta.env.VITE_API_BASE_URL.trim(),
  timeout: 10000,
} );

async function get( path, signal ) {
  const { data } = await client.get( path, { signal } );
  return data;
}

async function post( path, body, config ) {
  const { data } = await client.post( path, body, config );
  return data;
}

async function authenticate( path, credentials ) {
  const { data, headers } = await client.post( path, credentials );
  return { user: data?.status === 'success' ? data.User : null, token: headers.authorization };
}

export const login = credentials => authenticate( '/login', credentials );
export const signUp = credentials => authenticate( '/login/signup', credentials );
export const adminLogin = credentials => post( '/admin', credentials );
export const getSession = ( token, signal ) => post( '/nav', {}, {
  headers: { Authorization: token },
  signal,
} );

export const getBlogs = signal => get( '/', signal );
export const getUserBlogs = ( username, signal ) => get( `/myblogs/${ encodeURIComponent( username ) }`, signal );
export const addBlog = blog => post( '/myblogs', blog );
export const updateUserBlog = blog => post( '/blog/update', blog );
export const deleteBlog = ( blogId, username ) => post( '/blog', { blogId, username } );

export const getUsers = signal => get( '/users_list', signal );
export const deleteUser = username => post( '/users_list/delete', { username } );
export const getUserBio = ( username, signal ) => post( '/account/bio', { username }, { signal } );
export const addBio = ( username, bio ) => post( '/account', { username, bio } );
