import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,E as n,T as r,Xr as i,k as a}from"./iframe-PVF-oZyb.js";function o(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(r,{title:`Governance/Adoption`}),`
`,c.jsx(n.h1,{id:`adoption`,children:`Adoption`}),`
`,c.jsxs(n.p,{children:[`How to see which products use the system, how they use it, and who needs help. This is guidance: every company keeps its code in a different place and has different people reading the numbers, so you build a dashboard of your own. It fits in the `,c.jsx(n.code,{children:`apps`}),` folder, beside these pages.`]}),`
`,c.jsx(n.h2,{id:`build-the-dashboard`,children:`Build the dashboard`}),`
`,c.jsx(n.p,{children:`Let machines fill it. A list that people keep by hand is out of date within weeks.`}),`
`,c.jsx(n.h3,{id:`1-find-who-imports-the-package`,children:`1. Find who imports the package`}),`
`,c.jsxs(n.p,{children:[`Search every `,c.jsx(n.code,{children:`package.json`}),` in your company's code for `,c.jsx(n.code,{children:`@parfait-ui/react`}),`. Each one that has it is an app on your dashboard, so a new app shows up by itself. The lockfile beside it has the exact version.`]}),`
`,c.jsx(n.h3,{id:`2-count-what-each-app-uses`,children:`2. Count what each app uses`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.a,{href:`https://github.com/moroshko/react-scanner`,rel:`nofollow`,children:`React Scanner`}),` reads the code of an app and counts components and props. Put this in the app:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-js`,children:`// react-scanner.config.js
module.exports = {
  crawlFrom: "./src",
  // Also what is loaded one by one, such as @parfait-ui/react/button.
  importedFrom: new RegExp("^@parfait-ui/react(/|$)"),
  // Parts placed by hand, such as Dialog.Title.
  includeSubComponents: true,
  processors: [["count-components-and-props", { outputTo: "./adoption.json" }]],
};
`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-sh`,children:`npx react-scanner -c react-scanner.config.js
`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`For the value of each prop,`}),` such as every `,c.jsx(n.code,{children:`appearance="danger"`}),`, take its `,c.jsx(n.code,{children:`raw-report`}),` instead. It also contains labels and other text from the app, so be careful where you keep it.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`It counts only our components.`}),` For plain HTML and restyled components, count what `,c.jsx(n.a,{href:`?path=/docs/getting-started-installation--docs`,children:`the lint rules`}),` find.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Try it on your newest code first.`}),` Its last version is from October 2024, and it leaves out a file it can't read, with only a line in the terminal.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`3-run-it-every-week`,children:`3. Run it every week`}),`
`,c.jsx(n.p,{children:`Run both steps where your checks already run, and keep each result with its date. The change over time says more than one number.`}),`
`,c.jsx(n.h2,{id:`what-to-show`,children:`What to show`}),`
`,c.jsxs(n.table,{children:[c.jsx(n.thead,{children:c.jsxs(n.tr,{children:[c.jsx(n.th,{children:`Show`}),c.jsx(n.th,{children:`It comes from`}),c.jsx(n.th,{children:`It answers`})]})}),c.jsxs(n.tbody,{children:[c.jsxs(n.tr,{children:[c.jsx(n.td,{children:`Apps, and the version of each`}),c.jsxs(n.td,{children:[c.jsx(n.code,{children:`package.json`}),` and the lockfile`]}),c.jsx(n.td,{children:`Who is behind?`})]}),c.jsxs(n.tr,{children:[c.jsx(n.td,{children:`Who to ask`}),c.jsxs(n.td,{children:[`The owners file of the code, such as `,c.jsx(n.code,{children:`CODEOWNERS`})]}),c.jsx(n.td,{children:`Who gets the notice?`})]}),c.jsxs(n.tr,{children:[c.jsx(n.td,{children:`Components and props in each app`}),c.jsx(n.td,{children:`React Scanner`}),c.jsx(n.td,{children:`Who still uses what will be removed?`})]}),c.jsxs(n.tr,{children:[c.jsx(n.td,{children:`Components that no app uses`}),c.jsxs(n.td,{children:[`React Scanner, beside the list in `,c.jsx(n.a,{href:`?path=/docs/getting-started-components--docs`,children:`Components`})]}),c.jsx(n.td,{children:`Is it worth keeping?`})]}),c.jsxs(n.tr,{children:[c.jsx(n.td,{children:`Plain HTML and restyled components`}),c.jsx(n.td,{children:`The lint rules`}),c.jsx(n.td,{children:`What can't our components do?`})]})]})]}),`
`,c.jsx(n.h2,{id:`what-to-do-with-it`,children:`What to do with it`}),`
`,c.jsxs(n.table,{children:[c.jsx(n.thead,{children:c.jsxs(n.tr,{children:[c.jsx(n.th,{children:`You see`}),c.jsx(n.th,{children:`It often means`}),c.jsx(n.th,{children:`So`})]})}),c.jsxs(n.tbody,{children:[c.jsxs(n.tr,{children:[c.jsx(n.td,{children:`An app several minors behind`}),c.jsx(n.td,{children:`Its updates aren't automatic`}),c.jsxs(n.td,{children:[`Help set up `,c.jsx(n.a,{href:`?path=/docs/governance-releases--docs`,children:`the weekly update`})]})]}),c.jsxs(n.tr,{children:[c.jsx(n.td,{children:`Something that will be removed, still in use`}),c.jsx(n.td,{children:`The notice didn't reach them, or the script couldn't do it`}),c.jsxs(n.td,{children:[`Ask the `,c.jsx(n.a,{href:`?path=/docs/governance-how-it-is-run--docs`,children:`product contact`}),`, and do the first one together`]})]}),c.jsxs(n.tr,{children:[c.jsx(n.td,{children:`The same plain HTML in many apps`}),c.jsx(n.td,{children:`Our component can't do what they need`}),c.jsx(n.td,{children:`Talk to two of them, then change it`})]}),c.jsxs(n.tr,{children:[c.jsx(n.td,{children:`The same parts placed by hand in many apps`}),c.jsx(n.td,{children:`A prop is missing`}),c.jsx(n.td,{children:`Add the prop`})]}),c.jsxs(n.tr,{children:[c.jsx(n.td,{children:`A component that nobody uses`}),c.jsx(n.td,{children:`It solves nothing, or nobody finds it`}),c.jsx(n.td,{children:`Look at its name and keywords, then at whether to keep it`})]})]})]}),`
`,c.jsx(n.h2,{id:`read-the-numbers-with-care`,children:`Read the numbers with care`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Look at each product, not at the average.`}),` Ninety good ones hide the ten that need help.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`A number is a reason to ask, not a grade.`}),` An old app that nobody changes can be fine without the system. Once the number is a target, people raise the number and not the quality.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ask people too.`}),` Twice a year, ask every contact two things: what slowed you down, and what did you build because it wasn't here?`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=i(),a(),n()})))()}l();export{s as default};