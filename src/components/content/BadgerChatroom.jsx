import React, { useEffect, useState } from "react"
import { Row, Col } from "react-bootstrap";
import BadgerMessage from "./BadgerMessage";
import { Pagination } from "react-bootstrap";

export default function BadgerChatroom(props) {

    const [page, setPage] = useState(1);
    const [messages, setMessages] = useState([]);

    const loadMessages = () => {
        fetch(`https://cs571api.cs.wisc.edu/rest/s26/hw6/messages?chatroom=${props.name}&page=${page}`, {
            headers: {
                "X-CS571-ID": CS571.getBadgerId()
            }
        }).then(res => res.json()).then(json => {
            setMessages(json.messages)
        })
    };


    // Why can't we just say []?
    // The BadgerChatroom doesn't unload/reload when switching
    // chatrooms, only its props change! Try it yourself.
    useEffect(loadMessages, [props.name, page]);

    return <>
        <h1>{props.name} Chatroom</h1>
        {
            /* TODO: Allow an authenticated user to create a post. */
        }
        <hr/>
        {
            messages.length > 0 ?
                <Row>
                    {
                        messages.map(message => (
                            <Col xs={12} md={6} lg={4} key={message.id}>
                                <BadgerMessage
                                    title={message.title}
                                    poster={message.poster}
                                    content={message.content}
                                    created={message.created}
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
