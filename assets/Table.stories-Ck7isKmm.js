import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{$n as s,Xr as e,ot as r}from"./iframe-PVF-oZyb.js";import{n as i,o}from"./playground-BTf9xbni.js";import{n as a,t}from"./grouped-BMvVb_cG.js";import{n as c,t as l}from"./Table.doc.stories-DpctgyI-.js";var u,d,f,p,m;function h(){return(h=n((()=>{r(),i(),a(),c(),u=e(),d={title:`Data display/Table`,component:s,parameters:{layout:`padded`}},f=o(`Table`,{args:{"aria-label":`Invoices`,title:`Amount`,align:`end`,isRowHeader:!0,rows:[{id:`INV-104`,amount:1240},{id:`INV-105`,amount:86.5}]},parts:{title:`Table.Column.children`,align:`Table.Cell.align`,isRowHeader:`Table.Cell.isRowHeader`},off:{columns:`it takes functions that say what to show.`},render:({title:n=`Amount`,align:e,isRowHeader:r,rows:i,...o})=>u.jsx(s,{"aria-label":`Invoices`,...o,rows:i,getKey:n=>n.id,columns:[{id:`id`,title:`Invoice`,value:n=>n.id,isRowHeader:r},{id:`amount`,title:n,value:n=>n.amount,align:e}]})}),p=t(l,`Table`,`Alignment`),m=[`Playground`,`Alignment`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`playground("Table", {
  args: {
    "aria-label": "Invoices",
    title: "Amount",
    align: "end",
    isRowHeader: true,
    rows: [
      { id: "INV-104", amount: 1240 },
      { id: "INV-105", amount: 86.5 },
    ],
  },
  parts: { title: "Table.Column.children", align: "Table.Cell.align", isRowHeader: "Table.Cell.isRowHeader" },
  off: { columns: "it takes functions that say what to show." },
  render: ({ title = "Amount", align, isRowHeader, rows, ...props }) => (
    <Table
      aria-label="Invoices"
      {...props}
      rows={rows as { id: string; amount: number }[]}
      getKey={(row) => row.id}
      columns={[
        { id: "id", title: "Invoice", value: (row) => row.id, isRowHeader },
        { id: "amount", title, value: (row) => row.amount, align },
      ]}
    />
  ),
})`,...f.parameters?.docs?.source},description:{story:`Every prop, with a control.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`grouped(doc, "Table", "Alignment")`,...p.parameters?.docs?.source}}}})))()}h();export{p as Alignment,f as Playground,m as __namedExportsOrder,d as default};