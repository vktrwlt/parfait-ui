import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{Ft as c,Nr as e,Xr as r,ot as i}from"./iframe-PVF-oZyb.js";import{n as a,o}from"./playground-BTf9xbni.js";import{n as s,t}from"./grouped-BMvVb_cG.js";import{n as l,t as u}from"./Drawer.doc.stories-CyMARXev.js";var d,f,p,m,h;function g(){return(g=n((()=>{i(),a(),s(),l(),d=r(),f={title:`Surfaces/Drawer`,component:c},p=o(`Drawer`,{args:{isDismissable:!0,title:`Edit project`,children:`The page stays in sight beside the drawer.`},off:{isEntering:`the drawer sets it while it opens.`},needs:{"*":{isOpen:!0}},tries:{isDismissable:`open it, then click outside.`,isKeyboardDismissDisabled:`open it, then press Escape.`},render:n=>d.jsx(c,{trigger:d.jsx(e,{appearance:`secondary`,children:`Edit project`}),actions:d.jsxs(d.Fragment,{children:[d.jsx(e,{appearance:`ghost`,slot:`close`,children:`Cancel`}),d.jsx(e,{slot:`close`,children:`Save`})]}),...n})}),m=t(u,`Drawer`,`Placement`),h=[`Playground`,`Placement`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`playground("Drawer", {
  args: { isDismissable: true, title: "Edit project", children: "The page stays in sight beside the drawer." },
  off: { isEntering: "the drawer sets it while it opens." },
  needs: { "*": { isOpen: true } },
  tries: { isDismissable: "open it, then click outside.", isKeyboardDismissDisabled: "open it, then press Escape." },
  render: (props) => (
    <Drawer
      trigger={<Button appearance="secondary">Edit project</Button>}
      actions={
        <>
          <Button appearance="ghost" slot="close">
            Cancel
          </Button>
          <Button slot="close">Save</Button>
        </>
      }
      {...props}
    />
  ),
})`,...p.parameters?.docs?.source},description:{story:`Every prop, with a control.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`grouped(doc, "Drawer", "Placement")`,...m.parameters?.docs?.source}}}})))()}g();export{m as Placement,p as Playground,h as __namedExportsOrder,f as default};