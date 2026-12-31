import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Dr as t,Jn as n,Kn as r,Nr as i,Tr as a,Tt as o,Wn as s,Xr as c,Yt as l,ar as u,bi as d,bn as f,dr as p,dt as m,ln as h,lr as g,ot as _,pr as v,rn as y,rr as b,sn as x,sr as S,tr as C,vn as w,xr as T,yi as E}from"./iframe-PVF-oZyb.js";function D(e){let t=document.createTreeWalker(e,NodeFilter.SHOW_TEXT),n=t.nextNode();for(;n&&!n.textContent.trim();)n=t.nextNode();let r=document.createRange();r.selectNodeContents(n);let{top:i,height:a}=r.getClientRects()[0],{fontWeight:o,fontSize:s,fontFamily:c}=getComputedStyle(n.parentElement),l=document.createElement(`canvas`).getContext(`2d`);l.font=`${o} ${s} ${c}`;let{fontBoundingBoxAscent:u,fontBoundingBoxDescent:d,actualBoundingBoxAscent:f}=l.measureText(`H`);return i+(a-u-d)/2+u-f/2}function O(e){for(let t=e.parentElement;t;t=t.parentElement){let{backgroundColor:e}=getComputedStyle(t);if(e!==`rgba(0, 0, 0, 0)`)return e}return``}var k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G;function K(){return(K=e((()=>{E(),_(),k=c(),d(),{expect:A,screen:j,waitFor:M}=__STORYBOOK_MODULE_TEST__,N={title:`Steps/Controls`},P=[{value:`lisbon`,label:`Lisbon`},{value:`taipei`,label:`Taipei`}],F={render:()=>k.jsxs(a,{children:[k.jsx(b,{label:`City`,options:P}),k.jsx(n,{label:`Cities`,options:P}),k.jsx(r,{label:`Town`,options:P}),k.jsx(C,{trigger:k.jsx(i,{children:`More`}),items:[{label:`Rename`}]}),k.jsx(w,{title:`Details`,children:`Text`})]}),play:async({canvasElement:e,userEvent:t})=>{let n=[...e.querySelectorAll(`button[aria-expanded]`)];await A(n).toHaveLength(5);for(let e of n){let n=()=>getComputedStyle([...e.querySelectorAll(`svg`)].at(-1)).rotate;await A(n()).toBe(`none`),await t.click(e),await M(()=>A(e).toHaveAttribute(`aria-expanded`,`true`)),await M(()=>A(n()).toBe(`180deg`)),e.closest(`[data-slot=disclosure]`)||(await t.keyboard(`{Escape}`),await M(()=>A(n()).toBe(`none`)))}}},I={render:()=>k.jsx(s,{label:`Seats`,defaultValue:3,isDisabled:!0}),play:async({canvasElement:e})=>{let t=e.querySelector(`button`),n=1;for(let e=t;e;e=e.parentElement)n*=Number(getComputedStyle(e).opacity);await A(n).toBe(.5)}},L={render:()=>k.jsxs(a,{padding:4,children:[k.jsx(h,{items:[{label:`Projects`,href:`#projects`},{label:`Harbor`}]}),k.jsx(m,{"aria-label":`Projects`,getKey:e=>e.id,columns:[{id:`name`,title:`Name`,value:e=>e.name,isRowHeader:!0}],rows:[{id:`1`,name:`Harbor`}]})]}),play:async()=>{for(let e of[j.getByRole(`link`,{name:`Projects`}),j.getByRole(`button`,{name:/Name/})]){let{left:t,width:n,top:r,bottom:i}=e.getBoundingClientRect(),[a,o]=[t+n/2,(24-(i-r))/2];for(let t of[r-o+.5,i+o-.5])await A(document.elementFromPoint(a,t)).toBe(e)}}},R={render:()=>k.jsxs(a,{align:`start`,children:[k.jsx(v,{children:`Late`}),k.jsx(i,{size:`sm`,children:`Small`}),k.jsx(i,{children:`Medium`}),k.jsx(i,{size:`lg`,children:`Large`})]}),play:async({canvasElement:e})=>{let t=[...e.querySelectorAll(`[data-slot=badge], [data-slot=button]`)].map(e=>getComputedStyle(e).lineHeight);await A(t).toEqual([`20px`,`20px`,`20px`,`24px`]),await A(e.querySelector(`[data-slot=badge]`).getBoundingClientRect().height).toBe(24)}},z={render:()=>k.jsxs(a,{align:`start`,children:[k.jsx(i,{size:`sm`,children:`Small`}),k.jsx(i,{children:`Medium`}),k.jsx(i,{size:`lg`,children:`Large`}),k.jsx(l,{children:`Late`}),k.jsx(v,{children:`Draft`}),k.jsx(b,{"aria-label":`City`,options:P,defaultValue:`lisbon`}),k.jsx(f,{"aria-label":`Project`,items:[{value:`people`,label:`People`,content:`Ana`}]})]}),play:async({canvasElement:e})=>{let t=[...e.querySelectorAll(`[data-slot=button], [data-slot=toggle-button], [data-slot=badge], [data-slot=select-input], [data-slot=tabs-tab]`)];await A(t.length).toBeGreaterThanOrEqual(7);let n=t.map(e=>{let{top:t,height:n}=e.getBoundingClientRect();return[e.textContent,D(e)-t-n/2]});await A(n.filter(([,e])=>Math.abs(e)>.75)).toEqual([])}},B=()=>k.jsx(`svg`,{"aria-hidden":!0,width:`1em`,height:`1em`,viewBox:`0 0 16 16`,fill:`currentColor`,children:k.jsx(`circle`,{cx:`8`,cy:`8`,r:`6`})}),V={render:()=>k.jsxs(a,{children:[k.jsx(y,{"aria-label":`Filters`,items:[{value:`open`,label:`Open`}],onRemove:()=>{}}),k.jsx(g,{defaultSelected:!0,children:`Email`}),k.jsx(u,{label:`Plan`,options:[{value:`solo`,label:`Solo`}]}),k.jsx(S,{children:`Alerts`}),k.jsx(p,{title:`Saved`}),k.jsx(o,{title:`Harbor`,media:k.jsx(B,{})}),k.jsx(w,{title:`Details`,children:`Text`}),k.jsxs(i,{children:[k.jsx(B,{}),`Add`]}),k.jsx(b,{label:`City`,options:P,defaultValue:`lisbon`}),k.jsx(m,{"aria-label":`Projects`,getKey:e=>e.id,columns:[{id:`name`,title:`Name`,value:e=>e.name,isRowHeader:!0}],rows:[{id:`1`,name:`Harbor`}]})]}),play:async({canvasElement:e})=>{let t=t=>e.querySelector(t),n={tag:[t(`[data-slot=tag] svg`),t(`[data-slot=tag]`)],alert:[t(`[data-slot=alert] svg`),t(`[data-slot=alert]`)],item:[t(`[data-slot=item] svg`),t(`[data-slot=item]`)],disclosure:[t(`[data-slot=disclosure] svg`),t(`[data-slot=disclosure] button`)],button:[t(`[data-slot=button] svg`),t(`[data-slot=button]`)],select:[t(`[data-slot=select-input] svg`),t(`[data-slot=select-input]`)],sort:[t(`th svg`),t(`th`)],...Object.fromEntries([`checkbox`,`radio`,`switch`].map(e=>{let n=t(`label:has(input[${e===`switch`?`role=switch`:`type=${e}`}])`);return[e,[[...n.querySelectorAll(`*`)].find(e=>!e.closest(`span:has(> input), input`)&&e.getBoundingClientRect().height>=16&&!e.textContent),n]]}))},r=Object.entries(n).map(([e,[t,n]])=>{let{top:r,height:i}=t.getBoundingClientRect();return[e,r+i/2-D(n)]});await A(r.filter(([,e])=>!(e>=.25&&e<=1.25))).toEqual([])}},H={render:()=>k.jsxs(a,{align:`start`,children:[k.jsxs(i,{appearance:`secondary`,children:[`Filters `,k.jsx(v,{children:`3`})]}),k.jsxs(i,{appearance:`ghost`,children:[`Drafts `,k.jsx(v,{children:`3`})]}),k.jsxs(l,{defaultSelected:!0,children:[`Late `,k.jsx(v,{children:`3`}),k.jsx(v,{tone:`accent`,children:`1`})]}),k.jsxs(T,{bg:`neutral`,align:`start`,children:[k.jsx(v,{children:`Draft`}),k.jsx(i,{appearance:`ghost`,children:`Edit`})]}),k.jsx(t,{bg:`accentSubtle`,padding:4,children:k.jsxs(a,{align:`start`,children:[k.jsx(v,{children:`Draft`}),k.jsx(v,{tone:`accent`,children:`New`}),k.jsx(x,{name:`Ana Diaz`}),k.jsxs(T,{align:`start`,children:[k.jsx(v,{children:`Draft`}),k.jsx(v,{tone:`accent`,children:`New`}),k.jsx(x,{name:`Ana Diaz`})]})]})}),k.jsx(y,{"aria-label":`Filters`,items:[{value:`open`,label:`Open`}],onRemove:()=>{}})]}),play:async({canvasElement:e,userEvent:t})=>{let n=()=>[...e.querySelectorAll(`[data-slot=badge], [data-slot=avatar]`)].filter(e=>getComputedStyle(e).backgroundColor===O(e)).map(e=>e.parentElement.textContent);await A(n()).toEqual([]);for(let r of e.querySelectorAll(`[data-slot=button], [data-slot=toggle-button]`))await t.hover(r),await M(()=>A(r).toHaveAttribute(`data-hovered`)),await M(()=>A(n()).toEqual([])),await M(()=>A(getComputedStyle(r).backgroundColor).not.toBe(O(r)));let r=e.querySelector(`[data-slot=tag] button`);await t.hover(r),await M(()=>A(r).toHaveAttribute(`data-hovered`)),await M(()=>A([`rgba(0, 0, 0, 0)`,O(r)]).not.toContain(getComputedStyle(r,`::before`).backgroundColor))}},U={...H,globals:{theme:`light`}},W={...H,globals:{theme:`dark`}},G=[`Arrows`,`FadesOnce`,`RoomToPress`,`Lines`,`Centered`,`Middles`,`ShowsUp`,`ShowsUpInDark`],F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Stack>
      <Select label="City" options={options} />
      <MultiSelect label="Cities" options={options} />
      <ComboBox label="Town" options={options} />
      <Menu trigger={<Button>More</Button>} items={[{ label: "Rename" }]} />
      <Disclosure title="Details">Text</Disclosure>
    </Stack>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const buttons = [...canvasElement.querySelectorAll<HTMLElement>("button[aria-expanded]")];
    await expect(buttons).toHaveLength(5);
    for (const button of buttons) {
      const turned = () => getComputedStyle([...button.querySelectorAll("svg")].at(-1)!).rotate;
      await expect(turned()).toBe("none");
      await userEvent.click(button);
      await waitFor(() => expect(button).toHaveAttribute("aria-expanded", "true"));
      await waitFor(() => expect(turned()).toBe("180deg"));
      if (button.closest("[data-slot=disclosure]")) continue;
      await userEvent.keyboard("{Escape}");
      await waitFor(() => expect(turned()).toBe("none"));
    }
  },
}`,...F.parameters?.docs?.source},description:{story:`Every down arrow turns over while what it opens is open, and back again.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () => <NumberField label="Seats" defaultValue={3} isDisabled />,
  play: async ({ canvasElement }) => {
    const button = canvasElement.querySelector("button")!;
    let opacity = 1;
    for (let el: Element | null = button; el; el = el.parentElement) opacity *= Number(getComputedStyle(el).opacity);
    await expect(opacity).toBe(0.5);
  },
}`,...I.parameters?.docs?.source},description:{story:`A button in a disabled input fades with the input, not once more.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Stack padding={4}>
      <Breadcrumbs items={[{ label: "Projects", href: "#projects" }, { label: "Harbor" }]} />
      <DataTable
        aria-label="Projects"
        getKey={(p) => p.id}
        columns={[{ id: "name", title: "Name", value: (p) => p.name, isRowHeader: true }]}
        rows={[{ id: "1", name: "Harbor" }]}
      />
    </Stack>
  ),
  play: async () => {
    for (const el of [screen.getByRole("link", { name: "Projects" }), screen.getByRole("button", { name: /Name/ })]) {
      const { left, width, top, bottom } = el.getBoundingClientRect();
      const [middle, extra] = [left + width / 2, (24 - (bottom - top)) / 2];
      for (const y of [top - extra + 0.5, bottom + extra - 0.5]) await expect(document.elementFromPoint(middle, y)).toBe(el);
    }
  },
}`,...L.parameters?.docs?.source},description:{story:`What looks lower than 24px can be pressed above and below its words.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Stack align="start">
      <Badge>Late</Badge>
      <Button size="sm">Small</Button>
      <Button>Medium</Button>
      <Button size="lg">Large</Button>
    </Stack>
  ),
  play: async ({ canvasElement }) => {
    const lines = [...canvasElement.querySelectorAll("[data-slot=badge], [data-slot=button]")].map((el) => getComputedStyle(el).lineHeight);
    await expect(lines).toEqual(["20px", "20px", "20px", "24px"]);
    await expect(canvasElement.querySelector("[data-slot=badge]")!.getBoundingClientRect().height).toBe(24);
  },
}`,...R.parameters?.docs?.source},description:{story:`The words of a control are a whole number of 4px steps high, whatever their size.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Stack align="start">
      <Button size="sm">Small</Button>
      <Button>Medium</Button>
      <Button size="lg">Large</Button>
      <ToggleButton>Late</ToggleButton>
      <Badge>Draft</Badge>
      <Select aria-label="City" options={options} defaultValue="lisbon" />
      <Tabs aria-label="Project" items={[{ value: "people", label: "People", content: "Ana" }]} />
    </Stack>
  ),
  play: async ({ canvasElement }) => {
    const controls = [
      ...canvasElement.querySelectorAll("[data-slot=button], [data-slot=toggle-button], [data-slot=badge], [data-slot=select-input], [data-slot=tabs-tab]"),
    ];
    await expect(controls.length).toBeGreaterThanOrEqual(7);
    const off = controls.map((el) => {
      const { top, height } = el.getBoundingClientRect();
      return [el.textContent, middleOfCapitals(el) - top - height / 2] as const;
    });
    await expect(off.filter(([, by]) => Math.abs(by) > 0.75)).toEqual([]);
  },
}`,...z.parameters?.docs?.source},description:{story:`Words alone in a control stand in its middle, by the height of their capitals, and those of a button and an input beside it are level.`,...z.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Stack>
      <TagGroup aria-label="Filters" items={[{ value: "open", label: "Open" }]} onRemove={() => {}} />
      <Checkbox defaultSelected>Email</Checkbox>
      <RadioGroup label="Plan" options={[{ value: "solo", label: "Solo" }]} />
      <Switch>Alerts</Switch>
      <Alert title="Saved" />
      <Item title="Harbor" media={<Dot />} />
      <Disclosure title="Details">Text</Disclosure>
      <Button>
        <Dot />
        Add
      </Button>
      <Select label="City" options={options} defaultValue="lisbon" />
      <DataTable
        aria-label="Projects"
        getKey={(p) => p.id}
        columns={[{ id: "name", title: "Name", value: (p) => p.name, isRowHeader: true }]}
        rows={[{ id: "1", name: "Harbor" }]}
      />
    </Stack>
  ),
  play: async ({ canvasElement }) => {
    const found = (selector: string) => canvasElement.querySelector(selector)!;
    const sides: Record<string, [mark: Element, text: Element]> = {
      tag: [found("[data-slot=tag] svg"), found("[data-slot=tag]")],
      alert: [found("[data-slot=alert] svg"), found("[data-slot=alert]")],
      item: [found("[data-slot=item] svg"), found("[data-slot=item]")],
      disclosure: [found("[data-slot=disclosure] svg"), found("[data-slot=disclosure] button")],
      button: [found("[data-slot=button] svg"), found("[data-slot=button]")],
      select: [found("[data-slot=select-input] svg"), found("[data-slot=select-input]")],
      sort: [found("th svg"), found("th")],
      ...Object.fromEntries(
        ["checkbox", "radio", "switch"].map((type) => {
          const label = found(\`label:has(input[\${type === "switch" ? "role=switch" : \`type=\${type}\`}])\`);
          return [
            type,
            [
              [...label.querySelectorAll("*")].find(
                (el) => !el.closest("span:has(> input), input") && el.getBoundingClientRect().height >= 16 && !el.textContent,
              )!,
              label,
            ],
          ];
        }),
      ),
    };
    const off = Object.entries(sides).map(([name, [mark, text]]) => {
      const { top, height } = mark.getBoundingClientRect();
      return [name, top + height / 2 - middleOfCapitals(text)] as const;
    });
    await expect(off.filter(([, by]) => !(by >= 0.25 && by <= 1.25))).toEqual([]);
  },
}`,...V.parameters?.docs?.source},description:{story:`What stands beside text is level with its letters: between the middle of the capitals and that of the small ones.`,...V.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{ ...showsUp, globals: { theme: "light" } }`,...U.parameters?.docs?.source},description:{story:`A badge, an avatar and the fill of a hovered button never have the color of what they stand on.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{ ...showsUp, globals: { theme: "dark" } }`,...W.parameters?.docs?.source}}}})))()}K();export{F as Arrows,z as Centered,I as FadesOnce,R as Lines,V as Middles,L as RoomToPress,U as ShowsUp,W as ShowsUpInDark,G as __namedExportsOrder,N as default};