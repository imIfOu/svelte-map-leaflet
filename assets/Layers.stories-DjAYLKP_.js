import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Dt as t,Et as n,Ft as r,Jt as i,Mt as a,Qt as o,U as s,Wt as c,Yt as l,_t as u,kt as d,n as f,r as p,yt as m}from"./iframe-CUuiTefq.js";import{A as h,K as g,R as _,W as v,X as y,a as b,f as x,i as S,it as C,n as w,p as T,r as E,t as D}from"./create-runtime-stories-CqQIgjDR.js";import{n as O,t as k}from"./MapCanvas-BGvElJo6.js";function A(e,t){l(t,!0);var n=N(),s=d(n);M(s,{name:`Base Layers and Overlay`,template:(e,t=o)=>{k(e,{tileUrl:``,mapOptions:{zoomControl:!1},children:(e,n)=>{{let n=c(()=>({collapsed:t().collapsed}));y(e,{get position(){return t().position},get options(){return r(n)},children:(e,t)=>{var n=P(),r=d(n);g(r,{children:(e,t)=>{C(e,{name:`OpenStreetMap`,get url(){return b}})},$$slots:{default:!0}});var i=a(r,2);g(i,{children:(e,t)=>{C(e,{name:`CartoDB Light`,get url(){return S}})},$$slots:{default:!0}});var o=a(i,2);g(o,{children:(e,t)=>{C(e,{name:`CartoDB Dark`,get url(){return E}})},$$slots:{default:!0}});var s=a(o,2);v(s,{children:(e,t)=>{_(e,{name:`Markers`,children:(e,t)=>{var n=N(),r=d(n);h(r,{latLng:[48.8566,2.3522]});var i=a(r,2);h(i,{latLng:[48.8584,2.2945]}),u(e,n)},$$slots:{default:!0}})},$$slots:{default:!0}}),u(e,n)},$$slots:{default:!0}})}},$$slots:{default:!0}})},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<MapCanvas tileUrl="" mapOptions={{ zoomControl: false }}>
	<Layers position={args.position} options={{ collapsed: args.collapsed }}>
		<BaseLayer>
			<TileLayer name="OpenStreetMap" url={OSM_URL} />
		</BaseLayer>
		<BaseLayer>
			<TileLayer name="CartoDB Light" url={CARTODB_LIGHT_URL} />
		</BaseLayer>
		<BaseLayer>
			<TileLayer name="CartoDB Dark" url={CARTODB_DARK_URL} />
		</BaseLayer>
		<Overlay>
			<LayerGroup name="Markers">
				<Marker latLng={[48.8566, 2.3522]} />
				<Marker latLng={[48.8584, 2.2945]} />
			</LayerGroup>
		</Overlay>
	</Layers>
</MapCanvas>`}}});var f=a(s,2);M(f,{name:`Expanded`,args:{collapsed:!1},template:(e,t=o)=>{k(e,{tileUrl:``,mapOptions:{zoomControl:!1},children:(e,n)=>{{let n=c(()=>({collapsed:t().collapsed}));y(e,{get position(){return t().position},get options(){return r(n)},children:(e,t)=>{var n=F(),r=d(n);g(r,{children:(e,t)=>{C(e,{name:`OpenStreetMap`,get url(){return b}})},$$slots:{default:!0}});var i=a(r,2);g(i,{children:(e,t)=>{C(e,{name:`CartoDB Light`,get url(){return S}})},$$slots:{default:!0}});var o=a(i,2);v(o,{children:(e,t)=>{_(e,{name:`Markers`,children:(e,t)=>{h(e,{latLng:[48.8566,2.3522]})},$$slots:{default:!0}})},$$slots:{default:!0}}),u(e,n)},$$slots:{default:!0}})}},$$slots:{default:!0}})},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<MapCanvas tileUrl="" mapOptions={{ zoomControl: false }}>
	<Layers position={args.position} options={{ collapsed: args.collapsed }}>
		<BaseLayer>
			<TileLayer name="OpenStreetMap" url={OSM_URL} />
		</BaseLayer>
		<BaseLayer>
			<TileLayer name="CartoDB Light" url={CARTODB_LIGHT_URL} />
		</BaseLayer>
		<Overlay>
			<LayerGroup name="Markers">
				<Marker latLng={[48.8566, 2.3522]} />
			</LayerGroup>
		</Overlay>
	</Layers>
</MapCanvas>`}}}),u(e,n),i()}var j,M,N,P,F,I,L,R,z;function B(){return(B=e((()=>{t(),n(),f(),T(),O(),x(),s(),w(),j=p.meta({title:`Layers`,component:y,tags:[`autodocs`],parameters:{layout:`fullscreen`},argTypes:{position:{control:{type:`select`},options:[`topleft`,`topright`,`bottomleft`,`bottomright`]},collapsed:{control:`boolean`}},args:{position:`topright`,collapsed:!0}}),{Story:M}=j,N=m(`<!> <!>`,1),P=m(`<!> <!> <!> <!>`,1),F=m(`<!> <!> <!>`,1),I=D(A,j.input),L=[`BaseLayersAndOverlay`,`Expanded`],R=j.story({name:`Base Layers and Overlay`,...I.BaseLayersAndOverlay,tags:[`svelte-csf-v5`]}),z=j.story({name:`Expanded`,...I.Expanded,tags:[`svelte-csf-v5`]})})))()}B();export{R as BaseLayersAndOverlay,z as Expanded,L as __namedExportsOrder};