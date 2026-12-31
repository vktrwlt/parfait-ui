#!/usr/bin/env node
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import { loadData } from "./data.js";
import { createServer } from "./server.js";

const { data, source } = loadData();
serveStdio(() => createServer(data, source));
