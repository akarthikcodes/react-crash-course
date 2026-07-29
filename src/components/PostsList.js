import Post from './Post';
import NewPost from './NewPost';
import Modal from './Modal';
import { useState, useEffect } from 'react';

import classes from './PostsList.module.css';
function PostsList({ isPosting, onStopPosting }) {
    /*fetch('http://localhost:8080/posts')
        .then(response => response.json())
        .then(data => {setPosts(data.posts)}
    );
    Goes into infinite loop coz the component is re-loaded whenever state is updated. And above api call happens 
    whenever the component is reloaded resulting in state update again.
    solution - react hook - useEffect
    */

    const [posts, setPosts] = useState([]);
    const [isFetching, setIsFetching] = useState(false);
    const [isError, setIsError] = useState(false);

    useEffect(() => {
        async function fetchPosts() {
            setIsFetching(true);
            const response = await fetch('http://localhost:8080/posts');
            const resData = await response.json();
            if (!response.ok) {
                setIsFetching(false);
                setIsError(true);
            }
            else {
                setPosts(resData.posts);
                setIsFetching(false);
            }
        }

        fetchPosts();
    }, [])

    function addPostHandler(postData) {
        //setPosts([postData, ...posts]);
        fetch('http://localhost:8080/posts', {
            method: 'POST',
            body: JSON.stringify(postData),
            headers: {
                'Content-Type': 'application/json'
            }
        });

        setPosts((existingPosts) => [postData, ...existingPosts]);
    }

    function deletePostHandler(postId) {
        fetch('http://localhost:8080/posts/' + postId,
            { method: 'DELETE' })
            .then(response => response.json())
            .then(data => { setPosts(data.posts) })
        //setPosts((existingPosts) => existingPosts.filter((_, index) => index !== keyToDelete));
    }

    //let modalContent;

    //if(modalIsVisible){
    //modalContent = <Modal onClose={hideModalHandler}>
    //<NewPost onBodyChange={bodyChangeHandler} onAuthorChange={authorChangeHandler} />
    //</Modal> 
    //}

    return (
        <>
            {/*{modalContent}*/}
            {isPosting && (<Modal onClose={onStopPosting}>
                <NewPost onCancel={onStopPosting} onAddPost={addPostHandler} />
            </Modal>)}

            {!isFetching && !isError && posts.length > 0 && (<ul className={classes.posts}>
                {posts.map((post, index) => <Post key={post.body} author={post.author} body={post.body} onDeletePost={() => deletePostHandler(post.id)} />)}
            </ul>)}

            {!isFetching && !isError && posts.length === 0 && (
                <div style={{ textAlign: 'center', color: 'white' }}>
                    <h2>There are no posts yet.</h2>
                    <p>Start adding some!</p>
                </div>
            )}

            {isFetching && <div style={{ textAlign: 'center', color: 'white' }}>
                <p>Fetching posts....</p>
            </div>
            }

            {isError && <div style={{ textAlign: 'center', color: 'red' }}>
                <p>Error fetching posts</p>
            </div>}
        </>
    );
}
export default PostsList;