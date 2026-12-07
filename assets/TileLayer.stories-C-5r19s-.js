import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Dt as t,Et as n,Ft as r,Jt as i,Mt as a,Qt as o,U as s,Wt as c,Yt as l,_t as u,kt as d,n as f,r as p,yt as m}from"./iframe-CUuiTefq.js";import{a as h,f as g,i as _,it as v,n as y,p as b,r as x,t as S}from"./create-runtime-stories-CqQIgjDR.js";import{n as C,t as w}from"./MapCanvas-BGvElJo6.js";function T(e,t){l(t,!0);var n=O(),s=d(n);D(s,{name:`OpenStreetMap`,template:(e,t=o)=>{w(e,{get latitude(){return t().latitude},get longitude(){return t().longitude},get zoom(){return t().zoom},tileUrl:``,children:(e,n)=>{v(e,{get url(){return t().url},get opacity(){return t().opacity},get zIndex(){return t().zIndex}})},$$slots:{default:!0}})},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<MapCanvas
	latitude={args.latitude}
	longitude={args.longitude}
	zoom={args.zoom}
	tileUrl=""
>
	<TileLayer url={args.url} opacity={args.opacity} zIndex={args.zIndex} />
</MapCanvas>`}}});var f=a(s,2);{let e=(e,t=o)=>{w(e,{get latitude(){return t().latitude},get longitude(){return t().longitude},get zoom(){return t().zoom},tileUrl:``,children:(e,n)=>{v(e,{get url(){return t().url},get opacity(){return t().opacity},get zIndex(){return t().zIndex}})},$$slots:{default:!0}})},t=c(()=>({url:x}));D(f,{name:`CartoDB Dark`,get args(){return r(t)},template:e,$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<MapCanvas
	latitude={args.latitude}
	longitude={args.longitude}
	zoom={args.zoom}
	tileUrl=""
>
	<TileLayer url={args.url} opacity={args.opacity} zIndex={args.zIndex} />
</MapCanvas>`}}})}var p=a(f,2);D(p,{name:`WMS Overlay`,args:{latitude:37.8,longitude:-96,zoom:4},template:(e,t=o)=>{w(e,{get latitude(){return t().latitude},get longitude(){return t().longitude},get zoom(){return t().zoom},get tileUrl(){return h},children:(e,n)=>{v(e,{url:`https://ahocevar.com/geoserver/wms`,wms:!0,get opacity(){return t().opacity},options:{layers:`topp:states`,format:`image/png`,transparent:!0}})},$$slots:{default:!0}})},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<MapCanvas
	latitude={args.latitude}
	longitude={args.longitude}
	zoom={args.zoom}
	tileUrl={OSM_URL}
>
	<TileLayer
		url="https://ahocevar.com/geoserver/wms"
		wms={true}
		opacity={args.opacity}
		options={{ layers: 'topp:states', format: 'image/png', transparent: true }}
	/>
</MapCanvas>`}}}),u(e,n),i()}var E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{t(),n(),f(),b(),C(),g(),s(),y(),E=p.meta({title:`TileLayer`,component:v,tags:[`autodocs`],parameters:{layout:`fullscreen`},argTypes:{latitude:{control:{type:`range`,min:-60,max:70,step:1e-4}},longitude:{control:{type:`range`,min:-180,max:180,step:1e-4}},zoom:{control:{type:`range`,min:1,max:18,step:1}},url:{control:{type:`select`},options:[h,_,x]},opacity:{control:{type:`range`,min:0,max:1,step:.05}},zIndex:{control:{type:`range`,min:1,max:10,step:1}},wms:{control:`boolean`}},args:{latitude:48.8566,longitude:2.3522,zoom:12,url:h,opacity:1,zIndex:1,wms:!1}}),{Story:D}=E,O=m(`<!> <!> <!>`,1),k=S(T,E.input),A=[`OpenStreetMap`,`CartoDBDark`,`WMSOverlay`],j=E.story({name:`OpenStreetMap`,...k.OpenStreetMap,tags:[`svelte-csf-v5`]}),M=E.story({name:`CartoDB Dark`,...k.CartoDBDark,tags:[`svelte-csf-v5`]}),N=E.story({name:`WMS Overlay`,...k.WMSOverlay,tags:[`svelte-csf-v5`]})})))()}P();export{M as CartoDBDark,j as OpenStreetMap,N as WMSOverlay,A as __namedExportsOrder};