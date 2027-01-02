import{i as e}from"./preload-helper-usAeo7Bx.js";import{M as t,n,r,t as i}from"./iframe-aAMyWDdB.js";import{O as a,t as o}from"./lucide-react-B6UpveLh.js";import{n as s,t as c}from"./Button-Cx-ckZNO.js";import{n as l,t as u}from"./CardGallery-B8ssHewv.js";import{n as d,t as f}from"./ProductCard-B-jP3Au6.js";import{a as p,i as m,n as h,o as g,r as _,t as v}from"./the_empress_ring-B8ORwQyP.js";var y,b,x,S,C,w,T,E,D;e((()=>{o(),t(),s(),l(),d(),n(),g(),_(),v(),y=r(),b={title:`components/common/ProductCard`,component:f,argTypes:{title:{control:`text`},subtitle:{control:`text`},price:{control:`text`},imageUrl:{control:`text`},badgeText:{control:`text`},counterText:{control:`text`}},args:{title:`The Empress Ring`,subtitle:`22k gold, diamond clusters`,price:`$4,500`,imageUrl:h,badgeText:`Price Lock Enabled`,counterText:10,href:`#`}},x=e=>(0,y.jsx)(`div`,{style:{maxWidth:`360px`,margin:`0 auto`},children:(0,y.jsx)(e,{})}),S={decorators:[x],args:{badgeText:void 0,counterText:void 0}},C={decorators:[x],args:{badgeText:`Price Lock Enabled`,counterText:10}},w={decorators:[x],args:{badgeText:`Price Lock Enabled`,counterText:9,actionOverlay:(0,y.jsx)(c,{variant:`primary`,shape:`rounded`,icon:(0,y.jsx)(a,{size:16}),children:`Add`})}},T={decorators:[e=>(0,y.jsx)(`div`,{style:{maxWidth:`420px`,margin:`0 auto`},children:(0,y.jsx)(e,{})})],args:{layout:`horizontal`,badgeText:`Price Lock Bulckaż`,counterText:void 0}},E={render:()=>{let e=[{title:`The Empress Ring`,subtitle:`22k gold, diamond clusters`,price:`$4,500`,imageUrl:h,badgeText:`Price Lock Enabled`,counterText:10},{title:`Bloom Drop Earrings`,subtitle:`22k fine gold, cluster studs`,price:`$2,800`,imageUrl:p,badgeText:void 0,counterText:10},{title:`Serenity Bangle`,subtitle:`22k detailed mesh design`,price:`$3,200`,imageUrl:m,badgeText:void 0,counterText:9}];return(0,y.jsxs)(`div`,{className:`space-y-12 p-6 max-w-7xl mx-auto`,children:[(0,y.jsxs)(`div`,{style:{textAlign:`center`,marginBottom:`2.5rem`},children:[(0,y.jsx)(`h2`,{style:{fontSize:`1.875rem`,fontWeight:800,color:`#0f172a`},children:`Product Card Showcase`}),(0,y.jsx)(`p`,{style:{marginTop:`0.5rem`,fontSize:`0.875rem`,color:`var(--foreground-secondary)`},children:`Luxury product cards adapting dynamically to themes, showing overlays on hover.`})]}),(0,y.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`3rem`},children:[{suite:`ecom`,theme:`warm`,name:`Warm Theme (E-Commerce)`},{suite:`ecom`,theme:`onyx`,name:`Onyx Theme (E-Commerce)`},{suite:`portfolio`,theme:`ivory`,name:`Ivory Theme (Portfolio)`},{suite:`portfolio`,theme:`frosty`,name:`Frosty Theme (Portfolio)`}].map(({suite:t,theme:n,name:r})=>(0,y.jsxs)(`div`,{style:{border:`1px solid #e2e8f0`,borderRadius:`1rem`,overflow:`hidden`},children:[(0,y.jsxs)(`div`,{style:{padding:`1rem 1.5rem`,background:`#f8fafc`,borderBottom:`1px solid #e2e8f0`},children:[(0,y.jsxs)(`span`,{style:{fontSize:`0.75rem`,fontWeight:`bold`,textTransform:`uppercase`,color:`#475569`},children:[t.toUpperCase(),` Suite`]}),(0,y.jsx)(`h3`,{style:{fontSize:`1.125rem`,fontWeight:`bold`,color:`#0f172a`,marginTop:`0.25rem`},children:r})]}),(0,y.jsx)(i,{suite:t,theme:n,children:(0,y.jsx)(`div`,{style:{padding:`3rem 2rem`,minHeight:`auto`},children:(0,y.jsx)(u,{layout:`grid`,columns:{sm:1,md:2,lg:3},title:`Exquisite Pieces`,subtitle:`Explore our finely crafted rings, earrings, and bangles.`,children:e.map((e,t)=>(0,y.jsx)(f,{title:e.title,subtitle:e.subtitle,price:e.price,imageUrl:e.imageUrl,badgeText:e.badgeText,counterText:e.counterText,actionOverlay:(0,y.jsx)(c,{variant:`urgency`,shape:`rounded`,icon:(0,y.jsx)(a,{size:14}),children:`Add`}),href:`#`},t))})})})]},`${t}-${n}`))})]})}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  decorators: [cardDecorator],
  args: {
    badgeText: undefined,
    counterText: undefined
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  decorators: [cardDecorator],
  args: {
    badgeText: "Price Lock Enabled",
    counterText: 10
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  decorators: [cardDecorator],
  args: {
    badgeText: "Price Lock Enabled",
    counterText: 9,
    actionOverlay: <Button variant="primary" shape="rounded" icon={<ShoppingBag size={16} />}>
        Add
      </Button>
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <div style={{
    maxWidth: "420px",
    margin: "0 auto"
  }}>
        <Story />
      </div>],
  args: {
    layout: "horizontal",
    badgeText: "Price Lock Bulckaż",
    counterText: undefined
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => {
    const products = [{
      title: "The Empress Ring",
      subtitle: "22k gold, diamond clusters",
      price: "$4,500",
      imageUrl: empressRingImg,
      badgeText: "Price Lock Enabled",
      counterText: 10
    }, {
      title: "Bloom Drop Earrings",
      subtitle: "22k fine gold, cluster studs",
      price: "$2,800",
      imageUrl: bloomDropEarringsImg,
      badgeText: undefined,
      counterText: 10
    }, {
      title: "Serenity Bangle",
      subtitle: "22k detailed mesh design",
      price: "$3,200",
      imageUrl: serenityBangleImg,
      badgeText: undefined,
      counterText: 9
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
    return <div className="space-y-12 p-6 max-w-7xl mx-auto">
        <div style={{
        textAlign: "center",
        marginBottom: "2.5rem"
      }}>
          <h2 style={{
          fontSize: "1.875rem",
          fontWeight: 800,
          color: "#0f172a"
        }}>
            Product Card Showcase
          </h2>
          <p style={{
          marginTop: "0.5rem",
          fontSize: "0.875rem",
          color: "var(--foreground-secondary)"
        }}>
            Luxury product cards adapting dynamically to themes, showing overlays on hover.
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
                  <CardGallery layout="grid" columns={{
                sm: 1,
                md: 2,
                lg: 3
              }} title="Exquisite Pieces" subtitle="Explore our finely crafted rings, earrings, and bangles.">
                    {products.map((prod, idx) => <ProductCard key={idx} title={prod.title} subtitle={prod.subtitle} price={prod.price} imageUrl={prod.imageUrl} badgeText={prod.badgeText} counterText={prod.counterText} actionOverlay={<Button variant="urgency" shape="rounded" icon={<ShoppingBag size={14} />}>
                            Add
                          </Button>} href="#" />)}
                  </CardGallery>
                </div>
              </WebkitThemeProvider>
            </div>)}
        </div>
      </div>;
  }
}`,...E.parameters?.docs?.source}}},D=[`Default`,`PriceLockLocked`,`WithActionOverlay`,`HorizontalLayout`,`Gallery`]}))();export{S as Default,E as Gallery,T as HorizontalLayout,C as PriceLockLocked,w as WithActionOverlay,D as __namedExportsOrder,b as default};