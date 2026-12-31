import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{$n as e,Tr as t,Xr as i,ar as a,hr as o,jr as s,ot as c,rr as l,sn as u,yr as d}from"./iframe-PVF-oZyb.js";var f=r({FieldBetweenOptions:()=>_,LabelWithALink:()=>h,OptionsWithFaces:()=>g,RowOfTotals:()=>v,__namedExportsOrder:()=>y,default:()=>m}),p,m,h,g,_,v,y;function b(){return(b=n((()=>{c(),p=i(),m={title:`Foundations/Composition`,tags:[`!autodocs`],parameters:{docs:{description:{component:`Shown and explained in guides/Composition.mdx, so they stay out of the sidebar.`}},layout:`padded`}},h={tags:[`!dev`],render:()=>p.jsxs(s,{name:`key`,isRequired:!0,children:[p.jsxs(t,{direction:`row`,justify:`between`,align:`baseline`,children:[p.jsx(s.Label,{children:`API key`}),p.jsx(d,{size:`label`,children:p.jsx(o,{href:`#keys`,children:`Where do I find it?`})})]}),p.jsx(s.Input,{placeholder:`sk-…`}),p.jsx(s.Description,{children:`We store it encrypted.`}),p.jsx(s.Error,{})]})},g={tags:[`!dev`],render:()=>p.jsxs(l,{defaultValue:`ana`,children:[p.jsx(l.Label,{children:`Owner`}),p.jsx(l.Input,{children:[[`ana`,`Ana Silva`],[`ben`,`Ben Okafor`]].map(([n,r])=>p.jsx(l.Option,{value:n,textValue:r,children:p.jsxs(t,{as:`span`,direction:`row`,gap:`inline`,align:`center`,children:[p.jsx(u,{name:r,size:`sm`,isDecorative:!0}),r]})},n))})]})},_={tags:[`!dev`],render:()=>p.jsxs(a,{defaultValue:`custom`,children:[p.jsx(a.Label,{children:`Send it`}),p.jsx(a.Option,{value:`now`,children:`Now`}),p.jsx(a.Option,{value:`custom`,children:`To someone else`}),p.jsx(s,{"aria-label":`Email of someone else`,type:`email`,placeholder:`you@example.com`})]})},v={tags:[`!dev`],render:()=>p.jsxs(e,{"aria-label":`Costs`,children:[p.jsx(e.Header,{children:p.jsxs(e.Row,{children:[p.jsx(e.Column,{children:`What`}),p.jsx(e.Column,{align:`end`,children:`Cost`})]})}),p.jsxs(e.Body,{children:[p.jsxs(e.Row,{children:[p.jsx(e.Cell,{isRowHeader:!0,children:`Seats`}),p.jsx(e.Cell,{align:`end`,children:`$120.00`})]}),p.jsxs(e.Row,{children:[p.jsx(e.Cell,{isRowHeader:!0,children:`Storage`}),p.jsx(e.Cell,{align:`end`,children:`$14.50`})]}),p.jsxs(e.Row,{children:[p.jsx(e.Cell,{isRowHeader:!0,children:`Total`}),p.jsx(e.Cell,{align:`end`,children:p.jsx(d,{as:`span`,weight:`bold`,children:`$134.50`})})]})]})]})},y=[`LabelWithALink`,`OptionsWithFaces`,`FieldBetweenOptions`,`RowOfTotals`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  tags: ["!dev"],
  render: () => (
    <Field name="key" isRequired>
      <Stack direction="row" justify="between" align="baseline">
        <Field.Label>API key</Field.Label>
        <Text size="label">
          <Link href="#keys">Where do I find it?</Link>
        </Text>
      </Stack>
      <Field.Input placeholder="sk-…" />
      <Field.Description>We store it encrypted.</Field.Description>
      <Field.Error />
    </Field>
  ),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  tags: ["!dev"],
  render: () => (
    <Select defaultValue="ana">
      <Select.Label>Owner</Select.Label>
      <Select.Input>
        {[
          ["ana", "Ana Silva"],
          ["ben", "Ben Okafor"],
        ].map(([id, name]) => (
          <Select.Option key={id} value={id!} textValue={name}>
            <Stack as="span" direction="row" gap="inline" align="center">
              <Avatar name={name!} size="sm" isDecorative />
              {name}
            </Stack>
          </Select.Option>
        ))}
      </Select.Input>
    </Select>
  ),
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  tags: ["!dev"],
  render: () => (
    <RadioGroup defaultValue="custom">
      <RadioGroup.Label>Send it</RadioGroup.Label>
      <RadioGroup.Option value="now">Now</RadioGroup.Option>
      <RadioGroup.Option value="custom">To someone else</RadioGroup.Option>
      <Field aria-label="Email of someone else" type="email" placeholder="you@example.com" />
    </RadioGroup>
  ),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  tags: ["!dev"],
  render: () => (
    <Table aria-label="Costs">
      <Table.Header>
        <Table.Row>
          <Table.Column>What</Table.Column>
          <Table.Column align="end">Cost</Table.Column>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        <Table.Row>
          <Table.Cell isRowHeader>Seats</Table.Cell>
          <Table.Cell align="end">$120.00</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell isRowHeader>Storage</Table.Cell>
          <Table.Cell align="end">$14.50</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell isRowHeader>Total</Table.Cell>
          <Table.Cell align="end">
            <Text as="span" weight="bold">
              $134.50
            </Text>
          </Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table>
  ),
}`,...v.parameters?.docs?.source}}}})))()}export{v as a,g as i,_ as n,b as o,h as r,f as t};