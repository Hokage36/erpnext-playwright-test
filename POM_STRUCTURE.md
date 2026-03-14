# Playwright POM Structure

## Folder layout

```text
data/
fixtures/
pages/
  app/
  base/
  components/
  modules/
    buying/
    selling/
    stock/
tests/
utils/
```

## Rules

- `pages/base`: base classes, shared form behavior.
- `pages/components`: reusable UI blocks like sidebar, toolbar, grid.
- `pages/app`: app shell and global navigation.
- `pages/modules`: page objects by ERPNext domain.
- `fixtures`: Playwright fixtures that inject ready-to-use page objects.
- `data`: typed input data for test scenarios.
- `tests`: only test intent and assertions, no long selector chains.

## Recommended flow

1. Put raw selectors into page objects or components.
2. Keep business actions in module pages.
3. Reuse shared document actions from `ErpNextFormPage`.
4. Keep test data separate from the spec file.
