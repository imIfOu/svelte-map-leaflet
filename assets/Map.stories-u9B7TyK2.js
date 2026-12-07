import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Dt as t,Et as n,Ft as r,Jt as i,Mt as a,Ot as o,Qt as s,U as c,Wt as l,Yt as u,_t as d,kt as f,n as p,r as m,tn as h,yt as g}from"./iframe-CUuiTefq.js";import{a as _,f as v,i as y,it as b,n as x,ot as S,p as C,r as w,t as T}from"./create-runtime-stories-CqQIgjDR.js";function E(e,t){u(t,!0);var n=j(),c=f(n);O(c,{name:`Paris`,template:(e,t=s)=>{var n=k(),i=o(n);{let e=l(()=>({center:[t().latitude,t().longitude],zoom:t().zoom,zoomControl:t().zoomControl,scrollWheelZoom:t().scrollWheelZoom,dragging:t().dragging}));S(i,{get options(){return r(e)},children:(e,n)=>{b(e,{get url(){return t().tileUrl}})},$$slots:{default:!0}})}h(n),d(e,n)},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<div style="height: 400px; width: 100%;">
	<Map
		options={{
			center: [args.latitude, args.longitude],
			zoom: args.zoom,
			zoomControl: args.zoomControl,
			scrollWheelZoom: args.scrollWheelZoom,
			dragging: args.dragging
		}}
	>
		<TileLayer url={args.tileUrl} />
	</Map>
</div>`}}});var p=a(c,2);O(p,{name:`Lille`,args:{latitude:50.6292,longitude:3.0573,zoom:13},template:(e,t=s)=>{var n=k(),i=o(n);{let e=l(()=>({center:[t().latitude,t().longitude],zoom:t().zoom,zoomControl:t().zoomControl,scrollWheelZoom:t().scrollWheelZoom,dragging:t().dragging}));S(i,{get options(){return r(e)},children:(e,n)=>{b(e,{get url(){return t().tileUrl}})},$$slots:{default:!0}})}h(n),d(e,n)},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<div style="height: 400px; width: 100%;">
	<Map
		options={{
			center: [args.latitude, args.longitude],
			zoom: args.zoom,
			zoomControl: args.zoomControl,
			scrollWheelZoom: args.scrollWheelZoom,
			dragging: args.dragging
		}}
	>
		<TileLayer url={args.tileUrl} />
	</Map>
</div>`}}});var m=a(p,2);O(m,{name:`No Tile Layer`,args:{tileUrl:``},template:(e,t=s)=>{var n=A(),i=o(n);{let e=l(()=>({center:[t().latitude,t().longitude],zoom:t().zoom,zoomControl:t().zoomControl,scrollWheelZoom:t().scrollWheelZoom,dragging:t().dragging}));S(i,{get options(){return r(e)}})}h(n),d(e,n)},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<div style="height: 400px; width: 100%; background: #aad3df;">
	<Map
		options={{
			center: [args.latitude, args.longitude],
			zoom: args.zoom,
			zoomControl: args.zoomControl,
			scrollWheelZoom: args.scrollWheelZoom,
			dragging: args.dragging
		}}
	/>
</div>`}}}),d(e,n),i()}var D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{t(),n(),p(),C(),v(),c(),x(),D=m.meta({title:`Map`,component:S,tags:[`autodocs`],parameters:{layout:`fullscreen`},argTypes:{latitude:{control:{type:`range`,min:-60,max:70,step:1e-4}},longitude:{control:{type:`range`,min:-180,max:180,step:1e-4}},zoom:{control:{type:`range`,min:1,max:18,step:1}},tileUrl:{control:{type:`select`},options:[_,y,w]},zoomControl:{control:`boolean`},scrollWheelZoom:{control:`boolean`},dragging:{control:`boolean`}},args:{latitude:48.8566,longitude:2.3522,zoom:12,tileUrl:_,zoomControl:!0,scrollWheelZoom:!0,dragging:!0}}),{Story:O}=D,k=g(`<div style="height: 400px; width: 100%;"><!></div>`),A=g(`<div style="height: 400px; width: 100%; background: #aad3df;"><!></div>`),j=g(`<!> <!> <!>`,1),M=T(E,D.input),N=[`Paris`,`Lille`,`NoTileLayer`],P=D.story({name:`Paris`,...M.Paris,tags:[`svelte-csf-v5`]}),F=D.story({name:`Lille`,...M.Lille,tags:[`svelte-csf-v5`]}),I=D.story({name:`No Tile Layer`,...M.NoTileLayer,tags:[`svelte-csf-v5`]})})))()}L();export{F as Lille,I as NoTileLayer,P as Paris,N as __namedExportsOrder};