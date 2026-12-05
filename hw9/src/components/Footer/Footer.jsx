import React from 'react';

const Footer = ({usersCount, postsCount}) => {
    return (
        <footer>
            <div className="counts">
                <p className="users">Users: {usersCount}</p>
                <p>Posts:{postsCount}</p>
            </div>
            <a href="#">Codehorses</a> 2099 by Mike Mirzayanov
        </footer>
    );
};

export default Footer;