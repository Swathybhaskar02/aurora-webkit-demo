import{i as e}from"./preload-helper-usAeo7Bx.js";import{M as t,r as n}from"./iframe-DVPtbUIg.js";var r=e((()=>{})),i,a,o=e((()=>{t(),r(),i=n(),a=({size:e=`1em`,className:t=``,...n})=>(0,i.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:e,height:e,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,className:`spinner-base ${t}`,role:`status`,"aria-label":`Loading`,...n,children:[(0,i.jsx)(`circle`,{cx:`12`,cy:`12`,r:`10`,className:`spinner-track`}),(0,i.jsx)(`path`,{d:`M12 2v4`,className:`spinner-head`}),(0,i.jsx)(`path`,{d:`M12 18v4`,className:`spinner-head`}),(0,i.jsx)(`path`,{d:`M4.93 4.93l2.83 2.83`,className:`spinner-head`}),(0,i.jsx)(`path`,{d:`M16.24 16.24l2.83 2.83`,className:`spinner-head`}),(0,i.jsx)(`path`,{d:`M2 12h4`,className:`spinner-head`}),(0,i.jsx)(`path`,{d:`M18 12h4`,className:`spinner-head`}),(0,i.jsx)(`path`,{d:`M4.93 19.07l2.83-2.83`,className:`spinner-head`}),(0,i.jsx)(`path`,{d:`M16.24 7.76l2.83-2.83`,className:`spinner-head`})]}),a.__docgenInfo={description:``,methods:[],displayName:`LoadingSpinner`,props:{size:{required:!1,tsType:{name:`union`,raw:`number | string`,elements:[{name:`number`},{name:`string`}]},description:``,defaultValue:{value:`"1em"`,computed:!1}},className:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`""`,computed:!1}}}}})),s,c,l,u,d;e((()=>{o(),s=n(),c={title:`Atoms/LoadingSpinner`,component:a,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{size:{control:`text`,description:`Size of the spinner (e.g., "1em", "24px", 32)`},className:{control:`text`,description:`Additional CSS classes`}}},l={args:{size:`2em`}},u={render:()=>(0,s.jsxs)(`div`,{style:{color:`var(--accent)`,display:`flex`,alignItems:`center`,gap:`0.5rem`,fontSize:`1.25rem`},children:[(0,s.jsx)(a,{}),(0,s.jsx)(`span`,{children:`Processing...`})]})},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    size: "2em"
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    color: "var(--accent)",
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    fontSize: "1.25rem"
  }}>
      <LoadingSpinner />
      <span>Processing...</span>
    </div>
}`,...u.parameters?.docs?.source}}},d=[`Default`,`InsideText`]}))();export{l as Default,u as InsideText,d as __namedExportsOrder,c as default};