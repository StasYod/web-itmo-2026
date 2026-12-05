import React from 'react';
import Post from "../Post/Post";

const Index = ({posts, comments, setPage, setPostId}) => {
    return (
        <div>
            {[...posts].sort((a, b) => b.id - a.id).map((post) =>
                <Post key={post.id} post={post} comments={comments} setPage={setPage} setPostId={setPostId}/>
            )}
        </div>
    );
};

export default Index;