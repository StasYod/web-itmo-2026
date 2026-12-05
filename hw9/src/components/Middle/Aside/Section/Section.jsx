import React from 'react';

const Section = ({post, setPage, setPostId}) => {
    return (
        <section>
            <div className="header">
                {post.title}
            </div>
            <div className="body">
                {post.text}
            </div>
            <div className="footer">
                <a href="" onClick={(event) => {
                    event.preventDefault()
                    setPostId(post.id)
                    setPage('post')
                }}>View all</a>
            </div>
        </section>
    );
};

export default Section;