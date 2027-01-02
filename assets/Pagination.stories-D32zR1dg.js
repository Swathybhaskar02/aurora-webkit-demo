import{c as e,i as t}from"./preload-helper-usAeo7Bx.js";import{M as n,r}from"./iframe-aAMyWDdB.js";import{n as i,t as a}from"./Pagination-8CRriZn1.js";var o,s,c,l,u,d,f,p,m;t((()=>{o=e(n(),1),i(),s=r(),c={title:`Molecules/Pagination`,component:a,parameters:{layout:`centered`},tags:[`autodocs`]},l=e=>{let[t,n]=(0,o.useState)(e.currentPage||1);return(0,s.jsx)(a,{...e,currentPage:t,onPageChange:n})},u={args:{currentPage:1,totalPages:5,onPageChange:()=>{}},render:e=>(0,s.jsx)(l,{...e})},d={args:{currentPage:5,totalPages:20,onPageChange:()=>{}},render:e=>(0,s.jsx)(l,{...e})},f={args:{currentPage:1,totalPages:10,onPageChange:()=>{}},render:e=>(0,s.jsx)(l,{...e})},p={args:{currentPage:10,totalPages:10,onPageChange:()=>{}},render:e=>(0,s.jsx)(l,{...e})},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    currentPage: 1,
    totalPages: 5,
    onPageChange: () => {}
  },
  render: args => <PaginationWithState {...args} />
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    currentPage: 5,
    totalPages: 20,
    onPageChange: () => {}
  },
  render: args => <PaginationWithState {...args} />
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    currentPage: 1,
    totalPages: 10,
    onPageChange: () => {}
  },
  render: args => <PaginationWithState {...args} />
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    currentPage: 10,
    totalPages: 10,
    onPageChange: () => {}
  },
  render: args => <PaginationWithState {...args} />
}`,...p.parameters?.docs?.source}}},m=[`Default`,`ManyPages`,`FirstPageDisabled`,`LastPageDisabled`]}))();export{u as Default,f as FirstPageDisabled,p as LastPageDisabled,d as ManyPages,m as __namedExportsOrder,c as default};