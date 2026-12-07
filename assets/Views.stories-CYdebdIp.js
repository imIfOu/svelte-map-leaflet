import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ct as t,Dt as n,Et as r,Ft as i,G as a,Ht as o,Jt as s,K as c,Mt as l,Ot as u,Pt as d,Qt as f,Rt as p,St as m,U as h,Vt as g,Wt as ee,Yt as _,_t as v,en as y,ht as b,it as te,jt as ne,kt as x,n as S,r as C,rt as w,tn as re,vt as T,wt as E,yt as D}from"./iframe-CUuiTefq.js";import{A as O,B as k,E as A,J as j,K as M,O as N,Q as P,R as F,W as ie,X as ae,a as I,b as oe,c as se,et as ce,f as L,i as le,it as R,l as z,n as ue,o as B,ot as de,p as V,t as fe,v as pe}from"./create-runtime-stories-CqQIgjDR.js";import{n as me,t as H}from"./MapCanvas-BGvElJo6.js";function he(e,t){_(t,!0);let n=a(t,`latitude`,19,()=>B[0]),r=a(t,`longitude`,19,()=>B[1]),f=a(t,`zoom`,3,12),m=o(void 0),h=o(d([]));function S(e){g(h,[...i(h),e.latlng],!0)}function C(){i(m)?.getInstance()?.setView([n(),r()],f())}function T(){g(h,[],!0)}var D=G(),k=x(D),A=u(k),j=l(A,2),M=ne(j);y(2),re(k);var P=l(k,2),F=u(P);{let e=ee(()=>({center:[n(),r()],zoom:f()}));c(de(F,{get options(){return i(e)},events:{click:S},children:(e,t)=>{var n=W(),r=x(n);R(r,{get url(){return I}});var a=l(r,2);w(a,17,()=>i(h),te,(e,t,n)=>{O(e,{get latLng(){return i(t)},children:(e,r)=>{N(e,{children:(e,r)=>{y();var a=U(),o=x(a);o.nodeValue=`Marqueur ${n+1}`;var s=l(o,2);p((e,t)=>b(s,`${e??``}, ${t??``}`),[()=>i(t).lat.toFixed(4),()=>i(t).lng.toFixed(4)]),v(e,a)},$$slots:{default:!0}})},$$slots:{default:!0}})}),v(e,n)},$$slots:{default:!0}}),e=>g(m,e,!0),()=>i(m))}re(P),p(()=>b(M,`Effacer les marqueurs (${i(h).length??``})`)),E(`click`,A,C),E(`click`,j,T),v(e,D),s()}var U,W,G;function K(){return(K=e((()=>{n(),r(),h(),V(),L(),U=D(` <br/> `,1),W=D(`<!> <!>`,1),G=D(`<div style="display: flex; gap: 8px; padding: 8px;"><button>Recentrer sur Paris</button> <button> </button> <span style="align-self: center;">Clique sur la carte pour ajouter un marqueur.</span></div> <div style="height: 400px; width: 100%;"><!></div>`,1),t([`click`])})))()}function ge(e,t){_(t,!0);var n=Q(),r=x(n);J(r,{name:`Basic Map`,template:(e,t=f)=>{H(e,{get latitude(){return t().latitude},get longitude(){return t().longitude},get zoom(){return t().zoom}})},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<MapCanvas latitude={args.latitude} longitude={args.longitude} zoom={args.zoom} />`}}});var a=l(r,2);J(a,{name:`Markers and Popups`,template:(e,t=f)=>{H(e,{get latitude(){return t().latitude},get longitude(){return t().longitude},get zoom(){return t().zoom},children:(e,t)=>{var n=T(),r=x(n);w(r,17,()=>z,e=>e.name,(e,t)=>{O(e,{get latLng(){return i(t).latLng},children:(e,n)=>{var r=Y(),a=x(r);N(a,{children:(e,n)=>{y();var r=m();p(()=>b(r,i(t).name)),v(e,r)},$$slots:{default:!0}});var o=l(a,2);A(o,{children:(e,n)=>{y();var r=m();p(()=>b(r,i(t).name)),v(e,r)},$$slots:{default:!0}}),v(e,r)},$$slots:{default:!0}})}),v(e,n)},$$slots:{default:!0}})},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<MapCanvas latitude={args.latitude} longitude={args.longitude} zoom={args.zoom}>
	{#each PARIS_SPOTS as spot (spot.name)}
		<Marker latLng={spot.latLng}>
			<Popup>{spot.name}</Popup>
			<ToolTip>{spot.name}</ToolTip>
		</Marker>
	{/each}
</MapCanvas>`}}});var o=l(a,2);J(o,{name:`Layers Control`,template:(e,t=f)=>{H(e,{get latitude(){return t().latitude},get longitude(){return t().longitude},get zoom(){return t().zoom},tileUrl:``,mapOptions:{zoomControl:!1},children:(e,t)=>{var n=Z(),r=x(n);ae(r,{children:(e,t)=>{var n=X(),r=x(n);M(r,{children:(e,t)=>{R(e,{name:`OpenStreetMap`,get url(){return I}})},$$slots:{default:!0}});var a=l(r,2);M(a,{children:(e,t)=>{R(e,{name:`CartoDB Light`,get url(){return le}})},$$slots:{default:!0}});var o=l(a,2);ie(o,{children:(e,t)=>{F(e,{name:`Landmarks`,children:(e,t)=>{var n=T(),r=x(n);w(r,17,()=>z,e=>e.name,(e,t)=>{O(e,{get latLng(){return i(t).latLng}})}),v(e,n)},$$slots:{default:!0}})},$$slots:{default:!0}}),v(e,n)},$$slots:{default:!0}});var a=l(r,2);ce(a,{});var o=l(a,2);P(o,{});var s=l(o,2);j(s,{}),v(e,n)},$$slots:{default:!0}})},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<MapCanvas
	latitude={args.latitude}
	longitude={args.longitude}
	zoom={args.zoom}
	tileUrl=""
	mapOptions={{ zoomControl: false }}
>
	<Layers>
		<BaseLayer>
			<TileLayer name="OpenStreetMap" url={OSM_URL} />
		</BaseLayer>
		<BaseLayer>
			<TileLayer name="CartoDB Light" url={CARTODB_LIGHT_URL} />
		</BaseLayer>
		<Overlay>
			<LayerGroup name="Landmarks">
				{#each PARIS_SPOTS as spot (spot.name)}
					<Marker latLng={spot.latLng} />
				{/each}
			</LayerGroup>
		</Overlay>
	</Layers>
	<Zoom />
	<Scale />
	<Attribution />
</MapCanvas>`}}});var c=l(o,2);J(c,{name:`Vectors`,template:(e,t=f)=>{H(e,{get latitude(){return t().latitude},get longitude(){return t().longitude},get zoom(){return t().zoom},children:(e,t)=>{var n=X(),r=x(n);oe(r,{latLng:[48.86,2.35],radius:600});var i=l(r,2);pe(i,{latLngs:[[48.87,2.34],[48.87,2.36],[48.85,2.36]]});var a=l(i,2);O(a,{latLng:[48.8566,2.3522],children:(e,t)=>{N(e,{children:(e,t)=>{y();var n=m(`Paris`);v(e,n)},$$slots:{default:!0}})},$$slots:{default:!0}}),v(e,n)},$$slots:{default:!0}})},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<MapCanvas latitude={args.latitude} longitude={args.longitude} zoom={args.zoom}>
	<Circle latLng={[48.86, 2.35]} radius={600} />
	<Polygon
		latLngs={[
			[48.87, 2.34],
			[48.87, 2.36],
			[48.85, 2.36]
		]}
	/>
	<Marker latLng={[48.8566, 2.3522]}>
		<Popup>Paris</Popup>
	</Marker>
</MapCanvas>`}}});var u=l(c,2);J(u,{name:`GeoJson`,template:(e,t=f)=>{H(e,{get latitude(){return t().latitude},get longitude(){return t().longitude},get zoom(){return t().zoom},children:(e,t)=>{k(e,{get data(){return se}})},$$slots:{default:!0}})},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<MapCanvas latitude={args.latitude} longitude={args.longitude} zoom={args.zoom}>
	<GeoJson data={PARIS_GEOJSON} />
</MapCanvas>`}}});var d=l(u,2);J(d,{name:`Interactive (click to add markers)`,template:(e,t=f)=>{he(e,{get latitude(){return t().latitude},get longitude(){return t().longitude},get zoom(){return t().zoom}})},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<InteractiveMap latitude={args.latitude} longitude={args.longitude} zoom={args.zoom} />`}}}),v(e,n),s()}var q,J,Y,X,Z,Q,$,_e,ve,ye,be,xe,Se,Ce;function we(){return(we=e((()=>{n(),r(),S(),V(),me(),K(),L(),h(),ue(),q=C.meta({title:`Views`,component:H,tags:[`autodocs`],parameters:{layout:`fullscreen`},argTypes:{latitude:{control:{type:`range`,min:-60,max:70,step:1e-4}},longitude:{control:{type:`range`,min:-180,max:180,step:1e-4}},zoom:{control:{type:`range`,min:1,max:18,step:1}}},args:{latitude:48.8566,longitude:2.3522,zoom:12}}),{Story:J}=q,Y=D(`<!> <!>`,1),X=D(`<!> <!> <!>`,1),Z=D(`<!> <!> <!> <!>`,1),Q=D(`<!> <!> <!> <!> <!> <!>`,1),$=fe(ge,q.input),_e=[`BasicMap`,`MarkersAndPopups`,`LayersControl`,`Vectors`,`GeoJson`,`InteractiveClickToAddMarkers`],ve=q.story({name:`Basic Map`,...$.BasicMap,tags:[`svelte-csf-v5`]}),ye=q.story({name:`Markers and Popups`,...$.MarkersAndPopups,tags:[`svelte-csf-v5`]}),be=q.story({name:`Layers Control`,...$.LayersControl,tags:[`svelte-csf-v5`]}),xe=q.story({name:`Vectors`,...$.Vectors,tags:[`svelte-csf-v5`]}),Se=q.story({name:`GeoJson`,...$.GeoJson,tags:[`svelte-csf-v5`]}),Ce=q.story({name:`Interactive (click to add markers)`,...$.InteractiveClickToAddMarkers,tags:[`svelte-csf-v5`]})})))()}we();export{ve as BasicMap,Se as GeoJson,Ce as InteractiveClickToAddMarkers,be as LayersControl,ye as MarkersAndPopups,xe as Vectors,_e as __namedExportsOrder};