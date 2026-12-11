import './App.css';
import Enter from "./components/Middle/Main/Enter/Enter";
import Register from "./components/Middle/Main/Register/Register";
import Users from "./components/Middle/Main/Users/Users";
import WritePost from "./components/Middle/Main/WritePost/WritePost";
import PostPage from "./components/Middle/Main/PostPage/PostPage";
import Index from "./components/Middle/Main/Index/Index";
import React, {useCallback, useState} from "react";
import Middle from "./components/Middle/Middle";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";

function App({usersData, postsData, commentsData}) {

    const [user, setUser] = useState(null)
    const [page, setPage] = useState('index')
    const [users, setUsers] = useState(usersData)
    const [posts, setPosts] = useState(postsData)
    const [postId, setPostId] = useState(null)
    const [comments, setComments] = useState(commentsData)

    const createPost = useCallback((post) => {
        setPosts((posts) => {
            const maxId = Math.max(0, ...posts.map((post) => post.id)) + 1
            return [...posts, {...post, id: maxId}]
        })
    }, [])

    const createUser = useCallback((newUser) => {
        setUsers((users) => {
            const maxId = Math.max(0, ...users.map((user) => user.id)) + 1
            return [...users, {...newUser, id: maxId}]
        })
    }, [])

    const createComment = useCallback((comment, postId) => {
        setComments((comments) => {
            const postComments = comments[postId] || []

            const maxId = Math.max(
                0,
                ...Object.values(comments)
                    .flat()
                    .map((comment) => comment.id) + 1
            )

            return {
                ...comments,
                [postId]: [
                    ...postComments,
                    {...comment, id: maxId + 1}
                ]
            }
        })
    }, [])

    const getPage = useCallback((page) => {
        switch (page) {
            case 'index':
                return (<Index posts={posts} comments={comments} setPage={setPage} setPostId={setPostId}/>)
            case 'enter':
                return (<Enter users={users} setUser={setUser} setPage={setPage}/>)
            case 'register':
                return (<Register users={users} createUser={createUser} setPage={setPage}/>)
            case 'users':
                return (<Users users={users}/>)
            case 'writePost':
                return (<WritePost createPost={createPost} setPage={setPage}/>)
            case 'post': {
                const post = posts.find((post) => post.id === postId)

                if (!post) {
                    return (<Index posts={posts} comments={comments} setPage={setPage} setPostId={setPostId}/>)
                }

                return (<PostPage key={post.id} post={post} user={user} users={users}
                                  commentsByPost={comments} createComment={createComment}
                                  setPage={setPage} setPostId={setPostId}/>)
            }
        }
    }, [users, posts, comments, user, postId, createPost, createUser, createComment])

    return (
        <div className="App">
            <Header setUser={setUser} setPage={setPage} user={user}/>
            <Middle
                posts={posts}
                page={getPage(page)}
                setPage={setPage}
                setPostId={setPostId}
            />
            <Footer usersCount={users.length} postsCount={posts.length}/>
        </div>
    );
}

export default App;
