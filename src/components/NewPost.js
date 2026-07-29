import { useState } from 'react'; //React hooks
import classes from './NewPost.module.css';

/*function NewPost() {
    //const [ currentValue, setCurrentValue ] = useState('');
    //stateData[0] //current state value
    //stateData[1] //state updating function

    const [ enteredBody, setEnteredBody ] = useState('');

    function changeBodyHandler(event){
        //console.log(event.target.value);
       setEnteredBody(event.target.value);
    }

    return (
        <form className={classes.form}>
            <p>
                <label htmlFor="name">Your Name</label>
                <input type="text" id="name" required />
            </p>
            <p>
                <label htmlFor="body">Text</label>
                <textarea id="body" required rows={3} onChange={changeBodyHandler} />
            </p>
            <p>
                {enteredBody}
            </p>
        </form>
    );
}*/

function NewPost({ onCancel, onAddPost }) {
    const [enteredBody, setEnteredBody] = useState('');
    const [enteredAuthor, setEnteredAuthor] = useState('');

    function bodyChangeHandler(event) {
        setEnteredBody(event.target.value);
    }
    function authorChangeHandler(event) {
        setEnteredAuthor(event.target.value);
    }

    function submitHandler(event) {
        event.preventDefault();
        const postData = {
            author: enteredAuthor,
            body: enteredBody
        }
        onAddPost(postData);
        onCancel();
    }
    return (
        <form className={classes.form} onSubmit={submitHandler}>
            <p>
                <label htmlFor="name">Your Name</label>
                <input type="text" id="name" required onChange={authorChangeHandler} />
            </p>
            <p>
                <label htmlFor="body">Text</label>
                <textarea id="body" required rows={3} onChange={bodyChangeHandler} />
            </p>
            <p className={classes.actions}>
                <button type="button" onClick={onCancel}>Cancel</button>
                <button type="submit">Submit</button>
            </p>
        </form>
    );
}

export default NewPost;