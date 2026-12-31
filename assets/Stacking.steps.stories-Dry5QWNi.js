import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{Nr as p,Tr as e,Xn as f,Xr as i,bi as a,dn as o,kr as s,ot as c,pn as l,rr as u,yi as d}from"./iframe-PVF-oZyb.js";import{r,t}from"./ownTokens-BU583W7V.js";import{n as m,t as h}from"./sticky-header-C7iDV92M.js";var g,_,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=n((()=>{d(),c(),r(),m(),g=i(),a(),{expect:_,screen:v,waitFor:y}=__STORYBOOK_MODULE_TEST__,b={title:`Steps/Stacking`,parameters:{layout:`fullscreen`}},x=n=>{let{left:p,top:e,width:f,height:i}=n.getBoundingClientRect();return document.elementFromPoint(p+f/2,e+i/2)},S=n=>{let p=[...document.querySelectorAll(`[inert]`)];for(let n of p)n.removeAttribute(`inert`);let e=x(n);for(let n of p)n.setAttribute(`inert`,``);return e},C={render:()=>g.jsx(h,{}),play:async({canvas:n})=>{let p=n.getByRole(`group`,{name:`Orders by day`}),e=n.getByRole(`heading`,{name:`Orders`}).parentElement,f=n.getByRole(`heading`,{name:`Monday`}).parentElement;p.scrollTop=60,await y(()=>_(Math.round(f.getBoundingClientRect().top)).toBe(Math.round(e.getBoundingClientRect().bottom))),await _(f).toContainElement(x(f)),p.scrollTop+=f.parentElement.getBoundingClientRect().bottom-e.getBoundingClientRect().bottom-10,await y(()=>_(f.getBoundingClientRect().top).toBeLessThan(e.getBoundingClientRect().bottom-10)),await _(e).toContainElement(x(e))}},w=(n,f)=>g.jsx(e,{as:`header`,direction:`row`,bg:`default`,style:{position:`sticky`,top:0,zIndex:n},children:g.jsxs(s,{trigger:g.jsx(p,{children:`Rename`}),title:`Rename project`,children:[g.jsx(u,{label:`Color`,options:[{value:`red`,label:`Red`}]}),g.jsx(p,{onPress:()=>l(f),children:`Save`})]})}),T=n=>async({canvasElement:p,userEvent:e})=>{let f=p.querySelector(`header`);await e.click(v.getByRole(`button`,{name:`Rename`}));let i=await v.findByRole(`dialog`);await _(f.contains(S(f))).toBe(!1),await e.click(v.getByRole(`button`,{name:`Save`}));let a=await v.findByText(n);await y(()=>_(a.contains(x(a))).toBe(!0)),await e.click(v.getByRole(`button`,{name:/Color/}));let o=await v.findByRole(`option`,{name:`Red`});await y(()=>_(o.contains(x(o))).toBe(!0)),await _(i).toBeInTheDocument()},E={render:()=>g.jsxs(f,{children:[w(t.zIndex.header,`Project saved`),g.jsx(o,{})]}),play:T(`Project saved`)},D={render:()=>g.jsx(`div`,{style:{isolation:`isolate`},children:g.jsxs(f,{children:[w(999999,`Name changed`),g.jsx(o,{})]})}),play:T(`Name changed`)},O=[`HeaderOverSections`,`DialogOverHeader`,`DialogOverAnyNumber`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => <OrdersByDay />,
  play: async ({ canvas }) => {
    const area = canvas.getByRole("group", { name: "Orders by day" }),
      header = canvas.getByRole("heading", { name: "Orders" }).parentElement!,
      day = canvas.getByRole("heading", { name: "Monday" }).parentElement!;
    area.scrollTop = 60;
    await waitFor(() => expect(Math.round(day.getBoundingClientRect().top)).toBe(Math.round(header.getBoundingClientRect().bottom)));
    await expect(day).toContainElement(onTopOf(day) as HTMLElement);
    // The end of its section pushes the title up, under the header.
    area.scrollTop += day.parentElement!.getBoundingClientRect().bottom - header.getBoundingClientRect().bottom - 10;
    await waitFor(() => expect(day.getBoundingClientRect().top).toBeLessThan(header.getBoundingClientRect().bottom - 10));
    await expect(header).toContainElement(onTopOf(header) as HTMLElement);
  },
}`,...C.parameters?.docs?.source},description:{story:`The title of a section goes under the header, and both cover what scrolls by.`,...C.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Provider>
      {bar(core.zIndex.header, "Project saved")}
      <Toaster />
    </Provider>
  ),
  play: opens("Project saved"),
}`,...E.parameters?.docs?.source},description:{story:`A dialog covers the header of the page. A message covers the dialog, and a list opens over it.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div style={{ isolation: "isolate" }}>
      <Provider>
        {bar(999999, "Name changed")}
        <Toaster />
      </Provider>
    </div>
  ),
  play: opens("Name changed"),
}`,...D.parameters?.docs?.source},description:{story:"With `isolation: isolate` around the app, no number in it is too high.",...D.parameters?.docs?.description}}}})))()}k();export{D as DialogOverAnyNumber,E as DialogOverHeader,C as HeaderOverSections,O as __namedExportsOrder,b as default};