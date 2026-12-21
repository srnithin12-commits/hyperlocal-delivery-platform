"use client";
import {useEffect,useRef,useState} from "react";
import maplibregl from "maplibre-gl";
import type {Map,Marker} from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

type Pin={label:string;lng:number;lat:number;color?:string};
type Point={lat:number;lng:number};
export default function CityMap({pins,userLocation,deliveryLocation,compact=false}:{pins?:Pin[];userLocation?:Point|null;deliveryLocation?:Point|null;compact?:boolean}){
 const host=useRef<HTMLDivElement|null>(null);
 const mapRef=useRef<Map|null>(null);
 const markers=useRef<Marker[]>([]);
 const [ready,setReady]=useState(false);
 useEffect(()=>{
  if(!host.current||mapRef.current)return;
  const map=new maplibregl.Map({
   container:host.current,
   style:"https://tiles.openfreemap.org/styles/liberty",
   center:[80.2100,13.0850],
   zoom:14.2,
   pitch:compact?48:58,
   bearing:-14,
   antialias:true,
   cooperativeGestures:true
  });
  mapRef.current=map;
  map.addControl(new maplibregl.NavigationControl({visualizePitch:true}),"top-right");
  map.addControl(new maplibregl.ScaleControl({unit:"metric"}),"bottom-left");
  map.on("load",()=>{
   const layers=map.getStyle().layers||[];
   const labelLayer=layers.find(l=>l.type==="symbol"&&l.layout&&"text-field" in l.layout);
   if(map.getSource("openmaptiles")&&!map.getLayer("3d-buildings")){
    map.addLayer({id:"3d-buildings",source:"openmaptiles","source-layer":"building",type:"fill-extrusion",minzoom:13,paint:{
     "fill-extrusion-color":["interpolate",["linear"],["coalesce",["get","render_height"],["get","height"],8],0,"#e8eee9",45,"#b6cdbd",100,"#83a995"],
     "fill-extrusion-height":["coalesce",["get","render_height"],["get","height"],8],
     "fill-extrusion-base":["coalesce",["get","render_min_height"],0],
     "fill-extrusion-opacity":0.88
    }},labelLayer?.id);
   }
   setReady(true);
  });
  return()=>{markers.current.forEach(m=>m.remove());markers.current=[];map.remove();mapRef.current=null;};
 },[compact]);
 useEffect(()=>{
  const map=mapRef.current;
  if(!map||!ready)return;
  markers.current.forEach(m=>m.remove());markers.current=[];
  const add=(p:Pin,kind:"place"|"user"|"rider"="place")=>{
   const el=document.createElement("div");
   el.className=kind==="rider"?"ne-marker ne-marker-rider":kind==="user"?"ne-marker ne-marker-user":"ne-marker";
   el.title=p.label;
   el.innerHTML=kind==="rider"?'<span class="rider-glyph">➤</span>':'<span></span>';
   const marker=new maplibregl.Marker({element:el,anchor:"bottom"})
    .setLngLat([p.lng,p.lat])
    .setPopup(new maplibregl.Popup({offset:22}).setText(p.label))
    .addTo(map);
   markers.current.push(marker);
  };
  (pins||[]).forEach(p=>add(p));
  if(userLocation)add({label:"Your location",...userLocation,color:"#2563eb"},"user");
  if(deliveryLocation)add({label:"Delivery partner · latest GPS",...deliveryLocation,color:"#16a36a"},"rider");
  if(deliveryLocation)map.easeTo({center:[deliveryLocation.lng,deliveryLocation.lat],zoom:15.5,duration:900});
 },[pins,userLocation?.lat,userLocation?.lng,deliveryLocation?.lat,deliveryLocation?.lng,ready]);
 return <div className={compact?"city-map compact":"city-map"}>
  <div ref={host} className="city-map-canvas"/>
  <div className="map-glass"><span className="live-dot"/> {deliveryLocation?"LIVE DELIVERY VIEW":"3D CITY VIEW"}<small>Anna Nagar · Chennai</small></div>
  <div className="map-hint">Drag to explore · pinch to zoom · use controls to tilt</div>
 </div>;
}
