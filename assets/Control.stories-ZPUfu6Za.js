import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Dt as t,Et as n,Jt as r,Mt as i,Qt as a,Rt as o,U as s,Yt as c,_t as l,ht as u,jt as d,kt as f,n as p,r as m,yt as h}from"./iframe-CUuiTefq.js";import{n as g,nt as _,p as v,t as y}from"./create-runtime-stories-CqQIgjDR.js";import{n as b,t as x}from"./MapCanvas-BGvElJo6.js";function S(e,t){c(t,!0);var n=E(),s=f(n);w(s,{name:`Custom Content`,template:(e,t=a)=>{x(e,{children:(e,n)=>{_(e,{get position(){return t().position},children:(e,n)=>{var r=T(),i=d(r,!0);o(()=>u(i,t().content)),l(e,r)},$$slots:{default:!0}})},$$slots:{default:!0}})},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<MapCanvas>
	<Control position={args.position}>
		<div
			style="background: white; border: 1px solid #999; border-radius: 4px; padding: 6px 10px; font-size: 14px;"
		>
			{args.content}
		</div>
	</Control>
</MapCanvas>`}}});var p=i(s,2);w(p,{name:`Bottom Left`,args:{position:`bottomleft`,content:`Hello from the corner`},template:(e,t=a)=>{x(e,{children:(e,n)=>{_(e,{get position(){return t().position},children:(e,n)=>{var r=T(),i=d(r,!0);o(()=>u(i,t().content)),l(e,r)},$$slots:{default:!0}})},$$slots:{default:!0}})},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<MapCanvas>
	<Control position={args.position}>
		<div
			style="background: white; border: 1px solid #999; border-radius: 4px; padding: 6px 10px; font-size: 14px;"
		>
			{args.content}
		</div>
	</Control>
</MapCanvas>`}}}),l(e,n),r()}var C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{t(),n(),p(),v(),b(),s(),g(),C=m.meta({title:`Control`,component:_,tags:[`autodocs`],parameters:{layout:`fullscreen`},argTypes:{position:{control:{type:`select`},options:[`topleft`,`topright`,`bottomleft`,`bottomright`]},content:{control:`text`}},args:{position:`topright`,content:`Custom control`}}),{Story:w}=C,T=h(`<div style="background: white; border: 1px solid #999; border-radius: 4px; padding: 6px 10px; font-size: 14px;"> </div>`),E=h(`<!> <!>`,1),D=y(S,C.input),O=[`CustomContent`,`BottomLeft`],k=C.story({name:`Custom Content`,...D.CustomContent,tags:[`svelte-csf-v5`]}),A=C.story({name:`Bottom Left`,...D.BottomLeft,tags:[`svelte-csf-v5`]})})))()}j();export{A as BottomLeft,k as CustomContent,O as __namedExportsOrder};