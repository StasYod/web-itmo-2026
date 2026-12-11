import React, {useState} from "react";
import Post from "../Post/Post";
import Comment from "../Comment/Comment";

const PostPage = ({post, user, users, commentsByPost, createComment, setPage, setPostId}) => {
    const [text, setText] = useState('')
    const [error, setError] = useState('')

    const postComments = commentsByPost[post.id] || []

    const handleSubmit = (event) => {
        event.preventDefault()

        if (text.trim().length < 1 || text.trim().length > 1000) {
            setError('Comment must contain 1-1000 letters')
            return
        }

        if (!user) {
            setError('You must be authorized to write comments')
            return
        }

        createComment({text: text, userId: user.id}, post.id)
        setText('')
        setError('')
    }
    return (
        <div className="post-page">
            <Post post={post} comments={commentsByPost} setPage={setPage} setPostId={setPostId}/>
            {user
                ?
                <form onSubmit={handleSubmit}>
                    <input type="hidden" name="action" value="register"/>
                    <div className="field">
                        <div className="name">
                            <label htmlFor="text">Comment:</label>
                        </div>
                        <div className="value">
                            <textarea
                                id="text"
                                name="text"
                                value={text}
                                onChange={(event) => {
                                    setText(event.target.value)
                                    setError('')
                                }}
                            />
                        </div>
                    </div>
                    {error
                        ? <div className="error">{error}</div>
                        : null
                    }
                    <div className="button-field">
                        <input type="submit" value="Add comment"/>
                    </div>
                </form>
                : null
            }
            <div className="comments">
                {postComments.map((comment) => {
                    const author = users.find((user) => user.id === comment.userId)

                    return (
                        <Comment
                            key={comment.id}
                            comment={comment}
                            author={author}
                        />
                    )
                })}
            </div>
        </div>
    );
};

export default PostPage;