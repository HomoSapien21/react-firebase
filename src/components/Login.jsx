import React from 'react'
import { useState, useEffect } from 'react';
import { auth } from '../firebase-config';
import { signInWithEmailAndPassword, signOut } from 'firebase/auth';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [user, setUser] = useState(null);
    const handleSubmit = (e) => {
        e.preventDefault();
        signInWithEmailAndPassword(auth, email, password)
            .then((userCredential) => {
                const loggedInUser = userCredential.user;
                setUser(loggedInUser);
            }).catch((err) => {
                console.log(err);
            })
    }
    useEffect(() => {
        const unsubscribe = auth.onAuthStateChanged((user) => {
            if (user) {
                setUser(user);
            } else {
                setUser(null);
            }
        });
        return () => {
            unsubscribe();
        }
    }, [])
    const handleLogOut = () => {
        signOut(auth)
            .then(() => {
                setUser(null);
                console.log("signout");
            }).catch((err) => {
                console.log(err);
            })
    }
    return (
        <div className="auth-container">
            {!user ? (
                <form className="auth-form" onSubmit={handleSubmit}>
                    <h1 className="auth-title">Welcome Back</h1>
                    <div className="form-group">
                        <input
                            className="auth-input"
                            type="email"
                            placeholder='Enter Your Email'
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <input
                            className="auth-input"
                            type="password"
                            placeholder='Enter Your Password'
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <button className="auth-button" type="submit">Login</button>
                </form>
            ) : (
                <div className="logout-container">
                    <p className="auth-title">Welcome!</p>
                    <p className="auth-message">{user.email}</p>
                    <button className="auth-button" onClick={handleLogOut}>Logout</button>
                </div>
            )}
        </div>
    )
}

export default Login