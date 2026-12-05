import React from 'react';
import voteUp from "../../../../assets/img/voteup.png"
import voteDown from "../../../../assets/img/votedown.png"
import commentsPic from "../../../../assets/img/comments_16x16.png"

const Post = ({post, comments, setPage, setPostId}) => {
    return (
        <article>
            <div className="title">
                <a href="" onClick={(event) => {
                    event.preventDefault()
                    setPostId(post.id)
                    setPage('post')
                }}>
                    {post.title}
                </a>
            </div>
            <div className="body">{post.text}</div>
            <div className="footer">
                <div className="left">
                    <img src={voteUp} title="Vote Up" alt="Vote Up"/>
                    <span className="positive-score">+0</span>
                    <img src={voteDown} title="Vote Down" alt="Vote Down"/>
                </div>
                <div className="right">
                    <img src={commentsPic} title="Comments" alt="Comments"/>
                    <a href="" onClick={(event) => {
                        event.preventDefault()
                        setPostId(post.id)
                        setPage('post')
                    }}>
                        {(comments[post.id] || []).length}
                    </a>
                </div>
            </div>
        </article>
    );
};

export default Post;