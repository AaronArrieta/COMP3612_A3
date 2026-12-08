# Art API - COMP 3612 Assignment 3 (Fall 2026)
## Overview

This COMP 3612 assignment is a read-only API built with **Node.js** and **Express** that provides data about paintings, artists and galleries from JSON files. Every route returns JSON, and routes that take a parameter return a JSON message when no matches are found.

#### Live API:
https://comp3612-a3-beta.vercel.app

## Built with
- **Node.js** - JS runtime
- **Express** - Routing
- **Vercel** - Hosting


## API Routes
| Route | Description |
|---|---|
| `/api/paintings` | All paintings |
| `/api/painting/:id` | The single painting with the given painting id |
| `/api/painting/gallery/:id` | Paintings in the given gallery |
| `/api/painting/artist/:id` | Paintings by the given artist |
| `/api/painting/year/:min/:max` | Paintings whose `yearOfWork` is between `min` and `max` (inclusive) |
| `/api/painting/title/:text` | Paintings whose title contains `text` (case insensitive) |
| `/api/painting/color/:name` | Paintings with a dominant color named `name` (case insensitive) |
| `/api/artists` | All artists |
| `/api/artists/:country` | Artists whose nationality is `country` (case insensitive) |
| `/api/galleries` | All galleries |
| `/api/galleries/:country` | Galleries located in `country` (case insensitive) |

## Test Links

- [/api/paintings](https://comp3612-a3-beta.vercel.app/api/paintings)
- [/api/painting/433](https://comp3612-a3-beta.vercel.app/api/painting/433)
- [/api/painting/43374534856](https://comp3612-a3-beta.vercel.app/api/painting/43374534856)
- [/api/painting/gallery/7](https://comp3612-a3-beta.vercel.app/api/painting/gallery/7)
- [/api/painting/gallery/43374534856](https://comp3612-a3-beta.vercel.app/api/painting/gallery/43374534856)
- [/api/painting/artist/106](https://comp3612-a3-beta.vercel.app/api/painting/artist/106)
- [/api/painting/artist/43374534856](https://comp3612-a3-beta.vercel.app/api/painting/artist/43374534856)
- [/api/painting/year/1850/1900](https://comp3612-a3-beta.vercel.app/api/painting/year/1850/1900)
- [/api/painting/year/2200/2400](https://comp3612-a3-beta.vercel.app/api/painting/year/2200/2400)
- [/api/painting/title/self](https://comp3612-a3-beta.vercel.app/api/painting/title/self)
- [/api/painting/title/dfjkghdfkgh](https://comp3612-a3-beta.vercel.app/api/painting/title/dfjkghdfkgh)
- [/api/painting/color/NAPA](https://comp3612-a3-beta.vercel.app/api/painting/color/NAPA)
- [/api/painting/color/coffee%20bean](https://comp3612-a3-beta.vercel.app/api/painting/color/coffee%20bean)
- [/api/painting/color/kcvhvxchbkcj](https://comp3612-a3-beta.vercel.app/api/painting/color/kcvhvxchbkcj)

### Artists
- [/api/artists](https://comp3612-a3-beta.vercel.app/api/artists)
- [/api/artists/Netherlands](https://comp3612-a3-beta.vercel.app/api/artists/Netherlands)
- [/api/artists/sdfjjsdf](https://comp3612-a3-beta.vercel.app/api/artists/sdfjjsdf)
 
### Galleries
- [/api/galleries](https://comp3612-a3-beta.vercel.app/api/galleries)
- [/api/galleries/france](https://comp3612-a3-beta.vercel.app/api/galleries/france)
- [/api/galleries/kcvhvxchbkcj](https://comp3612-a3-beta.vercel.app/api/galleries/kcvhvxchbkcj)

## How to run locally:
```bash
npm install
npm start
```
 
Then open http://localhost:8080/api/paintings