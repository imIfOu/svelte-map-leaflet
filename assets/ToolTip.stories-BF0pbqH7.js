import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Dt as t,Et as n,Ft as r,Jt as i,Mt as a,Qt as o,Rt as s,St as c,U as l,Wt as u,Yt as d,_t as f,en as p,ht as m,kt as h,n as g,r as _,yt as v}from"./iframe-CUuiTefq.js";import{A as y,E as b,n as x,p as S,t as C}from"./create-runtime-stories-CqQIgjDR.js";import{n as w,t as T}from"./MapCanvas-BGvElJo6.js";function E(e,t){d(t,!0);var n=k(),l=h(n);O(l,{name:`On Hover`,template:(e,t=o)=>{T(e,{get latitude(){return t().latitude},get longitude(){return t().longitude},get zoom(){return t().zoom},children:(e,n)=>{{let n=u(()=>[t().latitude,t().longitude]);y(e,{get latLng(){return r(n)},children:(e,n)=>{{let n=u(()=>({direction:t().direction,permanent:t().permanent,sticky:t().sticky}));b(e,{get options(){return r(n)},children:(e,n)=>{p();var r=c();s(()=>m(r,t().content)),f(e,r)},$$slots:{default:!0}})}},$$slots:{default:!0}})}},$$slots:{default:!0}})},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<MapCanvas latitude={args.latitude} longitude={args.longitude} zoom={args.zoom}>
	<Marker latLng={[args.latitude, args.longitude]}>
		<ToolTip
			options={{
				direction: args.direction,
				permanent: args.permanent,
				sticky: args.sticky
			}}
		>
			{args.content}
		</ToolTip>
	</Marker>
</MapCanvas>`}}});var g=a(l,2);O(g,{name:`Permanent`,args:{permanent:!0},template:(e,t=o)=>{T(e,{get latitude(){return t().latitude},get longitude(){return t().longitude},get zoom(){return t().zoom},children:(e,n)=>{{let n=u(()=>[t().latitude,t().longitude]);y(e,{get latLng(){return r(n)},children:(e,n)=>{{let n=u(()=>({direction:t().direction,permanent:t().permanent,sticky:t().sticky}));b(e,{get options(){return r(n)},children:(e,n)=>{p();var r=c();s(()=>m(r,t().content)),f(e,r)},$$slots:{default:!0}})}},$$slots:{default:!0}})}},$$slots:{default:!0}})},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<MapCanvas latitude={args.latitude} longitude={args.longitude} zoom={args.zoom}>
	<Marker latLng={[args.latitude, args.longitude]}>
		<ToolTip
			options={{
				direction: args.direction,
				permanent: args.permanent,
				sticky: args.sticky
			}}
		>
			{args.content}
		</ToolTip>
	</Marker>
</MapCanvas>`}}}),f(e,n),i()}var D,O,k,A,j,M,N;function P(){return(P=e((()=>{t(),n(),g(),S(),w(),l(),x(),D=_.meta({title:`ToolTip`,component:b,tags:[`autodocs`],parameters:{layout:`fullscreen`},argTypes:{latitude:{control:{type:`range`,min:-60,max:70,step:1e-4}},longitude:{control:{type:`range`,min:-180,max:180,step:1e-4}},zoom:{control:{type:`range`,min:1,max:18,step:1}},content:{control:`text`},direction:{control:{type:`select`},options:[`top`,`bottom`,`left`,`right`,`center`,`auto`]},permanent:{control:`boolean`},sticky:{control:`boolean`}},args:{latitude:48.8566,longitude:2.3522,zoom:12,content:`Paris`,direction:`top`,permanent:!1,sticky:!1}}),{Story:O}=D,k=v(`<!> <!>`,1),A=C(E,D.input),j=[`OnHover`,`Permanent`],M=D.story({name:`On Hover`,...A.OnHover,tags:[`svelte-csf-v5`]}),N=D.story({name:`Permanent`,...A.Permanent,tags:[`svelte-csf-v5`]})})))()}P();export{M as OnHover,N as Permanent,j as __namedExportsOrder};