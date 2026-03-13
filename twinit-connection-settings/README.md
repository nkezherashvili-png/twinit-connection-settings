# ⚙️ twinit-connection-settings

> A reusable React component for managing secure connection configuration settings (e.g., API tokens, emails) for Twinit’s internal Atlassian Connect apps.

---

## 📦 Description

`twinit-connection-settings` is a customizable configuration form component for internal use at **LLC Twinit**, designed to allow saving and managing sensitive credentials (e.g., tokens, emails) in Atlassian Forge apps.

It uses Atlassian’s components and supports editing, deleting, and checking the status of existing configurations.

---

## 🚀 Installation

Install via npm:

```bash
npm install twinit-connection-settings
```

## ✅ Features

- Edit and save connection settings (e.g., email, API token)
- Check connection status (e.g., connected or failed)
- Show success/error flags using Atlassian Forge bridge
- Confirmation modal before deleting configuration
- Default and customizable labels, links, and empty state UI

## 🧪 Example

```tsx
<ConfigurationForm
  apiPaths={{
    get: 'get-settings',
    save: 'save-settings',
    delete: 'delete-settings',
    check: 'check-status',
  }}
  apiKey='my-integration-key'
  labels={{
    formTitle: 'My Integration Settings',
    firstFieldLabel: 'Email Address',
    secondFieldLabel: 'API Key',
    saveButton: 'Save Settings',
  }}
  infoMessage={{
    title: 'Integration Help',
    description: 'Enter valid credentials to test your integration.',
    appearance: 'info',
    actions: [{ text: 'View Docs', href: 'https://example.com/docs' }],
  }}
/>
```

## 🧠 Considerations

- You must implement corresponding backend resolvers (`get`, `save`, `delete`, `check`) using `@forge/resolver` to support the component's API calls via `@forge/bridge`.
- The `apiKey` prop should be a unique and consistent identifier for storing and retrieving the correct configuration entry.
- The form expects two input fields by default (e.g., email and API key), but labels and descriptions are fully customizable via the `labels` and `links` props.
- If no configuration exists, the `emptyState` component is shown, which can be customized via props.
