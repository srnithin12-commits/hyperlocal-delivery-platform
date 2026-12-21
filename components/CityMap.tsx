"use client";
import {useEffect,useRef} from "react";
import maplibregl from "maplibre-gl";
import type {Map,Marker} from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
type Pin={label:string;lng:number;lat:number;color?:string};
export default function CityMap({pins=[],userLocation,deliveryLocation,compact=false}:{pins?:Pin[];userLocation?:{lat:number;lng:number}|null;deliveryLocation?:{lat:number;lng:number}|null;compact?:boolean}){
 const host=useRef<HTMLDivElement|null>(null);const mapRef=useRef<Map|null>(null);const markers=useRef<Marker[]>([]);
 useEffect(()=>{if(!host.current||mapRef.current)return;
  const map=new maplibregl.Map({container:host.current,style:"https://tiles.openfreemap.org/styles/liberty",center:[80.2100,13.0850],zoom:14.2,pitch:compact?48:58,bearing:-14,antialias:true});
  mapRef.current=map;map.addControl(new maplibregl.NavigationControl({visualizePitch:true}),"top-right");
  map.on("load",()=>{
   const layers=map.getStyle().layers||[];const labelLayer=layers.find(l=>l.type==="symbol"&&l.layout&&"text-field" in l.layout);
   if(map.getSource("openmaptiles"))map.addLayer({id:"3d-buildings",source:"openmaptiles","source-layer":"building",type:"fill-extrusion",minzoom:13,paint:{"fill-extrusion-color":["interpolate",["linear"],["get","render_height"],0,"#dce6df",80,"#9cb8a5"],"fill-extrusion-height":["coalesce",["get","render_height"],["get","height"],8],"fill-extrusion-base":["coalesce",["get","render_min_height"],0],"fill-extrusion-opacity":0.82}},labelLayer?.id);
   const addPin=(p:Pin)=>{const el=document.createElement("div");el.className="ne-marker";el.style.background=p.color||"#e66b35";el.title=p.label;el.innerHTML="<span></span>";const m=new maplibregl.Marker({element:el,anchor:"bottom"}).setLngLat([p.lng,p.lat]).setPopup(new maplibregl.Popup({offset:22}).setText(p.label)).addTo(map);markers.current.push(m);};
   pins.forEach(addPin);if(userLocation)addPin({label:"Your location",...userLocation,color:"#2563eb"});if(deliveryLocation)addPin({label:"Delivery partner · latest GPS",...deliveryLocation,color:"#16a36a"});
   if(deliveryLocation)map.flyTo({center:[deliveryLocation.lng,deliveryLocation.lat],zoom:15.5,duration:1200});
  });
  return()=>{markers.current.forEach(m=>m.remove());markers.current=[];map.remove();mapRef.current=null;};
 },[pins,userLocation,deliveryLocation,compact]);
 return <div className={compact?"city-map compact":"city-map"}><div ref={host} className="city-map-canvas"/><div className="map-glass"><span className="live-dot"/> 3D CITY VIEW <small>Anna Nagar · Chennai</small></div></div>;
}
