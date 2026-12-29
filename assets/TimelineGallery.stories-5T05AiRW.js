import{i as e}from"./preload-helper-usAeo7Bx.js";import{r as t}from"./iframe-CO63WRN_.js";import{n,t as r}from"./Button-CCjNgeLa.js";import{n as i,t as a}from"./CenterBannerGallery-B_2eqBbz.js";import{n as o,t as s}from"./TimelineGallery-DTV0l_ym.js";var c,l,u,d,f,p,m;e((()=>{n(),i(),o(),c=t(),l={title:`Organisms/TimelineGallery`,component:s,parameters:{layout:`fullscreen`},tags:[`autodocs`]},u={title:`The Solstice Line`,description:`Bathing in eternal light. Discover the new summer assortment.`,imageUrl:`https://images.unsplash.com/photo-1599643478524-fb66f4568e0b?q=80&w=600&auto=format&fit=crop`,href:`#`,actionButton:(0,c.jsx)(r,{variant:`primary`,children:`Explore`})},d=[{id:1,title:`Sunflare Ring`,subtitle:`18KT Gold`,price:`$1,200`,imageUrl:`https://images.unsplash.com/photo-1605100804763-247f67b2548e?q=80&w=400&auto=format&fit=crop`},{id:2,title:`Eclipse Pendant`,subtitle:`Diamond`,price:`$950`,imageUrl:`https://images.unsplash.com/photo-1599643477877-530e55139045?q=80&w=400&auto=format&fit=crop`},{id:3,title:`Dawn Earrings`,subtitle:`22KT Gold`,price:`$1,100`,imageUrl:`https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=400&auto=format&fit=crop`},{id:4,title:`Dusk Bracelet`,subtitle:`Silver`,price:`$1,450`,imageUrl:`https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=400&auto=format&fit=crop`},{id:5,title:`Twilight Necklace`,subtitle:`Rose Gold`,price:`$1,850`,imageUrl:`https://images.unsplash.com/photo-1599643478524-fb66f4568e0b?q=80&w=400&auto=format&fit=crop`},{id:6,title:`Zenith Brooch`,subtitle:`Sapphire`,price:`$2,200`,imageUrl:`https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=400&auto=format&fit=crop`},{id:7,title:`Nova Anklet`,subtitle:`Platinum`,price:`$750`,imageUrl:`https://images.unsplash.com/photo-1515562141207-7a8ea4114e17?q=80&w=400&auto=format&fit=crop`}],f=[{id:`solstice`,label:`Solstice`,content:(0,c.jsx)(`div`,{style:{maxWidth:`1200px`,margin:`0 auto`,width:`100%`},children:(0,c.jsx)(a,{title:`Summer Solstice`,subtitle:`Warm 18KT Gold`,collection:u,products:d})})},{id:`midnight`,label:`Midnight`,content:(0,c.jsx)(`div`,{style:{maxWidth:`1200px`,margin:`0 auto`,width:`100%`},children:(0,c.jsx)(a,{title:`Midnight Elegance`,subtitle:`Brilliant Diamonds`,collection:{title:`Midnight Collection`,description:`Elegance that shines in the dark. Premium cut diamonds.`,imageUrl:`https://images.unsplash.com/photo-1515562141207-7a8ea4114e17?q=80&w=600&auto=format&fit=crop`,href:`#`,actionButton:(0,c.jsx)(r,{variant:`primary`,children:`Shop Now`})},products:d.map(e=>({...e,id:e.id+10,title:`${e.title} (Dark)`}))})})},{id:`heritage`,label:`Heritage`,content:(0,c.jsxs)(`div`,{style:{maxWidth:`1200px`,margin:`0 auto`,width:`100%`,textAlign:`center`},children:[(0,c.jsx)(`h2`,{style:{fontSize:`3rem`,marginBottom:`1rem`},children:`Heritage Collection`}),(0,c.jsx)(`p`,{style:{color:`var(--foreground-muted)`},children:`Classic designs passed down through generations.`}),(0,c.jsx)(`div`,{style:{marginTop:`4rem`},children:(0,c.jsx)(r,{variant:`secondary`,children:`View All History`})})]})}],p={args:{nodes:f},render:e=>(0,c.jsx)(c.Fragment,{children:(0,c.jsxs)(`div`,{style:{minHeight:`100vh`,background:`var(--background)`,color:`var(--foreground)`},children:[(0,c.jsxs)(`div`,{style:{height:`100vh`,display:`flex`,flexDirection:`column`,justifyContent:`center`,padding:`4rem 2rem`,textAlign:`center`},children:[(0,c.jsx)(`h1`,{style:{fontSize:`2rem`,marginBottom:`1rem`},children:`Scroll Down`}),(0,c.jsx)(`p`,{style:{color:`var(--foreground-muted)`},children:`The timeline gallery maps vertical scroll to horizontal panning. It uses natural scrolling without forced snap points for maximum fluidity.`})]}),(0,c.jsx)(s,{...e}),(0,c.jsx)(`div`,{style:{height:`100vh`,display:`flex`,flexDirection:`column`,justifyContent:`center`,padding:`10rem 2rem`,textAlign:`center`},children:(0,c.jsx)(`h1`,{style:{fontSize:`2rem`},children:`End of Gallery`})})]})})},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    nodes: mockNodes
  },
  render: args => <>
      <div style={{
      minHeight: "100vh",
      background: "var(--background)",
      color: "var(--foreground)"
    }}>
        <div style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "4rem 2rem",
        textAlign: "center"
      }}>
          <h1 style={{
          fontSize: "2rem",
          marginBottom: "1rem"
        }}>Scroll Down</h1>
          <p style={{
          color: "var(--foreground-muted)"
        }}>
            The timeline gallery maps vertical scroll to horizontal panning. It uses natural scrolling without forced snap points for maximum fluidity.
          </p>
        </div>
        <TimelineGallery {...args} />
        <div style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "10rem 2rem",
        textAlign: "center"
      }}>
          <h1 style={{
          fontSize: "2rem"
        }}>End of Gallery</h1>
        </div>
      </div>
    </>
}`,...p.parameters?.docs?.source}}},m=[`DefaultWithCenterBanner`]}))();export{p as DefaultWithCenterBanner,m as __namedExportsOrder,l as default};