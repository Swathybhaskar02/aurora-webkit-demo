import{i as e}from"./preload-helper-usAeo7Bx.js";import{M as t,n,r,t as i}from"./iframe-yLfUH9Lb.js";import{X as a,bt as o,g as s,t as c,w as l}from"./lucide-react-3HEr_fQU.js";import{n as u,t as d}from"./Button-28UNlzc2.js";var f,p,m,h,g,_,v,y,b,x,S,C;e((()=>{c(),t(),u(),n(),f=r(),p={title:`components/common/button`,component:d,argTypes:{variant:{control:`select`,options:[`primary`,`urgency`,`secondary`,`icon`,`link`]},shape:{control:`select`,options:[`rect`,`rounded`,`pill`]},loading:{control:`boolean`},fullWidth:{control:`boolean`},disabled:{control:`boolean`},iconPosition:{control:`inline-radio`,options:[`left`,`right`]}},args:{variant:`primary`,shape:`rounded`,loading:!1,fullWidth:!1,disabled:!1,children:`Button Text`}},m={args:{variant:`primary`,children:`Primary Button`}},h={args:{variant:`urgency`,children:`Buy Now (Urgency)`,icon:(0,f.jsx)(l,{size:18}),iconPosition:`left`}},g={args:{variant:`secondary`,children:`Secondary Action`,icon:(0,f.jsx)(o,{size:18}),iconPosition:`right`}},_={args:{variant:`icon`,children:null,icon:(0,f.jsx)(a,{size:18}),"aria-label":`Add to favorites`}},v={args:{variant:`link`,children:`Shop Now`}},y={args:{variant:`primary`,loading:!0,children:`Saving changes`}},b={args:{variant:`primary`,fullWidth:!0,children:`Full Width Button`}},x={render:e=>(0,f.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`2rem`},children:[(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`h3`,{style:{marginBottom:`1rem`,opacity:.8,fontSize:`0.875rem`,textTransform:`uppercase`,letterSpacing:`0.05em`},children:`Variants`}),(0,f.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`1rem`,alignItems:`center`},children:[(0,f.jsx)(d,{variant:`primary`,...e,children:`Primary`}),(0,f.jsx)(d,{variant:`urgency`,...e,children:`Urgency`}),(0,f.jsx)(d,{variant:`secondary`,...e,children:`Secondary`}),(0,f.jsx)(d,{variant:`icon`,icon:(0,f.jsx)(s,{size:18}),...e}),(0,f.jsx)(d,{variant:`link`,...e,children:`Shop Now`})]})]}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`h3`,{style:{marginBottom:`1rem`,opacity:.8,fontSize:`0.875rem`,textTransform:`uppercase`,letterSpacing:`0.05em`},children:`Shapes`}),(0,f.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`1rem`,alignItems:`center`},children:[(0,f.jsx)(d,{shape:`rect`,...e,children:`Rectangular`}),(0,f.jsx)(d,{shape:`rounded`,...e,children:`Rounded (Default)`}),(0,f.jsx)(d,{shape:`pill`,...e,children:`Pill Shape`})]})]}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`h3`,{style:{marginBottom:`1rem`,opacity:.8,fontSize:`0.875rem`,textTransform:`uppercase`,letterSpacing:`0.05em`},children:`Icons & Loading`}),(0,f.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`1rem`,alignItems:`center`},children:[(0,f.jsx)(d,{icon:(0,f.jsx)(l,{size:18}),iconPosition:`left`,...e,children:`Shop Now`}),(0,f.jsx)(d,{icon:(0,f.jsx)(o,{size:18}),iconPosition:`right`,...e,children:`Next Step`}),(0,f.jsx)(d,{loading:!0,...e,children:`Processing`}),(0,f.jsx)(d,{disabled:!0,...e,children:`Disabled`})]})]})]})},S={render:()=>(0,f.jsxs)(`div`,{className:`all-variants-gallery-container w-full max-w-7xl mx-auto p-6 space-y-12 bg-slate-50 rounded-3xl`,style:{fontFamily:`Outfit, sans-serif`},children:[(0,f.jsx)(`style`,{children:`
          .all-variants-gallery-container .min-h-screen {
            min-height: auto !important;
          }
        `}),(0,f.jsxs)(`div`,{style:{textAlign:`center`,maxWidth:`42rem`,margin:`0 auto 2.5rem`},children:[(0,f.jsx)(`h2`,{style:{fontSize:`1.875rem`,fontWeight:800,letterSpacing:`-0.025em`,color:`#0f172a`},children:`Aurora Design System`}),(0,f.jsx)(`p`,{style:{marginTop:`0.5rem`,fontSize:`0.875rem`,color:`#64748b`},children:`Button Component combinations across all Suites and exclusive Themes.`})]}),(0,f.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(320px, 1fr))`,gap:`2rem`},children:[{suite:`ecom`,theme:`warm`,name:`Warm (Luxury Nude)`,desc:`E-Commerce default theme with soft, creamy colors.`},{suite:`ecom`,theme:`onyx`,name:`Onyx (Midnight Luxury)`,desc:`E-Commerce dark theme with deep obsidian shades.`},{suite:`portfolio`,theme:`ivory`,name:`Ivory (Light Elegance)`,desc:`Portfolio theme with clean, high-contrast layouts.`},{suite:`portfolio`,theme:`frosty`,name:`Frosty (Cool Ice)`,desc:`Portfolio theme with fresh, cool-toned accents.`}].map(({suite:e,theme:t,name:n,desc:r})=>(0,f.jsx)(`div`,{style:{border:`1px solid #e2e8f0`,borderRadius:`1rem`,overflow:`hidden`,boxShadow:`0 1px 3px 0 rgba(0,0,0,0.1)`,transition:`box-shadow 0.3s`},children:(0,f.jsx)(i,{suite:e,theme:t,children:(0,f.jsxs)(`div`,{style:{padding:`2rem`,display:`flex`,flexDirection:`column`,gap:`2rem`,height:`100%`},children:[(0,f.jsxs)(`div`,{style:{borderBottom:`1px solid var(--border)`,paddingBottom:`1rem`},children:[(0,f.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`},children:[(0,f.jsx)(`span`,{style:{fontSize:`10px`,fontWeight:`bold`,textTransform:`uppercase`,letterSpacing:`0.05em`,color:`var(--foreground-secondary)`,padding:`2px 6px`,background:`var(--border)`,borderRadius:`4px`},children:e===`ecom`?`E-Commerce`:`Portfolio`}),(0,f.jsx)(`span`,{style:{fontSize:`0.75rem`,color:`var(--foreground-muted)`},children:t})]}),(0,f.jsx)(`h3`,{style:{fontSize:`1.25rem`,fontWeight:`bold`,marginTop:`0.5rem`,color:`var(--foreground)`},children:n}),(0,f.jsx)(`p`,{style:{fontSize:`0.75rem`,color:`var(--foreground-secondary)`,marginTop:`0.25rem`},children:r})]}),(0,f.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`0.75rem`},children:[(0,f.jsx)(`h4`,{style:{fontSize:`0.75rem`,fontWeight:600,textTransform:`uppercase`,letterSpacing:`0.05em`,color:`var(--foreground-muted)`},children:`Variants`}),(0,f.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`0.75rem`,alignItems:`center`},children:[(0,f.jsx)(d,{variant:`primary`,fullWidth:!1,children:`Primary`}),(0,f.jsx)(d,{variant:`urgency`,fullWidth:!1,children:`Urgency`}),(0,f.jsx)(d,{variant:`secondary`,fullWidth:!1,children:`Secondary`}),(0,f.jsx)(d,{variant:`icon`,icon:(0,f.jsx)(a,{size:16}),"aria-label":`Favorite`,fullWidth:!1})]})]}),(0,f.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`0.75rem`},children:[(0,f.jsx)(`h4`,{style:{fontSize:`0.75rem`,fontWeight:600,textTransform:`uppercase`,letterSpacing:`0.05em`,color:`var(--foreground-muted)`},children:`Shapes (Primary)`}),(0,f.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`0.75rem`,alignItems:`center`},children:[(0,f.jsx)(d,{variant:`primary`,shape:`rect`,fullWidth:!1,children:`Rectangular`}),(0,f.jsx)(d,{variant:`primary`,shape:`rounded`,fullWidth:!1,children:`Rounded`}),(0,f.jsx)(d,{variant:`primary`,shape:`pill`,fullWidth:!1,children:`Pill`})]})]}),(0,f.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`0.75rem`},children:[(0,f.jsx)(`h4`,{style:{fontSize:`0.75rem`,fontWeight:600,textTransform:`uppercase`,letterSpacing:`0.05em`,color:`var(--foreground-muted)`},children:`Icons & States`}),(0,f.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`0.75rem`,alignItems:`center`},children:[(0,f.jsx)(d,{variant:`urgency`,icon:(0,f.jsx)(l,{size:16}),iconPosition:`left`,fullWidth:!1,children:`Shop Now`}),(0,f.jsx)(d,{variant:`secondary`,icon:(0,f.jsx)(o,{size:16}),iconPosition:`right`,fullWidth:!1,children:`Next Step`}),(0,f.jsx)(d,{variant:`primary`,loading:!0,fullWidth:!1,children:`Loading`}),(0,f.jsx)(d,{variant:`primary`,disabled:!0,fullWidth:!1,children:`Disabled`})]})]})]})})},`${e}-${t}`))})]})},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "primary",
    children: "Primary Button"
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "urgency",
    children: "Buy Now (Urgency)",
    icon: <ShoppingBag size={18} />,
    iconPosition: "left"
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "secondary",
    children: "Secondary Action",
    icon: <ArrowRight size={18} />,
    iconPosition: "right"
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "icon",
    children: null,
    icon: <Heart size={18} />,
    "aria-label": "Add to favorites"
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "link",
    children: "Shop Now"
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "primary",
    loading: true,
    children: "Saving changes"
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "primary",
    fullWidth: true,
    children: "Full Width Button"
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
          <Button variant="primary" {...args}>
            Primary
          </Button>
          <Button variant="urgency" {...args}>
            Urgency
          </Button>
          <Button variant="secondary" {...args}>
            Secondary
          </Button>
          <Button variant="icon" icon={<Star size={18} />} {...args} />
          <Button variant="link" {...args}>
            Shop Now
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
          Shapes
        </h3>
        <div style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "1rem",
        alignItems: "center"
      }}>
          <Button shape="rect" {...args}>
            Rectangular
          </Button>
          <Button shape="rounded" {...args}>
            Rounded (Default)
          </Button>
          <Button shape="pill" {...args}>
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
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
          color: "#64748b"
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
}`,...S.parameters?.docs?.source}}},C=[`Primary`,`Urgency`,`Secondary`,`IconOnly`,`Link`,`Loading`,`FullWidth`,`ButtonGallery`,`AllVariantsAllThemes`]}))();export{S as AllVariantsAllThemes,x as ButtonGallery,b as FullWidth,_ as IconOnly,v as Link,y as Loading,m as Primary,g as Secondary,h as Urgency,C as __namedExportsOrder,p as default};