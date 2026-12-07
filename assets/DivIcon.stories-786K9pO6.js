import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Dt as t,Et as n,Ft as r,Jt as i,Mt as a,Qt as o,Rt as s,U as c,Wt as l,Yt as u,_t as d,ht as f,jt as p,kt as m,n as h,r as g,yt as _}from"./iframe-CUuiTefq.js";import{A as v,n as y,p as b,t as x,w as S}from"./create-runtime-stories-CqQIgjDR.js";import{n as C,t as w}from"./MapCanvas-BGvElJo6.js";function T(e,t){u(t,!0);var n=A(),c=m(n);D(c,{name:`Text Label`,template:(e,t=o)=>{w(e,{get latitude(){return t().latitude},get longitude(){return t().longitude},get zoom(){return t().zoom},children:(e,n)=>{{let n=l(()=>[t().latitude,t().longitude]);v(e,{get latLng(){return r(n)},children:(e,n)=>{{let n=l(()=>({className:t().className}));S(e,{get options(){return r(n)},children:(e,n)=>{var r=O(),i=p(r,!0);s(()=>f(i,t().html)),d(e,r)},$$slots:{default:!0}})}},$$slots:{default:!0}})}},$$slots:{default:!0}})},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<MapCanvas latitude={args.latitude} longitude={args.longitude} zoom={args.zoom}>
	<Marker latLng={[args.latitude, args.longitude]}>
		<DivIcon options={{ className: args.className }}>
			<span
				style="background: white; border: 1px solid #333; border-radius: 4px; padding: 2px 6px; font-size: 14px; white-space: nowrap;"
			>
				{args.html}
			</span>
		</DivIcon>
	</Marker>
</MapCanvas>`}}});var h=a(c,2);D(h,{name:`Coloured Badge`,args:{html:`42`},template:(e,t=o)=>{w(e,{get latitude(){return t().latitude},get longitude(){return t().longitude},get zoom(){return t().zoom},children:(e,n)=>{{let n=l(()=>[t().latitude,t().longitude]);v(e,{get latLng(){return r(n)},children:(e,n)=>{{let n=l(()=>({className:t().className}));S(e,{get options(){return r(n)},children:(e,n)=>{var r=k(),i=p(r,!0);s(()=>f(i,t().html)),d(e,r)},$$slots:{default:!0}})}},$$slots:{default:!0}})}},$$slots:{default:!0}})},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<MapCanvas latitude={args.latitude} longitude={args.longitude} zoom={args.zoom}>
	<Marker latLng={[args.latitude, args.longitude]}>
		<DivIcon options={{ className: args.className }}>
			<span
				style="display: inline-flex; align-items: center; justify-content: center; width: 28px; height: 28px; border-radius: 50%; background: #d33; color: white; font-weight: bold;"
			>
				{args.html}
			</span>
		</DivIcon>
	</Marker>
</MapCanvas>`}}}),d(e,n),i()}var E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{t(),n(),h(),b(),C(),c(),y(),E=g.meta({title:`DivIcon`,component:S,tags:[`autodocs`],parameters:{layout:`fullscreen`},argTypes:{latitude:{control:{type:`range`,min:-60,max:70,step:1e-4}},longitude:{control:{type:`range`,min:-180,max:180,step:1e-4}},zoom:{control:{type:`range`,min:1,max:18,step:1}},html:{control:`text`},className:{control:`text`}},args:{latitude:48.8566,longitude:2.3522,zoom:12,html:`📍 Paris`,className:``}}),{Story:D}=E,O=_(`<span style="background: white; border: 1px solid #333; border-radius: 4px; padding: 2px 6px; font-size: 14px; white-space: nowrap;"> </span>`),k=_(`<span style="display: inline-flex; align-items: center; justify-content: center; width: 28px; height: 28px; border-radius: 50%; background: #d33; color: white; font-weight: bold;"> </span>`),A=_(`<!> <!>`,1),j=x(T,E.input),M=[`TextLabel`,`ColouredBadge`],N=E.story({name:`Text Label`,...j.TextLabel,tags:[`svelte-csf-v5`]}),P=E.story({name:`Coloured Badge`,...j.ColouredBadge,tags:[`svelte-csf-v5`]})})))()}F();export{P as ColouredBadge,N as TextLabel,M as __namedExportsOrder};