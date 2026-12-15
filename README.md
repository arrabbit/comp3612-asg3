# Art API
A Node.js and Express web API that returns JSON data about paintings, artists, and galleries. Built for COMP 3612 at MRU, Fall 2026.

**Live API:**
https://comp3612-asg3-fomc.onrender.com/api/paintings


## Overview
This is Assignment #3 for COMP 3612. The goal was to build a web API in Node that serves data from three provided JSON files (paintings, artists, and galleries) and to practice using JavaScript array functions like `find()` and `filter()` to search that data.

Each route reads from the data loaded when the server starts and sends the matching results back as JSON. If a request doesn't match any data, the API returns a JSON message instead.

## Example

**Request:** https://comp3612-asg3-fomc.onrender.com/api/galleries/france

**Response:** (the example below is shortened, the full response has 3 galleries):
```json
[
    {
        "GalleryID":16,
        "GalleryName":"Louvre Museum",
        "GalleryNativeName":"Musée du Louvre",
        "GalleryCity":"Paris",
        "GalleryAddress":"Rue de Rivoli, 75001",
        "GalleryCountry":"France",
        "Latitude":48.8611,
        "Longitude":2.33638,
        "GalleryWebSite":"http://www.louvre.fr/",
        "FlickrPlaceID":"36CFHdZUV7KNOKK4LQ",
        "YahooWoeID":55843752,
        "GooglePlaceID":"ChIJ8XJ_6CVu5kcRWP1XT9TkBt4"
    },
    ...
]
```


**Request with no matches:** `/api/galleries/kcvhvxchbkcj`

**Response:**
```json
{"message":"No galleries found in kcvhvxchbkcj"}
```

## Built With
- **Node.js** - JavaScript runtime for the server
- **Express** - handles routing and sending JSON responses
- **Render** - hosting

## API Endpoints
| Endpoint | Description |
|---|---|
| `/api/paintings` | Get all paintings |
| `/api/painting/:id` | Get a single painting by its id |
| `/api/painting/gallery/:id` | Get all paintings in the specified gallery |
| `/api/painting/artist/:id` | Get all paintings by the specified artist |
| `/api/painting/year/:min/:max` | Get all paintings whose `yearOfWork` is between the given min and max |
| `/api/painting/title/:text` | Get all paintings whose title contains the given text |
| `/api/painting/color/:name` | Get all paintings with a dominant color that matches the given color name |
| `/api/artists` | Get all artists |
| `/api/artists/:country` | Get all artists from the given country |
| `/api/galleries` | Get all galleries |
| `/api/galleries/:country` | Get all galleries from the given country |

## Project Files
| File | Description |
|---|---|
| `art-api.js` | Creates the Express app, sets up the routes, and starts the server. |
| `scripts/data-provider.js` | Reads the JSON files from the `data` folder and exports them for the routers. |
| `scripts/helpers.js` | Helper functions for creating the JSON error message and matching a country. |
| `scripts/painting-router.js` | Handles all the painting routes. |
| `scripts/artist-router.js` | Handles all the artist routes. |
| `scripts/gallery-router.js` | Handles all the gallery routes. |
| `data/` | The provided JSON data files (paintings, artists, galleries). |

## Running Locally
You'll need [Node.js](https://nodejs.org/) installed (this includes npm).
1. Clone the repo and navigate to the repo folder in a terminal:
    ```
    git clone https://github.com/arrabbit/comp3612-asg3.git
    cd comp3612-asg3
    ```
2. Install Express:
    ```
    npm install
    ```
3. Start the server:
    ```
    npm start
    ```
4. Visit http://localhost:8080/api/paintings

## Testing
- [/api/paintings](https://comp3612-asg3-fomc.onrender.com/api/paintings)
- [/api/painting/433](https://comp3612-asg3-fomc.onrender.com/api/painting/433)
- [/api/painting/43374534856](https://comp3612-asg3-fomc.onrender.com/api/painting/43374534856)
- [/api/painting/gallery/7](https://comp3612-asg3-fomc.onrender.com/api/painting/gallery/7)
- [/api/painting/gallery/43374534856](https://comp3612-asg3-fomc.onrender.com/api/painting/gallery/43374534856)
- [/api/painting/artist/106](https://comp3612-asg3-fomc.onrender.com/api/painting/artist/106)
- [/api/painting/artist/43374534856](https://comp3612-asg3-fomc.onrender.com/api/painting/artist/43374534856)
- [/api/painting/year/1850/1900](https://comp3612-asg3-fomc.onrender.com/api/painting/year/1850/1900)
- [/api/painting/year/2200/2400](https://comp3612-asg3-fomc.onrender.com/api/painting/year/2200/2400)
- [/api/painting/title/self](https://comp3612-asg3-fomc.onrender.com/api/painting/title/self)
- [/api/painting/title/dfjkghdfkgh](https://comp3612-asg3-fomc.onrender.com/api/painting/title/dfjkghdfkgh)
- [/api/painting/color/NAPA](https://comp3612-asg3-fomc.onrender.com/api/painting/color/NAPA)
- [/api/painting/color/coffee%20bean](https://comp3612-asg3-fomc.onrender.com/api/painting/color/coffee%20bean)
- [/api/painting/color/kcvhvxchbkcj](https://comp3612-asg3-fomc.onrender.com/api/painting/color/kcvhvxchbkcj)
- [/api/artists](https://comp3612-asg3-fomc.onrender.com/api/artists)
- [/api/artists/Netherlands](https://comp3612-asg3-fomc.onrender.com/api/artists/Netherlands)
- [/api/artists/sdfjjsdf](https://comp3612-asg3-fomc.onrender.com/api/artists/sdfjjsdf)
- [/api/galleries](https://comp3612-asg3-fomc.onrender.com/api/galleries)
- [/api/galleries/france](https://comp3612-asg3-fomc.onrender.com/api/galleries/france)
- [/api/galleries/kcvhvxchbkcj](https://comp3612-asg3-fomc.onrender.com/api/galleries/kcvhvxchbkcj)