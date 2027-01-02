import{i as e}from"./preload-helper-usAeo7Bx.js";import{M as t,n,r,t as i}from"./iframe-DuZ_apXr.js";import{n as a,t as o}from"./CardGallery-CtAGx82y.js";import{n as s,t as c}from"./CollectionCard-CNiiJgGt.js";import{i as l,n as u,r as d,t as f}from"./earrings-BuvQNoAV.js";import{n as p,t as m}from"./ring-iq5eZBJn.js";var h,g,_,v,y,b,x,S;e((()=>{t(),a(),s(),n(),l(),u(),m(),h=r(),g={title:`components/common/CollectionCard`,component:c,argTypes:{title:{control:`text`},imageUrl:{control:`text`},imageAlt:{control:`text`},href:{control:`text`},frameVariant:{control:`select`,options:[`dome`,`circle`,`square`,`raw`]}},args:{title:`Featured Rings`,imageUrl:p,imageAlt:`Luxury Gold Diamond Ring`,href:`#`,frameVariant:`raw`}},_={args:{title:`Featured Rings`}},v={args:{title:`Featured Earrings`,imageUrl:f,frameVariant:`dome`}},y={args:{title:`Featured Bangles`,imageUrl:d,frameVariant:`circle`}},b={parameters:{viewport:{defaultViewport:`mobile1`},docs:{description:{story:`On mobile viewports (< 768px), CollectionCards switch to a vertical layout with title on top and image below. Dome frames render with contained images.`}}},render:()=>(0,h.jsx)(i,{suite:`ecom`,theme:`warm`,children:(0,h.jsx)(`div`,{style:{padding:`1rem`,maxWidth:`400px`},children:(0,h.jsxs)(o,{layout:`grid`,columns:{sm:2,md:2},gap:`xs`,children:[(0,h.jsx)(c,{title:`Temple Jewellery`,imageUrl:p,frameVariant:`dome`,href:`#`}),(0,h.jsx)(c,{title:`Turkish Jewellery`,imageUrl:f,frameVariant:`dome`,href:`#`}),(0,h.jsx)(c,{title:`Bridal Collection`,imageUrl:d,frameVariant:`dome`,href:`#`}),(0,h.jsx)(c,{title:`Kerala Designs`,imageUrl:p,frameVariant:`dome`,href:`#`})]})})})},x={render:()=>{let e=[{title:`Featured Rings`,imageUrl:p,frameVariant:`raw`},{title:`Featured Earrings`,imageUrl:f,frameVariant:`raw`},{title:`Featured Bangles`,imageUrl:d,frameVariant:`raw`}];return(0,h.jsxs)(`div`,{className:`space-y-12 p-6 max-w-7xl mx-auto`,style:{fontFamily:`Outfit, sans-serif`},children:[(0,h.jsxs)(`div`,{style:{textAlign:`center`,marginBottom:`2.5rem`},children:[(0,h.jsx)(`h2`,{style:{fontSize:`1.875rem`,fontWeight:800,color:`#0f172a`},children:`Collection Card Showcase`}),(0,h.jsx)(`p`,{style:{marginTop:`0.5rem`,fontSize:`0.875rem`,color:`var(--foreground-secondary)`},children:`Luxury collection grid items adapting dynamically to themes and suites.`})]}),(0,h.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`3rem`},children:[{suite:`ecom`,theme:`warm`,name:`Warm Theme (E-Commerce)`},{suite:`ecom`,theme:`onyx`,name:`Onyx Theme (E-Commerce)`},{suite:`portfolio`,theme:`ivory`,name:`Ivory Theme (Portfolio)`},{suite:`portfolio`,theme:`frosty`,name:`Frosty Theme (Portfolio)`}].map(({suite:t,theme:n,name:r})=>(0,h.jsxs)(`div`,{style:{border:`1px solid #e2e8f0`,borderRadius:`1rem`,overflow:`hidden`},children:[(0,h.jsxs)(`div`,{style:{padding:`1rem 1.5rem`,background:`#f8fafc`,borderBottom:`1px solid #e2e8f0`},children:[(0,h.jsxs)(`span`,{style:{fontSize:`0.75rem`,fontWeight:`bold`,textTransform:`uppercase`,color:`#475569`},children:[t.toUpperCase(),` Suite`]}),(0,h.jsx)(`h3`,{style:{fontSize:`1.125rem`,fontWeight:`bold`,color:`#0f172a`,marginTop:`0.25rem`},children:r})]}),(0,h.jsx)(i,{suite:t,theme:n,children:(0,h.jsx)(`div`,{style:{padding:`3rem 2rem`,minHeight:`auto`},children:(0,h.jsx)(o,{layout:`asymmetric`,title:`Curated Collections`,subtitle:`Explore our signature collections arranged in a sophisticated staggered layout.`,children:e.map((e,t)=>(0,h.jsx)(c,{title:e.title,imageUrl:e.imageUrl,frameVariant:e.frameVariant,href:`#`},t))})})})]},`${t}-${n}`))})]})}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Featured Rings"
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Featured Earrings",
    imageUrl: collectionEarringsImg,
    frameVariant: "dome"
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Featured Bangles",
    imageUrl: collectionBanglesImg,
    frameVariant: "circle"
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  parameters: {
    viewport: {
      defaultViewport: "mobile1"
    },
    docs: {
      description: {
        story: "On mobile viewports (< 768px), CollectionCards switch to a vertical layout with title on top and image below. Dome frames render with contained images."
      }
    }
  },
  render: () => <WebkitThemeProvider suite="ecom" theme="warm">
      <div style={{
      padding: "1rem",
      maxWidth: "400px"
    }}>
        <CardGallery layout="grid" columns={{
        sm: 2,
        md: 2
      }} gap="xs">
          <CollectionCard title="Temple Jewellery" imageUrl={collectionRingsImg} frameVariant="dome" href="#" />
          <CollectionCard title="Turkish Jewellery" imageUrl={collectionEarringsImg} frameVariant="dome" href="#" />
          <CollectionCard title="Bridal Collection" imageUrl={collectionBanglesImg} frameVariant="dome" href="#" />
          <CollectionCard title="Kerala Designs" imageUrl={collectionRingsImg} frameVariant="dome" href="#" />
        </CardGallery>
      </div>
    </WebkitThemeProvider>
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => {
    const collections = [{
      title: "Featured Rings",
      imageUrl: collectionRingsImg,
      frameVariant: "raw" as const
    }, {
      title: "Featured Earrings",
      imageUrl: collectionEarringsImg,
      frameVariant: "raw" as const
    }, {
      title: "Featured Bangles",
      imageUrl: collectionBanglesImg,
      frameVariant: "raw" as const
    }];
    const suitesAndThemes = [{
      suite: "ecom" as const,
      theme: "warm" as const,
      name: "Warm Theme (E-Commerce)"
    }, {
      suite: "ecom" as const,
      theme: "onyx" as const,
      name: "Onyx Theme (E-Commerce)"
    }, {
      suite: "portfolio" as const,
      theme: "ivory" as const,
      name: "Ivory Theme (Portfolio)"
    }, {
      suite: "portfolio" as const,
      theme: "frosty" as const,
      name: "Frosty Theme (Portfolio)"
    }];
    return <div className="space-y-12 p-6 max-w-7xl mx-auto" style={{
      fontFamily: "Outfit, sans-serif"
    }}>
        <div style={{
        textAlign: "center",
        marginBottom: "2.5rem"
      }}>
          <h2 style={{
          fontSize: "1.875rem",
          fontWeight: 800,
          color: "#0f172a"
        }}>
            Collection Card Showcase
          </h2>
          <p style={{
          marginTop: "0.5rem",
          fontSize: "0.875rem",
          color: "var(--foreground-secondary)"
        }}>
            Luxury collection grid items adapting dynamically to themes and suites.
          </p>
        </div>

        <div style={{
        display: "flex",
        flexDirection: "column",
        gap: "3rem"
      }}>
          {suitesAndThemes.map(({
          suite,
          theme,
          name
        }) => <div key={\`\${suite}-\${theme}\`} style={{
          border: "1px solid #e2e8f0",
          borderRadius: "1rem",
          overflow: "hidden"
        }}>
              <div style={{
            padding: "1rem 1.5rem",
            background: "#f8fafc",
            borderBottom: "1px solid #e2e8f0"
          }}>
                <span style={{
              fontSize: "0.75rem",
              fontWeight: "bold",
              textTransform: "uppercase",
              color: "#475569"
            }}>
                  {suite.toUpperCase()} Suite
                </span>
                <h3 style={{
              fontSize: "1.125rem",
              fontWeight: "bold",
              color: "#0f172a",
              marginTop: "0.25rem"
            }}>
                  {name}
                </h3>
              </div>
              <WebkitThemeProvider suite={suite} theme={theme}>
                <div style={{
              padding: "3rem 2rem",
              minHeight: "auto"
            }}>
                  <CardGallery layout="asymmetric" title="Curated Collections" subtitle="Explore our signature collections arranged in a sophisticated staggered layout.">
                    {collections.map((col, idx) => <CollectionCard key={idx} title={col.title} imageUrl={col.imageUrl} frameVariant={col.frameVariant} href="#" />)}
                  </CardGallery>
                </div>
              </WebkitThemeProvider>
            </div>)}
        </div>
      </div>;
  }
}`,...x.parameters?.docs?.source}}},S=[`Default`,`DomeFrame`,`CircleFrame`,`MobileVerticalLayout`,`Gallery`]}))();export{y as CircleFrame,_ as Default,v as DomeFrame,x as Gallery,b as MobileVerticalLayout,S as __namedExportsOrder,g as default};