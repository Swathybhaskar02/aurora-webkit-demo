import{i as e}from"./preload-helper-usAeo7Bx.js";import{M as t,r as n}from"./iframe-9wNQO2FW.js";import{ct as r,t as i}from"./lucide-react-0h-C1qfq.js";import{n as a,t as o}from"./Button-DmtgnMWG.js";import{a as s,c,d as l,f as u,i as d,l as f,n as p,o as m,r as h,s as g,t as _,u as v}from"./stunning_earrings-C3I2nCfy.js";var y,b,x,S,C,w,T,E,D,O,k;e((()=>{i(),t(),u(),v(),c(),m(),a(),d(),_(),y=n(),b=({size:e=`sm`})=>(0,y.jsx)(o,{as:`span`,variant:`gold`,shape:`pill`,size:e,icon:(0,y.jsx)(r,{size:e===`xs`?12:14}),iconPosition:`right`,children:`Shop Now`}),x=({width:e=360,height:t=420,children:n})=>(0,y.jsx)(`div`,{style:{width:e,height:t,display:`grid`},children:n}),S={title:`components/common/ImageTile`,component:h,argTypes:{overlay:{control:`select`,options:[`side`,`bottom`,`corner`,`corner-bottom`,`none`]},align:{control:`inline-radio`,options:[`center`,`bottom`,`between`]},layout:{control:`inline-radio`,options:[`overlay`,`caption`]},titleSize:{control:`inline-radio`,options:[`lg`,`sm`]},radius:{control:`inline-radio`,options:[`default`,`sm`]},action:{control:!1}},args:{image:s,imageAlt:`Gold necklace and earrings on cream silk`,title:`Women`,titleSize:`sm`,overlay:`bottom`,align:`bottom`,layout:`overlay`,radius:`default`,action:(0,y.jsx)(b,{})},render:e=>(0,y.jsx)(x,{children:(0,y.jsx)(h,{...e})})},C={},w={args:{image:f,imageAlt:`Four diamond-set rose gold bangles`,title:`Exquisite Bangles`,titleSize:`lg`,overlay:`side`,align:`center`},render:e=>(0,y.jsx)(x,{width:640,height:260,children:(0,y.jsx)(h,{...e})})},T={args:{image:l,imageAlt:`Antique gold necklace with rubies and pearls`,title:`Heritage Collection`,description:`Trusted for Generations`,overlay:`corner`,align:`between`,action:(0,y.jsx)(b,{size:`xs`})}},E={args:{image:p,imageAlt:`Diamond drop earrings`,title:`Elegant Earrings`,layout:`caption`},render:e=>(0,y.jsx)(x,{width:420,height:320,children:(0,y.jsx)(h,{...e})})},D={args:{image:g,imageAlt:`Heart pendant in a gift box`,title:`Anniversary Gold`,description:`Celebrate the milestones.`,overlay:`side`,radius:`sm`,action:void 0},render:e=>(0,y.jsx)(x,{width:300,height:380,children:(0,y.jsx)(h,{...e})})},O={render:()=>(0,y.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fill, minmax(240px, 1fr))`,gap:`0.75rem`},children:[`side`,`bottom`,`corner`,`corner-bottom`,`none`].map(e=>(0,y.jsx)(`div`,{style:{height:300,display:`grid`},children:(0,y.jsx)(h,{image:s,imageAlt:`Gold necklace and earrings on cream silk`,title:`overlay="${e}"`,titleSize:`sm`,overlay:e,align:e===`corner`?`between`:`bottom`,action:(0,y.jsx)(b,{})})},e))})},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    image: banglesImg,
    imageAlt: "Four diamond-set rose gold bangles",
    title: "Exquisite Bangles",
    titleSize: "lg",
    overlay: "side",
    align: "center"
  },
  render: args => <Frame width={640} height={260}>
      <ImageTile {...args} />
    </Frame>
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    image: heritageImg,
    imageAlt: "Antique gold necklace with rubies and pearls",
    title: "Heritage Collection",
    description: "Trusted for Generations",
    overlay: "corner",
    align: "between",
    action: <ShopNow size="xs" />
  }
}`,...T.parameters?.docs?.source},description:{story:`Dark photo: only the corner behind the title is shaded; small gold pill bottom-left.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    image: earringsImg,
    imageAlt: "Diamond drop earrings",
    title: "Elegant Earrings",
    layout: "caption"
  },
  render: args => <Frame width={420} height={320}>
      <ImageTile {...args} />
    </Frame>
}`,...E.parameters?.docs?.source},description:{story:`Copy in a strip below the photo, off the product.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    image: giftImg,
    imageAlt: "Heart pendant in a gift box",
    title: "Anniversary Gold",
    description: "Celebrate the milestones.",
    overlay: "side",
    radius: "sm",
    action: undefined
  },
  render: args => <Frame width={300} height={380}>
      <ImageTile {...args} />
    </Frame>
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
    gap: "0.75rem"
  }}>
      {(["side", "bottom", "corner", "corner-bottom", "none"] as const).map(overlay => <div key={overlay} style={{
      height: 300,
      display: "grid"
    }}>
          <ImageTile image={personaImg} imageAlt="Gold necklace and earrings on cream silk" title={\`overlay="\${overlay}"\`} titleSize="sm" overlay={overlay} align={overlay === "corner" ? "between" : "bottom"} action={<ShopNow />} />
        </div>)}
    </div>
}`,...O.parameters?.docs?.source}}},k=[`Default`,`SideOverlay`,`CornerOverlay`,`Caption`,`WithoutAction`,`OverlayGallery`]}))();export{E as Caption,T as CornerOverlay,C as Default,O as OverlayGallery,w as SideOverlay,D as WithoutAction,k as __namedExportsOrder,S as default};