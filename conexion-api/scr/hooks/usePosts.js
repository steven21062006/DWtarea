

import useFetch from './useFetch';


export const usePosts = () => {
  
  const { data, loading, error } = useFetch('/posts?_limit=10');
  

  return { posts: data, loading, error };
};


export const usePostDetail = (postId) => {
  
  const { data: postData, loading: loadingPost, error: errorPost } = useFetch(
    postId ? `/posts/${postId}` : null
  );

  
  const { data: userData, loading: loadingUser, error: errorUser } = useFetch(
    postData?.userId ? `/users/${postData.userId}` : null
  );


  const loading = loadingPost || loadingUser;
  const error = errorPost || errorUser;

  let post = null;
  let user = null;


  if (postData && userData) {
    post = postData;
    user = {
      name: userData.name,
      email: userData.email
    };
  }

  return { post, user, loading, error };
};