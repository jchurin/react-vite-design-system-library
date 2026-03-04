import{j as e}from"./jsx-runtime-u17CrQMm.js";import{R as s}from"./iframe-BdnzX_nr.js";import{c as t}from"./styles-BQHNewu7.js";import{B as h}from"./Button-COXKEs6b.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Csg16EGx.js";import"./index-CJ5mKfod.js";const d=s.forwardRef(({className:r,...a},o)=>e.jsx("div",{ref:o,className:t("rounded-xl border border-border bg-card text-card-foreground shadow-elevation-2",r),...a}));d.displayName="Card";const p=s.forwardRef(({className:r,...a},o)=>e.jsx("div",{ref:o,className:t("flex flex-col space-y-1.5 p-6",r),...a}));p.displayName="CardHeader";const l=s.forwardRef(({className:r,...a},o)=>e.jsx("h3",{ref:o,className:t("text-2xl font-semibold leading-none tracking-tight",r),...a}));l.displayName="CardTitle";const m=s.forwardRef(({className:r,...a},o)=>e.jsx("p",{ref:o,className:t("text-sm text-muted-foreground",r),...a}));m.displayName="CardDescription";const C=s.forwardRef(({className:r,...a},o)=>e.jsx("div",{ref:o,className:t("p-6 pt-0",r),...a}));C.displayName="CardContent";const x=s.forwardRef(({className:r,...a},o)=>e.jsx("div",{ref:o,className:t("flex items-center p-6 pt-0",r),...a}));x.displayName="CardFooter";d.__docgenInfo={description:"",methods:[],displayName:"Card"};p.__docgenInfo={description:"",methods:[],displayName:"CardHeader"};x.__docgenInfo={description:"",methods:[],displayName:"CardFooter"};l.__docgenInfo={description:"",methods:[],displayName:"CardTitle"};m.__docgenInfo={description:"",methods:[],displayName:"CardDescription"};C.__docgenInfo={description:"",methods:[],displayName:"CardContent"};const _={title:"UI/Card",component:d,parameters:{layout:"centered"},tags:["autodocs"]},n={render:()=>e.jsxs(d,{className:"w-[350px]",children:[e.jsxs(p,{children:[e.jsx(l,{children:"Card Title"}),e.jsx(m,{children:"Card description goes here"})]}),e.jsx(C,{children:e.jsx("p",{children:"Card content goes here. This is where you can put any content you want."})}),e.jsx(x,{children:e.jsx(h,{children:"Action"})})]})},i={render:()=>e.jsx(d,{className:"w-[350px] p-6",children:e.jsx("p",{children:"A simple card with just content."})})},c={render:()=>e.jsxs(d,{className:"w-[350px]",children:[e.jsxs(p,{children:[e.jsx(l,{children:"Notification"}),e.jsx(m,{children:"You have 3 unread messages"})]}),e.jsx(C,{children:e.jsx("p",{children:"Check your inbox for new updates."})})]})};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => <Card className="w-[350px]">
      <CardHeader>
        <CardTitle>Card Title</CardTitle>
        <CardDescription>Card description goes here</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Card content goes here. This is where you can put any content you want.</p>
      </CardContent>
      <CardFooter>
        <Button>Action</Button>
      </CardFooter>
    </Card>
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <Card className="w-[350px] p-6">
      <p>A simple card with just content.</p>
    </Card>
}`,...i.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <Card className="w-[350px]">
      <CardHeader>
        <CardTitle>Notification</CardTitle>
        <CardDescription>You have 3 unread messages</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Check your inbox for new updates.</p>
      </CardContent>
    </Card>
}`,...c.parameters?.docs?.source}}};const T=["Default","Simple","WithoutFooter"];export{n as Default,i as Simple,c as WithoutFooter,T as __namedExportsOrder,_ as default};
