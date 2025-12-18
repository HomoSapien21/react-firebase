import React from 'react'
import { useState } from 'react';
import { auth } from '../firebase-config';
import { createUserWithEmailAndPassword } from 'firebase/auth';
const SignUp = () => {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const handleSubmit = (e) => {
        e.preventDefault();
        createUserWithEmailAndPassword(auth, email, password)
            .then((userCredential) => {
                console.log(userCredential);
            })
    }
    return (
        <div className="auth-container">
            <form className="auth-form" onSubmit={handleSubmit}>
                <h1 className="auth-title">Create Account</h1>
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
                <button className="auth-button" type="submit">Sign Up</button>
            </form>
        </div>
    )
}

export default SignUp