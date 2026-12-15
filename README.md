# Art API

A Node.js and Express web API that returns JSON data about paintings, artists, and galleries. Built for COMP 3612 at MRU, Fall 2026.

**Live API:** TODO: add live site link

## Overview

This is Assignment #3 for COMP 3612. The goal was to build a web API in Node that serves data from three provided JSON files (paintings, artists, and galleries) and to practice using JavaScript array functions like `find()` and `filter()` to search that data.

Each route reads from the data loaded when the server starts and sends the matching results back as JSON.

## Example

**Request:**

**Response:**


**Request with no matches:** `/api/galleries/kcvhvxchbkcj`

```json
{ "message": "No galleries found for country kcvhvxchbkcj" }
```

## Built With

- **Node.js** - JavaScript runtime for the server
- **Express** - handles routing and sending JSON responses
- **Render** - hosting

## API Endpoints

| Endpoint | Description |
|---|---|


## Project Files


## Running Locally

You'll need [Node.js](https://nodejs.org/) installed (this includes npm).

```
git clone https://github.com/arrabbit/comp3612-asg3.git
cd comp3612-asg3
npm install
npm start
```

Visit http://localhost:8080/api

## Testing