import{j as e}from"./jsx-runtime-u17CrQMm.js";import{R as p}from"./iframe-BdnzX_nr.js";import{c as x}from"./index-Csg16EGx.js";import{c as m}from"./styles-BQHNewu7.js";import"./preload-helper-PPVm8Dsz.js";const A=x("relative w-full rounded-xl border p-4 [&>svg~*]:pl-7 [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground",{variants:{variant:{default:"bg-background text-foreground border-border",success:"border-success-border bg-success-background text-success-foreground [&>svg]:text-success",warning:"border-warning-border bg-warning-background text-warning-foreground [&>svg]:text-warning",critical:"border-critical-border bg-critical-background text-critical-foreground [&>svg]:text-critical",destructive:"border-destructive bg-destructive text-destructive-foreground [&>svg]:text-destructive-foreground"}},defaultVariants:{variant:"default"}}),r=p.forwardRef(({className:a,variant:n,...c},g)=>e.jsx("div",{ref:g,role:"alert",className:m(A({variant:n}),a),...c}));r.displayName="Alert";const s=p.forwardRef(({className:a,...n},c)=>e.jsx("h5",{ref:c,className:m("mb-1 font-medium leading-none tracking-tight",a),...n}));s.displayName="AlertTitle";const t=p.forwardRef(({className:a,...n},c)=>e.jsx("div",{ref:c,className:m("text-sm [&_p]:leading-relaxed",a),...n}));t.displayName="AlertDescription";r.__docgenInfo={description:"",methods:[],displayName:"Alert"};s.__docgenInfo={description:"",methods:[],displayName:"AlertTitle"};t.__docgenInfo={description:"",methods:[],displayName:"AlertDescription"};const j={title:"UI/Alert",component:r,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{variant:{control:"select",options:["default","success","warning","critical","destructive"]}}},i={render:()=>e.jsxs(r,{className:"w-[400px]",children:[e.jsx(s,{children:"Heads up!"}),e.jsx(t,{children:"You can add components to your app using the cli."})]})},o={render:()=>e.jsxs(r,{variant:"success",className:"w-[400px]",children:[e.jsx(s,{children:"Success"}),e.jsx(t,{children:"Your changes have been saved successfully."})]})},l={render:()=>e.jsxs(r,{variant:"warning",className:"w-[400px]",children:[e.jsx(s,{children:"Warning"}),e.jsx(t,{children:"This action cannot be undone. Please proceed with caution."})]})},d={render:()=>e.jsxs(r,{variant:"critical",className:"w-[400px]",children:[e.jsx(s,{children:"Critical"}),e.jsx(t,{children:"A critical error has occurred. Please contact support."})]})},u={render:()=>e.jsxs(r,{variant:"destructive",className:"w-[400px]",children:[e.jsx(s,{children:"Error"}),e.jsx(t,{children:"Your session has expired. Please log in again."})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <Alert className="w-[400px]">
      <AlertTitle>Heads up!</AlertTitle>
      <AlertDescription>
        You can add components to your app using the cli.
      </AlertDescription>
    </Alert>
}`,...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <Alert variant="success" className="w-[400px]">
      <AlertTitle>Success</AlertTitle>
      <AlertDescription>
        Your changes have been saved successfully.
      </AlertDescription>
    </Alert>
}`,...o.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <Alert variant="warning" className="w-[400px]">
      <AlertTitle>Warning</AlertTitle>
      <AlertDescription>
        This action cannot be undone. Please proceed with caution.
      </AlertDescription>
    </Alert>
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <Alert variant="critical" className="w-[400px]">
      <AlertTitle>Critical</AlertTitle>
      <AlertDescription>
        A critical error has occurred. Please contact support.
      </AlertDescription>
    </Alert>
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => <Alert variant="destructive" className="w-[400px]">
      <AlertTitle>Error</AlertTitle>
      <AlertDescription>
        Your session has expired. Please log in again.
      </AlertDescription>
    </Alert>
}`,...u.parameters?.docs?.source}}};const N=["Default","Success","Warning","Critical","Destructive"];export{d as Critical,i as Default,u as Destructive,o as Success,l as Warning,N as __namedExportsOrder,j as default};
