import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{Tt as s,Xr as e,bi as r,ot as i,yi as a}from"./iframe-PVF-oZyb.js";import{n as o,t}from"./pressable-CJD8v79g.js";var c,l,u,d,f;function p(){return(p=n((()=>{a(),i(),o(),c=e(),r(),{expect:l}=__STORYBOOK_MODULE_TEST__,u={title:`Steps/Item`,component:s},d={render:()=>c.jsx(t,{onOpen:()=>{}}),play:async({canvas:n})=>{let s=n.getAllByRole(`listitem`);await l(s).toHaveLength(3);for(let n of s){let{paddingTop:s,paddingBottom:e,borderRadius:r}=getComputedStyle(n);await l(parseFloat(s)).toBeGreaterThan(0),await l(e).toBe(s),await l(r).toBe(`0px`)}}},f=[`FillsEvenlyBetweenLines`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <ReportItems onOpen={() => {}} />,
  play: async ({ canvas }) => {
    const rows = canvas.getAllByRole("listitem");
    await expect(rows).toHaveLength(3);
    for (const row of rows) {
      const { paddingTop, paddingBottom, borderRadius } = getComputedStyle(row);
      await expect(parseFloat(paddingTop)).toBeGreaterThan(0);
      await expect(paddingBottom).toBe(paddingTop);
      // Round corners would bend the line above it.
      await expect(borderRadius).toBe("0px");
    }
  },
}`,...d.parameters?.docs?.source},description:{story:`What fills when hovered has as much room under the text as over it, in the first and last row too.`,...d.parameters?.docs?.description}}}})))()}p();export{d as FillsEvenlyBetweenLines,f as __namedExportsOrder,u as default};