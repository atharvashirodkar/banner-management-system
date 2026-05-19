# Site Banner Management System

A lightweight, Redis-powered system for managing dynamic website banners in real time.

---

## Overview

Modern websites frequently need to display temporary announcements such as:

- maintenance alerts
- promotional campaigns
- downtime notifications
- product or feature updates

In many applications, these banners are hardcoded into the frontend, meaning even a small text change requires a full redeployment. That workflow is slow, inefficient, and unnecessary for time-sensitive updates.

This project solves that problem by introducing a centralized banner management system that allows banners to be updated instantly without modifying frontend code or triggering deployments.

---

## Features

- Create and update banners dynamically
- Remove banners instantly
- Set expiration times using Redis TTL
- Display live banner updates on the frontend
- Lightweight and fast architecture
- Easy local setup with Docker Compose

---

## Tech Stack

- **Node.js + Express** — Backend API layer
- **Redis** — In-memory data store for ultra-fast banner access
- **React** — Frontend banner rendering
- **Docker Compose** — Local development and service orchestration

---

## How It Works

Banner data is stored in Redis using dedicated keys.  
Each banner can optionally include a **TTL (Time To Live)** value, allowing Redis to automatically expire and remove temporary banners without manual cleanup.

The frontend fetches banner data through backend APIs and renders updates dynamically, enabling near real-time content management.

---

## Learning Objectives

This project demonstrates practical implementation of:

- Redis integration with Node.js
- caching and temporary state management
- API-driven frontend communication
- TTL-based automatic expiration
- real-time update patterns
- lightweight service-oriented architecture

---

## Use Cases

This system is useful for scenarios such as:

- scheduled maintenance announcements
- flash sale promotions
- incident or outage notifications
- beta feature announcements
- temporary onboarding messages

---

## Why Redis?

Redis is ideal for this use case because it provides:

- extremely fast read/write operations
- native TTL support
- lightweight temporary storage
- minimal operational overhead
- excellent performance for real-time UI updates