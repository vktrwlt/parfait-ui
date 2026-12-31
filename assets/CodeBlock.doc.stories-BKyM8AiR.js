import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Xr as e,lt as t,ot as i}from"./iframe-PVF-oZyb.js";function a(){return o.jsx(t,{title:`save.tsx`,code:s,hasLineNumbers:!0,highlightedLines:[4]})}var o,s;function c(){return(c=n((()=>{i(),o=e(),s=`import { Button } from "@parfait-ui/react";

export function Save() {
  return <Button>Save</Button>;
}`})))()}function l(){return u.jsx(t,{isDiff:!0,title:`save.tsx`,code:` export function Save() {
-  return <button>Save</button>;
+  return <Button>Save</Button>;
 }`})}var u;function d(){return(d=n((()=>{i(),u=e()})))()}function f(n){return p.jsx(t,{tone:`danger`,"aria-label":`Output`,isWrapped:!0,code:n.output})}var p;function m(){return(m=n((()=>{i(),p=e()})))()}var h=r({Command:()=>S,Diff:()=>y,File:()=>v,LongLines:()=>x,Output:()=>b,Wrapped:()=>C,__namedExportsOrder:()=>w,default:()=>_}),g,_,v,y,b,x,S,C,w;function T(){return(T=n((()=>{i(),c(),d(),m(),g=e(),_={title:`Text/CodeBlock`,component:t,parameters:{layout:`padded`}},v={render:()=>g.jsx(a,{})},y={render:()=>g.jsx(l,{})},b={render:()=>g.jsx(f,{output:`Error: the server at files.example.com took longer than 30 seconds to answer, so the upload of plan.pdf was stopped.
    at send (upload.js:48)`})},x={render:()=>g.jsx(t,{code:`pnpm add @parfait-ui/react @parfait-ui/styles @parfait-ui/tokens react@19 react-dom@19 react-aria-components @internationalized/date --save-exact --workspace-root --reporter=append-only --prefer-offline`})},S={render:()=>g.jsx(t,{"aria-label":`Install`,code:`pnpm add @parfait-ui/react`})},C={render:()=>g.jsx(t,{"aria-label":`Log`,isWrapped:!0,code:`The upload of plan.pdf stopped because the server at files.example.com took longer than 30 seconds to answer.`})},w=[`File`,`Diff`,`Output`,`LongLines`,`Command`,`Wrapped`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{ render: () => <SaveCode /> }`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{ render: () => <ChangeCode /> }`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FailedOutput
      output={
        "Error: the server at files.example.com took longer than 30 seconds to answer, so the upload of plan.pdf was stopped.\\n    at send (upload.js:48)"
      }
    />
  ),
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => (
    <CodeBlock
      code={
        "pnpm add @parfait-ui/react @parfait-ui/styles @parfait-ui/tokens react@19 react-dom@19 react-aria-components @internationalized/date --save-exact --workspace-root --reporter=append-only --prefer-offline"
      }
    />
  ),
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => <CodeBlock aria-label="Install" code="pnpm add @parfait-ui/react" />,
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => (
    <CodeBlock
      aria-label="Log"
      isWrapped
      code="The upload of plan.pdf stopped because the server at files.example.com took longer than 30 seconds to answer."
    />
  ),
}`,...C.parameters?.docs?.source}}}})))()}export{T as n,h as t};