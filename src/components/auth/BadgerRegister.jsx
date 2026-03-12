import React, { useState, useContext } from 'react';
import { Form, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router';
import BadgerLoginStatusContext from '../contexts/BadgerLoginStatusContext';

export default function BadgerRegister() {

    const [username, setUsername] = useState("");
    const [pin, setPin] = useState("");
    const [repeatPin, setRepeatPin] = useState("");

    const [loginStatus, setLoginStatus] = useContext(BadgerLoginStatusContext);

    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();

        if (!username || !pin) {
            alert("You must provide both a username and pin!");
            return;
        }

        if (!/^\d{7}$/.test(pin) || !/^\d{7}$/.test(repeatPin)) {
            alert("Your pin must be a 7-digit number!");
            return;
        }

        if (pin !== repeatPin) {
            alert("Your pins do not match!");
            return;
        }

        const res = await fetch("https://cs571api.cs.wisc.edu/rest/s26/hw6/register", {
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

        if (res.status === 409) {
            alert("That username has already been taken!");
        } else if (res.status === 200) {
            alert("You have successfully registered!");
            setLoginStatus(json.user.username);
            sessionStorage.setItem("username", json.user.username);
            navigate("/");
        }
    }

    return (
        <>
            <h1>Register</h1>

            <Form onSubmit={handleRegister}>

                <Form.Group>
                    <Form.Label htmlFor="username">Username</Form.Label>
                    <Form.Control
                        id="username"
                        value={username}
                        onChange={e => setUsername(e.target.value)}
                    />
                </Form.Group>

                <Form.Group>
                    <Form.Label htmlFor="pin">Password</Form.Label>
                    <Form.Control
                        id="pin"
                        type="password"
                        value={pin}
                        onChange={e => setPin(e.target.value)}
                    />
                </Form.Group>

                <Form.Group>
                    <Form.Label htmlFor="repeatPin">Repeat Password</Form.Label>
                    <Form.Control
                        id="repeatPin"
                        type="password"
                        value={repeatPin}
                        onChange={e => setRepeatPin(e.target.value)}
                    />
                </Form.Group>

                <br/>

                <Button type="submit">Register</Button>

            </Form>
        </>
    );
}
