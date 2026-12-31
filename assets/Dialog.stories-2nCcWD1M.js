import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{Nr as c,Xr as e,kr as r,ot as i}from"./iframe-PVF-oZyb.js";import{n as a,o}from"./playground-BTf9xbni.js";import{n as s,t}from"./grouped-BMvVb_cG.js";import{n as l,t as u}from"./Dialog.doc.stories-UAWR8s_z.js";var d,f,p,m,h,g;function _(){return(_=n((()=>{i(),a(),s(),l(),d=e(),f={title:`Surfaces/Dialog`,component:r,argTypes:{size:{control:`inline-radio`,options:[`sm`,`md`,`lg`]}}},p=o(`Dialog`,{args:{isDismissable:!0,title:`Rename project`,children:`Everyone in the project sees the new name.`},off:{isEntering:`the dialog sets it while it opens.`},needs:{"*":{isOpen:!0}},tries:{isDismissable:`open it, then click outside.`,isKeyboardDismissDisabled:`open it, then press Escape.`},render:n=>d.jsx(r,{trigger:d.jsx(c,{children:`Rename project`}),actions:d.jsxs(d.Fragment,{children:[d.jsx(c,{appearance:`ghost`,slot:`close`,children:`Cancel`}),d.jsx(c,{slot:`close`,children:`Rename`})]}),...n})}),m=t(u,`Dialog`,`Size`),h=t(u,`Dialog`,`Content`),g=[`Playground`,`Size`,`Content`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`playground("Dialog", {
  args: { isDismissable: true, title: "Rename project", children: "Everyone in the project sees the new name." },
  off: { isEntering: "the dialog sets it while it opens." },
  needs: { "*": { isOpen: true } },
  tries: { isDismissable: "open it, then click outside.", isKeyboardDismissDisabled: "open it, then press Escape." },
  render: (props) => (
    <Dialog
      trigger={<Button>Rename project</Button>}
      actions={
        <>
          <Button appearance="ghost" slot="close">
            Cancel
          </Button>
          <Button slot="close">Rename</Button>
        </>
      }
      {...props}
    />
  ),
})`,...p.parameters?.docs?.source},description:{story:`Every prop, with a control.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`grouped(doc, "Dialog", "Size")`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`grouped(doc, "Dialog", "Content")`,...h.parameters?.docs?.source}}}})))()}_();export{h as Content,p as Playground,m as Size,g as __namedExportsOrder,f as default};