import React, { useEffect, useState, useContext } from "react"
import { Row, Col, Pagination, Form, Button } from "react-bootstrap";
import BadgerMessage from "./BadgerMessage";
import BadgerLoginStatusContext from "../contexts/BadgerLoginStatusContext";

export default function BadgerChatroom(props) {

    const [page, setPage] = useState(1);
    const [messages, setMessages] = useState([]);
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [loginStatus] = useContext(BadgerLoginStatusContext);

    const loadMessages = () => {
        fetch(`https://cs571api.cs.wisc.edu/rest/s26/hw6/messages?chatroom=${props.name}&page=${page}`, {
            headers: {
                "X-CS571-ID": CS571.getBadgerId()
            }
        }).then(res => res.json()).then(json => {
            setMessages(json.messages)
        })
    };

    const handlePost = async () => {

        if (!title || !content) {
            alert("You must provide both a title and content!");
            return;
        }

        const res = await fetch(`https://cs571api.cs.wisc.edu/rest/s26/hw6/messages?chatroom=${props.name}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "X-CS571-ID": CS571.getBadgerId()
            },
            credentials: "include",
            body: JSON.stringify({
                title,
                content
            })
        });

        if (res.status === 200) {
            alert("Successfully posted!");
            setTitle("");
            setContent("");
            setPage(1)
            loadMessages();
        }
    };

    const deletePost = async (id) => {

        const res = await fetch(
            `https://cs571api.cs.wisc.edu/rest/s26/hw6/messages?id=${id}`,
            {
                method: "DELETE",
                headers: {
                    "X-CS571-ID": CS571.getBadgerId()
                },
                credentials: "include"
            }
        );

        if (res.status === 200) {
            alert("Successfully deleted the post!");
            setPage(1);
            loadMessages();
        }
    };

    // Why can't we just say []?
    // The BadgerChatroom doesn't unload/reload when switching
    // chatrooms, only its props change! Try it yourself.
    useEffect(loadMessages, [props.name, page]);

    return <>
        <h1>{props.name} Chatroom</h1>
        {
            loginStatus ?
            <>
                <h4>Post Title</h4>
                <Form.Control
                    type="text"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                />

                <h4>Post Content</h4>
                <Form.Control
                    as="textarea"
                    rows={3}
                    value={content}
                    onChange={e => setContent(e.target.value)}
                />

                <br/>

                <Button onClick={handlePost}>Create Post</Button>
            </>
            :
            <p>You must be logged in to post!</p>
            }
        <hr/>
        {
            messages.length > 0 ?
                <Row>
                    {
                        messages.map(message => (
                            <Col xs={12} md={6} lg={4} key={message.id}>
                                <BadgerMessage
                                    id={message.id}
                                    title={message.title}
                                    poster={message.poster}
                                    content={message.content}
                                    created={message.created}
                                    isOwner={loginStatus?.toLowerCase() === message.poster?.toLowerCase()}
                                    onDelete={deletePost}
                                />
                            </Col>
                        ))
                    }
                </Row>
                :
                <>
                    <p>There are no messages on this page yet!</p>
                </>
        }

        <Pagination>
            {[1,2,3,4].map(p => (
                <Pagination.Item
                    key={p}
                    active={page === p}
                    onClick={() => setPage(p)}
                >
                    {p}
                </Pagination.Item>
            ))}
        </Pagination>
    </>
}
