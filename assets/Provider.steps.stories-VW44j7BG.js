import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$r as t,Nr as n,Xn as r,Xr as i,_r as a,ai as o,bi as s,ei as c,kr as l,ot as u,ti as d,xr as f,yi as p}from"./iframe-PVF-oZyb.js";var m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{p(),u(),o(),m=i(),s(),{expect:h,screen:g}=__STORYBOOK_MODULE_TEST__,_=Object.keys(d),v=_.at(-1),y={title:`Steps/Provider`},b={globals:{theme:`dark`,brand:v,density:`compact`},render:()=>m.jsx(l,{trigger:m.jsx(n,{children:`Rename`}),title:`Rename project`,children:`Text`}),play:async({canvas:e,userEvent:t})=>{let n=getComputedStyle(document.documentElement);await h(n.colorScheme).toBe(`dark`),await h({...document.documentElement.dataset}).not.toMatchObject({theme:h.anything()});let r=e=>Object.assign(document.createElement(`i`),{style:`color: ${e}; color-scheme: dark`}),i=document.body.appendChild(r(d[v].bg.primary));await t.click(e.getByRole(`button`,{name:`Rename`}));let a=(await g.findByRole(`dialog`)).appendChild(r(`var(--parfait-bg-primary)`));await h(getComputedStyle(a).color).toBe(getComputedStyle(i).color),i.remove(),a.remove()}},x={render:()=>m.jsx(m.Fragment,{children:_.map(e=>m.jsxs(r,{brand:e,children:[m.jsx(`div`,{"data-testid":`${e} own`}),m.jsx(r,{theme:`dark`,children:m.jsx(`div`,{"data-testid":`${e} dark`})}),m.jsx(r,{density:`compact`,children:m.jsx(`div`,{"data-testid":`${e} compact`})}),m.jsxs(f,{children:[m.jsx(a,{level:2,children:e}),m.jsx(l,{trigger:m.jsx(n,{children:`Open ${e}`}),title:e,actions:m.jsx(n,{children:`Save`}),children:m.jsx(`div`,{"data-testid":`${e} dialog`})})]})]},e))}),play:async({canvas:e,userEvent:n})=>{let r=(e,t,n)=>{let r=e.appendChild(document.createElement(`i`));r.style.setProperty(n,t);let i=getComputedStyle(r).getPropertyValue(n);return r.remove(),i},i=[[/-radius(-|$)/,`border-top-left-radius`],[/-font-(?!weight|size)/,`font-family`],[/-font-weight/,`font-weight`],[/-shadow/,`box-shadow`],[/-padding/,`padding-top`],[/-bg/,`background-color`],[/-fg/,`color`],[/-border/,`border-top-color`]];for(let a of _){await n.click(e.getByRole(`button`,{name:`Open ${a}`})),await g.findByRole(`dialog`);for(let e of Object.keys(t))for(let t of[`own`,`dark`,`compact`,`dialog`]){let n=g.getByTestId(`${a} ${t}`),o=i.find(([t])=>t.test(e))[1];await h(r(n,`var(${e})`,o),`${e}, ${a} ${t}`).toBe(r(n,c[a][e],o))}await n.keyboard(`{Escape}`)}}},S=[`Page`,`BrandsKeepTheirShape`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  globals: { theme: "dark", brand: other, density: "compact" },
  render: () => (
    <Dialog trigger={<Button>Rename</Button>} title="Rename project">
      Text
    </Dialog>
  ),
  play: async ({ canvas, userEvent }) => {
    const page = getComputedStyle(document.documentElement);
    await expect(page.colorScheme).toBe("dark");
    // Nothing else says it, so a page from a server is right too.
    await expect({ ...document.documentElement.dataset }).not.toMatchObject({ theme: expect.anything() });
    const colorOf = (color: string) => Object.assign(document.createElement("i"), { style: \`color: \${color}; color-scheme: dark\` });
    const wanted = document.body.appendChild(colorOf(brands[other].bg.primary));
    await userEvent.click(canvas.getByRole("button", { name: "Rename" }));
    const dialog = await screen.findByRole("dialog");
    const inside = dialog.appendChild(colorOf("var(--parfait-bg-primary)"));
    await expect(getComputedStyle(inside).color).toBe(getComputedStyle(wanted).color);
    wanted.remove();
    inside.remove();
  },
}`,...b.parameters?.docs?.source},description:{story:`The Provider around the story sets the whole page, and what opens over it.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => (
    <>
      {all.map((brand) => (
        <Provider key={brand} brand={brand}>
          <div data-testid={\`\${brand} own\`} />
          <Provider theme="dark">
            <div data-testid={\`\${brand} dark\`} />
          </Provider>
          <Provider density="compact">
            <div data-testid={\`\${brand} compact\`} />
          </Provider>
          <Card>
            <Heading level={2}>{brand}</Heading>
            <Dialog trigger={<Button>{\`Open \${brand}\`}</Button>} title={brand} actions={<Button>Save</Button>}>
              <div data-testid={\`\${brand} dialog\`} />
            </Dialog>
          </Card>
        </Provider>
      ))}
    </>
  ),
  play: async ({ canvas, userEvent }) => {
    /** What a variable is in some place, once the browser has followed it to the end. */
    const at = (place: Element, value: string, property: string) => {
      const probe = place.appendChild(document.createElement("i"));
      probe.style.setProperty(property, value);
      const is = getComputedStyle(probe).getPropertyValue(property);
      probe.remove();
      return is;
    };
    const kinds: [RegExp, string][] = [
      [/-radius(-|$)/, "border-top-left-radius"],
      [/-font-(?!weight|size)/, "font-family"],
      [/-font-weight/, "font-weight"],
      [/-shadow/, "box-shadow"],
      [/-padding/, "padding-top"],
      [/-bg/, "background-color"],
      [/-fg/, "color"],
      [/-border/, "border-top-color"],
    ];
    for (const brand of all) {
      await userEvent.click(canvas.getByRole("button", { name: \`Open \${brand}\` }));
      await screen.findByRole("dialog");
      for (const name of Object.keys(brandStyles))
        for (const where of ["own", "dark", "compact", "dialog"]) {
          const place = screen.getByTestId(\`\${brand} \${where}\`),
            property = kinds.find(([kind]) => kind.test(name))![1];
          await expect(at(place, \`var(\${name})\`, property), \`\${name}, \${brand} \${where}\`).toBe(at(place, brandValues[brand][name]!, property));
        }
      await userEvent.keyboard("{Escape}");
    }
  },
}`,...x.parameters?.docs?.source},description:{story:`Fonts, corners and components of a brand reach every section in it, also a dark one, a compact one and what opens there.`,...x.parameters?.docs?.description}}}})))()}C();export{x as BrandsKeepTheirShape,b as Page,S as __namedExportsOrder,y as default};