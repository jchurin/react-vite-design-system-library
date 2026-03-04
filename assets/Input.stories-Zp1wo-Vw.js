import{j as m}from"./jsx-runtime-u17CrQMm.js";import{R as g}from"./iframe-BdnzX_nr.js";import{c as f}from"./styles-BQHNewu7.js";import"./preload-helper-PPVm8Dsz.js";const n=g.forwardRef(({className:c,type:l="text",error:d,success:p,...u},i)=>m.jsx("input",{type:l,className:f("flex h-10 w-full rounded-xl border border-input bg-input-background px-3 py-2 text-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",d&&"border-critical focus-visible:ring-critical",p&&"border-success focus-visible:ring-success",c),ref:i,...u}));n.displayName="Input";n.__docgenInfo={description:"",methods:[],displayName:"Input",props:{error:{required:!1,tsType:{name:"boolean"},description:""},success:{required:!1,tsType:{name:"boolean"},description:""},type:{defaultValue:{value:'"text"',computed:!1},required:!1}}};const v={title:"UI/Input",component:n,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{error:{control:"boolean"},success:{control:"boolean"},disabled:{control:"boolean"}}},e={args:{placeholder:"Enter text..."}},r={args:{value:"Hello World",placeholder:"Enter text..."}},s={args:{error:!0,placeholder:"Enter text...",value:"Invalid input"}},a={args:{success:!0,placeholder:"Enter text...",value:"Valid input"}},o={args:{disabled:!0,placeholder:"Enter text..."}},t={args:{type:"password",placeholder:"Enter password..."}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'Enter text...'
  }
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    value: 'Hello World',
    placeholder: 'Enter text...'
  }
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    error: true,
    placeholder: 'Enter text...',
    value: 'Invalid input'
  }
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    success: true,
    placeholder: 'Enter text...',
    value: 'Valid input'
  }
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    placeholder: 'Enter text...'
  }
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'password',
    placeholder: 'Enter password...'
  }
}`,...t.parameters?.docs?.source}}};const y=["Default","WithValue","Error","Success","Disabled","Password"];export{e as Default,o as Disabled,s as Error,t as Password,a as Success,r as WithValue,y as __namedExportsOrder,v as default};
