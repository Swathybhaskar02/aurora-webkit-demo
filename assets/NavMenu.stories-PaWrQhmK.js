import{c as e,i as t}from"./preload-helper-usAeo7Bx.js";import{M as n,n as r,r as i,t as a}from"./iframe-CelFTE_S.js";import{n as o,t as s}from"./NavMenu-DWl458RZ.js";import{n as c,t as l}from"./warm-DExnIosZ.js";var u=t((()=>{})),d,f,p,m,h,g,_,v,y,b;t((()=>{d=e(n(),1),o(),r(),c(),l(),u(),f=i(),p={title:`Navigation/NavMenu`,component:s,parameters:{layout:`fullscreen`},tags:[`autodocs`],decorators:[(e,t)=>(0,f.jsx)(a,{theme:t.globals.theme||`warm`,suite:t.globals.suite||`ecom`,children:(0,f.jsx)(`div`,{style:{padding:`2rem`,minHeight:`600px`,backgroundColor:`var(--background)`},children:(0,f.jsx)(`div`,{style:{position:`relative`,width:`100%`,height:`80px`,backgroundColor:`var(--surface)`,display:`flex`,alignItems:`center`,justifyContent:`center`},children:(0,f.jsx)(e,{})})})})]},m=({children:e})=>(0,f.jsx)(`svg`,{width:`20`,height:`20`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:e}),h=()=>(0,f.jsxs)(m,{children:[(0,f.jsx)(`circle`,{cx:`12`,cy:`12`,r:`8`}),(0,f.jsx)(`path`,{d:`M12 2v4`}),(0,f.jsx)(`path`,{d:`M12 18v4`})]}),g=()=>(0,f.jsxs)(m,{children:[(0,f.jsx)(`path`,{d:`M12 2v20`}),(0,f.jsx)(`circle`,{cx:`12`,cy:`18`,r:`4`})]}),_={tabGroups:[{label:`Style`,cards:[{title:`Temple Jewellery`,subtitle:`Divine traditional craftsmanship`,image:`https://images.unsplash.com/photo-1599643478524-41bec2967675?w=100&h=100&fit=crop`,link:`#temple`},{title:`Turkish Jewellery`,subtitle:`Intricate modern fusion`,image:`https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?w=100&h=100&fit=crop`,link:`#turkish`},{title:`Bridal Jewellery`,subtitle:`Complete authentic wedding sets`,image:`https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=100&h=100&fit=crop`,link:`#bridal`}]},{label:`Category`,cards:[{title:`Bangles`,subtitle:`22KT Gold Bangles`,link:`#bangles`},{title:`Necklaces`,subtitle:`22KT Gold Necklaces`,link:`#necklaces`}]}],gridItems:[{title:`Kerala Designs`,icon:(0,f.jsx)(h,{}),link:`#kerala`},{title:`Antique Jewellery`,icon:(0,f.jsx)(g,{}),link:`#antique`},{title:`Rajkot Designs`,icon:(0,f.jsx)(h,{}),link:`#rajkot`},{title:`Calcutta Designs`,icon:(0,f.jsx)(g,{}),link:`#calcutta`}],cta:{title:`Book a Virtual Bridal Appointment`,buttonText:`Book Now`,link:`#book`}},v={render:e=>(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(`span`,{style:{cursor:`pointer`,padding:`1rem`,fontWeight:`bold`},children:`Hover Me (Static Open State)`}),(0,f.jsx)(s,{...e})]}),args:{isOpen:!0,config:_}},y={render:e=>{let[t,n]=(0,d.useState)(!1);return(0,f.jsxs)(`div`,{onMouseEnter:()=>n(!0),onMouseLeave:()=>n(!1),children:[(0,f.jsx)(`span`,{style:{cursor:`pointer`,padding:`1rem`,fontWeight:`bold`},children:`Hover Me (Interactive)`}),(0,f.jsx)(s,{...e,isOpen:t})]})},args:{isOpen:!1,config:_}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: args => <>
      <span style={{
      cursor: "pointer",
      padding: "1rem",
      fontWeight: "bold"
    }}>
        Hover Me (Static Open State)
      </span>
      <NavMenu {...args} />
    </>,
  args: {
    isOpen: true,
    config: complexConfig
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [isOpen, setIsOpen] = useState(false);
    return <div onMouseEnter={() => setIsOpen(true)} onMouseLeave={() => setIsOpen(false)}>
        <span style={{
        cursor: "pointer",
        padding: "1rem",
        fontWeight: "bold"
      }}>
          Hover Me (Interactive)
        </span>
        <NavMenu {...args} isOpen={isOpen} />
      </div>;
  },
  args: {
    isOpen: false,
    config: complexConfig
  }
}`,...y.parameters?.docs?.source}}},b=[`TrichyGold22KTExample`,`InteractiveHover`]}))();export{y as InteractiveHover,v as TrichyGold22KTExample,b as __namedExportsOrder,p as default};