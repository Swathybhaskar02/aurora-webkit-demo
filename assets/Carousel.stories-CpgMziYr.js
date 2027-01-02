import{i as e}from"./preload-helper-usAeo7Bx.js";import{r as t}from"./iframe-CelFTE_S.js";import{n,t as r}from"./Skeleton-CMxxpruk.js";import{n as i,r as a,t as o}from"./Carousel-Dw3Nn1FA.js";var s,c,l,u,d;e((()=>{a(),n(),s=t(),c={title:`Molecules/Carousel`,component:o,parameters:{layout:`padded`},tags:[`autodocs`]},l={args:{images:[{src:`https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=1200&auto=format&fit=crop`,alt:`Hero 1`},{src:`https://images.unsplash.com/photo-1599643478524-fb66f4568e0b?q=80&w=1200&auto=format&fit=crop`,alt:`Hero 2`},{src:`https://images.unsplash.com/photo-1605100804763-247f67b2548e?q=80&w=1200&auto=format&fit=crop`,alt:`Hero 3`}],autoPlayInterval:3e3},render:e=>(0,s.jsx)(`div`,{style:{width:`100%`,height:`400px`,borderRadius:`1rem`,overflow:`hidden`},children:(0,s.jsx)(o,{...e})})},u={args:{images:[]},render:()=>(0,s.jsx)(`div`,{style:{maxWidth:`1000px`,margin:`0 auto`,padding:`2rem 0`},children:(0,s.jsx)(i,{children:Array.from({length:8}).map((e,t)=>(0,s.jsxs)(`div`,{style:{border:`1px solid var(--border)`,borderRadius:`1rem`,padding:`1rem`,height:`300px`,display:`flex`,flexDirection:`column`,gap:`1rem`},children:[(0,s.jsx)(r,{height:`70%`}),(0,s.jsx)(r,{height:`20px`,width:`80%`}),(0,s.jsx)(r,{height:`16px`,width:`40%`})]},t))})})},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    images: [{
      src: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=1200&auto=format&fit=crop",
      alt: "Hero 1"
    }, {
      src: "https://images.unsplash.com/photo-1599643478524-fb66f4568e0b?q=80&w=1200&auto=format&fit=crop",
      alt: "Hero 2"
    }, {
      src: "https://images.unsplash.com/photo-1605100804763-247f67b2548e?q=80&w=1200&auto=format&fit=crop",
      alt: "Hero 3"
    }],
    autoPlayInterval: 3000
  },
  render: args => <div style={{
    width: "100%",
    height: "400px",
    borderRadius: "1rem",
    overflow: "hidden"
  }}>
      <ImageCarousel {...args} />
    </div>
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    images: []
  },
  render: () => <div style={{
    maxWidth: "1000px",
    margin: "0 auto",
    padding: "2rem 0"
  }}>
      <ProductCarousel>
        {Array.from({
        length: 8
      }).map((_, i) => <div key={i} style={{
        border: "1px solid var(--border)",
        borderRadius: "1rem",
        padding: "1rem",
        height: "300px",
        display: "flex",
        flexDirection: "column",
        gap: "1rem"
      }}>
            <Skeleton height="70%" />
            <Skeleton height="20px" width="80%" />
            <Skeleton height="16px" width="40%" />
          </div>)}
      </ProductCarousel>
    </div>
}`,...u.parameters?.docs?.source}}},d=[`ImageCarouselHero`,`ProductSnapCarousel`]}))();export{l as ImageCarouselHero,u as ProductSnapCarousel,d as __namedExportsOrder,c as default};