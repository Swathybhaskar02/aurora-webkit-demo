import{i as e}from"./preload-helper-usAeo7Bx.js";import{M as t,r as n}from"./iframe-DuZ_apXr.js";import{ct as r,t as i}from"./lucide-react-BQ6UZEZC.js";import{n as a,t as o}from"./Button-yR-0yF0_.js";import{a as s,c,d as l,f as u,i as d,l as f,n as p,o as m,r as h,s as g,t as _,u as v}from"./stunning_earrings-CaGIvKg2.js";var y,b=e((()=>{y=``+new URL(`mobile-DBpcCvAY.webp`,import.meta.url).href})),x,S,C,w,T,E,D,O,k,A,j,M;e((()=>{i(),t(),u(),b(),v(),c(),m(),a(),d(),_(),x=n(),S=({size:e=`sm`})=>(0,x.jsx)(o,{as:`span`,variant:`gold`,shape:`pill`,size:e,icon:(0,x.jsx)(r,{size:e===`xs`?12:14}),iconPosition:`right`,children:`Shop Now`}),C=({width:e=360,height:t=420,children:n})=>(0,x.jsx)(`div`,{style:{width:e,height:t,display:`grid`},children:n}),w={title:`components/common/ImageTile`,component:h,argTypes:{overlay:{control:`select`,options:[`side`,`bottom`,`corner`,`corner-bottom`,`none`]},align:{control:`inline-radio`,options:[`center`,`bottom`,`between`]},layout:{control:`inline-radio`,options:[`overlay`,`caption`]},titleSize:{control:`inline-radio`,options:[`lg`,`sm`]},radius:{control:`inline-radio`,options:[`default`,`sm`]},action:{control:!1}},args:{image:s,imageAlt:`Gold necklace and earrings on cream silk`,title:`Women`,titleSize:`sm`,overlay:`bottom`,align:`bottom`,layout:`overlay`,radius:`default`,action:(0,x.jsx)(S,{})},render:e=>(0,x.jsx)(C,{children:(0,x.jsx)(h,{...e})})},T={},E={args:{image:f,imageAlt:`Four diamond-set rose gold bangles`,title:`Exquisite Bangles`,titleSize:`lg`,overlay:`side`,align:`center`},render:e=>(0,x.jsx)(C,{width:640,height:260,children:(0,x.jsx)(h,{...e})})},D={args:{image:l,imageAlt:`Antique gold necklace with rubies and pearls`,title:`Heritage Collection`,description:`Trusted for Generations`,overlay:`corner`,align:`between`,action:(0,x.jsx)(S,{size:`xs`})}},O={args:{image:p,imageAlt:`Diamond drop earrings`,title:`Elegant Earrings`,layout:`caption`},render:e=>(0,x.jsx)(C,{width:420,height:320,children:(0,x.jsx)(h,{...e})})},k={args:{image:l,imageMobile:y,imageAlt:`Heritage temple necklace set`,title:`Heritage Collection`,titleSize:`sm`,overlay:`corner`,align:`between`},render:e=>(0,x.jsx)(C,{width:360,height:280,children:(0,x.jsx)(h,{...e})})},A={args:{image:g,imageAlt:`Heart pendant in a gift box`,title:`Anniversary Gold`,description:`Celebrate the milestones.`,overlay:`side`,radius:`sm`,action:void 0},render:e=>(0,x.jsx)(C,{width:300,height:380,children:(0,x.jsx)(h,{...e})})},j={render:()=>(0,x.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fill, minmax(240px, 1fr))`,gap:`0.75rem`},children:[`side`,`bottom`,`corner`,`corner-bottom`,`none`].map(e=>(0,x.jsx)(`div`,{style:{height:300,display:`grid`},children:(0,x.jsx)(h,{image:s,imageAlt:`Gold necklace and earrings on cream silk`,title:`overlay="${e}"`,titleSize:`sm`,overlay:e,align:e===`corner`?`between`:`bottom`,action:(0,x.jsx)(S,{})})},e))})},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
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
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    image: heritageImg,
    imageAlt: "Antique gold necklace with rubies and pearls",
    title: "Heritage Collection",
    description: "Trusted for Generations",
    overlay: "corner",
    align: "between",
    action: <ShopNow size="xs" />
  }
}`,...D.parameters?.docs?.source},description:{story:`Dark photo: only the corner behind the title is shaded; small gold pill bottom-left.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    image: earringsImg,
    imageAlt: "Diamond drop earrings",
    title: "Elegant Earrings",
    layout: "caption"
  },
  render: args => <Frame width={420} height={320}>
      <ImageTile {...args} />
    </Frame>
}`,...O.parameters?.docs?.source},description:{story:`Copy in a strip below the photo, off the product.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    image: heritageImg,
    imageMobile: heritageMobileImg,
    imageAlt: "Heritage temple necklace set",
    title: "Heritage Collection",
    titleSize: "sm",
    overlay: "corner",
    align: "between"
  },
  render: args => <Frame width={360} height={280}>
      <ImageTile {...args} />
    </Frame>
}`,...k.parameters?.docs?.source},description:{story:"Phones (≤480px) download `imageMobile`, cut to the phone tile ratio; larger screens get `image`.",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
}`,...j.parameters?.docs?.source}}},M=[`Default`,`SideOverlay`,`CornerOverlay`,`Caption`,`ArtDirected`,`WithoutAction`,`OverlayGallery`]}))();export{k as ArtDirected,O as Caption,D as CornerOverlay,T as Default,j as OverlayGallery,E as SideOverlay,A as WithoutAction,M as __namedExportsOrder,w as default};