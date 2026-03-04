import{j as p}from"./jsx-runtime-u17CrQMm.js";import{R as d}from"./iframe-BdnzX_nr.js";import{c as m}from"./styles-BQHNewu7.js";import"./preload-helper-PPVm8Dsz.js";const t=d.forwardRef(({className:c,error:n,success:l,...i},u)=>p.jsx("textarea",{className:m("flex min-h-[80px] w-full rounded-xl border border-input bg-input-background px-3 py-2 text-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",n&&"border-critical focus-visible:ring-critical",l&&"border-success focus-visible:ring-success",c),ref:u,...i}));t.displayName="Textarea";t.__docgenInfo={description:"",methods:[],displayName:"Textarea",props:{error:{required:!1,tsType:{name:"boolean"},description:""},success:{required:!1,tsType:{name:"boolean"},description:""}}};const T={title:"UI/Textarea",component:t,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{error:{control:"boolean"},success:{control:"boolean"},disabled:{control:"boolean"}}},e={args:{placeholder:"Type your message here..."}},r={args:{value:"This is a text area with some content.",placeholder:"Type your message here..."}},s={args:{error:!0,placeholder:"Type your message here...",value:"This text has an error"}},a={args:{success:!0,placeholder:"Type your message here...",value:"This text is valid"}},o={args:{disabled:!0,placeholder:"Type your message here..."}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'Type your message here...'
  }
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    value: 'This is a text area with some content.',
    placeholder: 'Type your message here...'
  }
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    error: true,
    placeholder: 'Type your message here...',
    value: 'This text has an error'
  }
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    success: true,
    placeholder: 'Type your message here...',
    value: 'This text is valid'
  }
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    placeholder: 'Type your message here...'
  }
}`,...o.parameters?.docs?.source}}};const x=["Default","WithValue","Error","Success","Disabled"];export{e as Default,o as Disabled,s as Error,a as Success,r as WithValue,x as __namedExportsOrder,T as default};
