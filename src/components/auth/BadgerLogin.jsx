import React, { useRef, useContext } from 'react';
import { Form, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router';
import BadgerLoginStatusContext from '../contexts/BadgerLoginStatusContext';

export default function BadgerLogin() {

    const usernameRef = useRef();
    const pinRef = useRef();

    const [loginStatus, setLoginStatus] = useContext(BadgerLoginStatusContext);

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        const username = usernameRef.current.value;
        const pin = pinRef.current.value;

        if (!username || !pin) {
            alert("You must provide both a username and pin!");
            return;
        }

        if (!/^\d{7}$/.test(pin)) {
            alert("Your pin is not a 7-digit number!");
            return;
        }

        const res = await fetch("https://cs571api.cs.wisc.edu/rest/s26/hw6/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "X-CS571-ID": CS571.getBadgerId()
            },
            credentials: "include",
            body: JSON.stringify({
                username,
                pin
            })
        });

        const json = await res.json();

        if (res.status === 401) {
            alert("Incorrect username or pin!");
        } else if (res.status === 200) {
            alert("You have been successfully logged in!");
            setLoginStatus(json.user.username);
            sessionStorage.setItem("username", json.user.username);
            navigate("/");
        }
    }

    return (
        <>
            <h1>Login</h1>

            <Form onSubmit={handleLogin}>

                <Form.Group>
                    <Form.Label htmlFor="username">Username</Form.Label>
                    <Form.Control id="username" ref={usernameRef}/>
                </Form.Group>

                <Form.Group>
                    <Form.Label htmlFor="pin">Password</Form.Label>
                    <Form.Control id="pin" type="password" ref={pinRef}/>
                </Form.Group>

                <br/>

                <Button type="submit">Login</Button>

            </Form>
        </>
    );
}
