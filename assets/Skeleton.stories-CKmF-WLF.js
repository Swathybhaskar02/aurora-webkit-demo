import{i as e}from"./preload-helper-usAeo7Bx.js";import{r as t}from"./iframe-Clwq_T38.js";import{n,t as r}from"./Skeleton-CutX1o-n.js";var i,a,o,s,c,l;e((()=>{n(),i=t(),a={title:`Atoms/Skeleton`,component:r,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{width:{control:`text`},height:{control:`text`},variant:{control:`radio`,options:[`rect`,`circle`]}}},o={args:{width:`300px`,height:`200px`}},s={args:{width:`64px`,height:`64px`,variant:`circle`}},c={render:()=>(0,i.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`1rem`,width:`300px`,padding:`1rem`,border:`1px solid var(--border)`,borderRadius:`1rem`},children:[(0,i.jsx)(r,{height:`200px`,style:{borderRadius:`0.5rem`}}),(0,i.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`1rem`},children:[(0,i.jsx)(r,{variant:`circle`,width:`48px`,height:`48px`}),(0,i.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`0.5rem`,flex:1},children:[(0,i.jsx)(r,{height:`16px`,width:`80%`}),(0,i.jsx)(r,{height:`14px`,width:`40%`})]})]})]})},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    width: "300px",
    height: "200px"
  }
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    width: "64px",
    height: "64px",
    variant: "circle"
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
    width: "300px",
    padding: "1rem",
    border: "1px solid var(--border)",
    borderRadius: "1rem"
  }}>
      <Skeleton height="200px" style={{
      borderRadius: "0.5rem"
    }} />
      <div style={{
      display: "flex",
      alignItems: "center",
      gap: "1rem"
    }}>
        <Skeleton variant="circle" width="48px" height="48px" />
        <div style={{
        display: "flex",
        flexDirection: "column",
        gap: "0.5rem",
        flex: 1
      }}>
          <Skeleton height="16px" width="80%" />
          <Skeleton height="14px" width="40%" />
        </div>
      </div>
    </div>
}`,...c.parameters?.docs?.source}}},l=[`Default`,`Circle`,`CompositeCard`]}))();export{s as Circle,c as CompositeCard,o as Default,l as __namedExportsOrder,a as default};