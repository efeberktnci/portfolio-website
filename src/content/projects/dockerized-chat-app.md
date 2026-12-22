---
title: "Dockerized real-time chat"
description: "A containerised chat app for a cloud-oriented web applications course: React frontend, Node.js/Express API, MongoDB, Kafka pub/sub and WebSocket broadcasting, all started with Docker Compose."
category: "software"
status: "completed"
pubDate: 2026-03-13
order: 20
repo: "https://github.com/efeberktnci/dockerized-chat-app"
stack: ["React", "Node.js", "Express", "MongoDB", "Kafka", "WebSocket", "Docker"]
tags: ["docker", "javascript"]
cover: "../../assets/projects/covers/dockerized-chat-app.png"
coverAlt: "Global chat room with a test conversation between two demo users"
---

## What it is

A real-time chat application for a course on cloud-oriented web applications. It has a public room, friend requests and private chats. The chat itself is ordinary; the project is about splitting an application into containers that work together and start with one command.

## The parts

| Container | Job |
|---|---|
| Frontend | The React app, built and then served by nginx |
| Backend | The Node.js and Express API, plus the WebSocket server |
| MongoDB | Stores users, friend requests and messages |
| Kafka | Passes new messages on to whoever has to deliver them |
| ZooKeeper | Needed by this version of Kafka |

## The path of a message

```text
React → Express API → saved in MongoDB
                    → published to Kafka
                    → read by the backend's consumer
                    → sent to every open browser over WebSocket
```

The message is saved before it is announced. If Kafka is unavailable for a moment, the message is still there when the page is reloaded.

## Features

- Register and log in. Passwords are hashed with bcrypt, and the server gives the browser a signed token (JWT).
- A public room, "Global Chat", with its history.
- Friend requests that appear without refreshing the page. Accepting one opens a private room for the two of you.

## Start it

```bash
git clone https://github.com/efeberktnci/dockerized-chat-app.git
cd dockerized-chat-app
docker compose up -d --build
```

Compose waits until MongoDB and Kafka are healthy before it starts the backend. After a minute or two the app is at `http://localhost:3000`.

## The API

| Address | What it does |
|---|---|
| `POST /api/auth/register`, `/login` | Create an account, log in and get a token |
| `GET`, `POST /api/messages` | Read and send messages in the public room |
| `GET`, `POST /api/private/:roomId` | Read and send private messages |
| `/api/friends/...` | List users, send and accept friend requests, list friends |
| `GET /health` | Shows whether the database is connected |

Everything except registration, login and the health check needs the token. Messages go through the Kafka topic `chat-messages`; the frontend asks for new friend requests every five seconds.

## Current limits

It is a course project, not ready for real use. The server checks that you are logged in, but not that a private room is yours, and the settings in the repository are development values. A real version would need both fixed first.
