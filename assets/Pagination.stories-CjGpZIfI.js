import{c as e,i as t}from"./preload-helper-usAeo7Bx.js";import{M as n,r}from"./iframe-Dhl9d_BO.js";import{ct as i,t as a,ut as o}from"./lucide-react-DUzG_2IU.js";var s=t((()=>{})),c,l,u=t((()=>{a(),n(),s(),c=r(),l=({currentPage:e,totalPages:t,onPageChange:n,className:r=``})=>{let a=(()=>{let n=[];if(t<=7)for(let e=1;e<=t;e++)n.push(e);else{n.push(1),e>3&&n.push(`...`);let r=Math.max(2,e-1),i=Math.min(t-1,e+1);e<=3&&(i=4),e>=t-2&&(r=t-3);for(let e=r;e<=i;e++)n.push(e);e<t-2&&n.push(`...`),n.push(t)}return n})();return(0,c.jsxs)(`nav`,{className:`pagination-container ${r}`,"aria-label":`Pagination`,children:[(0,c.jsx)(`button`,{className:`pagination-item`,onClick:()=>n(Math.max(1,e-1)),disabled:e===1,"aria-label":`Previous Page`,children:(0,c.jsx)(o,{size:16})}),a.map((t,r)=>{if(t===`...`)return(0,c.jsx)(`span`,{className:`pagination-ellipsis`,children:`...`},`ellipsis-${r}`);let i=t===e;return(0,c.jsx)(`button`,{className:`pagination-item ${i?`pagination-item-active`:``}`,onClick:()=>n(t),"aria-current":i?`page`:void 0,children:t},`page-${t}`)}),(0,c.jsx)(`button`,{className:`pagination-item`,onClick:()=>n(Math.min(t,e+1)),disabled:e===t,"aria-label":`Next Page`,children:(0,c.jsx)(i,{size:16})})]})},l.__docgenInfo={description:``,methods:[],displayName:`Pagination`,props:{currentPage:{required:!0,tsType:{name:`number`},description:``},totalPages:{required:!0,tsType:{name:`number`},description:``},onPageChange:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(page: number) => void`,signature:{arguments:[{type:{name:`number`},name:`page`}],return:{name:`void`}}},description:``},className:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`""`,computed:!1}}}}})),d,f,p,m,h,g,_,v,y;t((()=>{d=e(n(),1),u(),f=r(),p={title:`Molecules/Pagination`,component:l,parameters:{layout:`centered`},tags:[`autodocs`]},m=e=>{let[t,n]=(0,d.useState)(e.currentPage||1);return(0,f.jsx)(l,{...e,currentPage:t,onPageChange:n})},h={args:{currentPage:1,totalPages:5,onPageChange:()=>{}},render:e=>(0,f.jsx)(m,{...e})},g={args:{currentPage:5,totalPages:20,onPageChange:()=>{}},render:e=>(0,f.jsx)(m,{...e})},_={args:{currentPage:1,totalPages:10,onPageChange:()=>{}},render:e=>(0,f.jsx)(m,{...e})},v={args:{currentPage:10,totalPages:10,onPageChange:()=>{}},render:e=>(0,f.jsx)(m,{...e})},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    currentPage: 1,
    totalPages: 5,
    onPageChange: () => {}
  },
  render: args => <PaginationWithState {...args} />
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    currentPage: 5,
    totalPages: 20,
    onPageChange: () => {}
  },
  render: args => <PaginationWithState {...args} />
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    currentPage: 1,
    totalPages: 10,
    onPageChange: () => {}
  },
  render: args => <PaginationWithState {...args} />
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    currentPage: 10,
    totalPages: 10,
    onPageChange: () => {}
  },
  render: args => <PaginationWithState {...args} />
}`,...v.parameters?.docs?.source}}},y=[`Default`,`ManyPages`,`FirstPageDisabled`,`LastPageDisabled`]}))();export{h as Default,_ as FirstPageDisabled,v as LastPageDisabled,g as ManyPages,y as __namedExportsOrder,p as default};