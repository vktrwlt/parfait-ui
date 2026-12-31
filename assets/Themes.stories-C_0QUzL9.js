import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Dr as e,Nr as t,Tr as i,Xr as a,_r as o,ot as s,rr as c,tr as l,xr as u}from"./iframe-PVF-oZyb.js";var d=r({ForcedSections:()=>m,__namedExportsOrder:()=>h,default:()=>p}),f,p,m,h;function g(){return(g=n((()=>{s(),f=a(),p={title:`Foundations/Themes and density`,tags:[`!autodocs`]},m={render:()=>f.jsx(i,{direction:`row`,wrap:!0,children:[`light`,`dark`].map(n=>f.jsx(e,{"data-theme":n,padding:4,children:f.jsxs(u,{children:[f.jsxs(o,{level:2,children:[`Always `,n]}),f.jsx(c,{label:`Size (${n})`,defaultValue:`a`,options:[{value:`a`,label:`Small`},{value:`b`,label:`Large`}]}),f.jsx(l,{trigger:f.jsx(t,{appearance:`secondary`,children:`Open ${n} menu`}),items:[{label:`Copy`}]})]})},n))})},h=[`ForcedSections`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Stack direction="row" wrap>
      {(["light", "dark"] as const).map((theme) => (
        <Box key={theme} data-theme={theme} padding={4}>
          <Card>
            <Heading level={2}>Always {theme}</Heading>
            <Select
              label={\`Size (\${theme})\`}
              defaultValue="a"
              options={[
                { value: "a", label: "Small" },
                { value: "b", label: "Large" },
              ]}
            />
            <Menu trigger={<Button appearance="secondary">{\`Open \${theme} menu\`}</Button>} items={[{ label: "Copy" }]} />
          </Card>
        </Box>
      ))}
    </Stack>
  ),
}`,...m.parameters?.docs?.source},description:{story:`Sections can force a mode. What opens from them follows along.`,...m.parameters?.docs?.description}}}})))()}export{d as n,g as r,m as t};