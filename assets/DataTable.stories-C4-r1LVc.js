import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{Dt as l,Nr as e,Xr as r,dt as i,ot as a}from"./iframe-PVF-oZyb.js";import{n as s,o}from"./playground-BTf9xbni.js";import{n as c,t}from"./grouped-BMvVb_cG.js";import{n as u,t as d}from"./DataTable.doc.stories-BCvt4FuD.js";var f,p,m,h,g,_,v,y,b;function x(){return(x=n((()=>{a(),s(),c(),u(),f=r(),p={title:`Data display/DataTable`,component:i,parameters:{layout:`padded`}},m=[`Harbor`,`Quay`,`Lighthouse`,`Pier`,`Marina`,`Breakwater`,`Dock 10`,`Dock 9`,`Ferry`,`Canal`,`Lock`,`Buoy`],h=[`Ana Silva`,`Ben Okafor`,`Chiara Lombardi`],g=m.map((n,l)=>({id:String(l+1),name:n,owner:h[l%3],isLate:l%4==1,budget:1200+l*7919%9e3})),_=o(`DataTable`,{args:{"aria-label":`Projects`,columns:void 0,rows:g,pageSize:5,searchLabel:`Search projects`,searchHelp:`Search by name, owner or budget.`,isSelectable:!0,allowsHidingColumns:!0,selectedKeys:[],selectionActions:`Delete button`},choices:{actions:{Button:f.jsx(e,{children:`New project`})},empty:{Message:f.jsx(l,{title:`No projects yet`,children:`They show up here once you make one.`})},selectionActions:{"Delete button":()=>f.jsx(e,{appearance:`danger`,children:`Delete`})},defaultSort:{"Name, A to Z":{column:`name`,direction:`ascending`},"Budget, highest first":{column:`budget`,direction:`descending`}}},ranges:{pageSize:[1,50]},off:{columns:`it holds functions.`,getKey:`it is a function.`},needs:{empty:{rows:[]},searchHelp:{search:`zebra`},selectionActions:{selectedKeys:[`1`]}},render:({rows:n,...l})=>f.jsx(i,{"aria-label":`Projects`,...l,rows:n,getKey:n=>n.id,columns:[{id:`name`,title:`Name`,value:n=>n.name,isRowHeader:!0},{id:`owner`,title:`Owner`,value:n=>n.owner},{id:`budget`,title:`Budget`,value:n=>n.budget,align:`end`}]})}),v=t(d,`DataTable`,`Features`),y=t(d,`DataTable`,`State`),b=[`Playground`,`Features`,`State`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`playground("DataTable", {
  args: {
    "aria-label": "Projects",
    columns: undefined,
    rows: projects,
    pageSize: 5,
    searchLabel: "Search projects",
    searchHelp: "Search by name, owner or budget.",
    isSelectable: true,
    allowsHidingColumns: true,
    selectedKeys: [],
    selectionActions: "Delete button",
  },
  choices: {
    actions: { Button: <Button>New project</Button> },
    empty: { Message: <Empty title="No projects yet">They show up here once you make one.</Empty> },
    selectionActions: { "Delete button": () => <Button appearance="danger">Delete</Button> },
    defaultSort: { "Name, A to Z": { column: "name", direction: "ascending" }, "Budget, highest first": { column: "budget", direction: "descending" } },
  },
  ranges: { pageSize: [1, 50] },
  off: { columns: "it holds functions.", getKey: "it is a function." },
  needs: { empty: { rows: [] }, searchHelp: { search: "zebra" }, selectionActions: { selectedKeys: ["1"] } },
  render: ({ rows, ...props }) => (
    <DataTable<Project>
      aria-label="Projects"
      {...props}
      rows={rows}
      getKey={(project) => project.id}
      columns={[
        { id: "name", title: "Name", value: (project) => project.name, isRowHeader: true },
        { id: "owner", title: "Owner", value: (project) => project.owner },
        { id: "budget", title: "Budget", value: (project) => project.budget, align: "end" },
      ]}
    />
  ),
})`,..._.parameters?.docs?.source},description:{story:`Every prop, with a control.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`grouped(doc, "DataTable", "Features")`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`grouped(doc, "DataTable", "State")`,...y.parameters?.docs?.source}}}})))()}x();export{v as Features,_ as Playground,y as State,b as __namedExportsOrder,p as default};