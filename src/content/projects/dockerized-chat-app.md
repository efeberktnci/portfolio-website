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
---

Messages are persisted to MongoDB and published to Kafka; a consumer broadcasts them to every connected client over WebSocket. Includes authentication middleware, friend requests and private messages. One `docker compose up` starts the whole stack.
