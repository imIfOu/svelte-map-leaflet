import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Dt as t,Et as n,Ft as r,Jt as i,Mt as a,Qt as o,U as s,Wt as c,Yt as l,_t as u,kt as d,n as f,r as p,yt as m}from"./iframe-CUuiTefq.js";import{A as h,S as g,n as _,p as v,t as y}from"./create-runtime-stories-CqQIgjDR.js";import{n as b,t as x}from"./MapCanvas-BGvElJo6.js";function S(e,t){l(t,!0);var n=T(),s=d(n);w(s,{name:`Custom Icon`,template:(e,t=o)=>{x(e,{get latitude(){return t().latitude},get longitude(){return t().longitude},get zoom(){return t().zoom},children:(e,n)=>{{let n=c(()=>[t().latitude,t().longitude]);h(e,{get latLng(){return r(n)},children:(e,n)=>{{let n=c(()=>({iconUrl:t().iconUrl,iconSize:[t().iconWidth,t().iconHeight],iconAnchor:[t().iconWidth/2,t().iconHeight],popupAnchor:[1,-t().iconHeight+7]}));g(e,{get options(){return r(n)}})}},$$slots:{default:!0}})}},$$slots:{default:!0}})},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<MapCanvas latitude={args.latitude} longitude={args.longitude} zoom={args.zoom}>
	<Marker latLng={[args.latitude, args.longitude]}>
		<Icon
			options={{
				iconUrl: args.iconUrl,
				iconSize: [args.iconWidth, args.iconHeight],
				iconAnchor: [args.iconWidth / 2, args.iconHeight],
				popupAnchor: [1, -args.iconHeight + 7]
			}}
		/>
	</Marker>
</MapCanvas>`}}});var f=a(s,2);w(f,{name:`Large Icon`,args:{iconWidth:50,iconHeight:82,iconUrl:`https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png`},template:(e,t=o)=>{x(e,{get latitude(){return t().latitude},get longitude(){return t().longitude},get zoom(){return t().zoom},children:(e,n)=>{{let n=c(()=>[t().latitude,t().longitude]);h(e,{get latLng(){return r(n)},children:(e,n)=>{{let n=c(()=>({iconUrl:t().iconUrl,iconSize:[t().iconWidth,t().iconHeight],iconAnchor:[t().iconWidth/2,t().iconHeight],popupAnchor:[1,-t().iconHeight+7]}));g(e,{get options(){return r(n)}})}},$$slots:{default:!0}})}},$$slots:{default:!0}})},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<MapCanvas latitude={args.latitude} longitude={args.longitude} zoom={args.zoom}>
	<Marker latLng={[args.latitude, args.longitude]}>
		<Icon
			options={{
				iconUrl: args.iconUrl,
				iconSize: [args.iconWidth, args.iconHeight],
				iconAnchor: [args.iconWidth / 2, args.iconHeight],
				popupAnchor: [1, -args.iconHeight + 7]
			}}
		/>
	</Marker>
</MapCanvas>`}}}),u(e,n),i()}var C,w,T,E,D,O,k;function A(){return(A=e((()=>{t(),n(),f(),v(),b(),s(),_(),C=p.meta({title:`Icon`,component:g,tags:[`autodocs`],parameters:{layout:`fullscreen`},argTypes:{latitude:{control:{type:`range`,min:-60,max:70,step:1e-4}},longitude:{control:{type:`range`,min:-180,max:180,step:1e-4}},zoom:{control:{type:`range`,min:1,max:18,step:1}},iconUrl:{control:`text`},iconWidth:{control:{type:`range`,min:10,max:100,step:1}},iconHeight:{control:{type:`range`,min:10,max:100,step:1}}},args:{latitude:48.8566,longitude:2.3522,zoom:12,iconUrl:`https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png`,iconWidth:25,iconHeight:41}}),{Story:w}=C,T=m(`<!> <!>`,1),E=y(S,C.input),D=[`CustomIcon`,`LargeIcon`],O=C.story({name:`Custom Icon`,...E.CustomIcon,tags:[`svelte-csf-v5`]}),k=C.story({name:`Large Icon`,...E.LargeIcon,tags:[`svelte-csf-v5`]})})))()}A();export{O as CustomIcon,k as LargeIcon,D as __namedExportsOrder};