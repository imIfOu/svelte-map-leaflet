import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Dt as t,Et as n,Ft as r,Jt as i,Qt as a,U as o,Wt as s,Yt as c,n as l,r as u}from"./iframe-CUuiTefq.js";import{f as d,m as f,n as p,p as m,s as h,t as g}from"./create-runtime-stories-CqQIgjDR.js";import{n as _,t as v}from"./MapCanvas-BGvElJo6.js";function y(e,t){c(t,!0),x(e,{name:`Paris Bounds`,template:(e,t=a)=>{v(e,{latitude:48.8566,longitude:2.3522,get zoom(){return t().zoom},children:(e,n)=>{{let n=s(()=>({color:t().color,fillColor:t().fillColor,fillOpacity:t().fillOpacity,weight:t().weight}));f(e,{get bounds(){return h},get style(){return r(n)}})}},$$slots:{default:!0}})},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<MapCanvas latitude={48.8566} longitude={2.3522} zoom={args.zoom}>
	<Rectangle
		bounds={PARIS_BOUNDS}
		style={{
			color: args.color,
			fillColor: args.fillColor,
			fillOpacity: args.fillOpacity,
			weight: args.weight
		}}
	/>
</MapCanvas>`}}}),i()}var b,x,S,C,w;function T(){return(T=e((()=>{t(),n(),l(),m(),_(),d(),o(),p(),b=u.meta({title:`Rectangle`,component:f,tags:[`autodocs`],parameters:{layout:`fullscreen`},argTypes:{zoom:{control:{type:`range`,min:1,max:18,step:1}},color:{control:`color`},fillColor:{control:`color`},fillOpacity:{control:{type:`range`,min:0,max:1,step:.05}},weight:{control:{type:`range`,min:1,max:10,step:1}}},args:{zoom:12,color:`#3388ff`,fillColor:`#3388ff`,fillOpacity:.2,weight:3}}),{Story:x}=b,S=g(y,b.input),C=[`ParisBounds`],w=b.story({name:`Paris Bounds`,...S.ParisBounds,tags:[`svelte-csf-v5`]})})))()}T();export{w as ParisBounds,C as __namedExportsOrder};