import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as s,E as n,T as r,Xr as i,k as a}from"./iframe-PVF-oZyb.js";import{n as o,t}from"./sla-DhvJvQ7m.js";function c(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...s(),...e.components};return u.jsxs(u.Fragment,{children:[u.jsx(r,{title:`Governance/Releases`}),`
`,u.jsx(n.h1,{id:`releases`,children:`Releases`}),`
`,u.jsxs(n.p,{children:[`What a new version may change, when it comes, and what an app has to do. Versions follow `,u.jsx(n.a,{href:`https://semver.org`,rel:`nofollow`,children:`Semantic Versioning`}),`: `,u.jsx(n.code,{children:`2.4.1`}),` is major 2, minor 4, patch 1.`]}),`
`,u.jsxs(n.p,{children:[u.jsx(n.strong,{children:`Not switched on yet:`}),` nothing is published. `,u.jsx(n.a,{href:`#how-a-version-is-made`,children:`How a version is made`}),` says how to start. This is how releases work from version 1.0.`]}),`
`,u.jsx(n.h2,{id:`which-version-changes-what`,children:`Which version changes what`}),`
`,u.jsxs(n.table,{children:[u.jsx(n.thead,{children:u.jsxs(n.tr,{children:[u.jsx(n.th,{children:`Version`}),u.jsx(n.th,{children:`When`}),u.jsx(n.th,{children:`What is in it`})]})}),u.jsxs(n.tbody,{children:[u.jsxs(n.tr,{children:[u.jsx(n.td,{children:u.jsx(n.strong,{children:`Patch`})}),u.jsx(n.td,{children:`The day it is merged`}),u.jsx(n.td,{children:`Fixes`})]}),u.jsxs(n.tr,{children:[u.jsx(n.td,{children:u.jsx(n.strong,{children:`Minor`})}),u.jsx(n.td,{children:`The day it is merged`}),u.jsx(n.td,{children:`New components, props and tokens, and notices of what will be removed`})]}),u.jsxs(n.tr,{children:[u.jsx(n.td,{children:u.jsx(n.strong,{children:`Major`})}),u.jsx(n.td,{children:`Announced ahead, when apps have moved off what it removes. At most once a year`}),u.jsxs(n.td,{children:[`Only the removal of what was announced at least `,o.majors.notice,` before`]})]})]})]}),`
`,u.jsxs(n.ul,{children:[`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`A patch or minor goes to everybody.`}),` When one has a mistake, the next patch fixes it, and the change stays. `,u.jsx(n.a,{href:`?path=/docs/governance-support--docs`,children:`Support`}),` says how soon, and what an app can do until then.`]}),`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`A change that people notice,`}),` such as other space or corners, comes at most once a month, in a minor. Its notes have a picture from before and after.`]}),`
`]}),`
`,u.jsx(n.h3,{id:`when-a-major-is-ready`,children:`When a major is ready`}),`
`,u.jsx(n.p,{children:`The apps decide that, more than the calendar. Product teams have their own plans, and a version they can't take helps nobody.`}),`
`,u.jsxs(n.ol,{children:[`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`The notice`}),` comes in a minor, with the new way and a script that changes the code.`]}),`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`The core team counts`}),` what is left in each product. `,u.jsx(n.a,{href:`?path=/docs/governance-adoption--docs`,children:`Adoption`}),` says how to set that up.`]}),`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`It helps the last apps move.`}),` A notice alone is easy to put off, so the core team asks each `,u.jsx(n.a,{href:`?path=/docs/governance-how-it-is-run--docs`,children:`product contact`}),` for a date.`]}),`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`A release candidate`}),` comes `,o.majors.releaseCandidate,` before the major, with its date. Install it with `,u.jsx(n.code,{children:`npm install @parfait-ui/react@next`}),`, try your app on it, and tell the core team what goes wrong.`]}),`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`The major comes`}),` when `,o.majors.notice,` have passed and no app in the count uses what it removes. It comes in the same month each year, so teams can plan for it.`]}),`
`]}),`
`,u.jsx(n.p,{children:`Anything still in use at that point stays until the next major. The rest goes ahead, so one slow app holds up one prop, not the whole version.`}),`
`,u.jsx(n.h3,{id:`how-people-hear-about-it`,children:`How people hear about it`}),`
`,u.jsxs(n.ul,{children:[`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`Every version has notes:`}),` what is new, what is fixed, and what an app has to do, with that part first.`]}),`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`Notices have a channel of their own,`}),` where nothing else is posted. There are few, so people read them.`]}),`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`Each product contact gets`}),` what will be removed that their app still uses, not a list of everything.`]}),`
`]}),`
`,u.jsx(n.h2,{id:`how-a-version-is-made`,children:`How a version is made`}),`
`,u.jsxs(n.p,{children:[`The core team merges a pull request, and nobody does anything after that. When the checks have passed, `,u.jsx(n.a,{href:`https://github.com/semantic-release/semantic-release`,rel:`nofollow`,children:`semantic-release`}),` reads what was merged, picks the number, writes the notes and publishes four packages: `,u.jsx(n.code,{children:`@parfait-ui/react`}),`, `,u.jsx(n.code,{children:`@parfait-ui/icons`}),`, `,u.jsx(n.code,{children:`@parfait-ui/eslint-plugin`}),` and `,u.jsx(n.code,{children:`@parfait-ui/mcp`}),`. All always get the same number, even when only one changed, so those with the same number fit together. Its settings are in `,u.jsx(n.code,{children:`release.config.mjs`}),`, and `,u.jsx(n.code,{children:`.github/workflows/main.yml`}),` starts it.`]}),`
`,u.jsx(n.h3,{id:`the-title-decides-the-version`,children:`The title decides the version`}),`
`,u.jsx(n.p,{children:`The title of a pull request becomes its commit on the main branch. A check stops a title in any other form.`}),`
`,u.jsxs(n.table,{children:[u.jsx(n.thead,{children:u.jsxs(n.tr,{children:[u.jsx(n.th,{children:`Title`}),u.jsx(n.th,{children:`Version`}),u.jsx(n.th,{children:`For`})]})}),u.jsxs(n.tbody,{children:[u.jsxs(n.tr,{children:[u.jsx(n.td,{children:u.jsx(n.code,{children:`fix: Select closes on Escape`})}),u.jsx(n.td,{children:`Patch`}),u.jsxs(n.td,{children:[`A fix in the package. `,u.jsx(n.code,{children:`perf:`}),` does the same for something that got faster`]})]}),u.jsxs(n.tr,{children:[u.jsx(n.td,{children:u.jsx(n.code,{children:`feat: add Stepper`})}),u.jsx(n.td,{children:`Minor`}),u.jsx(n.td,{children:`Something new in the package, or a notice of what will be removed`})]}),u.jsxs(n.tr,{children:[u.jsx(n.td,{children:u.jsx(n.code,{children:`feat!: remove the old size of Stepper`})}),u.jsx(n.td,{children:`Major`}),u.jsxs(n.td,{children:[`What was announced. It only goes to the `,u.jsx(n.code,{children:`next`}),` branch`]})]}),u.jsxs(n.tr,{children:[u.jsxs(n.td,{children:[u.jsx(n.code,{children:`docs:`}),`, `,u.jsx(n.code,{children:`chore:`}),`, `,u.jsx(n.code,{children:`test:`}),`, `,u.jsx(n.code,{children:`refactor:`}),`, `,u.jsx(n.code,{children:`build:`}),`, `,u.jsx(n.code,{children:`ci:`}),`, `,u.jsx(n.code,{children:`style:`})]}),u.jsx(n.td,{children:`None`}),u.jsxs(n.td,{children:[`Changes that apps never receive, such as these pages, the tests and everything in `,u.jsx(n.code,{children:`apps`})]})]})]})]}),`
`,u.jsx(n.p,{children:`Apps read the title in the notes, so write it for them: what changed for the people who use it, not what you did in the code. Merging is releasing, so the title is part of the review.`}),`
`,u.jsx(n.h3,{id:`a-major`,children:`A major`}),`
`,u.jsxs(n.ol,{children:[`
`,u.jsxs(n.li,{children:[u.jsxs(n.strong,{children:[`Start a branch called `,u.jsx(n.code,{children:`next`})]}),` from the main branch, and merge the removals into it. Each merge publishes a release candidate, such as `,u.jsx(n.code,{children:`2.0.0-rc.1`}),`, that only `,u.jsx(n.code,{children:`@next`}),` installs.`]}),`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`Merge the main branch into it`}),` now and then, and right before the major, so it has the newest fixes. Git then asks which version number and `,u.jsx(n.code,{children:`CHANGELOG.md`}),` to keep. Keep those of `,u.jsx(n.code,{children:`next`}),`.`]}),`
`,u.jsxs(n.li,{children:[u.jsxs(n.strong,{children:[`Merge `,u.jsx(n.code,{children:`next`}),` into the main branch`]}),` on the day of the major, with a merge commit, not a squash. Every change then stands in the notes. That publishes `,u.jsx(n.code,{children:`2.0.0`}),`.`]}),`
`]}),`
`,u.jsx(n.h3,{id:`switch-it-on`,children:`Switch it on`}),`
`,u.jsxs(n.ol,{children:[`
`,u.jsxs(n.li,{children:[u.jsxs(n.strong,{children:[`Take `,u.jsx(n.code,{children:`"private": true`}),` out`]}),` of `,u.jsx(n.code,{children:`package.json`}),` in `,u.jsx(n.code,{children:`packages/react`}),`, `,u.jsx(n.code,{children:`packages/icons`}),`, `,u.jsx(n.code,{children:`packages/lint`}),` and `,u.jsx(n.code,{children:`packages/mcp`}),`. One that keeps it isn't published. Until it is gone from the first one, nothing is released. The first version is 1.0.0.`]}),`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`Say where the packages live,`}),` in the same four files. For a registry of your own, that is `,u.jsx(n.code,{children:`"publishConfig": { "registry": "https://…" }`}),`. For the public npm it is `,u.jsx(n.code,{children:`"publishConfig": { "access": "public" }`}),`: without it, npm takes a name such as `,u.jsx(n.code,{children:`@parfait-ui/react`}),` for a private package and asks for a paid plan.`]}),`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`Add two secrets`}),` in GitHub's settings. `,u.jsx(n.code,{children:`NPM_TOKEN`}),` may publish the packages. `,u.jsx(n.code,{children:`RELEASE_TOKEN`}),` may push to the protected main branch, because each release saves its number and `,u.jsx(n.code,{children:`CHANGELOG.md`}),` there. Use an app or an account made for this, not a person's.`]}),`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`Let pull requests only be squashed,`}),` with their title as the message, in GitHub's settings. Allow merge commits for the day of a major.`]}),`
`]}),`
`,u.jsx(n.h3,{id:`try-it-first`,children:`Try it first`}),`
`,u.jsx(n.p,{children:`Under "Actions" on GitHub, choose "Main", then "Run workflow". It does all of a release but the last step, and sends nothing: it signs in to npm, says which version would come and with which notes, and lists what would go in each package. It works before releases are switched on.`}),`
`,u.jsx(n.h3,{id:`when-only-some-packages-come-out`,children:`When only some packages come out`}),`
`,u.jsx(n.p,{children:`The four are published one after the other, so when npm fails in between, the last ones are missing. Running the job again does nothing: the version is already marked as made. Merge the next fix, and all four come out with a new number. If that can't wait, someone who may publish does it by hand, for each missing one:`}),`
`,u.jsx(n.pre,{children:u.jsx(n.code,{className:`language-sh`,children:`git checkout v1.4.0
pnpm install
pnpm build
npm publish ./packages/lint
`})}),`
`,u.jsx(n.h3,{id:`when-packages-need-their-own-versions`,children:`When packages need their own versions`}),`
`,u.jsxs(n.p,{children:[`We chose semantic-release because it is simpler: one version for all, and nothing to do but write a good title. `,u.jsx(n.strong,{children:`When packages need their own versions, we would move to Changesets.`}),` It takes more discipline, so don't switch before you need it.`]}),`
`,u.jsxs(n.p,{children:[u.jsx(n.strong,{children:`semantic-release doesn't fully support several packages in one project.`}),` It is made for one version and one set of notes, which is why the four share theirs. `,u.jsx(n.code,{children:`@parfait-ui/experimental`}),` can't: it changes in any version. So choose before it comes:`]}),`
`,u.jsxs(n.table,{children:[u.jsx(n.thead,{children:u.jsxs(n.tr,{children:[u.jsx(n.th,{children:`Choice`}),u.jsx(n.th,{children:`What it takes`}),u.jsx(n.th,{children:`Fits when`})]})}),u.jsxs(n.tbody,{children:[u.jsxs(n.tr,{children:[u.jsx(n.td,{children:u.jsx(n.strong,{children:`Keep semantic-release`})}),u.jsx(n.td,{children:`A workflow of your own that finds which package has changed files, and releases only those: A when A changed, both when both did`}),u.jsx(n.td,{children:`Commit messages already decide versions in your company`})]}),u.jsxs(n.tr,{children:[u.jsx(n.td,{children:u.jsx(n.strong,{children:u.jsx(n.a,{href:`https://github.com/changesets/changesets`,rel:`nofollow`,children:`Changesets`})})}),u.jsx(n.td,{children:`A small file in each pull request that says which packages change, how much, and what apps should read. It is made for several packages`}),u.jsx(n.td,{children:`Packages change at their own pace or depend on each other, or you want to write the notes apart from the commit`})]})]})]}),`
`,u.jsxs(n.p,{children:[`With the first, finding the changed files is only half the work. Each package also needs its own tags, such as `,u.jsx(n.code,{children:`experimental-v0.2.0`}),`, and must read only the commits that touched its folder. Otherwise a fix in one raises the version of the other. What comes from `,u.jsx(n.code,{children:`packages/styles`}),` or `,u.jsx(n.code,{children:`packages/tokens`}),` is inside `,u.jsx(n.code,{children:`@parfait-ui/react`}),`, so a change there counts as a change to it.`]}),`
`,u.jsx(n.p,{children:`With Changesets, a release takes these steps:`}),`
`,u.jsxs(n.ol,{children:[`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`Every pull request that changes a package brings its file.`}),` Someone has to notice when it is missing, or that change is never released.`]}),`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`A bot collects them in a pull request of its own.`}),` It raises the version in each `,u.jsx(n.code,{children:`package.json`}),` and writes each `,u.jsx(n.code,{children:`CHANGELOG.md`}),`.`]}),`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`Someone approves and merges that one,`}),` because the main branch is protected. Only then are the packages published, so a fix waits for a second approval.`]}),`
`]}),`
`,u.jsx(n.p,{children:`A workflow of your own can run its commands after each merge instead, but then it needs permission to push to the protected branch, as semantic-release does.`}),`
`,u.jsx(n.p,{children:`If your company has a standard for versions already, use that one.`}),`
`,u.jsx(n.h2,{id:`what-each-status-promises`,children:`What each status promises`}),`
`,u.jsxs(n.table,{children:[u.jsx(n.thead,{children:u.jsxs(n.tr,{children:[u.jsx(n.th,{children:`Status`}),u.jsx(n.th,{children:`Where`}),u.jsx(n.th,{children:`What an app can count on`})]})}),u.jsxs(n.tbody,{children:[u.jsxs(n.tr,{children:[u.jsx(n.td,{children:u.jsx(n.strong,{children:`Experimental`})}),u.jsx(n.td,{children:u.jsx(n.code,{children:`@parfait-ui/experimental`})}),u.jsx(n.td,{children:`It is accessible. Any version may change it, or take it away`})]}),u.jsxs(n.tr,{children:[u.jsx(n.td,{children:u.jsx(n.strong,{children:`Stable`})}),u.jsx(n.td,{children:u.jsx(n.code,{children:`@parfait-ui/react`})}),u.jsx(n.td,{children:`Only a major changes it, after a notice`})]}),u.jsxs(n.tr,{children:[u.jsx(n.td,{children:u.jsx(n.strong,{children:`On its way out`})}),u.jsx(n.td,{children:`Still there, and marked`}),u.jsx(n.td,{children:`It works and gets fixes until a major removes it. The mark names what to use instead`})]})]})]}),`
`,u.jsxs(n.p,{children:[u.jsx(n.strong,{children:`Not built yet:`}),` the mark, which would strike the name through while typing and stand on its docs page. So far everything is stable.`]}),`
`,u.jsx(n.h2,{id:`what-counts-as-breaking`,children:`What counts as breaking`}),`
`,u.jsx(n.p,{children:`It breaks an app, so it waits for a major:`}),`
`,u.jsxs(n.ul,{children:[`
`,u.jsx(n.li,{children:`A component, prop, choice or token is removed, or gets another name.`}),`
`,u.jsx(n.li,{children:`A prop accepts less than before, or a new one is required.`}),`
`,u.jsxs(n.li,{children:[`Something works differently with the same props, such as when `,u.jsx(n.code,{children:`onChange`}),` is called.`]}),`
`,u.jsxs(n.li,{children:[`The oldest supported `,u.jsx(n.a,{href:`?path=/docs/getting-started-installation--docs`,children:`React or browser`}),` changes.`]}),`
`]}),`
`,u.jsx(n.p,{children:`The new way always comes first, in a minor, while the old way still works. The major then only takes the old one away.`}),`
`,u.jsx(n.p,{children:`These are not promised, so they can change in any version. Don't build on them:`}),`
`,u.jsxs(n.ul,{children:[`
`,u.jsxs(n.li,{children:[`The HTML inside a component, its classes and `,u.jsx(n.code,{children:`data-slot`}),`.`]}),`
`,u.jsx(n.li,{children:`The exact shade behind a token. Its name and its purpose stay, and text on it stays readable.`}),`
`,u.jsx(n.li,{children:`Experimental components.`}),`
`]}),`
`,u.jsx(n.p,{children:`A fix for accessibility can change the role or name that a screen reader hears. That is a patch, and its notes say so.`}),`
`,u.jsx(n.h2,{id:`only-the-current-major-gets-fixes`,children:`Only the current major gets fixes`}),`
`,u.jsx(n.p,{children:`When a major comes out, the previous one gets no more fixes, not even for security. Updating is what brings them, and keeping dependencies up to date is part of each product team's SLA.`}),`
`,u.jsx(n.p,{children:`That leaves nobody behind, because apps have already moved off everything a major removes. It also stays small:`}),`
`,u.jsxs(n.ul,{children:[`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`It only removes,`}),` so an app can move over early, while the old and the new both work.`]}),`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`A script does the repeated work,`}),` such as a prop with a new name.`]}),`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`A version with a security problem is marked on npm,`}),` so installing it shows a warning. The notes of the fix start with "Security". Tools that search public lists don't know about a private package, so don't wait for those.`]}),`
`]}),`
`,u.jsx(n.h2,{id:`keep-an-app-up-to-date`,children:`Keep an app up to date`}),`
`,u.jsx(n.p,{children:`New versions come often. Let a tool, such as Renovate or Dependabot, collect them into one update a week, and take fixes for security at once. Set it up when the app is new: the longer an update waits, the more is in it.`}),`
`,u.jsx(n.pre,{children:u.jsx(n.code,{className:`language-json`,children:`{
  "dependencies": {
    "@parfait-ui/react": "^1.8.0"
  }
}
`})}),`
`,u.jsxs(n.p,{children:[u.jsx(n.code,{children:`^1.8.0`}),` takes every patch and minor, and never a major or a release candidate.`]}),`
`,u.jsx(n.h2,{id:`experimental-components`,children:`Experimental components`}),`
`,u.jsxs(n.p,{children:[`They have a package of their own, `,u.jsx(n.code,{children:`@parfait-ui/experimental`}),`, so trying one never keeps an app from getting fixes for everything else.`]}),`
`,u.jsxs(n.p,{children:[u.jsx(n.strong,{children:`Not built yet:`}),` the package comes with the first component that needs it.`]}),`
`,u.jsxs(n.ul,{children:[`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`Any version may break them.`}),` Write the exact version in `,u.jsx(n.code,{children:`package.json`}),`, without `,u.jsx(n.code,{children:`^`}),`.`]}),`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`Each has an owner and an end date.`}),` After `,o.experimental.atMost,` it moves to `,u.jsx(n.code,{children:`@parfait-ui/react`}),` or is removed.`]}),`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`They are finished where it matters.`}),` Keys, screen readers and contrast work from the first day. Props, looks and guidance can still change.`]}),`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`When one moves,`}),` a script changes the import.`]}),`
`]})]})}function l(e={}){let{wrapper:n}={...s(),...e.components};return n?u.jsx(n,{...e,children:u.jsx(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=i(),a(),n(),t()})))()}d();export{l as default};