import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{Dr as t,Nr as e,Rn as r,Tr as i,Xr as a,bi as o,mn as s,ot as c,rr as l,yi as u,yr as d,zt as f}from"./iframe-PVF-oZyb.js";var p,m,h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=n((()=>{u(),c(),p=a(),o(),{expect:m,fireEvent:h,screen:g,waitFor:_}=__STORYBOOK_MODULE_TEST__,v={title:`Steps/Popups`,parameters:{layout:`fullscreen`,viewport:{options:{low:{name:`Low window`,styles:{width:`480px`,height:`300px`}}}}}},y=n=>{let{left:t,right:e,top:r,bottom:i}=n.getBoundingClientRect();return{left:Math.round(t),right:Math.round(e),top:Math.round(r),bottom:Math.round(i)}},b=()=>document.querySelector(`[data-slot$="-popup"]`),x={globals:{viewport:{value:`low`}},render:()=>p.jsx(t,{padding:4,style:{width:260},children:p.jsx(l,{label:`Seats`,options:Array.from({length:40},(n,t)=>({value:`${t+1}`,label:`${t+1}`}))})}),play:async({canvas:n,userEvent:t})=>{let e=n.getByRole(`button`);await t.click(e),await g.findByRole(`listbox`),await _(()=>m(y(b()).left).toBe(y(e).left)),await m(y(b()).bottom).toBeLessThanOrEqual(innerHeight),await m(y(b()).top).toBe(y(e).bottom+8)}},S={globals:{viewport:{value:`low`}},render:()=>p.jsx(i,{align:`end`,style:{width:420},children:p.jsx(s,{trigger:p.jsx(e,{children:`History`}),"aria-label":`History`,placement:`bottom end`,children:p.jsx(i,{gap:`inline`,children:Array.from({length:20},(n,t)=>p.jsxs(d,{children:[`Version `,t+1]},t))})})}),play:async({canvas:n,userEvent:t})=>{let e=n.getByRole(`button`,{name:`History`});await t.click(e),await g.findByRole(`dialog`),await m(b().scrollHeight).toBeGreaterThan(b().clientHeight),await _(()=>m(y(b()).right).toBe(y(e).right))}},C={globals:{viewport:{value:`low`}},render:()=>p.jsx(t,{padding:4,style:{width:420},children:p.jsx(r,{label:`Due`,defaultValue:`2026-12-24`})}),play:async({canvas:n,canvasElement:t,userEvent:e})=>{await e.click(n.getByRole(`button`,{name:/Calendar/})),await g.findByRole(`dialog`);let r=t.querySelector(`[data-slot="date-picker-input"]`);await _(()=>m(y(b()).right).toBe(y(r).right)),await m(y(b()).bottom).toBeLessThanOrEqual(innerHeight);let i=g.getByRole(`button`,{name:/December 24/});await m(b().scrollHeight).toBeGreaterThan(b().clientHeight),await _(()=>m(y(i).bottom).toBeLessThanOrEqual(y(b()).bottom))}},w={parameters:{layout:`padded`},render:()=>p.jsx(f,{"aria-label":`File`,items:[{label:`Rename`}],children:p.jsx(t,{padding:8,bg:`subtle`,style:{height:240},children:`report.pdf`})}),play:async({canvasElement:n})=>{let{left:t,top:e}=y(n.querySelector(`[data-slot="context-menu"]`)),r=(n,t)=>h.contextMenu(document.elementFromPoint(n,t)??document.body,{clientX:n,clientY:t,button:2}),i=(n,t)=>_(()=>{m(Math.abs(y(b()).left-n)).toBeLessThanOrEqual(1),m(Math.abs(y(b()).top-t)).toBeLessThanOrEqual(1)});r(t+20,e+20),await g.findByRole(`menu`),await i(t+20,e+20),r(t+200,e+100),await i(t+200,e+100),r(innerWidth-5,innerHeight-5),await _(()=>m(g.queryByRole(`menu`)).toBeNull())}},T=[`LongList`,`LongPopoverAtTheEnd`,`LowCalendar`,`SecondRightClick`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  globals: { viewport: { value: "low" } },
  render: () => (
    <Box padding={4} style={{ width: 260 }}>
      <Select label="Seats" options={Array.from({ length: 40 }, (_, i) => ({ value: \`\${i + 1}\`, label: \`\${i + 1}\` }))} />
    </Box>
  ),
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole("button");
    await userEvent.click(button);
    await screen.findByRole("listbox");
    await waitFor(() => expect(edges(popup()).left).toBe(edges(button).left));
    await expect(edges(popup()).bottom).toBeLessThanOrEqual(innerHeight);
    await expect(edges(popup()).top).toBe(edges(button).bottom + 8);
  },
}`,...x.parameters?.docs?.source},description:{story:`A long list in a low window scrolls. It stays in line with its box, 8px away, and inside the window.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  globals: { viewport: { value: "low" } },
  render: () => (
    <Stack align="end" style={{ width: 420 }}>
      <Popover trigger={<Button>History</Button>} aria-label="History" placement="bottom end">
        <Stack gap="inline">
          {Array.from({ length: 20 }, (_, i) => (
            <Text key={i}>Version {i + 1}</Text>
          ))}
        </Stack>
      </Popover>
    </Stack>
  ),
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: "History" });
    await userEvent.click(button);
    await screen.findByRole("dialog");
    await expect(popup().scrollHeight).toBeGreaterThan(popup().clientHeight);
    await waitFor(() => expect(edges(popup()).right).toBe(edges(button).right));
  },
}`,...S.parameters?.docs?.source},description:{story:`Lines up at the end too when it has to scroll.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  globals: { viewport: { value: "low" } },
  render: () => (
    <Box padding={4} style={{ width: 420 }}>
      <DatePicker label="Due" defaultValue="2026-12-24" />
    </Box>
  ),
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /Calendar/ }));
    await screen.findByRole("dialog");
    const input = canvasElement.querySelector('[data-slot="date-picker-input"]')!;
    await waitFor(() => expect(edges(popup()).right).toBe(edges(input).right));
    await expect(edges(popup()).bottom).toBeLessThanOrEqual(innerHeight);
    // The picked day is scrolled to.
    const day = screen.getByRole("button", { name: /December 24/ });
    await expect(popup().scrollHeight).toBeGreaterThan(popup().clientHeight);
    await waitFor(() => expect(edges(day).bottom).toBeLessThanOrEqual(edges(popup()).bottom));
  },
}`,...C.parameters?.docs?.source},description:{story:`Lines up at the end, where its button is, also when the calendar has to scroll.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  parameters: { layout: "padded" },
  render: () => (
    <ContextMenu aria-label="File" items={[{ label: "Rename" }]}>
      <Box padding={8} bg="subtle" style={{ height: 240 }}>
        report.pdf
      </Box>
    </ContextMenu>
  ),
  play: async ({ canvasElement }) => {
    const { left, top } = edges(canvasElement.querySelector('[data-slot="context-menu"]')!);
    /** At a place in the window, on whatever is there, as a real one. */
    const rightClick = (x: number, y: number) => fireEvent.contextMenu(document.elementFromPoint(x, y) ?? document.body, { clientX: x, clientY: y, button: 2 });
    const isAt = (x: number, y: number) =>
      waitFor(() => {
        expect(Math.abs(edges(popup()).left - x)).toBeLessThanOrEqual(1);
        expect(Math.abs(edges(popup()).top - y)).toBeLessThanOrEqual(1);
      });
    rightClick(left + 20, top + 20);
    await screen.findByRole("menu");
    await isAt(left + 20, top + 20);
    rightClick(left + 200, top + 100);
    await isAt(left + 200, top + 100);
    rightClick(innerWidth - 5, innerHeight - 5);
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  },
}`,...w.parameters?.docs?.source}}}})))()}E();export{x as LongList,S as LongPopoverAtTheEnd,C as LowCalendar,w as SecondRightClick,T as __namedExportsOrder,v as default};