# ABUI Registry

A `shadcn/ui`-compatible registry of reusable components, blocks, and utilities conforming to Vercel's [components.build](https://components.build) specification.

## Usage

To install components from the ABUI registry, you can use the following remote registries config in your `components.json` file:

```json
{
  "registries": {
    "@abui": "https://abui.io/r/{name}.json"
  }
}
```

You can then add items using the following command:

```bash
npx shadcn@latest add @abui/spinner
```

## For LLMs and agents

- [`/llms.txt`](https://www.abui.io/llms.txt): a concise index of every item with its description, docs URL, and install command.
- [`/llms-full.txt`](https://www.abui.io/llms-full.txt): the same index expanded with each item's dependencies and full source code.
- [`/r/registry.json`](https://www.abui.io/r/registry.json) and `/r/{name}.json`: the machine-readable shadcn registry.

Both text files are generated from `registry.json` at build time, so they never drift from the registry.

## Development

Clone the repository, then install the dependencies and run the development server.

```bash
pnpm install
pnpm dev
```

The development server will be available at `http://localhost:3003`.
