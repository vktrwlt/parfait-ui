import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Fr as e,Tr as t,Vr as i,Xr as a,Yr as o,ot as s,qt as c,vi as l}from"./iframe-PVF-oZyb.js";function u(n){return d.jsx(c,{"aria-label":`View`,isRequired:!0,value:[n.view],onChange:([r])=>r&&n.onChange(r),options:[{value:`list`,label:`List`},{value:`board`,label:`Board`},{value:`calendar`,label:`Calendar`}]})}var d;function f(){return(f=n((()=>{s(),d=a()})))()}function p(n){return m.jsx(c,{"aria-label":`Text style`,allowsMultiple:!0,isIconOnly:!0,defaultValue:[`bold`],onChange:n.onChange,options:[{value:`bold`,label:`Bold`,icon:m.jsx(e,{})},{value:`italic`,label:`Italic`,icon:m.jsx(i,{})}]})}var m;function h(){return(h=n((()=>{o(),s(),m=a()})))()}var g=r({Disabled:()=>C,Multiple:()=>x,PickOne:()=>b,Sizes:()=>S,__namedExportsOrder:()=>w,default:()=>y}),_,v,y,b,x,S,C,w;function T(){return(T=n((()=>{s(),_=l(),f(),h(),v=a(),y={title:`Inputs/ToggleGroup`,component:c},b={render:function(){let[n,r]=_.useState(`board`);return v.jsx(u,{view:n,onChange:r})}},x={render:()=>v.jsx(p,{onChange:()=>{}})},S={render:()=>v.jsxs(t,{children:[v.jsx(c,{"aria-label":`View, small`,size:`sm`,defaultValue:[`list`],options:[{value:`list`,label:`List`},{value:`board`,label:`Board`}]}),v.jsx(c,{"aria-label":`View, medium`,size:`md`,defaultValue:[`list`],options:[{value:`list`,label:`List`},{value:`board`,label:`Board`}]}),v.jsx(c,{"aria-label":`View, large`,size:`lg`,defaultValue:[`list`],options:[{value:`list`,label:`List`},{value:`board`,label:`Board`}]})]})},C={render:()=>v.jsx(c,{"aria-label":`View`,isDisabled:!0,defaultValue:[`list`],options:[{value:`list`,label:`List`},{value:`board`,label:`Board`}]})},w=[`PickOne`,`Multiple`,`Sizes`,`Disabled`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [view, setView] = useState("board");
    return <ViewPicker view={view} onChange={setView} />;
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{ render: () => <TextStyle onChange={() => {}} /> }`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Stack>
      <ToggleGroup
        aria-label="View, small"
        size="sm"
        defaultValue={["list"]}
        options={[
          { value: "list", label: "List" },
          { value: "board", label: "Board" },
        ]}
      />
      <ToggleGroup
        aria-label="View, medium"
        size="md"
        defaultValue={["list"]}
        options={[
          { value: "list", label: "List" },
          { value: "board", label: "Board" },
        ]}
      />
      <ToggleGroup
        aria-label="View, large"
        size="lg"
        defaultValue={["list"]}
        options={[
          { value: "list", label: "List" },
          { value: "board", label: "Board" },
        ]}
      />
    </Stack>
  ),
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => (
    <ToggleGroup
      aria-label="View"
      isDisabled
      defaultValue={["list"]}
      options={[
        { value: "list", label: "List" },
        { value: "board", label: "Board" },
      ]}
    />
  ),
}`,...C.parameters?.docs?.source}}}})))()}export{T as n,g as t};