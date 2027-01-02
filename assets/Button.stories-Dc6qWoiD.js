import{i as e}from"./preload-helper-usAeo7Bx.js";import{M as t,n,r,t as i}from"./iframe-aAMyWDdB.js";import{At as a,O as o,gt as s,nt as c,t as l,v as u}from"./lucide-react-B6UpveLh.js";import{n as d,t as f}from"./Button-Cx-ckZNO.js";var p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O;e((()=>{l(),t(),d(),n(),p=r(),m={title:`components/common/button`,component:f,argTypes:{variant:{control:`select`,options:[`primary`,`urgency`,`secondary`,`gold`,`icon`,`link`]},shape:{control:`select`,options:[`rect`,`rounded`,`pill`]},size:{control:`inline-radio`,options:[`md`,`sm`,`xs`]},as:{control:`inline-radio`,options:[`button`,`span`]},loading:{control:`boolean`},fullWidth:{control:`boolean`},disabled:{control:`boolean`},iconPosition:{control:`inline-radio`,options:[`left`,`right`]}},args:{variant:`primary`,shape:`rounded`,loading:!1,fullWidth:!1,disabled:!1,children:`Button Text`}},h={args:{variant:`primary`,children:`Primary Button`}},g={args:{variant:`urgency`,children:`Buy Now (Urgency)`,icon:(0,p.jsx)(o,{size:18}),iconPosition:`left`}},_={args:{variant:`secondary`,children:`Secondary Action`,icon:(0,p.jsx)(a,{size:18}),iconPosition:`right`}},v={args:{variant:`gold`,shape:`pill`,children:`Shop Collections`,icon:(0,p.jsx)(a,{size:18}),iconPosition:`right`}},y={render:()=>(0,p.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`1rem`,alignItems:`center`},children:[`md`,`sm`,`xs`].map(e=>(0,p.jsx)(f,{variant:`gold`,shape:`pill`,size:e,icon:(0,p.jsx)(s,{size:e===`md`?18:e===`sm`?14:12}),iconPosition:`right`,children:`Shop Now (${e})`},e))})},b={render:()=>(0,p.jsxs)(`a`,{href:`#`,style:{display:`inline-flex`,flexDirection:`column`,gap:`0.75rem`,padding:`1.5rem`,border:`1px solid var(--border)`,borderRadius:`0.75rem`,color:`var(--foreground)`,textDecoration:`none`},children:[(0,p.jsx)(`strong`,{children:`Elegant Earrings`}),(0,p.jsx)(f,{as:`span`,variant:`gold`,shape:`pill`,size:`sm`,icon:(0,p.jsx)(s,{size:14}),iconPosition:`right`,children:`Shop Now`})]})},x={args:{variant:`icon`,children:null,icon:(0,p.jsx)(c,{size:18}),"aria-label":`Add to favorites`}},S=e=>(0,p.jsx)(`span`,{style:{display:`inline-flex`,padding:`0.75rem 1.25rem`,background:`#1B1B1B`,borderRadius:4},children:e}),C={args:{variant:`link`,children:`Shop Now`},decorators:[e=>S((0,p.jsx)(e,{}))]},w={args:{variant:`primary`,loading:!0,children:`Saving changes`}},T={args:{variant:`primary`,fullWidth:!0,children:`Full Width Button`}},E={render:e=>(0,p.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`2rem`},children:[(0,p.jsxs)(`div`,{children:[(0,p.jsx)(`h3`,{style:{marginBottom:`1rem`,opacity:.8,fontSize:`0.875rem`,textTransform:`uppercase`,letterSpacing:`0.05em`},children:`Variants`}),(0,p.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`1rem`,alignItems:`center`},children:[(0,p.jsx)(f,{...e,variant:`primary`,children:`Primary`}),(0,p.jsx)(f,{...e,variant:`urgency`,children:`Urgency`}),(0,p.jsx)(f,{...e,variant:`secondary`,children:`Secondary`}),(0,p.jsx)(f,{...e,variant:`gold`,children:`Gold`}),(0,p.jsx)(f,{...e,variant:`icon`,icon:(0,p.jsx)(u,{size:18}),"aria-label":`Favourite`}),S((0,p.jsx)(f,{...e,variant:`link`,children:`Shop Now`}))]})]}),(0,p.jsxs)(`div`,{children:[(0,p.jsx)(`h3`,{style:{marginBottom:`1rem`,opacity:.8,fontSize:`0.875rem`,textTransform:`uppercase`,letterSpacing:`0.05em`},children:`Shapes`}),(0,p.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`1rem`,alignItems:`center`},children:[(0,p.jsx)(f,{...e,shape:`rect`,children:`Rectangular`}),(0,p.jsx)(f,{...e,shape:`rounded`,children:`Rounded (Default)`}),(0,p.jsx)(f,{...e,shape:`pill`,children:`Pill Shape`})]})]}),(0,p.jsxs)(`div`,{children:[(0,p.jsx)(`h3`,{style:{marginBottom:`1rem`,opacity:.8,fontSize:`0.875rem`,textTransform:`uppercase`,letterSpacing:`0.05em`},children:`Icons & Loading`}),(0,p.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`1rem`,alignItems:`center`},children:[(0,p.jsx)(f,{icon:(0,p.jsx)(o,{size:18}),iconPosition:`left`,...e,children:`Shop Now`}),(0,p.jsx)(f,{icon:(0,p.jsx)(a,{size:18}),iconPosition:`right`,...e,children:`Next Step`}),(0,p.jsx)(f,{loading:!0,...e,children:`Processing`}),(0,p.jsx)(f,{disabled:!0,...e,children:`Disabled`})]})]})]})},D={render:()=>(0,p.jsxs)(`div`,{className:`all-variants-gallery-container w-full max-w-7xl mx-auto p-6 space-y-12 bg-slate-50 rounded-3xl`,style:{fontFamily:`Outfit, sans-serif`},children:[(0,p.jsx)(`style`,{children:`
          .all-variants-gallery-container .min-h-screen {
            min-height: auto !important;
          }
        `}),(0,p.jsxs)(`div`,{style:{textAlign:`center`,maxWidth:`42rem`,margin:`0 auto 2.5rem`},children:[(0,p.jsx)(`h2`,{style:{fontSize:`1.875rem`,fontWeight:800,letterSpacing:`-0.025em`,color:`#0f172a`},children:`Aurora Design System`}),(0,p.jsx)(`p`,{style:{marginTop:`0.5rem`,fontSize:`0.875rem`,color:`var(--foreground-secondary)`},children:`Button Component combinations across all Suites and exclusive Themes.`})]}),(0,p.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(320px, 1fr))`,gap:`2rem`},children:[{suite:`ecom`,theme:`warm`,name:`Warm (Luxury Nude)`,desc:`E-Commerce default theme with soft, creamy colors.`},{suite:`ecom`,theme:`onyx`,name:`Onyx (Midnight Luxury)`,desc:`E-Commerce dark theme with deep obsidian shades.`},{suite:`portfolio`,theme:`ivory`,name:`Ivory (Light Elegance)`,desc:`Portfolio theme with clean, high-contrast layouts.`},{suite:`portfolio`,theme:`frosty`,name:`Frosty (Cool Ice)`,desc:`Portfolio theme with fresh, cool-toned accents.`}].map(({suite:e,theme:t,name:n,desc:r})=>(0,p.jsx)(`div`,{style:{border:`1px solid #e2e8f0`,borderRadius:`1rem`,overflow:`hidden`,boxShadow:`0 1px 3px 0 rgba(0,0,0,0.1)`,transition:`box-shadow 0.3s`},children:(0,p.jsx)(i,{suite:e,theme:t,children:(0,p.jsxs)(`div`,{style:{padding:`2rem`,display:`flex`,flexDirection:`column`,gap:`2rem`,height:`100%`},children:[(0,p.jsxs)(`div`,{style:{borderBottom:`1px solid var(--border)`,paddingBottom:`1rem`},children:[(0,p.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`},children:[(0,p.jsx)(`span`,{style:{fontSize:`10px`,fontWeight:`bold`,textTransform:`uppercase`,letterSpacing:`0.05em`,color:`var(--foreground-secondary)`,padding:`2px 6px`,background:`var(--border)`,borderRadius:`4px`},children:e===`ecom`?`E-Commerce`:`Portfolio`}),(0,p.jsx)(`span`,{style:{fontSize:`0.75rem`,color:`var(--foreground-muted)`},children:t})]}),(0,p.jsx)(`h3`,{style:{fontSize:`1.25rem`,fontWeight:`bold`,marginTop:`0.5rem`,color:`var(--foreground)`},children:n}),(0,p.jsx)(`p`,{style:{fontSize:`0.75rem`,color:`var(--foreground-secondary)`,marginTop:`0.25rem`},children:r})]}),(0,p.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`0.75rem`},children:[(0,p.jsx)(`h4`,{style:{fontSize:`0.75rem`,fontWeight:600,textTransform:`uppercase`,letterSpacing:`0.05em`,color:`var(--foreground-muted)`},children:`Variants`}),(0,p.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`0.75rem`,alignItems:`center`},children:[(0,p.jsx)(f,{variant:`primary`,fullWidth:!1,children:`Primary`}),(0,p.jsx)(f,{variant:`urgency`,fullWidth:!1,children:`Urgency`}),(0,p.jsx)(f,{variant:`secondary`,fullWidth:!1,children:`Secondary`}),(0,p.jsx)(f,{variant:`gold`,fullWidth:!1,children:`Gold`}),(0,p.jsx)(f,{variant:`icon`,icon:(0,p.jsx)(c,{size:16}),"aria-label":`Favorite`,fullWidth:!1})]})]}),(0,p.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`0.75rem`},children:[(0,p.jsx)(`h4`,{style:{fontSize:`0.75rem`,fontWeight:600,textTransform:`uppercase`,letterSpacing:`0.05em`,color:`var(--foreground-muted)`},children:`Shapes (Primary)`}),(0,p.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`0.75rem`,alignItems:`center`},children:[(0,p.jsx)(f,{variant:`primary`,shape:`rect`,fullWidth:!1,children:`Rectangular`}),(0,p.jsx)(f,{variant:`primary`,shape:`rounded`,fullWidth:!1,children:`Rounded`}),(0,p.jsx)(f,{variant:`primary`,shape:`pill`,fullWidth:!1,children:`Pill`})]})]}),(0,p.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`0.75rem`},children:[(0,p.jsx)(`h4`,{style:{fontSize:`0.75rem`,fontWeight:600,textTransform:`uppercase`,letterSpacing:`0.05em`,color:`var(--foreground-muted)`},children:`Icons & States`}),(0,p.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`0.75rem`,alignItems:`center`},children:[(0,p.jsx)(f,{variant:`urgency`,icon:(0,p.jsx)(o,{size:16}),iconPosition:`left`,fullWidth:!1,children:`Shop Now`}),(0,p.jsx)(f,{variant:`secondary`,icon:(0,p.jsx)(a,{size:16}),iconPosition:`right`,fullWidth:!1,children:`Next Step`}),(0,p.jsx)(f,{variant:`primary`,loading:!0,fullWidth:!1,children:`Loading`}),(0,p.jsx)(f,{variant:`primary`,disabled:!0,fullWidth:!1,children:`Disabled`})]})]})]})})},`${e}-${t}`))})]})},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "primary",
    children: "Primary Button"
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "urgency",
    children: "Buy Now (Urgency)",
    icon: <ShoppingBag size={18} />,
    iconPosition: "left"
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "secondary",
    children: "Secondary Action",
    icon: <ArrowRight size={18} />,
    iconPosition: "right"
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "gold",
    shape: "pill",
    children: "Shop Collections",
    icon: <ArrowRight size={18} />,
    iconPosition: "right"
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    flexWrap: "wrap",
    gap: "1rem",
    alignItems: "center"
  }}>
      {(["md", "sm", "xs"] as const).map(size => <Button key={size} variant="gold" shape="pill" size={size} icon={<ChevronRight size={size === "md" ? 18 : size === "sm" ? 14 : 12} />} iconPosition="right">
          {\`Shop Now (\${size})\`}
        </Button>)}
    </div>
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <a href="#" style={{
    display: "inline-flex",
    flexDirection: "column",
    gap: "0.75rem",
    padding: "1.5rem",
    border: "1px solid var(--border)",
    borderRadius: "0.75rem",
    color: "var(--foreground)",
    textDecoration: "none"
  }}>
      <strong>Elegant Earrings</strong>
      <Button as="span" variant="gold" shape="pill" size="sm" icon={<ChevronRight size={14} />} iconPosition="right">
        Shop Now
      </Button>
    </a>
}`,...b.parameters?.docs?.source},description:{story:'`as="span"`: button styling inside a link, where a real `<button>` would be invalid.',...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "icon",
    children: null,
    icon: <Heart size={18} />,
    "aria-label": "Add to favorites"
  }
}`,...x.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "link",
    children: "Shop Now"
  },
  decorators: [Story => onDarkBanner(<Story />)]
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "primary",
    loading: true,
    children: "Saving changes"
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "primary",
    fullWidth: true,
    children: "Full Width Button"
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: "2rem"
  }}>
      <div>
        <h3 style={{
        marginBottom: "1rem",
        opacity: 0.8,
        fontSize: "0.875rem",
        textTransform: "uppercase",
        letterSpacing: "0.05em"
      }}>
          Variants
        </h3>
        <div style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "1rem",
        alignItems: "center"
      }}>
          <Button {...args} variant="primary">
            Primary
          </Button>
          <Button {...args} variant="urgency">
            Urgency
          </Button>
          <Button {...args} variant="secondary">
            Secondary
          </Button>
          <Button {...args} variant="gold">
            Gold
          </Button>
          <Button {...args} variant="icon" icon={<Star size={18} />} aria-label="Favourite" />
          {onDarkBanner(<Button {...args} variant="link">
              Shop Now
            </Button>)}
        </div>
      </div>

      <div>
        <h3 style={{
        marginBottom: "1rem",
        opacity: 0.8,
        fontSize: "0.875rem",
        textTransform: "uppercase",
        letterSpacing: "0.05em"
      }}>
          Shapes
        </h3>
        <div style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "1rem",
        alignItems: "center"
      }}>
          <Button {...args} shape="rect">
            Rectangular
          </Button>
          <Button {...args} shape="rounded">
            Rounded (Default)
          </Button>
          <Button {...args} shape="pill">
            Pill Shape
          </Button>
        </div>
      </div>

      <div>
        <h3 style={{
        marginBottom: "1rem",
        opacity: 0.8,
        fontSize: "0.875rem",
        textTransform: "uppercase",
        letterSpacing: "0.05em"
      }}>
          Icons & Loading
        </h3>
        <div style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "1rem",
        alignItems: "center"
      }}>
          <Button icon={<ShoppingBag size={18} />} iconPosition="left" {...args}>
            Shop Now
          </Button>
          <Button icon={<ArrowRight size={18} />} iconPosition="right" {...args}>
            Next Step
          </Button>
          <Button loading {...args}>
            Processing
          </Button>
          <Button disabled {...args}>
            Disabled
          </Button>
        </div>
      </div>
    </div>
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => {
    const suitesAndThemes = [{
      suite: "ecom" as const,
      theme: "warm" as const,
      name: "Warm (Luxury Nude)",
      desc: "E-Commerce default theme with soft, creamy colors."
    }, {
      suite: "ecom" as const,
      theme: "onyx" as const,
      name: "Onyx (Midnight Luxury)",
      desc: "E-Commerce dark theme with deep obsidian shades."
    }, {
      suite: "portfolio" as const,
      theme: "ivory" as const,
      name: "Ivory (Light Elegance)",
      desc: "Portfolio theme with clean, high-contrast layouts."
    }, {
      suite: "portfolio" as const,
      theme: "frosty" as const,
      name: "Frosty (Cool Ice)",
      desc: "Portfolio theme with fresh, cool-toned accents."
    }];
    return <div className="all-variants-gallery-container w-full max-w-7xl mx-auto p-6 space-y-12 bg-slate-50 rounded-3xl" style={{
      fontFamily: "Outfit, sans-serif"
    }}>
        <style>{\`
          .all-variants-gallery-container .min-h-screen {
            min-height: auto !important;
          }
        \`}</style>

        <div style={{
        textAlign: "center",
        maxWidth: "42rem",
        margin: "0 auto 2.5rem"
      }}>
          <h2 style={{
          fontSize: "1.875rem",
          fontWeight: 800,
          letterSpacing: "-0.025em",
          color: "#0f172a"
        }}>
            Aurora Design System
          </h2>
          <p style={{
          marginTop: "0.5rem",
          fontSize: "0.875rem",
          color: "var(--foreground-secondary)"
        }}>
            Button Component combinations across all Suites and exclusive Themes.
          </p>
        </div>

        <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
        gap: "2rem"
      }}>
          {suitesAndThemes.map(({
          suite,
          theme,
          name,
          desc
        }) => <div key={\`\${suite}-\${theme}\`} style={{
          border: "1px solid #e2e8f0",
          borderRadius: "1rem",
          overflow: "hidden",
          boxShadow: "0 1px 3px 0 rgba(0,0,0,0.1)",
          transition: "box-shadow 0.3s"
        }}>
              <WebkitThemeProvider suite={suite} theme={theme}>
                <div style={{
              padding: "2rem",
              display: "flex",
              flexDirection: "column",
              gap: "2rem",
              height: "100%"
            }}>
                  <div style={{
                borderBottom: "1px solid var(--border)",
                paddingBottom: "1rem"
              }}>
                    <div style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between"
                }}>
                      <span style={{
                    fontSize: "10px",
                    fontWeight: "bold",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    color: "var(--foreground-secondary)",
                    padding: "2px 6px",
                    background: "var(--border)",
                    borderRadius: "4px"
                  }}>
                        {suite === "ecom" ? "E-Commerce" : "Portfolio"}
                      </span>
                      <span style={{
                    fontSize: "0.75rem",
                    color: "var(--foreground-muted)"
                  }}>
                        {theme}
                      </span>
                    </div>
                    <h3 style={{
                  fontSize: "1.25rem",
                  fontWeight: "bold",
                  marginTop: "0.5rem",
                  color: "var(--foreground)"
                }}>
                      {name}
                    </h3>
                    <p style={{
                  fontSize: "0.75rem",
                  color: "var(--foreground-secondary)",
                  marginTop: "0.25rem"
                }}>
                      {desc}
                    </p>
                  </div>

                  {/* Section: Variants */}
                  <div style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem"
              }}>
                    <h4 style={{
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  color: "var(--foreground-muted)"
                }}>
                      Variants
                    </h4>
                    <div style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.75rem",
                  alignItems: "center"
                }}>
                      <Button variant="primary" fullWidth={false}>
                        Primary
                      </Button>
                      <Button variant="urgency" fullWidth={false}>
                        Urgency
                      </Button>
                      <Button variant="secondary" fullWidth={false}>
                        Secondary
                      </Button>
                      <Button variant="gold" fullWidth={false}>
                        Gold
                      </Button>
                      <Button variant="icon" icon={<Heart size={16} />} aria-label="Favorite" fullWidth={false} />
                    </div>
                  </div>

                  {/* Section: Shapes */}
                  <div style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem"
              }}>
                    <h4 style={{
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  color: "var(--foreground-muted)"
                }}>
                      Shapes (Primary)
                    </h4>
                    <div style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.75rem",
                  alignItems: "center"
                }}>
                      <Button variant="primary" shape="rect" fullWidth={false}>
                        Rectangular
                      </Button>
                      <Button variant="primary" shape="rounded" fullWidth={false}>
                        Rounded
                      </Button>
                      <Button variant="primary" shape="pill" fullWidth={false}>
                        Pill
                      </Button>
                    </div>
                  </div>

                  {/* Section: Icons & States */}
                  <div style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem"
              }}>
                    <h4 style={{
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  color: "var(--foreground-muted)"
                }}>
                      Icons & States
                    </h4>
                    <div style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.75rem",
                  alignItems: "center"
                }}>
                      <Button variant="urgency" icon={<ShoppingBag size={16} />} iconPosition="left" fullWidth={false}>
                        Shop Now
                      </Button>
                      <Button variant="secondary" icon={<ArrowRight size={16} />} iconPosition="right" fullWidth={false}>
                        Next Step
                      </Button>
                      <Button variant="primary" loading={true} fullWidth={false}>
                        Loading
                      </Button>
                      <Button variant="primary" disabled={true} fullWidth={false}>
                        Disabled
                      </Button>
                    </div>
                  </div>
                </div>
              </WebkitThemeProvider>
            </div>)}
        </div>
      </div>;
  }
}`,...D.parameters?.docs?.source}}},O=[`Primary`,`Urgency`,`Secondary`,`Gold`,`GoldSizes`,`AsSpanInsideLink`,`IconOnly`,`Link`,`Loading`,`FullWidth`,`ButtonGallery`,`AllVariantsAllThemes`]}))();export{D as AllVariantsAllThemes,b as AsSpanInsideLink,E as ButtonGallery,T as FullWidth,v as Gold,y as GoldSizes,x as IconOnly,C as Link,w as Loading,h as Primary,_ as Secondary,g as Urgency,O as __namedExportsOrder,m as default};