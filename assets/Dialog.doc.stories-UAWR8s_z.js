import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{$n as e,Nr as t,Xr as i,jr as a,kr as o,ot as s}from"./iframe-PVF-oZyb.js";var c=r({Confirmation:()=>f,Large:()=>m,LongContent:()=>p,WithForm:()=>d,__namedExportsOrder:()=>h,default:()=>u}),l,u,d,f,p,m,h;function g(){return(g=n((()=>{s(),l=i(),u={title:`Surfaces/Dialog`,component:o,argTypes:{size:{control:`inline-radio`,options:[`sm`,`md`,`lg`]}}},d={render:n=>l.jsx(o,{trigger:l.jsx(t,{children:`Rename project`}),title:`Rename project`,...n,actions:l.jsxs(l.Fragment,{children:[l.jsx(t,{appearance:`ghost`,slot:`close`,children:`Cancel`}),l.jsx(t,{slot:`close`,children:`Rename`})]}),children:l.jsx(a,{label:`Name`,autoFocus:!0,defaultValue:`Harbor`})})},f={args:{role:`alertdialog`,size:`sm`},render:n=>l.jsx(o,{trigger:l.jsx(t,{appearance:`danger`,children:`Delete project`}),title:`Delete this project?`,...n,actions:l.jsxs(l.Fragment,{children:[l.jsx(t,{appearance:`ghost`,slot:`close`,autoFocus:!0,children:`Keep it`}),l.jsx(t,{appearance:`danger`,slot:`close`,children:`Delete`})]}),children:`You can't undo this.`})},p={render:n=>l.jsx(o,{trigger:l.jsx(t,{appearance:`secondary`,children:`Read terms`}),title:`Terms`,...n,actions:l.jsx(t,{slot:`close`,children:`Done`}),children:Array.from({length:40},(n,r)=>l.jsxs(`p`,{children:[`Paragraph `,r+1]},r))})},m={render:()=>l.jsx(o,{trigger:l.jsx(t,{appearance:`secondary`,children:`Compare plans`}),title:`Compare plans`,size:`lg`,actions:l.jsx(t,{slot:`close`,children:`Done`}),children:l.jsx(e,{"aria-label":`Plans`,rows:[{plan:`Free`,price:`$0`},{plan:`Team`,price:`$12`}],getKey:n=>n.plan,columns:[{id:`plan`,title:`Plan`,value:n=>n.plan,isRowHeader:!0},{id:`price`,title:`Price`,value:n=>n.price,align:`end`}]})})},h=[`WithForm`,`Confirmation`,`LongContent`,`Large`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <Dialog
      trigger={<Button>Rename project</Button>}
      title="Rename project"
      {...args}
      actions={
        <>
          <Button appearance="ghost" slot="close">
            Cancel
          </Button>
          <Button slot="close">Rename</Button>
        </>
      }
    >
      <Field label="Name" autoFocus defaultValue="Harbor" />
    </Dialog>
  ),
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: { role: "alertdialog", size: "sm" },
  render: (args) => (
    <Dialog
      trigger={<Button appearance="danger">Delete project</Button>}
      title="Delete this project?"
      {...args}
      actions={
        <>
          <Button appearance="ghost" slot="close" autoFocus>
            Keep it
          </Button>
          <Button appearance="danger" slot="close">
            Delete
          </Button>
        </>
      }
    >
      You can't undo this.
    </Dialog>
  ),
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <Dialog trigger={<Button appearance="secondary">Read terms</Button>} title="Terms" {...args} actions={<Button slot="close">Done</Button>}>
      {Array.from({ length: 40 }, (_, i) => (
        <p key={i}>Paragraph {i + 1}</p>
      ))}
    </Dialog>
  ),
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Dialog trigger={<Button appearance="secondary">Compare plans</Button>} title="Compare plans" size="lg" actions={<Button slot="close">Done</Button>}>
      <Table
        aria-label="Plans"
        rows={[
          { plan: "Free", price: "$0" },
          { plan: "Team", price: "$12" },
        ]}
        getKey={(row) => row.plan}
        columns={[
          { id: "plan", title: "Plan", value: (row) => row.plan, isRowHeader: true },
          { id: "price", title: "Price", value: (row) => row.price, align: "end" },
        ]}
      />
    </Dialog>
  ),
}`,...m.parameters?.docs?.source}}}})))()}export{g as n,c as t};