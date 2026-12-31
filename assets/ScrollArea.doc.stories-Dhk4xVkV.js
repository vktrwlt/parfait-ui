import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Cr as e,Dr as t,Tr as i,Xr as a,_r as o,_t as s,ot as c,xr as l,yr as u}from"./iframe-PVF-oZyb.js";function d(n){return f.jsxs(l,{maxWidth:`sm`,children:[f.jsx(o,{level:3,children:`What's new`}),f.jsx(s,{"aria-label":`What's new`,size:`sm`,children:f.jsx(i,{children:n.notes.map(n=>f.jsx(u,{children:n},n))})})]})}var f;function p(){return(p=n((()=>{c(),f=a()})))()}var m=r({LongText:()=>_,Sizes:()=>v,__namedExportsOrder:()=>y,default:()=>g}),h,g,_,v,y;function b(){return(b=n((()=>{c(),p(),h=a(),g={title:`Layout/ScrollArea`,component:s,parameters:{layout:`padded`}},_={render:()=>h.jsx(d,{notes:Array.from({length:12},(n,r)=>`Change ${r+1}: lists load faster and keep their place.`)})},v={render:()=>h.jsxs(e,{columns:{base:1,md:3},align:`start`,children:[h.jsx(t,{border:`default`,radius:`surface`,children:h.jsx(s,{size:`sm`,"aria-label":`Changes, sm`,children:h.jsx(i,{padding:4,children:Array.from({length:16},(n,r)=>h.jsxs(u,{children:[`Change `,r+1]},r))})})}),h.jsx(t,{border:`default`,radius:`surface`,children:h.jsx(s,{size:`md`,"aria-label":`Changes, md`,children:h.jsx(i,{padding:4,children:Array.from({length:16},(n,r)=>h.jsxs(u,{children:[`Change `,r+1]},r))})})}),h.jsx(t,{border:`default`,radius:`surface`,children:h.jsx(s,{size:`lg`,"aria-label":`Changes, lg`,children:h.jsx(i,{padding:4,children:Array.from({length:16},(n,r)=>h.jsxs(u,{children:[`Change `,r+1]},r))})})})]})},y=[`LongText`,`Sizes`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:"{\n  render: () => <ReleaseNotes notes={Array.from({ length: 12 }, (_, i) => `Change ${i + 1}: lists load faster and keep their place.`)} />,\n}",..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Grid columns={{ base: 1, md: 3 }} align="start">
      <Box border="default" radius="surface">
        <ScrollArea size="sm" aria-label="Changes, sm">
          <Stack padding={4}>
            {Array.from({ length: 16 }, (_, i) => (
              <Text key={i}>Change {i + 1}</Text>
            ))}
          </Stack>
        </ScrollArea>
      </Box>
      <Box border="default" radius="surface">
        <ScrollArea size="md" aria-label="Changes, md">
          <Stack padding={4}>
            {Array.from({ length: 16 }, (_, i) => (
              <Text key={i}>Change {i + 1}</Text>
            ))}
          </Stack>
        </ScrollArea>
      </Box>
      <Box border="default" radius="surface">
        <ScrollArea size="lg" aria-label="Changes, lg">
          <Stack padding={4}>
            {Array.from({ length: 16 }, (_, i) => (
              <Text key={i}>Change {i + 1}</Text>
            ))}
          </Stack>
        </ScrollArea>
      </Box>
    </Grid>
  ),
}`,...v.parameters?.docs?.source}}}})))()}export{b as n,m as t};