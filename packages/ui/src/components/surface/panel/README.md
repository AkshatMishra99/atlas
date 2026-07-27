# Panel

Structured content section with a compound component API.

## Usage

```tsx
import { Panel } from '@atlas/ui';

<Panel>
  <Panel.Header>
    <Panel.Title>Settings</Panel.Title>
    <Panel.Description>Manage your preferences.</Panel.Description>
  </Panel.Header>
  <Panel.Content>
    <p>Content goes here.</p>
  </Panel.Content>
  <Panel.Footer>
    <button type="button">Save</button>
  </Panel.Footer>
</Panel>
```

## Sub-components

| Component | Description |
|-----------|-------------|
| `Panel` | Root container (uses Card internally) |
| `Panel.Header` | Title and description region |
| `Panel.Title` | Section heading (`h3`) |
| `Panel.Description` | Supporting text |
| `Panel.Content` | Main content area |
| `Panel.Footer` | Actions or supplementary content |

## Related

- EWO-DS-07-001
- Handbook — `/components/panel`
