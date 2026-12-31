import { Map, Marker, NavigationControl, setWorkerUrl, type StyleSpecification } from 'maplibre-gl';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';
import 'maplibre-gl/dist/maplibre-gl.css';

setWorkerUrl(workerUrl);

const MAJOR_ROADS = ['motorway', 'trunk', 'primary', 'secondary', 'tertiary'];
const MINOR_ROADS = ['minor', 'service', 'track'];
const NAVY = '#0a2358';
const HALO = '#f4f9fd';

/** Line width growing with the zoom level. */
const width = (z12: number, z18: number) =>
  ['interpolate', ['exponential', 1.5], ['zoom'], 12, z12, 18, z18] as unknown as number;

/** Map drawn in the site colors (see the palette in global.css). Tiles: OpenFreeMap, no key and no cookies. */
const style: StyleSpecification = {
  version: 8,
  glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
  sources: { omt: { type: 'vector', url: 'https://tiles.openfreemap.org/planet' } },
  layers: [
    { id: 'background', type: 'background', paint: { 'background-color': '#e6f0f8' } },
    { id: 'green', type: 'fill', source: 'omt', 'source-layer': 'landcover', filter: ['in', ['get', 'class'], ['literal', ['wood', 'grass']]], paint: { 'fill-color': '#cfe6e4' } },
    { id: 'water', type: 'fill', source: 'omt', 'source-layer': 'water', paint: { 'fill-color': '#a9d0ec' } },
    { id: 'building', type: 'fill', source: 'omt', 'source-layer': 'building', minzoom: 13, paint: { 'fill-color': '#d3e2f0', 'fill-outline-color': '#c2d5e8' } },
    { id: 'path', type: 'line', source: 'omt', 'source-layer': 'transportation', minzoom: 15, filter: ['==', ['get', 'class'], 'path'], paint: { 'line-color': '#ffffff', 'line-width': width(0.5, 4), 'line-opacity': 0.7 } },
    { id: 'road-minor', type: 'line', source: 'omt', 'source-layer': 'transportation', filter: ['in', ['get', 'class'], ['literal', MINOR_ROADS]], layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#f6fafd', 'line-width': width(0.6, 16) } },
    { id: 'road-major-casing', type: 'line', source: 'omt', 'source-layer': 'transportation', filter: ['in', ['get', 'class'], ['literal', MAJOR_ROADS]], layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#a9c3de', 'line-width': width(2.4, 31) } },
    { id: 'road-major', type: 'line', source: 'omt', 'source-layer': 'transportation', filter: ['in', ['get', 'class'], ['literal', MAJOR_ROADS]], layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#ffffff', 'line-width': width(1.6, 28) } },
    { id: 'rail', type: 'line', source: 'omt', 'source-layer': 'transportation', filter: ['all', ['in', ['get', 'class'], ['literal', ['rail', 'transit']]], ['!=', ['get', 'brunnel'], 'tunnel']], paint: { 'line-color': '#7fa6cf', 'line-width': width(0.6, 3) } },
    {
      id: 'road-name', type: 'symbol', source: 'omt', 'source-layer': 'transportation_name', minzoom: 13,
      layout: { 'symbol-placement': 'line', 'text-field': ['get', 'name'], 'text-font': ['Noto Sans Regular'], 'text-size': ['interpolate', ['linear'], ['zoom'], 13, 10, 18, 14] },
      paint: { 'text-color': '#33548c', 'text-halo-color': HALO, 'text-halo-width': 1.5 },
    },
    {
      // Metro, tram and train stops: useful landmarks to come to the practice
      id: 'station', type: 'symbol', source: 'omt', 'source-layer': 'poi', minzoom: 14, filter: ['==', ['get', 'class'], 'railway'],
      layout: { 'text-field': ['get', 'name'], 'text-font': ['Noto Sans Bold'], 'text-size': 11, 'text-max-width': 8 },
      paint: { 'text-color': '#2759a5', 'text-halo-color': HALO, 'text-halo-width': 1.5 },
    },
    {
      id: 'place', type: 'symbol', source: 'omt', 'source-layer': 'place', maxzoom: 15,
      layout: { 'text-field': ['coalesce', ['get', 'name:fr'], ['get', 'name']], 'text-font': ['Noto Sans Bold'], 'text-size': 13, 'text-max-width': 8 },
      paint: { 'text-color': NAVY, 'text-halo-color': HALO, 'text-halo-width': 1.5 },
    },
  ],
};

/** Replaces the static background of the container with an interactive map. Throws when WebGL is unavailable. */
export function createMap(container: HTMLElement, marker: HTMLElement) {
  const center: [number, number] = [Number(container.dataset.lng), Number(container.dataset.lat)];
  const map = new Map({
    container,
    style,
    center,
    zoom: 15.2,
    minZoom: 10,
    maxZoom: 18,
    // The page keeps scrolling over the map: zoom needs Ctrl/⌘, panning needs two fingers
    cooperativeGestures: true,
    dragRotate: false,
    pitchWithRotate: false,
    // Credits are part of OfficeMap.astro: shorter, and in the site style
    attributionControl: false,
    locale: {
      'Map.Title': container.dataset.title ?? 'Carte',
      'NavigationControl.ZoomIn': 'Zoomer',
      'NavigationControl.ZoomOut': 'Dézoomer',
      'CooperativeGesturesHandler.MacHelpText': 'Utilisez ⌘ + défilement pour zoomer',
      'CooperativeGesturesHandler.WindowsHelpText': 'Utilisez Ctrl + défilement pour zoomer',
      'CooperativeGesturesHandler.MobileHelpText': 'Utilisez deux doigts pour déplacer la carte',
    },
  });
  map.touchZoomRotate.disableRotation();
  map.addControl(new NavigationControl({ showCompass: false }), 'top-right');
  new Marker({ element: marker, anchor: 'bottom' }).setLngLat(center).addTo(map);
  return map;
}
