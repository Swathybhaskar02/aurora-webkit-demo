import{i as e}from"./preload-helper-usAeo7Bx.js";import{r as t}from"./iframe-Dhl9d_BO.js";import{n,t as r}from"./Image-DP1F7Cfy.js";var i,a,o,s,c,l;e((()=>{n(),i=t(),a={title:`Atoms/Image`,component:r,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{aspectRatio:{control:`radio`,options:[`auto`,`square`,`video`,`portrait`]},src:{control:`text`},alt:{control:`text`},fallbackSkeleton:{control:`boolean`}}},o={args:{src:`https://images.unsplash.com/photo-1599643478524-fb66f4568e0b?q=80&w=600&auto=format&fit=crop`,alt:`Diamond Ring`,unoptimized:!0},render:e=>(0,i.jsx)(`div`,{style:{width:`300px`,height:`400px`,borderRadius:`1rem`,overflow:`hidden`},children:(0,i.jsx)(r,{...e})})},s={args:{src:`https://images.unsplash.com/photo-1599643478524-fb66f4568e0b?q=80&w=600&auto=format&fit=crop`,alt:`Diamond Ring`,aspectRatio:`square`,unoptimized:!0},render:e=>(0,i.jsx)(`div`,{style:{width:`300px`,borderRadius:`1rem`,overflow:`hidden`},children:(0,i.jsx)(r,{...e})})},c={args:{src:`https://images.unsplash.com/invalid-image.jpg`,alt:`Broken Link`,unoptimized:!0},render:e=>(0,i.jsx)(`div`,{style:{width:`300px`,height:`300px`,borderRadius:`1rem`,overflow:`hidden`},children:(0,i.jsx)(r,{...e})})},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    src: "https://images.unsplash.com/photo-1599643478524-fb66f4568e0b?q=80&w=600&auto=format&fit=crop",
    alt: "Diamond Ring",
    unoptimized: true
  },
  render: args => <div style={{
    width: "300px",
    height: "400px",
    borderRadius: "1rem",
    overflow: "hidden"
  }}>
      <Image {...args} />
    </div>
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    src: "https://images.unsplash.com/photo-1599643478524-fb66f4568e0b?q=80&w=600&auto=format&fit=crop",
    alt: "Diamond Ring",
    aspectRatio: "square",
    unoptimized: true
  },
  render: args => <div style={{
    width: "300px",
    borderRadius: "1rem",
    overflow: "hidden"
  }}>
      <Image {...args} />
    </div>
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    src: "https://images.unsplash.com/invalid-image.jpg",
    alt: "Broken Link",
    unoptimized: true
  },
  render: args => <div style={{
    width: "300px",
    height: "300px",
    borderRadius: "1rem",
    overflow: "hidden"
  }}>
      <Image {...args} />
    </div>
}`,...c.parameters?.docs?.source}}},l=[`Default`,`SquareAspect`,`BrokenLinkError`]}))();export{c as BrokenLinkError,o as Default,s as SquareAspect,l as __namedExportsOrder,a as default};