import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Dt as t,Et as n,Ft as r,Jt as i,Qt as a,U as o,Wt as s,Yt as c,n as l,r as u}from"./iframe-CUuiTefq.js";import{n as d,p as f,t as p,v as m}from"./create-runtime-stories-CqQIgjDR.js";import{n as h,t as g}from"./MapCanvas-BGvElJo6.js";function _(e,t){c(t,!0),b(e,{name:`Triangle`,template:(e,t=a)=>{g(e,{latitude:48.8566,longitude:2.3522,get zoom(){return t().zoom},children:(e,n)=>{{let n=s(()=>({color:t().color,fillColor:t().fillColor,fillOpacity:t().fillOpacity,weight:t().weight}));m(e,{get latLngs(){return v},get style(){return r(n)}})}},$$slots:{default:!0}})},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<MapCanvas latitude={48.8566} longitude={2.3522} zoom={args.zoom}>
	<Polygon
		latLngs={TRIANGLE}
		style={{
			color: args.color,
			fillColor: args.fillColor,
			fillOpacity: args.fillOpacity,
			weight: args.weight
		}}
	/>
</MapCanvas>`}}}),i()}var v,y,b,x,S,C;function w(){return(w=e((()=>{t(),n(),l(),f(),h(),o(),d(),v=[[48.87,2.34],[48.87,2.36],[48.85,2.36]],y=u.meta({title:`Polygon`,component:m,tags:[`autodocs`],parameters:{layout:`fullscreen`},argTypes:{zoom:{control:{type:`range`,min:1,max:18,step:1}},color:{control:`color`},fillColor:{control:`color`},fillOpacity:{control:{type:`range`,min:0,max:1,step:.05}},weight:{control:{type:`range`,min:1,max:10,step:1}}},args:{zoom:13,color:`#3388ff`,fillColor:`#3388ff`,fillOpacity:.2,weight:3}}),{Story:b}=y,x=p(_,y.input),S=[`Triangle`],C=y.story({name:`Triangle`,...x.Triangle,tags:[`svelte-csf-v5`]})})))()}w();export{C as Triangle,S as __namedExportsOrder};