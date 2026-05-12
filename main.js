import esriConfig from "https://js.arcgis.com/5.0/@arcgis/core/config.js";
import Map from "https://js.arcgis.com/5.0/@arcgis/core/Map.js";
import MapView from "https://js.arcgis.com/5.0/@arcgis/core/views/MapView.js";
import Graphic from "https://js.arcgis.com/5.0/@arcgis/core/Graphic.js";
import GraphicsLayer from "https://js.arcgis.com/5.0/@arcgis/core/layers/GraphicsLayer.js";
import config from "./config.js";

esriConfig.apiKey = config.ARCGIS_API_KEY;

const bikeLayer = new GraphicsLayer();

const map = new Map({
    basemap: "arcgis/navigation",
    layers: [bikeLayer]
});

const view = new MapView({
    container: "viewDiv",
    map: map,
    center: [-99.167, 19.433],
    zoom: 13
});

async function loadBikes() {
    const infoUrl = "https://gbfs.mex.lyftbikes.com/gbfs/en/station_information.json";
    const statusUrl = "https://gbfs.mex.lyftbikes.com/gbfs/en/station_status.json";
    
    try {
        const [infoRes, statusRes] = await Promise.all([fetch(infoUrl), fetch(statusUrl)]);
        const infoData = await infoRes.json();
        const statusData = await statusRes.json();

        const stations = infoData.data.stations;
        const statuses = statusData.data.stations;

        const statusLookup = {};
        statuses.forEach(s => { statusLookup[s.station_id] = s; });

        bikeLayer.removeAll();

        stations.forEach(station => {
            const liveStatus = statusLookup[station.station_id];
            const bikesAvailable = liveStatus ? liveStatus.num_bikes_available : 0;

            const point = { type: "point", longitude: station.lon, latitude: station.lat };


            let markerSize = "8px";
            let markerColor = [206, 34, 32, 0.9];

            if (bikesAvailable === 0) {
                markerColor = [169, 169, 169, 0.7];
                markerSize = "6px";
            } else if (bikesAvailable > 15) {
                markerSize = "16px";
            }

            const symbol = {
                type: "simple-marker",
                color: markerColor,
                size: markerSize,
                outline: { color: "white", width: 1 }
            };

            const attributes = {
                name: station.name,
                available: bikesAvailable,
                capacity: station.capacity
            };

            const graphic = new Graphic({
                geometry: point,
                symbol: symbol,
                attributes: attributes,
                popupTemplate: {
                    title: "{name}",
                    content: `
                        <b>Live Status:</b> {available} bikes available<br>
                        <b>Total Capacity:</b> {capacity}
                    `
                }
            });

            bikeLayer.add(graphic);
        });

    } catch (err) {
        console.error("Data merge failed:", err);
    }
}

loadBikes();

setInterval(loadBikes, 60000);