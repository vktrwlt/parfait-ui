import { Badge, CodeBlock, Disclosure, Heading, Kbd, Link, Stack, Table, Text } from "@parfait-ui/react";
import { DocsContext, DocsPage, useOf } from "@storybook/addon-docs/blocks";
import { storyNameFromExport, toId } from "storybook/internal/csf";
import { Fragment, useContext } from "react";
import type { Component, Part } from "../../../packages/mcp/src/types";

type PreparedStory = ReturnType<React.ContextType<typeof DocsContext>["componentStories"]>[number];
import { ContrastTable } from "./Background";
import { Preview } from "./Preview";
import { Code, codeOf, componentPath, contrast, findComponent, idOf, isWhole, List, Prose, Section, titleOf, Words } from "./words";

const idFromName = (key: string) => toId("x", storyNameFromExport(key)).slice("x--".length);
const capital = (text: string) => text[0]!.toUpperCase() + text.slice(1);

/** The docs page of every component, from its metadata, its props and its stories. */
export function ComponentPage() {
  const context = useContext(DocsContext);
  const meta = useOf("meta", ["meta"]);
  const component = findComponent(meta.preparedMeta.title.split("/").pop()!);
  if (!component) return <DocsPage />;
  // From both its files: the one in the sidebar, and the `.doc` one.
  return <Page component={component} stories={context.componentStories()} />;
}

function Page({ component, stories }: { component: Component; stories: PreparedStory[] }) {
  const { name, metadata: m, parts } = component;
  // Such as `Command.Dialog`: made for you too, so not one of the parts to place by hand.
  const isReady = (part: Part) => part === parts[0] || "items" in part.props;
  const own = parts.filter(isReady);
  const byHand = parts.filter((part) => !isReady(part));
  const playground = stories.find((s) => s.name === "Playground")!;
  const groups = Object.entries(m.examples).map(([title, all]) => ({
    title,
    isWhole: isWhole(title, Object.keys(all)),
    examples: Object.entries(all).map(([key, example]) => ({
      ...example,
      title: titleOf(key),
      story: stories.find((s) => s.id.endsWith(`--${idFromName(key)}`))!,
    })),
  }));
  const slots = Object.entries(m.composition.slots),
    never = Object.entries(m.composition.never ?? {});
  const isHere = (entry: { components: string[] }) => entry.components.includes(name);
  const usage = groups.flatMap((group) => group.examples);
  // Files whose code no example above shows.
  const more = component.examples.filter((e) => !usage.some(({ story }) => codeOf(story, component) === e.code));
  return (
    <Stack gap="section">
      <Stack gap="content">
        <Stack direction="row" gap="inline" wrap>
          <Heading level={1}>{name}</Heading>
          <Badge>{component.group}</Badge>
        </Stack>
        <Prose>
          {parts[0].description.split(/\n\n/).map((text) => (
            <p key={text}>
              <Words here={name}>{text}</Words>
            </p>
          ))}
        </Prose>
        <Text color="muted">Also called {m.aiHints.aliases.join(", ")}.</Text>
        <CodeBlock code={`import { ${name} } from "@parfait-ui/react";`} aria-label="Import" />
        <div>
          <Preview of={playground!.moduleExport} />
          <Link href={`?path=/story/${playground!.id}`}>Try every prop in the Playground</Link>
        </div>
      </Stack>

      <Section title="When to use it">
        <List here={name} items={m.usage.useCases.map(capital)} />
      </Section>

      <Section title="When to use something else">
        <Table
          aria-label="When to use something else"
          rows={Object.entries(m.related)}
          getKey={([other]) => other}
          columns={[
            { id: "use", title: "Use", value: ([other]) => other, cell: ([other]) => <Link href={componentPath(other)}>{other}</Link>, isRowHeader: true },
            { id: "for", title: "For", value: ([, when]) => when, cell: ([other, when]) => <Words here={other}>{capital(when)}</Words> },
          ]}
        />
      </Section>

      <Section title="Usage">
        <Stack gap="section">
          {groups.map((group) => (
            <Section key={group.title} level={3} title={group.title}>
              {group.examples.map(({ story, title, when, shows }) => {
                const example = (
                  <>
                    <Text>
                      <Words here={name}>{when}</Words>
                    </Text>
                    <Preview of={story.moduleExport} code={codeOf(story, component)} />
                    {shows && m.variants?.[shows] && <Choices prop={shows} choices={m.variants[shows]} here={name} />}
                  </>
                );
                return group.isWhole ? (
                  <Fragment key={story.id}>{example}</Fragment>
                ) : (
                  <Section key={story.id} level={4} title={title}>
                    {example}
                  </Section>
                );
              })}
            </Section>
          ))}
        </Stack>
      </Section>

      <Section title="What to avoid">
        <Table
          aria-label="What to avoid"
          rows={m.usage.antiPatterns}
          getKey={(a) => a.scenario}
          columns={[
            { id: "avoid", title: "Avoid", value: (a) => a.scenario, cell: (a) => <Words here={name}>{a.scenario}</Words>, isRowHeader: true },
            { id: "why", title: "Why", value: (a) => a.reason, cell: (a) => <Words here={name}>{a.reason}</Words> },
            { id: "instead", title: "Instead", value: (a) => a.alternative, cell: (a) => <Words here={name}>{a.alternative}</Words> },
          ]}
        />
      </Section>

      {(slots.length > 0 || never.length > 0) && (
        <Section title="What goes in it">
          {slots.length > 0 && (
            <Table
              aria-label="What goes in it"
              rows={slots}
              getKey={([prop]) => prop}
              columns={[
                { id: "prop", title: "Prop", value: ([prop]) => prop, cell: ([prop]) => <code>{prop}</code>, isRowHeader: true },
                {
                  id: "holds",
                  title: "Holds",
                  value: ([, what]) => what.join(", "),
                  cell: ([, what]) => <Words here={name}>{capital(what.join(", "))}</Words>,
                },
              ]}
            />
          )}
          {never.length > 0 && (
            <Table
              aria-label="What never goes in it"
              rows={never}
              getKey={([other]) => other}
              columns={[
                {
                  id: "never",
                  title: "Never in it",
                  value: ([other]) => other,
                  cell: ([other]) => <Words here={name}>{findComponent(other) ? `\`${other}\`` : capital(other)}</Words>,
                  isRowHeader: true,
                },
                { id: "why", title: "Why", value: ([, why]) => why, cell: ([, why]) => <Words here={name}>{why}</Words> },
              ]}
            />
          )}
        </Section>
      )}

      {(m.behavior || m.composition?.partners) && (
        <Section title="Behavior">
          {m.behavior && <List here={name} items={m.behavior} />}
          {m.composition?.partners && (
            <Text>
              Often used with{" "}
              {m.composition.partners.map((other, i, all) => (
                <Fragment key={other}>
                  {i > 0 && (i === all.length - 1 ? " and " : ", ")}
                  <Code>{other}</Code>
                </Fragment>
              ))}
              .
            </Text>
          )}
        </Section>
      )}

      {m.content && (
        <Section title="Writing">
          <List here={name} items={m.content} />
        </Section>
      )}

      <Section title="Accessibility">
        <List here={name} items={m.accessibility.notes} />
        {m.accessibility.pattern && (
          <Text>
            Follows the{" "}
            <Link
              href={`https://www.w3.org/WAI/ARIA/apg/patterns/${m.accessibility.pattern}/`}
              target="_blank"
            >{`W3C's ${m.accessibility.pattern} pattern (opens a new tab)`}</Link>
            .
          </Text>
        )}
        {m.accessibility.keyboard && (
          <Table
            aria-label="Keyboard"
            rows={Object.entries(m.accessibility.keyboard)}
            getKey={([keys]) => keys}
            columns={[
              { id: "key", title: "Key", value: ([keys]) => keys, cell: ([keys]) => <Keys>{keys}</Keys>, isRowHeader: true },
              { id: "does", title: "What it does", value: ([, does]) => does, cell: ([, does]) => <Words here={name}>{does}</Words> },
            ]}
          />
        )}
        {contrast.some(isHere) && <ContrastTable of={contrast.filter(isHere)} />}
      </Section>

      <Section title="Props">
        {[...own, ...component.shapes].map((part, i, all) => (
          <Props key={part.name} part={part} here={name} isOnly={all.length === 1} />
        ))}
      </Section>

      {m.composition?.anatomy && (
        <Section title="Parts, as a last resort">
          <Text>
            <Words here={name}>{`The props above cover almost everything. Place the parts by hand only for ${m.composition.lastResort}.`}</Words>
          </Text>
          <CodeBlock code={m.composition.anatomy} aria-label="Parts in place" />
          {byHand.map((part) => (
            <Props key={part.name} part={part} here={name} isOnly={false} />
          ))}
        </Section>
      )}

      {more.length > 0 && (
        <Section title="More code to copy">
          <Text color="muted">Whole examples that are checked on every build. Agents get the same ones.</Text>
          <Disclosure.Group
            allowsMultipleExpanded
            items={more.map((example) => ({
              value: example.name,
              title: example.title.replaceAll("`", ""),
              content: <CodeBlock code={example.code} aria-label={example.title} />,
            }))}
          />
        </Section>
      )}
    </Stack>
  );
}

function Choices({ prop, choices, here }: { prop: string; choices: Record<string, string>; here: string }) {
  return (
    <Table
      aria-label={`Choices of ${prop}`}
      rows={Object.entries(choices)}
      getKey={([choice]) => choice}
      columns={[
        { id: "choice", title: prop.split(".").pop()!, value: ([choice]) => choice, cell: ([choice]) => <code>{choice}</code>, isRowHeader: true },
        { id: "for", title: "For", value: ([, purpose]) => purpose, cell: ([, purpose]) => <Words here={here}>{purpose}</Words> },
      ]}
    />
  );
}

/** "Alt + Arrow Down, Escape" as keys. Longer notes stay text. */
function Keys({ children }: { children: string }) {
  return (
    <Stack as="span" direction="row" gap={1} wrap>
      {children.split(/(, | \+ )/).map((key, i) =>
        i % 2 ? (
          <span key={i}>{key.trim()}</span>
        ) : /^[A-Z][\w ]{0,14}$/.test(key) && !key.endsWith("keys") ? (
          <Kbd key={i}>{key}</Kbd>
        ) : (
          <span key={i}>
            <Words>{key}</Words>
          </span>
        ),
      )}
    </Stack>
  );
}

function Props({ part, here, isOnly }: { part: Part; here: string; isOnly: boolean }) {
  type Row = [name: string, prop: Part["props"][string]];
  const props: Row[] = Object.entries(part.props);
  const hasDefaults = props.some(([, prop]) => prop.default);
  const table = props.length > 0 && (
    <Table
      aria-label={`Props of ${part.name}`}
      rows={props}
      getKey={([name]) => name}
      columns={[
        {
          id: "prop",
          title: "Prop",
          value: ([name]) => name,
          cell: ([name, prop]) => (
            <>
              <code>{name}</code>
              {prop.required && (
                <Text as="span" size="label" color="muted">
                  {" "}
                  required
                </Text>
              )}
            </>
          ),
          isRowHeader: true,
        },
        {
          id: "does",
          title: "What it does",
          value: ([, prop]) => prop.description,
          cell: ([, prop]) => (
            <Stack gap="title">
              {prop.description && (
                <Text>
                  <Words here={here}>{prop.description}</Words>
                </Text>
              )}
              <Text size="label" color="muted">
                <code>{prop.type}</code>
              </Text>
            </Stack>
          ),
        },
        ...(hasDefaults
          ? [{ id: "default", title: "Default", value: ([, prop]: Row) => prop.default, cell: ([, prop]: Row) => prop.default && <code>{prop.default}</code> }]
          : []),
      ]}
    />
  );
  const also = part.also.length > 0 && (
    <Text size="label" color="muted">
      Also takes{" "}
      {part.also.map((name, i) => (
        <Fragment key={name}>
          {i > 0 && ", "}
          <code>{name}</code>
        </Fragment>
      ))}
      .
    </Text>
  );
  if (isOnly)
    return (
      <>
        {table}
        {also}
      </>
    );
  return (
    <Stack as="section" gap="content">
      <Heading level={3} id={`props-${idOf(part.name)}`}>
        {part.name}
      </Heading>
      {part.name !== here && (
        <Text>
          <Words here={here}>{part.description}</Words>
        </Text>
      )}
      {table || <Text>Has no props of its own.</Text>}
      {also}
    </Stack>
  );
}
