import{n as e,r}from"./rolldown-runtime-Dxh6kD9_.js";import{$n as h,Hn as t,Nr as i,Tr as m,Tt as o,Xr as s,an as c,kr as l,ot as u,sn as d,vi as f,yr as p}from"./iframe-PVF-oZyb.js";import{a,n}from"./playground-BTf9xbni.js";function g({people:e}){return _.jsx(c,{"aria-label":`Members`,items:e,max:4})}var _;function v(){return(v=e((()=>{u(),_=s()})))()}function y({people:e}){let[r,h]=b.useState(``),s=e.filter(({name:e})=>e.toLowerCase().includes(r.trim().toLowerCase())),u=s.slice(0,S);return x.jsxs(m,{direction:`row`,gap:`inline`,align:`center`,children:[x.jsx(c,{"aria-label":`Some of the members`,items:e.slice(0,3),size:`sm`}),x.jsxs(l,{trigger:x.jsxs(i,{appearance:`ghost`,size:`sm`,children:[e.length.toLocaleString(`en`),` members`]}),onOpenChange:()=>h(``),title:`Members`,actions:x.jsx(i,{appearance:`secondary`,slot:`close`,children:`Close`}),children:[x.jsx(t,{label:`Find someone`,value:r,onChange:h}),x.jsx(p,{role:`status`,size:`label`,color:`muted`,children:s.length===0?`Nobody has that name.`:`Showing ${u.length} of ${s.length.toLocaleString(`en`)}`}),x.jsx(m,{as:`ul`,dividers:!0,children:u.map(({id:e,name:r,src:h,role:t})=>x.jsx(o,{as:`li`,title:r,media:x.jsx(d,{name:r,src:h,isDecorative:!0}),children:t},e))})]})]})}var b,x,S;function C(){return(C=e((()=>{u(),b=f(),x=s(),S=50})))()}var w=r({Everyone:()=>N,InTable:()=>P,ManyPeople:()=>M,Sizes:()=>F,WithMax:()=>k,__namedExportsOrder:()=>I,default:()=>E}),T,E,D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{u(),v(),C(),n(),T=s(),E={title:`Data display/AvatarGroup`,component:c},D=[{name:`Ana Ruiz`,src:a.Sunset},{name:`Bo Chen`},{name:`Mia Wong`,src:a.Night},{name:`Dana van Dijk`},{name:`Eli Novak`},{name:`Femi Ade`},{name:`Gus Lind`}],O=[`Mia Wong`,`Bo Chen`,`Will Moss`,`Dana van Dijk`,`Eli Novak`].map(e=>({name:e})),k={render:()=>T.jsx(g,{people:D})},A=[`Owner`,`Can edit`,`Can view`],j=Array.from({length:1284},(e,r)=>({id:String(r),role:A[Math.min(r,2)],src:D[r]?.src,name:D[r]?.name??`${D[r%7].name.split(` `)[0]} ${D[Math.floor(r/7)%7].name.split(` `).at(-1)}`})),M={render:()=>T.jsx(y,{people:j})},N={render:()=>T.jsx(c,{"aria-label":`Reviewers`,items:D.slice(0,3)})},P={render:()=>T.jsx(h,{"aria-label":`Projects`,columns:[{id:`name`,title:`Project`,value:e=>e.name,isRowHeader:!0},{id:`people`,title:`People`,value:e=>e.total??e.people.length,cell:e=>T.jsx(c,{"aria-label":`People on ${e.name}`,items:e.people,total:e.total,max:3,size:`sm`})}],getKey:e=>e.name,rows:[{name:`Harbor`,people:D,total:void 0},{name:`Atlas`,people:D.slice(1,3),total:void 0},{name:`All staff`,people:D.slice(0,3),total:131}]})},F={render:()=>T.jsxs(m,{gap:`content`,children:[T.jsx(c,{"aria-label":`Small`,items:O,max:3,size:`sm`}),T.jsx(c,{"aria-label":`Medium`,items:O,max:3,size:`md`}),T.jsx(c,{"aria-label":`Large`,items:O,max:3,size:`lg`})]})},I=[`WithMax`,`ManyPeople`,`Everyone`,`InTable`,`Sizes`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{ render: () => <Members people={people} /> }`,...k.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{ render: () => <AllMembers people={crowd} /> }`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{ render: () => <AvatarGroup aria-label="Reviewers" items={people.slice(0, 3)} /> }`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Table
      aria-label="Projects"
      columns={[
        { id: "name", title: "Project", value: (project) => project.name, isRowHeader: true },
        {
          id: "people",
          title: "People",
          value: (project) => project.total ?? project.people.length,
          cell: (project) => <AvatarGroup aria-label={\`People on \${project.name}\`} items={project.people} total={project.total} max={3} size="sm" />,
        },
      ]}
      getKey={(project) => project.name}
      rows={[
        { name: "Harbor", people, total: undefined },
        { name: "Atlas", people: people.slice(1, 3), total: undefined },
        { name: "All staff", people: people.slice(0, 3), total: 131 },
      ]}
    />
  ),
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Stack gap="content">
      <AvatarGroup aria-label="Small" items={initials} max={3} size="sm" />
      <AvatarGroup aria-label="Medium" items={initials} max={3} size="md" />
      <AvatarGroup aria-label="Large" items={initials} max={3} size="lg" />
    </Stack>
  ),
}`,...F.parameters?.docs?.source}}}})))()}export{L as n,w as t};