import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Dr as e,Nr as t,Tr as i,Xr as a,lr as o,ot as s,st as c,vi as l}from"./iframe-PVF-oZyb.js";function u(){return d.jsxs(i,{children:[d.jsx(o,{name:`news`,description:`About once a month.`,children:`Send me product news`}),d.jsx(o,{name:`terms`,isRequired:!0,errorMessage:`Accept the terms to go on.`,children:`I accept the terms`})]})}var d;function f(){return(f=n((()=>{s(),d=a()})))()}function p(){let[n,r]=m.useState([`Bo`]);return h.jsxs(i,{gap:`choices`,children:[h.jsx(o,{isSelected:n.length===g.length,isIndeterminate:n.length>0&&n.length<g.length,onChange:n=>r(n?g:[]),children:`Everyone`}),h.jsx(e,{paddingX:6,children:h.jsx(i,{gap:`choices`,children:g.map(e=>h.jsx(o,{isSelected:n.includes(e),onChange:t=>r(t?[...n,e]:n.filter(n=>n!==e)),children:e},e))})})]})}var m,h,g;function _(){return(_=n((()=>{s(),m=l(),h=a(),g=[`Ana`,`Bo`,`Cy`]})))()}var v=r({Checked:()=>T,Consent:()=>x,Disabled:()=>A,Indeterminate:()=>E,Invalid:()=>O,ReadOnly:()=>k,Required:()=>C,SelectAll:()=>S,Unchecked:()=>w,WithDescription:()=>D,__namedExportsOrder:()=>j,default:()=>b}),y,b,x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=n((()=>{s(),f(),_(),y=a(),b={title:`Inputs/Checkbox`,component:o},x={render:()=>y.jsx(u,{})},S={render:()=>y.jsx(p,{})},C={render:()=>y.jsxs(c,{onSubmit:n=>n.preventDefault(),actions:y.jsx(t,{type:`submit`,children:`Send`}),children:[y.jsx(o,{name:`budget`,isRequired:!0,children:`I have checked the budget`}),y.jsx(u,{})]})},w={render:()=>y.jsx(o,{name:`news`,children:`Send me product news`})},T={render:()=>y.jsx(o,{name:`summary`,defaultSelected:!0,children:`Send me a weekly summary`})},E={render:()=>y.jsx(o,{isIndeterminate:!0,children:`All projects`})},D={render:()=>y.jsx(o,{name:`public`,description:`Anyone with the link can read it.`,children:`Make this public`})},O={render:()=>y.jsx(o,{isInvalid:!0,errorMessage:`Accept the terms to go on.`,children:`I accept the terms`})},k={render:()=>y.jsx(o,{isReadOnly:!0,defaultSelected:!0,children:`I have checked the budget`})},A={render:()=>y.jsx(o,{isDisabled:!0,defaultSelected:!0,children:`Two-step sign-in, set by your company`})},j=[`Consent`,`SelectAll`,`Required`,`Unchecked`,`Checked`,`Indeterminate`,`WithDescription`,`Invalid`,`ReadOnly`,`Disabled`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{ render: () => <Preferences /> }`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{ render: () => <SelectPeople /> }`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Form onSubmit={(event) => event.preventDefault()} actions={<Button type="submit">Send</Button>}>
      <Checkbox name="budget" isRequired>
        I have checked the budget
      </Checkbox>
      <Preferences />
    </Form>
  ),
}`,...C.parameters?.docs?.source},description:{story:`Submit without ticking them: the first shows the browser's own message, the second ours.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => <Checkbox name="news">Send me product news</Checkbox>,
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Checkbox name="summary" defaultSelected>
      Send me a weekly summary
    </Checkbox>
  ),
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => <Checkbox isIndeterminate>All projects</Checkbox>,
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Checkbox name="public" description="Anyone with the link can read it.">
      Make this public
    </Checkbox>
  ),
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Checkbox isInvalid errorMessage="Accept the terms to go on.">
      I accept the terms
    </Checkbox>
  ),
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Checkbox isReadOnly defaultSelected>
      I have checked the budget
    </Checkbox>
  ),
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Checkbox isDisabled defaultSelected>
      Two-step sign-in, set by your company
    </Checkbox>
  ),
}`,...A.parameters?.docs?.source}}}})))()}export{M as n,v as t};