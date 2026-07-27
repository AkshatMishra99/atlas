# CodeBlock

Monospace code display with language label and copy button placeholder.

## Usage

```tsx
import { CodeBlock } from '@atlas/ui';

<CodeBlock language="tsx">
{`export function App() {
  return <div>Hello</div>;
}`}
</CodeBlock>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `ReactNode` | — | Code content (required) |
| `language` | `string` | — | Language label (required) |
| `className` | `string` | — | Additional CSS classes |

## Notes

- Copy button is a visual placeholder; functionality is not yet implemented.
- No syntax highlighting in this milestone.

## Related

- EWO-DS-07-001
- Handbook — `/components/code-block`
