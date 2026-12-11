import React, {useMemo} from 'react';
import Aside from "./Aside/Aside";

const Middle = ({posts, page, setPage, setPostId}) => {

    const aside = useMemo(() => {
        return (<Aside posts={posts} setPage={setPage} setPostId={setPostId}/>)
    }, [posts, setPage, setPostId])

    return (
        <div className="middle">
            {aside}
            <main>
                {page}
            </main>
        </div>
    );
};

export default Middle;