# EcoBici CDMX Live Tracker

This project is a real-time visualization of Mexico City’s public bike-sharing system, EcoBici. The application fetches live data from Mexico City’s General Bikeshare Feed Specification and uses the ArcGIS Maps SDK for JavaScript to render an interactive map of the city. The map displays approximately 700 EcoBici stations as interactive dots. Users can click on any station to view key information, including the station name, total capacity, and the number of bikes currently available. The visualization also uses symbol size and color to communicate bike availability at a glance: larger dots indicate stations with more bikes available, while the smallest gray dots represent stations with no bikes available.

## Instructions for Build and Use

Steps to build and/or run the software:

1. Clone/Download the repository and ensure you have the following files: index.html, main.js, styles.css, and config.template.js.
2. Setup Credentials: Rename config.template.js to config.js and paste your ArcGIS API Key into the ARCGIS_API_KEY variable.
3. Launch a Local Server: Because the project uses ES6 Modules, you must run it through a server.

Instructions for using the software:

1. Explore the Map: Use your mouse or touch to pan and zoom around Mexico City.
2. Identify Availability: Observe the red dots; larger dots indicate high bike availability, while smaller/grey dots indicate low or zero availability.
3. View Details: Click on any station dot to open a popup showing the station's official name and the exact number of bikes available at that moment.

## Development Environment

To recreate the development environment, you need the following software and/or libraries with the specified versions:

* ArcGIS Maps SDK for JavaScript v5.0: Used for the mapping engine and rendering.
* Visual Studio Code: Recommended IDE with the Live Server extension for local development.
* Mexico City GBFS API (v3.0): Real-time JSON feeds for station information and status.
* Modern Web Browser: (Chrome, Firefox, or Edge) with support for ES6 Modules and Fetch API.

## Useful Websites to Learn More

I found these websites useful in developing this software:

* [ArcGIS Maps SDK for JavaScript](https://developers.arcgis.com/javascript/latest/)
* [General Bikeshare Feed Specification - Documentation](https://gbfs.org/documentation/)
* [EcoBici CDMX Official Open Data](https://ecobici.cdmx.gob.mx/datos-abiertos/)

## Future Work

The following items I plan to fix, improve, and/or add to this project in the future:

* Search Widget: Add an ArcGIS Search widget to allow users to find stations by street address.
* Biking Directions: Integrate the ArcGIS Routing Service to show the fastest path between two stations.
* Historical Analytics: Add a toggle to see how bike availability changes at different times of the day. 