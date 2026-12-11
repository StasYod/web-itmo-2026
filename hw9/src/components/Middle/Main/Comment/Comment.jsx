import React from 'react';

const Comment = ({comment, author}) => {
    return (
        <div>
            <div className="title">{author.name}</div>
            <div className="text">{comment.text}</div>
        </div>
    );
};

export default Comment;