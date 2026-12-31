import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{Nr as l,Xr as e,dn as r,ot as i,pn as a}from"./iframe-PVF-oZyb.js";import{n as s,o}from"./playground-BTf9xbni.js";import{n as c,t}from"./grouped-BMvVb_cG.js";import{n as u,t as d}from"./Toaster.doc.stories-Ds-hEPw2.js";var f,p,m,h,g,_;function v(){return(v=n((()=>{i(),s(),c(),u(),f=e(),p={title:`Feedback/Toaster`,component:r,decorators:[(n,{viewMode:l,name:e})=>f.jsxs(f.Fragment,{children:[f.jsx(n,{}),l===`story`&&e!==`Playground`&&f.jsx(r,{})]})]},m=o(`Toaster`,{args:{message:`Project saved`,description:`Everyone can see it now.`,tone:`success`,action:`Undo`},extras:{message:{type:`string`,description:"The first thing `toast()` takes."},description:{type:`ReactNode`,description:`More about it, under the message.`},tone:{type:`"info" | "success" | "warning" | "danger"`,description:`A "danger" stays until someone closes it.`},action:{type:`string`,description:`The text on a button. The message then stays until someone answers.`}},tries:{"*":`press the button.`},render:({message:n,description:e,tone:i,action:s,...o})=>f.jsxs(f.Fragment,{children:[f.jsx(l,{onPress:()=>a(n??`Project saved`,{tone:i,description:e,action:s&&{label:s,onPress:()=>{}}}),children:`Show a message`}),f.jsx(r,{...o})]})}),h=t(d,`Toaster`,`Tone`),g=t(d,`Toaster`,`Actions`),_=[`Playground`,`Tone`,`Actions`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`playground("Toaster", {
  args: { message: "Project saved", description: "Everyone can see it now.", tone: "success", action: "Undo" },
  extras: {
    message: { type: "string", description: "The first thing \`toast()\` takes." },
    description: { type: "ReactNode", description: "More about it, under the message." },
    tone: { type: '"info" | "success" | "warning" | "danger"', description: 'A "danger" stays until someone closes it.' },
    action: { type: "string", description: "The text on a button. The message then stays until someone answers." },
  },
  tries: { "*": "press the button." },
  render: ({ message, description, tone, action, ...props }) => (
    <>
      <Button onPress={() => toast(message ?? "Project saved", { tone, description, action: action && { label: action, onPress: () => {} } })}>
        Show a message
      </Button>
      <Toaster {...props} />
    </>
  ),
})`,...m.parameters?.docs?.source},description:{story:`Every prop, with a control.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`grouped(doc, "Toaster", "Tone")`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`grouped(doc, "Toaster", "Actions")`,...g.parameters?.docs?.source}}}})))()}v();export{g as Actions,m as Playground,h as Tone,_ as __namedExportsOrder,p as default};