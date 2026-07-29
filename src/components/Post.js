import classes from './Post.module.css';
import { MdDelete } from 'react-icons/md';

function Post({ author, body, onDeletePost }) {
    function deleteHandler() {
        onDeletePost({});
    }

    return (
        <li className={classes.post}>
            <p className={classes.author}>{author}</p>
            <p className={classes.text}>{body}</p>
            <p style={{ position: 'absolute', bottom: '0px', right: '15px' }}>
                <button className={classes.button} onClick={deleteHandler}>
                    <MdDelete size={18} />
                </button>
            </p>

        </li>
    );
}

export default Post;