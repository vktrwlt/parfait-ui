import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Dr as e,Nr as m,Tr as d,Xr as a,_r as o,jr as s,ot as c,xr as l,yr as u}from"./iframe-PVF-oZyb.js";import{i,n as f,r as p,t}from"./ownTokens-BU583W7V.js";import{n as h,t as g}from"./sticky-header-C7iDV92M.js";function _(){return v.jsx(e,{bg:`accentSubtle`,radius:`md`,padding:4,maxWidth:`sm`,children:v.jsx(u,{children:`Press Tab to move between fields.`})})}var v;function y(){return(y=n((()=>{c(),v=a()})))()}function b(){return x.jsxs(d,{gap:`choices`,children:[x.jsx(e,{bg:C.bg.dayShift,radius:`control`,padding:3,children:x.jsx(u,{color:C.fg.dayShift,children:`Day shift, 7:00 to 15:00`})}),x.jsx(e,{bg:C.bg.nightShift,radius:`control`,padding:3,children:x.jsx(u,{color:C.fg.nightShift,children:`Night shift, 23:00 to 7:00`})})]})}var x,S,C;function w(){return(w=n((()=>{c(),p(),x=a(),{defineTokens:S}=f({prefix:`orders`}),C=S(`planner`,{bg:{nightShift:{light:i.blue50,dark:i.blue900},dayShift:t.bg.subtle},fg:{nightShift:{light:i.blue700,dark:i.blue300},dayShift:t.fg.default}})})))()}var T=r({Bordered:()=>k,FocusWithin:()=>I,Hovered:()=>F,OwnColor:()=>j,Raised:()=>A,ReadingWidth:()=>N,StickyHeader:()=>M,Tinted:()=>O,__namedExportsOrder:()=>L,default:()=>D}),E,D,O,k,A,j,M,N,P,F,I,L;function R(){return(R=n((()=>{c(),y(),w(),h(),E=a(),D={title:`Layout/Box`,component:e},O={render:()=>E.jsx(_,{})},k={render:()=>E.jsx(e,{border:`default`,radius:`surface`,padding:4,children:E.jsx(u,{children:`A quiet area.`})})},A={render:()=>E.jsx(e,{bg:`default`,border:`default`,radius:`surface`,shadow:`sm`,padding:4,children:E.jsx(u,{children:`On top of the page.`})})},j={render:()=>E.jsx(b,{})},M={render:()=>E.jsx(g,{})},N={render:()=>E.jsx(e,{maxWidth:`sm`,children:E.jsx(u,{children:`Lines stop here on a wide screen, so the eye finds the start of the next one without searching for it.`})})},P=[{name:`Orders in May`,changed:`2 days ago`},{name:`Late deliveries`,changed:`Last week`},{name:`Refunds by country`,changed:`3 weeks ago`}],F={render:()=>E.jsx(e,{border:`default`,radius:`surface`,padding:2,children:E.jsx(d,{as:`ul`,gap:1,children:P.map(({name:n,changed:r})=>E.jsxs(d,{as:`li`,direction:`row`,justify:`between`,align:`baseline`,paddingX:3,paddingY:2,radius:`item`,_hover:{bg:`subtle`},children:[E.jsxs(d,{gap:`title`,children:[E.jsx(u,{children:n}),E.jsx(u,{size:`label`,color:`muted`,children:r})]}),E.jsx(m,{appearance:`ghost`,size:`sm`,"aria-label":`Open ${n}`,children:`Open`})]},n))})})},I={render:()=>E.jsxs(d,{children:[E.jsxs(l,{as:`section`,"aria-label":`Pickup`,_focusWithin:{border:`accent`},children:[E.jsx(o,{level:3,children:`Pickup`}),E.jsx(s,{label:`Street`})]}),E.jsxs(l,{as:`section`,"aria-label":`Delivery`,_focusWithin:{border:`accent`},children:[E.jsx(o,{level:3,children:`Delivery`}),E.jsx(s,{label:`Street`})]})]})},L=[`Tinted`,`Bordered`,`Raised`,`OwnColor`,`StickyHeader`,`ReadingWidth`,`Hovered`,`FocusWithin`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{ render: () => <Tip /> }`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Box border="default" radius="surface" padding={4}>
      <Text>A quiet area.</Text>
    </Box>
  ),
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Box bg="default" border="default" radius="surface" shadow="sm" padding={4}>
      <Text>On top of the page.</Text>
    </Box>
  ),
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{ render: () => <Shifts /> }`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{ render: () => <OrdersByDay /> }`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Box maxWidth="sm">
      <Text>Lines stop here on a wide screen, so the eye finds the start of the next one without searching for it.</Text>
    </Box>
  ),
}`,...N.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Box border="default" radius="surface" padding={2}>
      <Stack as="ul" gap={1}>
        {reports.map(({ name, changed }) => (
          <Stack key={name} as="li" direction="row" justify="between" align="baseline" paddingX={3} paddingY={2} radius="item" _hover={{ bg: "subtle" }}>
            <Stack gap="title">
              <Text>{name}</Text>
              <Text size="label" color="muted">
                {changed}
              </Text>
            </Stack>
            <Button appearance="ghost" size="sm" aria-label={\`Open \${name}\`}>
              Open
            </Button>
          </Stack>
        ))}
      </Stack>
    </Box>
  ),
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Stack>
      <Card as="section" aria-label="Pickup" _focusWithin={{ border: "accent" }}>
        <Heading level={3}>Pickup</Heading>
        <Field label="Street" />
      </Card>
      <Card as="section" aria-label="Delivery" _focusWithin={{ border: "accent" }}>
        <Heading level={3}>Delivery</Heading>
        <Field label="Street" />
      </Card>
    </Stack>
  ),
}`,...I.parameters?.docs?.source}}}})))()}export{M as n,R as r,T as t};