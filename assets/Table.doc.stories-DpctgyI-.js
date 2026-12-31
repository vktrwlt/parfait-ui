import{n as e,r}from"./rolldown-runtime-Dxh6kD9_.js";import{$n as n,Nr as t,Xr as i,ot as a,pr as o}from"./iframe-PVF-oZyb.js";function s({invoices:e,onOpen:r}){return c.jsx(n,{"aria-label":`Invoices`,rows:e,getKey:e=>e.id,columns:[{id:`id`,title:`Invoice`,value:e=>e.id,isRowHeader:!0},{id:`status`,title:`Status`,value:e=>e.status,cell:({status:e})=>c.jsx(o,{tone:e===`Paid`?`success`:`warning`,children:e})},{id:`amount`,title:`Amount`,value:e=>e.amount,formatOptions:{style:`currency`,currency:`USD`},align:`end`},{id:`actions`,title:`Actions`,align:`end`,cell:({id:e})=>c.jsx(t,{appearance:`ghost`,size:`sm`,"aria-label":`Open ${e}`,onPress:()=>r(e),children:`Open`})}]})}var c;function l(){return(l=e((()=>{a(),c=i()})))()}var u=r({Plain:()=>m,WithActions:()=>p,__namedExportsOrder:()=>h,default:()=>f}),d,f,p,m,h;function g(){return(g=e((()=>{a(),l(),d=i(),f={title:`Data display/Table`,component:n,parameters:{layout:`padded`}},p={render:()=>d.jsx(s,{onOpen:()=>{},invoices:[{id:`INV-104`,status:`Paid`,amount:1240},{id:`INV-105`,status:`Due`,amount:86.5}]})},m={render:()=>d.jsx(n,{"aria-label":`Prices`,rows:[{plan:`Free`,support:`No`,price:`$0`},{plan:`Team`,support:`Yes`,price:`$12`}],getKey:e=>e.plan,columns:[{id:`plan`,title:`Plan`,value:e=>e.plan,isRowHeader:!0},{id:`support`,title:`Support`,value:e=>e.support,align:`center`},{id:`price`,title:`Price`,value:e=>e.price,align:`end`}]})},h=[`WithActions`,`Plain`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Invoices
      onOpen={() => {}}
      invoices={[
        { id: "INV-104", status: "Paid", amount: 1240 },
        { id: "INV-105", status: "Due", amount: 86.5 },
      ]}
    />
  ),
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Table
      aria-label="Prices"
      rows={[
        { plan: "Free", support: "No", price: "$0" },
        { plan: "Team", support: "Yes", price: "$12" },
      ]}
      getKey={(row) => row.plan}
      columns={[
        { id: "plan", title: "Plan", value: (row) => row.plan, isRowHeader: true },
        { id: "support", title: "Support", value: (row) => row.support, align: "center" },
        { id: "price", title: "Price", value: (row) => row.price, align: "end" },
      ]}
    />
  ),
}`,...m.parameters?.docs?.source}}}})))()}export{g as n,u as t};