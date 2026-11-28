---

title: "@pulk/{{name}}"
description: "{{one sentence that says what the package does}}"
tags: ["{{tag-1}}", "{{tag-2}}", "{{tag-3}}"]
keywords: ["{{keyword-1}}", "{{keyword-2}}", "{{keyword-3}}", "{{keyword-4}}", "{{keyword-5}}"]
---

<!--
How to use this template: copy it to the README.md of the workspace, replace every
{{placeholder}}, give the frontmatter 3 to 6 tags and 5 to 10 keywords, and delete this comment.
-->

# @pulk/{{name}}

## Purpose

{{what the package is for and what it is not for}}

## Installation

Add the package to the `dependencies` of the workspace that imports it:

```json
"@pulk/{{name}}": "workspace:*"
```

Then run `bun install` at the repository root.

## Public API or commands

{{the exports listed in package.json, or the commands of the app, each with one line on what it does}}

## Configuration

{{the environment variables and files the package reads, with their defaults}}

## Example

```ts
{{a short example that uses the public API}}
```

## Tests

```sh
bun test {{workspace-path}}
```
