import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Cr as v,Dr as r,Nr as i,Tr as a,Xr as o,_r as s,dr as c,jr as l,kr as u,ot as d,pr as f,rr as p,vi as m,vn as h,xr as g,yr as _}from"./iframe-PVF-oZyb.js";import{n,t as y}from"./form-LEf9Elve.js";function b({invite:e}){let[t,v]=x.useState(!1),[r,a]=x.useState(!1),[o,s]=x.useState();return S.jsx(u,{trigger:S.jsx(i,{children:`Invite`}),isOpen:t,onOpenChange:e=>{r||(s(void 0),v(e))},title:`Invite someone`,onSubmit:async function(t){if(t.preventDefault(),r)return;let i=String(new FormData(t.currentTarget).get(`email`));a(!0),s(void 0);try{await e(i),v(!1)}catch(e){s(e instanceof Error?e.message:`Something went wrong. Try again.`)}finally{a(!1)}},actions:S.jsxs(S.Fragment,{children:[S.jsx(i,{appearance:`ghost`,slot:`close`,isDisabled:r,children:`Cancel`}),S.jsx(i,{type:`submit`,isPending:r,children:`Send invite`})]}),children:S.jsx(l,{label:`Email`,name:`email`,type:`email`,isRequired:!0,autoFocus:!0,serverError:o})})}var x,S;function C(){return(C=e((()=>{d(),x=m(),S=o()})))()}function w({people:e,onRemove:t}){return T.jsx(g,{children:T.jsx(a,{as:`ul`,"aria-label":`People`,dividers:!0,children:e.map(e=>T.jsxs(a,{as:`li`,direction:`row`,children:[T.jsxs(r,{grow:!0,children:[T.jsx(_,{weight:`bold`,children:e.name}),T.jsx(_,{size:`label`,color:`muted`,children:e.email})]}),T.jsxs(a,{direction:`row`,align:`baseline`,children:[T.jsx(f,{children:e.role}),T.jsx(i,{appearance:`danger`,size:`sm`,"aria-label":`Remove ${e.name}`,onPress:()=>t(e.id),children:`Remove`})]})]},e.id))})})}var T;function E(){return(E=e((()=>{d(),T=o()})))()}function D({load:e,remove:t}){let[o,l]=O.useState(),[u,d]=O.useState(`all`),[f,m]=O.useState(!0),[h,n]=O.useState(!1),[y,b]=O.useState(),[x,S]=O.useState();async function C(){m(!0);try{l(await e()),n(!1)}catch{n(!0)}finally{m(!1)}}O.useEffect(()=>void C(),[]);async function w(e){b(e.id),S(void 0);try{await t(e.id),l(t=>t?.filter(t=>t.id!==e.id)),S({tone:`success`,text:`“${e.title}” was removed.`})}catch{S({tone:`danger`,text:`“${e.title}” wasn't removed. Try again.`})}finally{b(void 0)}}let T=o?.filter(e=>u===`all`||e.done===(u===`done`)),E=f&&!h;return k.jsxs(a,{as:`main`,center:!0,maxWidth:`lg`,padding:{base:4,md:8},gap:`section`,children:[k.jsxs(a,{gap:E||x?.tone===`success`?`section`:0,children:[k.jsx(s,{level:1,children:`Tasks`}),k.jsxs(r,{role:`status`,children:[E&&k.jsx(_,{color:`muted`,children:`Loading tasks…`}),x?.tone===`success`&&k.jsx(c,{tone:`success`,role:`none`,children:x.text})]})]}),x?.tone===`danger`&&k.jsx(c,{tone:`danger`,children:x.text}),h&&k.jsx(c,{tone:`danger`,title:`We couldn't load your tasks`,actions:k.jsx(i,{appearance:`secondary`,size:`sm`,isPending:f,onPress:C,children:`Try again`}),children:`Check your connection, then try again.`}),o&&T&&k.jsxs(k.Fragment,{children:[k.jsxs(v,{columns:2,children:[k.jsxs(g,{padding:5,gap:`title`,children:[k.jsx(_,{size:`label`,color:`muted`,children:`Total`}),k.jsx(_,{size:`headline`,weight:`bold`,children:o.length})]}),k.jsxs(g,{padding:5,gap:`title`,children:[k.jsx(_,{size:`label`,color:`muted`,children:`Done`}),k.jsx(_,{size:`headline`,weight:`bold`,children:o.filter(e=>e.done).length})]})]}),k.jsx(a,{direction:`row`,children:k.jsx(p,{label:`Show`,value:u,onChange:d,options:[{value:`all`,label:`All tasks`},{value:`open`,label:`Open`},{value:`done`,label:`Done`}]})}),T.length>0?k.jsx(g,{children:k.jsx(a,{as:`ul`,dividers:!0,children:T.map(e=>k.jsxs(a,{as:`li`,direction:`row`,align:`baseline`,justify:`between`,children:[k.jsx(_,{children:e.title}),k.jsx(i,{appearance:`danger`,size:`sm`,"aria-label":`Remove ${e.title}`,isPending:y===e.id,onPress:()=>w(e),children:`Remove`})]},e.id))})}):k.jsx(_,{color:`muted`,children:o.length>0?`No tasks match this filter.`:`There are no tasks yet.`})]})]})}var O,k;function A(){return(A=e((()=>{d(),O=m(),k=o()})))()}function j({onStart:e}){return M.jsxs(a,{as:`main`,gap:`chapter`,center:!0,maxWidth:`xl`,paddingX:4,paddingY:12,children:[M.jsxs(a,{as:`header`,gap:`section`,align:`start`,maxWidth:`lg`,children:[M.jsxs(a,{gap:`display`,children:[M.jsx(s,{level:1,size:`displayLarge`,children:`Move office without the chaos`}),M.jsx(_,{size:`bodyLarge`,color:`muted`,children:`Harbor turns one big move into small jobs, and tells each person which one is next.`})]}),M.jsxs(a,{direction:`row`,gap:`inline`,wrap:!0,children:[M.jsx(i,{size:`lg`,onPress:e,children:`Start free`}),M.jsx(i,{size:`lg`,appearance:`secondary`,children:`See a real move`})]})]}),M.jsxs(a,{as:`section`,gap:`section`,children:[M.jsx(s,{level:2,size:`display`,children:`Everyone knows what to do`}),M.jsx(v,{columns:{base:1,md:3},gap:`section`,children:N.map(([e,t])=>M.jsxs(a,{gap:`heading`,children:[M.jsx(s,{level:3,size:`titleLarge`,children:e}),M.jsx(_,{color:`muted`,children:t})]},e))})]}),M.jsxs(a,{as:`section`,gap:`section`,maxWidth:`lg`,children:[M.jsx(s,{level:2,size:`display`,children:`Questions people ask`}),M.jsx(h.Group,{items:[{title:`What does it cost?`,content:M.jsx(_,{children:`Nothing for the first move. After that, $12 a month for the whole team.`})},{title:`Can we bring our own list?`,content:M.jsx(_,{children:`Yes. Paste it in, and Harbor makes a job of each line.`})}]})]})]})}var M,N;function P(){return(P=e((()=>{d(),M=o(),N=[[`Lists that share themselves`,`Everyone on the move sees what is left, and who does it.`],[`Dates that hold`,`Change one day and the days after it move along.`],[`Nothing left behind`,`Every box has a room, so it lands where it belongs.`]]})))()}var F=t({Form:()=>B,FormInDialog:()=>V,LandingPage:()=>W,List:()=>H,Page:()=>U,__namedExportsOrder:()=>G,default:()=>z});function I(){let[e,t]=L.useState(0);return{send:async e=>{if(t(e=>e+1),await new Promise(e=>setTimeout(e,400)),e===`taken@example.com`)throw Error(`This email is already used.`)},status:R.jsxs(_,{size:`label`,color:`muted`,children:[`Sent `,e,` times. Try taken@example.com for an error.`]})}}var L,R,z,B,V,H,U,W,G;function K(){return(K=e((()=>{d(),L=m(),C(),E(),A(),P(),n(),R=o(),z={title:`Patterns/Page examples`,id:`patterns`},B={render:function(){let{send:e,status:t}=I();return R.jsxs(a,{gap:`section`,children:[R.jsx(y,{signUp:t=>e(String(t.get(`email`)))}),t]})}},V={render:function(){let{send:e,status:t}=I();return R.jsxs(a,{align:`start`,children:[R.jsx(b,{invite:e}),t]})}},H={parameters:{layout:`padded`},render:function(){let[e,t]=L.useState([{id:`1`,name:`Ana Ruiz`,email:`ana@example.com`,role:`Editor`},{id:`2`,name:`Bo Chen`,email:`bo@example.com`,role:`Viewer`}]);return R.jsx(w,{people:e,onRemove:v=>t(e.filter(e=>e.id!==v))})}},U={parameters:{layout:`fullscreen`},render:function(){let[e]=L.useState(()=>{let e=0,t=()=>new Promise(e=>setTimeout(e,400));return{load:async()=>{if(await t(),e++===0)throw Error(`offline`);return[{id:`1`,title:`Book the room`,done:!0},{id:`2`,title:`Send the invites`,done:!1}]},remove:t}});return R.jsx(D,{...e})}},W={parameters:{layout:`fullscreen`},render:()=>R.jsx(j,{onStart:()=>{}})},G=[`Form`,`FormInDialog`,`List`,`Page`,`LandingPage`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { send, status } = useServer();
    return (
      <Stack gap="section">
        <SignUpForm signUp={(data) => send(String(data.get("email")))} />
        {status}
      </Stack>
    );
  },
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { send, status } = useServer();
    return (
      <Stack align="start">
        <InviteDialog invite={send} />
        {status}
      </Stack>
    );
  },
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  parameters: { layout: "padded" },
  render: function Render() {
    const [people, setPeople] = useState([
      { id: "1", name: "Ana Ruiz", email: "ana@example.com", role: "Editor" },
      { id: "2", name: "Bo Chen", email: "bo@example.com", role: "Viewer" },
    ]);
    return <PeopleList people={people} onRemove={(id) => setPeople(people.filter((p) => p.id !== id))} />;
  },
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  parameters: { layout: "fullscreen" },
  render: function Render() {
    const [server] = useState(() => {
      let loads = 0;
      const wait = () => new Promise((resolve) => setTimeout(resolve, 400));
      return {
        load: async () => {
          await wait();
          if (loads++ === 0) throw new Error("offline");
          return [
            { id: "1", title: "Book the room", done: true },
            { id: "2", title: "Send the invites", done: false },
          ];
        },
        remove: wait as () => Promise<void>,
      };
    });
    return <TasksPage {...server} />;
  },
}`,...U.parameters?.docs?.source},description:{story:`The first load fails, to show the error. Try again works.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{ parameters: { layout: "fullscreen" }, render: () => <Landing onStart={() => {}} /> }`,...W.parameters?.docs?.source}}}})))()}export{F as n,K as r,B as t};