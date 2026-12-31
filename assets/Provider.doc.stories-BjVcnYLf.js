import{n as e,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Cr as n,Dr as t,Nr as i,Qn as a,Qr as o,Rn as s,Tr as c,Xn as l,Xr as u,_r as d,ai as f,ar as p,jr as m,ot as h,rr as g,tr as _,vi as v,xr as y,yr as b}from"./iframe-PVF-oZyb.js";function x({brand:e,title:r}){return S.jsx(l,{brand:e,children:S.jsxs(y,{children:[S.jsx(b,{weight:`bold`,children:r}),S.jsxs(c,{direction:`row`,gap:`inline`,wrap:!0,children:[S.jsx(i,{children:`Save`}),S.jsx(i,{appearance:`danger`,children:`Delete`})]})]})})}var S;function C(){return(C=e((()=>{h(),S=u()})))()}function w({children:e}){let[r,n]=E.useState(()=>O(`theme`,[`system`,`light`,`dark`],`system`)),[t,i]=E.useState(()=>O(`density`,[`compact`,`normal`,`comfortable`],`normal`));return D.jsx(l,{theme:r,onThemeChange:e=>{n(e),localStorage.setItem(`theme`,e)},density:t,onDensityChange:e=>{i(e),localStorage.setItem(`density`,e)},children:e})}function T(){let{theme:e,setTheme:r,density:n,setDensity:t}=a();return D.jsxs(c,{gap:`fields`,children:[D.jsx(p,{label:`Theme`,value:e,onChange:e=>r(e),options:[{value:`system`,label:`Same as this device`},{value:`light`,label:`Light`},{value:`dark`,label:`Dark`}]}),D.jsx(p,{label:`Density`,value:n,onChange:e=>t(e),options:[{value:`compact`,label:`Compact`,description:`Fits the most on the screen.`},{value:`normal`,label:`Normal`},{value:`comfortable`,label:`Comfortable`,description:`More space, and bigger targets for fingers.`}]})]})}var E,D,O;function k(){return(k=e((()=>{h(),E=v(),D=u(),O=(e,r,n)=>r.find(r=>r===localStorage.getItem(e))??n})))()}function A(){return j.jsx(l,{locale:`ar-EG`,children:j.jsx(c,{children:j.jsx(s,{label:`اليوم`,name:`day`,defaultValue:`2026-12-24`})})})}var j;function M(){return(M=e((()=>{h(),j=u()})))()}var N=r({Brands:()=>L,DarkInsideComfortable:()=>z,Densities:()=>R,Locale:()=>V,Settings:()=>B,Themes:()=>H,__namedExportsOrder:()=>U,default:()=>I});function P({density:e}){return F.jsxs(y,{children:[F.jsx(d,{level:2,children:e}),F.jsxs(c,{gap:`fields`,children:[F.jsx(m,{label:`Name`,name:e,description:`Shown to everyone.`}),F.jsx(g,{label:`Size (${e})`,defaultValue:`a`,options:[{value:`a`,label:`Small`},{value:`b`,label:`Large`}]})]}),F.jsxs(c,{direction:`row`,gap:`inline`,wrap:!0,children:[F.jsx(i,{children:`Save`}),F.jsx(_,{trigger:F.jsx(i,{appearance:`secondary`,"aria-label":`Open ${e} menu`,children:`Menu`}),items:[{label:`Copy`},{label:`Move`}]})]})]})}var F,I,L,R,z,B,V,H,U;function W(){return(W=e((()=>{h(),f(),C(),k(),F=u(),M(),I={title:`Utilities/Provider`,component:l,parameters:{layout:`padded`}},P.displayName=`YourPage`,L={render:()=>F.jsx(n,{columns:{base:1,sm:3},children:Object.entries(o).map(([e,{title:r}])=>F.jsx(x,{brand:e,title:r},e))})},R={render:()=>F.jsx(n,{columns:{base:1,md:3},align:`start`,children:[`compact`,`normal`,`comfortable`].map(e=>F.jsx(l,{density:e,children:F.jsx(P,{density:e})},e))})},z={render:()=>F.jsx(l,{density:`comfortable`,children:F.jsx(l,{theme:`dark`,children:F.jsx(t,{padding:4,children:F.jsx(P,{density:`comfortable`})})})})},B={render:()=>F.jsx(w,{children:F.jsx(y,{maxWidth:`sm`,children:F.jsx(T,{})})})},V={render:()=>F.jsx(A,{})},H={render:()=>F.jsxs(n,{columns:{base:1,sm:2},children:[F.jsx(l,{theme:`light`,children:F.jsx(t,{padding:4,children:F.jsxs(y,{children:[F.jsx(b,{children:`Always light`}),F.jsx(i,{children:`Save`})]})})}),F.jsx(l,{theme:`dark`,children:F.jsx(t,{padding:4,children:F.jsxs(y,{children:[F.jsx(b,{children:`Always dark`}),F.jsx(i,{children:`Save`})]})})})]})},U=[`Brands`,`Densities`,`DarkInsideComfortable`,`Settings`,`Locale`,`Themes`],L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Grid columns={{ base: 1, sm: 3 }}>
      {Object.entries(brandInfo).map(([brand, { title }]) => (
        <BrandSection key={brand} brand={brand as Brand} title={title} />
      ))}
    </Grid>
  ),
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Grid columns={{ base: 1, md: 3 }} align="start">
      {(["compact", "normal", "comfortable"] as const).map((density) => (
        <Provider key={density} density={density}>
          <Sample density={density} />
        </Provider>
      ))}
    </Grid>
  ),
}`,...R.parameters?.docs?.source},description:{story:`The three densities side by side. A Provider inside another one changes only its section.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Provider density="comfortable">
      <Provider theme="dark">
        <Box padding={4}>
          <Sample density="comfortable" />
        </Box>
      </Provider>
    </Provider>
  ),
}`,...z.parameters?.docs?.source},description:{story:`A dark section keeps the density around it.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => (
    <App>
      <Card maxWidth="sm">
        <AppearanceSettings />
      </Card>
    </App>
  ),
}`,...B.parameters?.docs?.source},description:{story:`The example's switches. Here they change only this section, and are remembered after a reload.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{ render: () => <ArabicSection /> }`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Grid columns={{ base: 1, sm: 2 }}>
      <Provider theme="light">
        <Box padding={4}>
          <Card>
            <Text>Always light</Text>
            <Button>Save</Button>
          </Card>
        </Box>
      </Provider>
      <Provider theme="dark">
        <Box padding={4}>
          <Card>
            <Text>Always dark</Text>
            <Button>Save</Button>
          </Card>
        </Box>
      </Provider>
    </Grid>
  ),
}`,...H.parameters?.docs?.source}}}})))()}export{N as n,W as r,L as t};