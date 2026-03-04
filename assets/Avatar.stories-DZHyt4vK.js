import{j as a}from"./jsx-runtime-u17CrQMm.js";import{R as m}from"./iframe-BdnzX_nr.js";import{S as u}from"./index-CJ5mKfod.js";import{c as i}from"./styles-BQHNewu7.js";import"./preload-helper-PPVm8Dsz.js";const{Avatar:p,AvatarImage:b,AvatarFallback:v}=u,r=m.forwardRef(({className:t,...c},n)=>a.jsx(p,{ref:n,className:i("relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full",t),...c}));r.displayName=p.displayName;const e=m.forwardRef(({className:t,...c},n)=>a.jsx(b,{ref:n,className:i("aspect-square h-full w-full",t),...c}));e.displayName=b.displayName;const s=m.forwardRef(({className:t,...c},n)=>a.jsx(v,{ref:n,className:i("flex h-full w-full items-center justify-center rounded-full bg-muted text-sm font-medium",t),...c}));s.displayName=v.displayName;r.__docgenInfo={description:"",methods:[]};e.__docgenInfo={description:"",methods:[]};s.__docgenInfo={description:"",methods:[]};const j={title:"UI/Avatar",component:r,parameters:{layout:"centered"},tags:["autodocs"]},o={render:()=>a.jsxs(r,{children:[a.jsx(e,{src:"https://github.com/shadcn.png",alt:"@shadcn"}),a.jsx(s,{children:"CN"})]})},l={render:()=>a.jsxs(r,{children:[a.jsx(e,{src:"/broken-image.jpg",alt:"@user"}),a.jsx(s,{children:"JD"})]})},d={render:()=>a.jsxs("div",{className:"flex -space-x-4",children:[a.jsxs(r,{className:"border-2 border-background",children:[a.jsx(e,{src:"https://github.com/shadcn.png",alt:"User 1"}),a.jsx(s,{children:"U1"})]}),a.jsxs(r,{className:"border-2 border-background",children:[a.jsx(e,{src:"/broken.jpg",alt:"User 2"}),a.jsx(s,{children:"U2"})]}),a.jsxs(r,{className:"border-2 border-background",children:[a.jsx(e,{src:"/broken.jpg",alt:"User 3"}),a.jsx(s,{children:"U3"})]})]})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <Avatar>
      <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
      <AvatarFallback>CN</AvatarFallback>
    </Avatar>
}`,...o.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <Avatar>
      <AvatarImage src="/broken-image.jpg" alt="@user" />
      <AvatarFallback>JD</AvatarFallback>
    </Avatar>
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex -space-x-4">
      <Avatar className="border-2 border-background">
        <AvatarImage src="https://github.com/shadcn.png" alt="User 1" />
        <AvatarFallback>U1</AvatarFallback>
      </Avatar>
      <Avatar className="border-2 border-background">
        <AvatarImage src="/broken.jpg" alt="User 2" />
        <AvatarFallback>U2</AvatarFallback>
      </Avatar>
      <Avatar className="border-2 border-background">
        <AvatarImage src="/broken.jpg" alt="User 3" />
        <AvatarFallback>U3</AvatarFallback>
      </Avatar>
    </div>
}`,...d.parameters?.docs?.source}}};const k=["Default","Fallback","Group"];export{o as Default,l as Fallback,d as Group,k as __namedExportsOrder,j as default};
