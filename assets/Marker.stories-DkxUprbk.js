import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Dt as t,Et as n,Ft as r,Jt as i,Mt as a,Qt as o,St as s,U as c,Wt as l,Yt as u,_t as d,en as f,kt as p,n as m,r as h,yt as g}from"./iframe-CUuiTefq.js";import{A as _,E as v,O as y,n as b,p as x,t as S}from"./create-runtime-stories-CqQIgjDR.js";import{n as C,t as w}from"./MapCanvas-BGvElJo6.js";function T(e,t){u(t,!0);var n=k(),c=p(n);D(c,{name:`Default`,template:(e,t=o)=>{w(e,{get latitude(){return t().latitude},get longitude(){return t().longitude},get zoom(){return t().zoom},children:(e,n)=>{{let n=l(()=>[t().latitude,t().longitude]),i=l(()=>({draggable:t().draggable}));_(e,{get latLng(){return r(n)},get opacity(){return t().opacity},get zIndexOffset(){return t().zIndexOffset},get options(){return r(i)}})}},$$slots:{default:!0}})},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<MapCanvas latitude={args.latitude} longitude={args.longitude} zoom={args.zoom}>
	<Marker
		latLng={[args.latitude, args.longitude]}
		opacity={args.opacity}
		zIndexOffset={args.zIndexOffset}
		options={{ draggable: args.draggable }}
	/>
</MapCanvas>`}}});var m=a(c,2);D(m,{name:`With Popup`,template:(e,t=o)=>{w(e,{get latitude(){return t().latitude},get longitude(){return t().longitude},get zoom(){return t().zoom},children:(e,n)=>{{let n=l(()=>[t().latitude,t().longitude]),i=l(()=>({draggable:t().draggable}));_(e,{get latLng(){return r(n)},get opacity(){return t().opacity},get zIndexOffset(){return t().zIndexOffset},get options(){return r(i)},children:(e,t)=>{y(e,{children:(e,t)=>{f();var n=s(`Paris, capitale de la France`);d(e,n)},$$slots:{default:!0}})},$$slots:{default:!0}})}},$$slots:{default:!0}})},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<MapCanvas latitude={args.latitude} longitude={args.longitude} zoom={args.zoom}>
	<Marker
		latLng={[args.latitude, args.longitude]}
		opacity={args.opacity}
		zIndexOffset={args.zIndexOffset}
		options={{ draggable: args.draggable }}
	>
		<Popup>Paris, capitale de la France</Popup>
	</Marker>
</MapCanvas>`}}});var h=a(m,2);D(h,{name:`With ToolTip`,template:(e,t=o)=>{w(e,{get latitude(){return t().latitude},get longitude(){return t().longitude},get zoom(){return t().zoom},children:(e,n)=>{{let n=l(()=>[t().latitude,t().longitude]),i=l(()=>({draggable:t().draggable}));_(e,{get latLng(){return r(n)},get opacity(){return t().opacity},get zIndexOffset(){return t().zIndexOffset},get options(){return r(i)},children:(e,t)=>{v(e,{children:(e,t)=>{f();var n=s(`Survole-moi : Paris`);d(e,n)},$$slots:{default:!0}})},$$slots:{default:!0}})}},$$slots:{default:!0}})},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<MapCanvas latitude={args.latitude} longitude={args.longitude} zoom={args.zoom}>
	<Marker
		latLng={[args.latitude, args.longitude]}
		opacity={args.opacity}
		zIndexOffset={args.zIndexOffset}
		options={{ draggable: args.draggable }}
	>
		<ToolTip>Survole-moi : Paris</ToolTip>
	</Marker>
</MapCanvas>`}}});var g=a(h,2);D(g,{name:`With Popup and ToolTip`,template:(e,t=o)=>{w(e,{get latitude(){return t().latitude},get longitude(){return t().longitude},get zoom(){return t().zoom},children:(e,n)=>{{let n=l(()=>[t().latitude,t().longitude]),i=l(()=>({draggable:t().draggable}));_(e,{get latLng(){return r(n)},get opacity(){return t().opacity},get zIndexOffset(){return t().zIndexOffset},get options(){return r(i)},children:(e,t)=>{var n=O(),r=p(n);y(r,{children:(e,t)=>{f();var n=s(`Paris`);d(e,n)},$$slots:{default:!0}});var i=a(r,2);v(i,{children:(e,t)=>{f();var n=s(`Paris`);d(e,n)},$$slots:{default:!0}}),d(e,n)},$$slots:{default:!0}})}},$$slots:{default:!0}})},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<MapCanvas latitude={args.latitude} longitude={args.longitude} zoom={args.zoom}>
	<Marker
		latLng={[args.latitude, args.longitude]}
		opacity={args.opacity}
		zIndexOffset={args.zIndexOffset}
		options={{ draggable: args.draggable }}
	>
		<Popup>Paris</Popup>
		<ToolTip>Paris</ToolTip>
	</Marker>
</MapCanvas>`}}}),d(e,n),i()}var E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{t(),n(),m(),x(),C(),c(),b(),E=h.meta({title:`Marker`,component:_,tags:[`autodocs`],parameters:{layout:`fullscreen`},argTypes:{latitude:{control:{type:`range`,min:-60,max:70,step:1e-4}},longitude:{control:{type:`range`,min:-180,max:180,step:1e-4}},zoom:{control:{type:`range`,min:1,max:18,step:1}},opacity:{control:{type:`range`,min:0,max:1,step:.05}},zIndexOffset:{control:{type:`range`,min:0,max:1e3,step:10}},draggable:{control:`boolean`}},args:{latitude:48.8566,longitude:2.3522,zoom:12,opacity:1,zIndexOffset:1,draggable:!1}}),{Story:D}=E,O=g(`<!> <!>`,1),k=g(`<!> <!> <!> <!>`,1),A=S(T,E.input),j=[`Default`,`WithPopup`,`WithToolTip`,`WithPopupAndToolTip`],M=E.story({name:`Default`,...A.Default,tags:[`svelte-csf-v5`]}),N=E.story({name:`With Popup`,...A.WithPopup,tags:[`svelte-csf-v5`]}),P=E.story({name:`With ToolTip`,...A.WithToolTip,tags:[`svelte-csf-v5`]}),F=E.story({name:`With Popup and ToolTip`,...A.WithPopupAndToolTip,tags:[`svelte-csf-v5`]})})))()}I();export{M as Default,N as WithPopup,F as WithPopupAndToolTip,P as WithToolTip,j as __namedExportsOrder};