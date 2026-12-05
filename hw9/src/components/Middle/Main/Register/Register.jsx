import React, {useRef, useState} from "react";

const Register = ({users, setPage, createUser}) => {
    const loginInputRef = useRef(null)
    const nameInputRef = useRef(null)
    const [error, setError] = useState('')

    const handleSubmit = (event) => {
        event.preventDefault()
        const login = loginInputRef.current.value
        const name = nameInputRef.current.value

        if (!/^[a-z]{3,16}$/.test(login)) {
            setError('Login must contain 3-16 lowercase Latin letters')
            return
        }

        if (users.some((user) => user.login === login)) {
            setError('This login is already taken')
            return
        }

        if (name.trim().length < 1 || name.trim().length > 32) {
            setError('Name must contain 1-32 letters')
            return
        }

        createUser({login: login, name: name})
        setPage('enter')
    }

    return (
        <div className="form-box">
            <div className="header">Register</div>
            <div className="body">
                <form method="post" action="" onSubmit={handleSubmit}>
                    <input type="hidden" name="action" value="register"/>
                    <div className="field">
                        <div className="name">
                            <label htmlFor="login">login</label>
                        </div>
                        <div className="value">
                            <input
                                autoFocus
                                id="login"
                                name="login"
                                ref={loginInputRef}
                                onChange={() => setError(null)}
                            />
                        </div>
                    </div>
                    <div className="field">
                        <div className="name">
                            <label htmlFor="name">name</label>
                        </div>
                        <div className="value">
                            <input
                                id="name"
                                name="name"
                                ref={nameInputRef}
                                onChange={() => setError(null)}
                            />
                        </div>
                    </div>
                    <div className="button-field">
                        <input type="submit" value="Register"/>
                    </div>
                    {error
                        ? <div className={'error'}>{error}</div>
                        : null
                    }
                </form>
            </div>
        </div>
    );
};

export default Register;