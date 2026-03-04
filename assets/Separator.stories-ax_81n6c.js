import{j as e}from"./jsx-runtime-u17CrQMm.js";import{R as l}from"./iframe-BdnzX_nr.js";import{S as m}from"./index-CJ5mKfod.js";import{c as p}from"./styles-BQHNewu7.js";import"./preload-helper-PPVm8Dsz.js";const{Separator:i}=m,r=l.forwardRef(({className:o,orientation:s="horizontal",decorative:n=!0,...c},d)=>e.jsx(i,{ref:d,decorative:n,orientation:s,className:p("shrink-0 bg-border",s==="horizontal"?"h-[1px] w-full":"h-full w-[1px]",o),...c}));r.displayName=i.displayName;r.__docgenInfo={description:"",methods:[],props:{orientation:{defaultValue:{value:'"horizontal"',computed:!1},required:!1},decorative:{defaultValue:{value:"true",computed:!1},required:!1}}};const j={title:"UI/Separator",component:r,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{orientation:{control:"select",options:["horizontal","vertical"]}}},a={render:()=>e.jsxs("div",{className:"w-64",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsx("h4",{className:"text-sm font-medium leading-none",children:"Radix Primitives"}),e.jsx("p",{className:"text-sm text-muted-foreground",children:"An open-source UI component library."})]}),e.jsx(r,{className:"my-4"}),e.jsxs("div",{className:"flex h-5 items-center space-x-4 text-sm",children:[e.jsx("div",{children:"Blog"}),e.jsx(r,{orientation:"vertical"}),e.jsx("div",{children:"Docs"}),e.jsx(r,{orientation:"vertical"}),e.jsx("div",{children:"Source"})]})]})},t={render:()=>e.jsxs("div",{className:"flex h-20 items-center space-x-4",children:[e.jsx("div",{children:"Item 1"}),e.jsx(r,{orientation:"vertical"}),e.jsx("div",{children:"Item 2"}),e.jsx(r,{orientation:"vertical"}),e.jsx("div",{children:"Item 3"})]})};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => <div className="w-64">
      <div className="space-y-1">
        <h4 className="text-sm font-medium leading-none">Radix Primitives</h4>
        <p className="text-sm text-muted-foreground">
          An open-source UI component library.
        </p>
      </div>
      <Separator className="my-4" />
      <div className="flex h-5 items-center space-x-4 text-sm">
        <div>Blog</div>
        <Separator orientation="vertical" />
        <div>Docs</div>
        <Separator orientation="vertical" />
        <div>Source</div>
      </div>
    </div>
}`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex h-20 items-center space-x-4">
      <div>Item 1</div>
      <Separator orientation="vertical" />
      <div>Item 2</div>
      <Separator orientation="vertical" />
      <div>Item 3</div>
    </div>
}`,...t.parameters?.docs?.source}}};const N=["Horizontal","Vertical"];export{a as Horizontal,t as Vertical,N as __namedExportsOrder,j as default};
