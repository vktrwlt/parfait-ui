import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Dr as t,Nr as n,Tr as r,Xr as i,bi as a,ot as o,xr as s,yi as c}from"./iframe-PVF-oZyb.js";var l,u,d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{c(),o(),l=i(),a(),{expect:u,waitFor:d}=__STORYBOOK_MODULE_TEST__,f={title:`Steps/Box`,component:t,parameters:{layout:`padded`}},p={render:()=>l.jsx(r,{children:[`First`,`Second`].map(e=>l.jsx(t,{role:`group`,"aria-label":e,padding:4,_focusWithin:{border:`accent`,bg:`subtle`},children:l.jsxs(n,{appearance:`secondary`,children:[`Change `,e]})},e))}),play:async({canvas:e,userEvent:t})=>{let[n,r]=[`First`,`Second`].map(t=>e.getByRole(`group`,{name:t})),i=e=>[getComputedStyle(e).borderTopColor,getComputedStyle(e).backgroundColor].join(),a=i(n),{height:o}=n.getBoundingClientRect();await t.tab(),await d(()=>u(i(n)).not.toBe(a)),await u(i(r)).toBe(a),await u(n.getBoundingClientRect().height).toBe(o),await t.tab(),await d(()=>u(i(n)).toBe(a)),await u(i(r)).not.toBe(a)}},m={_hover:{"data-hovered":``},_active:{"data-pressed":``},_focus:{"data-focused":``},_focusWithin:{"data-focus-within":``},_focusVisible:{"data-focus-visible":``},_disabled:{"data-disabled":``},_checked:{role:`checkbox`,"aria-checked":!0},_expanded:{role:`button`,"aria-expanded":!0},_invalid:{"data-invalid":``},_required:{"data-required":``},_readOnly:{"data-readonly":``},_incomplete:{"data-incomplete":``},_complete:{"data-complete":``},_closed:{"data-closed":``},_open:{"data-open":``},_unavailable:{"data-unavailable":``},_today:{"data-today":``},_now:{"data-now":``},_current:{"aria-current":!0},_currentPage:{"aria-current":`page`},_currentStep:{"aria-current":`step`},_indeterminate:{role:`checkbox`,"aria-checked":`mixed`},_selected:{"data-selected":``},_rangeStart:{"data-range-start":``},_rangeEnd:{"data-range-end":``},_fullscreen:{"data-fullscreen":``},_valid:{"data-valid":``},_highlighted:{"data-highlighted":``},_pressed:{role:`button`,"aria-pressed":!0},_grabbed:{"data-grabbed":``},_dragging:{"data-dragging":``},_loading:{"aria-busy":!0},_horizontal:{"data-orientation":`horizontal`},_vertical:{"data-orientation":`vertical`},_empty:{"data-empty":``},_rtl:{dir:`rtl`}},h=[`Hover`,`Active`,`Focus`,`FocusWithin`,`FocusVisible`,`Disabled`,`Checked`,`Expanded`,`Invalid`],g=e=>m[`_${e[0].toLowerCase()}${e.slice(1)}`],_={bg:`accentSubtle`},v={render:()=>l.jsxs(r,{children:[Object.entries(m).map(([e,n])=>l.jsxs(`div`,{children:[l.jsx(t,{"data-testid":`${e} on`,[e]:_,...n,children:e}),l.jsx(t,{"data-testid":`${e} off`,[e]:_,children:e})]},e)),h.flatMap(e=>[`on`,`off`].map(n=>l.jsxs(`div`,{children:[l.jsx(t,{className:`group`,...n===`on`&&g(e),children:l.jsx(t,{"data-testid":`_group${e} ${n}`,[`_group${e}`]:_,children:`Group`})}),l.jsx(t,{className:`peer`,...n===`on`&&g(e),children:`Peer`}),l.jsx(t,{"data-testid":`_peer${e} ${n}`,[`_peer${e}`]:_,children:`After it`})]},e+n)))]}),play:async({canvas:e})=>{let t=t=>getComputedStyle(e.getByTestId(t)).backgroundColor!==`rgba(0, 0, 0, 0)`,n=[...Object.keys(m),...h.flatMap(e=>[`_group${e}`,`_peer${e}`])];await u(n.filter(e=>!t(`${e} on`))).toEqual([]),await u(n.filter(e=>t(`${e} off`))).toEqual([])}},y={render:()=>l.jsxs(r,{children:[l.jsx(r,{as:`ul`,gap:1,children:[`one`,`two`,`three`].map(e=>l.jsx(t,{as:`li`,"data-testid":e,_first:{bg:`accentSubtle`},_last:{bg:`dangerSubtle`},_even:{bg:`successSubtle`},children:e},e))}),[`accentSubtle`,`dangerSubtle`,`successSubtle`].map(e=>l.jsx(t,{"data-testid":e,bg:e,children:e},e)),l.jsx(s,{"data-testid":`card`,children:`Without a state`}),l.jsx(s,{"data-testid":`card with a state`,_hover:{border:`accent`},children:`With one`}),l.jsx(t,{"data-testid":`hovered`,bg:`subtle`,_hover:{bg:`accentSubtle`},_selected:{bg:`dangerSubtle`},"data-hovered":``,"data-selected":``,children:`Hovered and selected`}),l.jsx(t,{"data-testid":`pressed`,_active:{bg:`accentSubtle`},_hover:{bg:`dangerSubtle`},"data-hovered":``,"data-pressed":``,children:`Pressed and hovered`}),l.jsx(t,{"data-testid":`disabled`,_disabled:{bg:`accentSubtle`},_groupHover:{bg:`dangerSubtle`},_hover:{bg:`dangerSubtle`},"data-hovered":``,"data-disabled":``,children:`Disabled and hovered`})]}),play:async({canvas:e})=>{let t=t=>getComputedStyle(e.getByTestId(t)).backgroundColor;await u([t(`one`),t(`two`),t(`three`)]).toEqual([t(`accentSubtle`),t(`successSubtle`),t(`dangerSubtle`)]);for(let e of[`hovered`,`pressed`,`disabled`])await u(t(e),e).toBe(t(`accentSubtle`));let n=t=>getComputedStyle(e.getByTestId(t)).borderTopColor;await u(n(`card with a state`)).toBe(n(`card`))}},b=[`KeepsItsPlace`,`EveryState`,`PlaceAndOrder`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Stack>
      {["First", "Second"].map((name) => (
        <Box key={name} role="group" aria-label={name} padding={4} _focusWithin={{ border: "accent", bg: "subtle" }}>
          <Button appearance="secondary">Change {name}</Button>
        </Box>
      ))}
    </Stack>
  ),
  play: async ({ canvas, userEvent }) => {
    const [first, second] = ["First", "Second"].map((name) => canvas.getByRole("group", { name })) as [HTMLElement, HTMLElement];
    const look = (el: HTMLElement) => [getComputedStyle(el).borderTopColor, getComputedStyle(el).backgroundColor].join();
    const rest = look(first);
    const { height } = first.getBoundingClientRect();
    await userEvent.tab();
    await waitFor(() => expect(look(first)).not.toBe(rest));
    await expect(look(second)).toBe(rest);
    await expect(first.getBoundingClientRect().height).toBe(height);
    await userEvent.tab();
    await waitFor(() => expect(look(first)).toBe(rest));
    await expect(look(second)).not.toBe(rest);
  },
}`,...p.parameters?.docs?.source},description:{story:`The edge takes no room when it appears, and only the box that is reached changes.`,...p.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Stack>
      {Object.entries(on).map(([name, props]) => (
        <div key={name}>
          <Box data-testid={\`\${name} on\`} {...{ [name]: accent }} {...props}>
            {name}
          </Box>
          <Box data-testid={\`\${name} off\`} {...{ [name]: accent }}>
            {name}
          </Box>
        </div>
      ))}
      {shared.flatMap((name) =>
        ["on", "off"].map((is) => (
          <div key={name + is}>
            <Box className="group" {...(is === "on" && attributes(name))}>
              <Box data-testid={\`_group\${name} \${is}\`} {...{ [\`_group\${name}\`]: accent }}>
                Group
              </Box>
            </Box>
            <Box className="peer" {...(is === "on" && attributes(name))}>
              Peer
            </Box>
            <Box data-testid={\`_peer\${name} \${is}\`} {...{ [\`_peer\${name}\`]: accent }}>
              After it
            </Box>
          </div>
        )),
      )}
    </Stack>
  ),
  play: async ({ canvas }) => {
    const fills = (id: string) => getComputedStyle(canvas.getByTestId(id)).backgroundColor !== "rgba(0, 0, 0, 0)";
    const names = [...Object.keys(on), ...shared.flatMap((name) => [\`_group\${name}\`, \`_peer\${name}\`])];
    await expect(names.filter((name) => !fills(\`\${name} on\`))).toEqual([]);
    await expect(names.filter((name) => fills(\`\${name} off\`))).toEqual([]);
  },
}`,...v.parameters?.docs?.source},description:{story:`Each state shows when it is true, and only then.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Stack>
      <Stack as="ul" gap={1}>
        {["one", "two", "three"].map((name) => (
          <Box key={name} as="li" data-testid={name} _first={{ bg: "accentSubtle" }} _last={{ bg: "dangerSubtle" }} _even={{ bg: "successSubtle" }}>
            {name}
          </Box>
        ))}
      </Stack>
      {(["accentSubtle", "dangerSubtle", "successSubtle"] as const).map((bg) => (
        <Box key={bg} data-testid={bg} bg={bg}>
          {bg}
        </Box>
      ))}
      <Card data-testid="card">Without a state</Card>
      <Card data-testid="card with a state" _hover={{ border: "accent" }}>
        With one
      </Card>
      <Box data-testid="hovered" bg="subtle" _hover={{ bg: "accentSubtle" }} _selected={{ bg: "dangerSubtle" }} data-hovered="" data-selected="">
        Hovered and selected
      </Box>
      <Box data-testid="pressed" _active={{ bg: "accentSubtle" }} _hover={{ bg: "dangerSubtle" }} data-hovered="" data-pressed="">
        Pressed and hovered
      </Box>
      <Box
        data-testid="disabled"
        _disabled={{ bg: "accentSubtle" }}
        _groupHover={{ bg: "dangerSubtle" }}
        _hover={{ bg: "dangerSubtle" }}
        data-hovered=""
        data-disabled=""
      >
        Disabled and hovered
      </Box>
    </Stack>
  ),
  play: async ({ canvas }) => {
    const fill = (id: string) => getComputedStyle(canvas.getByTestId(id)).backgroundColor;
    await expect([fill("one"), fill("two"), fill("three")]).toEqual([fill("accentSubtle"), fill("successSubtle"), fill("dangerSubtle")]);
    for (const id of ["hovered", "pressed", "disabled"]) await expect(fill(id), id).toBe(fill("accentSubtle"));
    // A card keeps its own edge until the state is true.
    const edge = (id: string) => getComputedStyle(canvas.getByTestId(id)).borderTopColor;
    await expect(edge("card with a state")).toBe(edge("card"));
  },
}`,...y.parameters?.docs?.source},description:{story:`The place among its siblings, and which state wins when several are true, in whatever order they are written.`,...y.parameters?.docs?.description}}}})))()}x();export{v as EveryState,p as KeepsItsPlace,y as PlaceAndOrder,b as __namedExportsOrder,f as default};