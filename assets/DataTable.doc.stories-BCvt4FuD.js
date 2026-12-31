import{n as e,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Dt as n,Nr as t,Xr as i,dt as a,ot as o,pr as s,vi as c}from"./iframe-PVF-oZyb.js";function l(e){return u.jsx(a,{"aria-label":`Projects`,columns:d,rows:e.projects,getKey:e=>e.id,defaultSort:{column:`name`,direction:`ascending`},searchLabel:`Search projects`,searchHelp:`Search by name, owner, status or budget.`,pageSize:5,isSelectable:!0,selectionActions:r=>u.jsx(t,{appearance:`danger`,onPress:()=>e.onDelete(r),children:`Delete`}),allowsHidingColumns:!0,isLoading:e.isLoading})}var u,d;function f(){return(f=e((()=>{o(),u=i(),d=[{id:`name`,title:`Name`,value:e=>e.name,isRowHeader:!0},{id:`owner`,title:`Owner`,value:e=>e.owner},{id:`status`,title:`Status`,value:e=>e.isLate?`Late`:`On time`,cell:e=>u.jsx(s,{tone:e.isLate?`warning`:`success`,children:e.isLate?`Late`:`On time`})},{id:`budget`,title:`Budget`,value:e=>e.budget,formatOptions:{style:`currency`,currency:`EUR`},align:`end`}]})))()}function p({customers:e}){let[r,n]=m.useState(``);return h.jsx(a,{"aria-label":`Customers`,rows:e,getKey:e=>e.id,columns:[{id:`name`,title:`Name`,value:e=>e.name,isRowHeader:!0},{id:`city`,title:`City`,value:e=>e.city}],pageSize:5,searchLabel:`Search customers`,searchHelp:`Search by name or city.`,search:r,onSearchChange:n,actions:h.jsx(t,{appearance:`secondary`,onPress:()=>n(`Lisbon`),children:`Only Lisbon`})})}var m,h;function g(){return(g=e((()=>{o(),m=c(),h=i()})))()}function _(e){return v.jsx(a,{"aria-label":`Invoices`,rows:e.invoices,getKey:e=>e.id,columns:[{id:`id`,title:`Number`,value:e=>e.id,isRowHeader:!0},{id:`total`,title:`Total`,value:e=>e.total,align:`end`}],empty:v.jsx(n,{title:`No invoices yet`,actions:v.jsx(t,{onPress:e.onCreate,children:`New invoice`}),children:`They show up here once you send one.`})})}var v;function y(){return(y=e((()=>{o(),v=i()})))()}var b=r({Controlled:()=>j,Full:()=>D,Loading:()=>O,NoMatches:()=>M,NoRows:()=>k,Searchable:()=>P,Selectable:()=>F,Sortable:()=>N,Ticked:()=>I,__namedExportsOrder:()=>L,default:()=>C}),x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{o(),x=c(),f(),g(),y(),S=i(),C={title:`Data display/DataTable`,component:a,parameters:{layout:`padded`}},w=[`Harbor`,`Quay`,`Lighthouse`,`Pier`,`Marina`,`Breakwater`,`Dock 10`,`Dock 9`,`Ferry`,`Canal`,`Lock`,`Buoy`],T=[`Ana Silva`,`Ben Okafor`,`Chiara Lombardi`],E=w.map((e,r)=>({id:String(r+1),name:e,owner:T[r%3],isLate:r%4==1,budget:1200+r*7919%9e3})),D={render:()=>S.jsx(l,{projects:E,onDelete:()=>{}})},O={render:()=>S.jsx(l,{projects:[],isLoading:!0,onDelete:()=>{}})},k={render:()=>S.jsx(_,{invoices:[],onCreate:()=>{}})},A=[`Ana Silva`,`Ben Okafor`,`Chiara Lombardi`,`Deepak Nair`,`Elif Yilmaz`,`Felix Wagner`,`Greta Eriksen`].map((e,r)=>({id:String(1041+r),name:e,city:[`Lisbon`,`Lagos`,`Milan`][r%3]})),j={render:()=>S.jsx(p,{customers:A})},M={render:function(){let[e,r]=x.useState(`Harbour`);return S.jsx(a,{"aria-label":`Projects`,columns:[{id:`name`,title:`Name`,value:e=>e.name,isRowHeader:!0},{id:`owner`,title:`Owner`,value:e=>e.owner}],rows:[{id:`1`,name:`Harbor`,owner:`Ana Silva`},{id:`2`,name:`Quay`,owner:`Ben Okafor`}],getKey:e=>e.id,searchLabel:`Search projects`,searchHelp:`Check the spelling, or search by name or owner.`,search:e,onSearchChange:r})}},N={render:()=>S.jsx(a,{"aria-label":`Projects`,columns:[{id:`name`,title:`Name`,value:e=>e.name,isRowHeader:!0},{id:`owner`,title:`Owner`,value:e=>e.owner}],rows:[{id:`1`,name:`Harbor`,owner:`Ana Silva`},{id:`2`,name:`Quay`,owner:`Ben Okafor`}],getKey:e=>e.id})},P={render:()=>S.jsx(a,{"aria-label":`Projects`,columns:[{id:`name`,title:`Name`,value:e=>e.name,isRowHeader:!0},{id:`owner`,title:`Owner`,value:e=>e.owner}],rows:[{id:`1`,name:`Harbor`,owner:`Ana Silva`},{id:`2`,name:`Quay`,owner:`Ben Okafor`}],getKey:e=>e.id,searchLabel:`Search projects`})},F={render:()=>S.jsx(a,{"aria-label":`Projects`,columns:[{id:`name`,title:`Name`,value:e=>e.name,isRowHeader:!0},{id:`owner`,title:`Owner`,value:e=>e.owner}],rows:[{id:`1`,name:`Harbor`,owner:`Ana Silva`},{id:`2`,name:`Quay`,owner:`Ben Okafor`}],getKey:e=>e.id,isSelectable:!0,selectionActions:()=>S.jsx(t,{appearance:`danger`,children:`Delete`})})},I={render:function(){let[e,r]=x.useState([`1`,`3`]);return S.jsx(a,{"aria-label":`Projects`,columns:[{id:`name`,title:`Name`,value:e=>e.name,isRowHeader:!0},{id:`owner`,title:`Owner`,value:e=>e.owner}],rows:[{id:`1`,name:`Harbor`,owner:`Ana Silva`},{id:`2`,name:`Quay`,owner:`Ben Okafor`},{id:`3`,name:`Pier`,owner:`Ana Silva`}],getKey:e=>e.id,isSelectable:!0,selectedKeys:e,onSelectionChange:r,selectionActions:()=>S.jsx(t,{appearance:`danger`,children:`Delete`})})}},L=[`Full`,`Loading`,`NoRows`,`Controlled`,`NoMatches`,`Sortable`,`Searchable`,`Selectable`,`Ticked`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{ render: () => <ProjectTable projects={projects} onDelete={() => {}} /> }`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{ render: () => <ProjectTable projects={[]} isLoading onDelete={() => {}} /> }`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{ render: () => <InvoiceTable invoices={[]} onCreate={() => {}} /> }`,...k.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{ render: () => <CustomerTable customers={customers} /> }`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [search, setSearch] = useState("Harbour");
    return (
      <DataTable
        aria-label="Projects"
        columns={[
          { id: "name", title: "Name", value: (p) => p.name, isRowHeader: true },
          { id: "owner", title: "Owner", value: (p) => p.owner },
        ]}
        rows={[
          { id: "1", name: "Harbor", owner: "Ana Silva" },
          { id: "2", name: "Quay", owner: "Ben Okafor" },
        ]}
        getKey={(p) => p.id}
        searchLabel="Search projects"
        searchHelp="Check the spelling, or search by name or owner."
        search={search}
        onSearchChange={setSearch}
      />
    );
  },
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => (
    <DataTable
      aria-label="Projects"
      columns={[
        { id: "name", title: "Name", value: (p) => p.name, isRowHeader: true },
        { id: "owner", title: "Owner", value: (p) => p.owner },
      ]}
      rows={[
        { id: "1", name: "Harbor", owner: "Ana Silva" },
        { id: "2", name: "Quay", owner: "Ben Okafor" },
      ]}
      getKey={(p) => p.id}
    />
  ),
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () => (
    <DataTable
      aria-label="Projects"
      columns={[
        { id: "name", title: "Name", value: (p) => p.name, isRowHeader: true },
        { id: "owner", title: "Owner", value: (p) => p.owner },
      ]}
      rows={[
        { id: "1", name: "Harbor", owner: "Ana Silva" },
        { id: "2", name: "Quay", owner: "Ben Okafor" },
      ]}
      getKey={(p) => p.id}
      searchLabel="Search projects"
    />
  ),
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => (
    <DataTable
      aria-label="Projects"
      columns={[
        { id: "name", title: "Name", value: (p) => p.name, isRowHeader: true },
        { id: "owner", title: "Owner", value: (p) => p.owner },
      ]}
      rows={[
        { id: "1", name: "Harbor", owner: "Ana Silva" },
        { id: "2", name: "Quay", owner: "Ben Okafor" },
      ]}
      getKey={(p) => p.id}
      isSelectable
      selectionActions={() => <Button appearance="danger">Delete</Button>}
    />
  ),
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [keys, setKeys] = useState(["1", "3"]);
    return (
      <DataTable
        aria-label="Projects"
        columns={[
          { id: "name", title: "Name", value: (p) => p.name, isRowHeader: true },
          { id: "owner", title: "Owner", value: (p) => p.owner },
        ]}
        rows={[
          { id: "1", name: "Harbor", owner: "Ana Silva" },
          { id: "2", name: "Quay", owner: "Ben Okafor" },
          { id: "3", name: "Pier", owner: "Ana Silva" },
        ]}
        getKey={(p) => p.id}
        isSelectable
        selectedKeys={keys}
        onSelectionChange={setKeys}
        selectionActions={() => <Button appearance="danger">Delete</Button>}
      />
    );
  },
}`,...I.parameters?.docs?.source}}}})))()}export{R as n,b as t};