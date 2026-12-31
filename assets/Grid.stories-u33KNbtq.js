import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{Cr as c,Xr as e,ot as a,xr as i}from"./iframe-PVF-oZyb.js";import{r,t}from"./Grid.doc.stories-D9p2NlEK.js";import{n as s,o}from"./playground-BTf9xbni.js";import{n as l,t as u}from"./grouped-BMvVb_cG.js";var d,f,p,m,h;function g(){return(g=n((()=>{a(),s(),l(),r(),d=e(),f={title:`Layout/Grid`,component:c},p=o(`Grid`,{args:{columns:3},off:{children:`it holds anything.`},render:n=>d.jsx(c,{...n,children:[`One`,`Two`,`Three`,`Four`,`Five`].map(n=>d.jsx(i,{padding:4,children:n},n))})}),m=u(t,`Grid`,`Columns`),h=[`Playground`,`Columns`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`playground("Grid", {
  args: { columns: 3 },
  off: { children: "it holds anything." },
  render: (props) => (
    <Grid {...props}>
      {["One", "Two", "Three", "Four", "Five"].map((text) => (
        <Card key={text} padding={4}>
          {text}
        </Card>
      ))}
    </Grid>
  ),
})`,...p.parameters?.docs?.source},description:{story:`Every prop, with a control.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`grouped(doc, "Grid", "Columns")`,...m.parameters?.docs?.source}}}})))()}g();export{m as Columns,p as Playground,h as __namedExportsOrder,f as default};