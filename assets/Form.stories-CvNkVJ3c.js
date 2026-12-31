import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{Nr as l,Xr as e,jr as r,ot as i,st as a}from"./iframe-PVF-oZyb.js";import{n as s,o}from"./playground-BTf9xbni.js";import{n as c,t}from"./grouped-BMvVb_cG.js";import{n as u,t as d}from"./Form.doc.stories-B8w1UGZj.js";var f,p,m,h,g,_;function v(){return(v=n((()=>{i(),s(),c(),u(),f=e(),p={title:`Inputs/Form`,component:a},m=o(`Form`,{args:{"aria-label":`Sign up`,submit:`Sign up`},parts:{submit:`Button.children`,isPending:`Button.isPending`},off:{children:`it holds fields.`,actions:`it takes buttons.`},render:({submit:n,isPending:e,...i})=>f.jsxs(a,{...i,onSubmit:n=>n.preventDefault(),actions:f.jsx(l,{type:`submit`,isPending:e,children:n}),children:[f.jsx(r,{label:`Name`,name:`name`,isRequired:!0}),f.jsx(r,{label:`Email`,name:`email`,type:`email`,isRequired:!0})]})}),h=t(d,`Form`,`Length`),g=t(d,`Form`,`Actions`),_=[`Playground`,`Length`,`Actions`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`playground("Form", {
  args: { "aria-label": "Sign up", submit: "Sign up" },
  parts: { submit: "Button.children", isPending: "Button.isPending" },
  off: { children: "it holds fields.", actions: "it takes buttons." },
  render: ({ submit, isPending, ...props }) => (
    <Form
      {...props}
      onSubmit={(event) => event.preventDefault()}
      actions={
        <Button type="submit" isPending={isPending}>
          {submit}
        </Button>
      }
    >
      <Field label="Name" name="name" isRequired />
      <Field label="Email" name="email" type="email" isRequired />
    </Form>
  ),
})`,...m.parameters?.docs?.source},description:{story:`Every prop, with a control.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`grouped(doc, "Form", "Length")`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`grouped(doc, "Form", "Actions")`,...g.parameters?.docs?.source}}}})))()}v();export{g as Actions,h as Length,m as Playground,_ as __namedExportsOrder,p as default};