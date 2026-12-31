# @parfait-ui/mcp

A lookup server for AI agents that build an app with Parfait UI. They ask it which component to use, what its props are, what a token is for, and why the system is as it is.

```json
{
  "mcpServers": {
    "parfait": { "command": "node", "args": ["node_modules/@parfait-ui/mcp/dist/cli.js"] }
  }
}
```

Install it with the same version as `@parfait-ui/react`. "Getting started/For AI agents" in our Storybook has the rest.
