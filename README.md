# WeatherApp

A simple Angular web application that allows users to search for a city and view current weather information, including temperature, wind speed, and a readable wether description.


## Features
- Search weather by city name
- Display:
  - Temperature(degrees Celsius)
  - Wind speed (km/h)
  - Weather description
- Loading and error handling states
- Uses public Open-Meteo APIs(as recommended)
- Containerized with Docker


## Tech Stack
- Angular
- Typescript
- Docker
- HTML & CSS

## Public APIs used
- **Geocoding API**
Used to convert a city name into coordinates
https://geocoding-api.open-meteo.com

- **Weather API**
Used to retrieve current weather data
https://api.open-meteo.com

## Why Open-Meteo?
- Free and does not require an API key
- Reliable and well-documented
- Incorporates geocoding API which was needed for this assessment.


## Example Usage
- Simply type the name of a city into the search field and press the Search button.
- Examples:
  - Cape Town
  - Dubai
  - PTA

## Constraints & Assumptions
**Constraints**
- App supports city name searches only

**Assumptions**
- Users can also use common city abbreviations, e.g PTA for Pretoria


## Known Limitations
- App loads slowly because it communicates with two separate APIs to fetch weather data
- The application only supports city-based searches, so search by anything other than is not possible
- Some cities with similar names may return unexpected results
- No caching implemented, so repeated searched request data from the API each time.


## Future Improvements
- Implement caching to reduce repeated API requests and improve response time
- Optimize API calls to speed up overall application load
- Add support for searching by postal codes or coordinates
- Improve UI/UX feedback while loading data, such as a spinner or loading indicator

## Run the App locally

1. Install dependencies:
    npm install

2. Run the app:
    ng serve

3. Open in browser
    http://localhost:4200


## Run with Docker

1. Build the Docker image:
  docker build -t weather-app .

2. Run the container:
  docker run -p 8080:80 weather-app

3. Open in browser:
  http://localhost:8080





