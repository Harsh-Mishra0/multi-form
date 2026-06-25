# Multi-Step Subscription Form Project Report

A production-quality, CMS-driven multi-step subscription form powered by Next.js 15 (App Router) and Strapi v5.

---

## 1. Folder Structure

The directory layout matches the production-level structure:

```text
barebone-next/
├── app/
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── common/
│   │   ├── FormContext.tsx
│   │   └── Navigation.tsx
│   ├── sidebar/
│   │   └── Sidebar.tsx
│   ├── steps/
│   │   ├── AddonStep.tsx
│   │   ├── PersonalInfoStep.tsx
│   │   ├── SelectPlanStep.tsx
│   │   ├── StepRenderer.tsx
│   │   ├── SummaryStep.tsx
│   │   └── ThankYouStep.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── CheckboxCard.tsx
│       ├── Input.tsx
│       ├── RadioCard.tsx
│       └── Toggle.tsx
├── hooks/
│   └── useFormState.ts
├── lib/
│   └── api.ts
├── schemas/
│   └── formSchema.ts
├── services/
│   └── formService.ts
├── types/
│   └── index.ts
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## 2. Technologies Used

- **Next.js 15 (App Router)**: Core framework for Server-Side Rendering (SSR) and Client-Side interactivity.
- **TypeScript**: Strict type definitions for compile-time safety.
- **Tailwind CSS v4**: PostCSS integration for highly custom, responsive, and performance-oriented styles.
- **Strapi v5**: Headless CMS acting as the single source of truth for layouts, contents, fields, and options.
- **React Hook Form**: Interactive client-side form state management.
- **Zod**: Declarative data validation for Step 1 input checking.
- **@hookform/resolvers**: Connector layer binding Zod validation rules with React Hook Form.
- **Axios**: HTTP communication layer with Strapi REST endpoint.
- **clsx**: Utility for conditional CSS class mapping.

---

## 3. Architecture Overview

```mermaid
graph TD
    subgraph CMS [Strapi v5 Backend]
        DB[(SQLite .tmp/data.db)]
        API[/REST Endpoints/]
    end

    subgraph Server [Next.js Server Component]
        SRV[app/page.tsx]
        SVC[services/formService.ts]
    end

    subgraph Client [React Client Components]
        CTX[components/common/FormContext.tsx]
        SDB[components/sidebar/Sidebar.tsx]
        RDR[components/steps/StepRenderer.tsx]
        NAV[components/common/Navigation.tsx]
    end

    DB --> API
    API --> SVC
    SVC --> SRV
    SRV --> |Hydrate Data| CTX
    CTX --> SDB
    CTX --> RDR
    CTX --> NAV
```

---

## 4. Strapi Schema Summary

- **Multi-step-Form** (Single Type):
  - `title` (string)
  - `sidebar` (repeatable component: `shared.sidebar-step`)
  - `steps` (dynamic zone containing steps: `steps.personal-info`, `steps.select-plan`, `steps.addon`, `steps.summary`, `steps.thank-you`)
  - `nextButton` / `backButton` / `confirmButton` (components: `shared.button`)
- **Plan** (Collection Type):
  - `title` (string)
  - `description` (text)
  - `monthlyPrice` / `yearlyPrice` (integer)
  - `Icon` (single media upload)
- **Addon** (Collection Type):
  - `title` (string)
  - `description` (string)
  - `monthlyPrice` / `yearlyPrice` (integer)

---

## 5. API Endpoints Used

- `GET /api/multi-step-form?populate[steps][populate]=*&populate[sidebar]=*&populate[nextButton]=*&populate[backButton]=*&populate[confirmButton]=*`: Retrieves form settings, sidebar labels, buttons metadata, and form fields.
- `GET /api/plans?populate=*`: Fetch subscription plans along with media SVGs.
- `GET /api/addons?populate=*`: Fetch addon choices.

---

## 6. Component Hierarchy

```text
Home (app/page.tsx) [Server Component]
└── FormProvider (components/common/FormContext.tsx) [Client Component]
    └── Layout Wrapper [HTML5 semantic elements]
        ├── Sidebar (components/sidebar/Sidebar.tsx)
        └── Form Workspace Container
            ├── StepRenderer (components/steps/StepRenderer.tsx)
            │   ├── PersonalInfoStep (components/steps/PersonalInfoStep.tsx)
            │   │   └── Input (components/ui/Input.tsx)
            │   ├── SelectPlanStep (components/steps/SelectPlanStep.tsx)
            │   │   ├── RadioCard (components/ui/RadioCard.tsx)
            │   │   └── Toggle (components/ui/Toggle.tsx)
            │   ├── AddonStep (components/steps/AddonStep.tsx)
            │   │   └── CheckboxCard (components/ui/CheckboxCard.tsx)
            │   ├── SummaryStep (components/steps/SummaryStep.tsx)
            │   └── ThankYouStep (components/steps/ThankYouStep.tsx)
            └── Navigation (components/common/Navigation.tsx)
                └── Button (components/ui/Button.tsx)
```

---

## 7. State Management Explanation

We utilize React Context (`FormContext`) wrapped in `FormProvider` to maintain global, multi-step state transitions:
- **`currentStep`**: 1-indexed count representing the active view (1 to 5).
- **`personalInfo`**: User details input values, persisted upon successful form submission.
- **`billingType`**: Tracks selected billing intervals (`monthly` or `yearly`).
- **`selectedPlan`**: Entire active plan metadata object. Defaults to the first plan in list.
- **`selectedAddons`**: Array of active addons.
- **`isStep1Valid`**: Boolean telling the navigation wrapper whether Step 1 is ready.
- **`isSubmitting`**: Submitting spinner flag.

---

## 8. Zod Validation Explanation

Validation is declared in `schemas/formSchema.ts`:
- **`name`**: Checked for non-empty input.
- **`email`**: Checks email pattern.
- **`number`**: Regex matches standard national/international telephone numbers.

---

## 9. React Hook Form Integration

Used inside `PersonalInfoStep.tsx`:
- Validates the inputs and calls `setPersonalInfo()` only upon successful `handleSubmit` validation checks before proceeding.
- Hooks resolver handles Zod checking dynamically.
- Native HTML form submit is linked from the outer Next Step navigation button via the `form` attribute, eliminating any watch-based cascading re-render loops.

---

## 10. Dynamic Rendering Flow

1. The Next.js Server Page fetches data and passes it to the `FormProvider` prop.
2. The `StepRenderer` checks the active step index and loads the matching layout step data from Strapi's dynamic zone attributes.
3. Steps render dynamically using labels, placeholders, and descriptions coming from the CMS payload.

---

## 11. File-by-File Explanation

### `lib/api.ts`
Axios setup pointing to `NEXT_PUBLIC_STRAPI_URL`. Includes a `getMediaUrl` resolver to resolve local upload paths.

### `services/formService.ts`
Data services calling Strapi APIs.

### `types/index.ts`
Central TypeScript models for forms, fields, and context states.

### `schemas/formSchema.ts`
Zod validation rules for Step 1.

### `hooks/useFormState.ts`
Shorthand custom hook for context consumption.

### `components/common/FormContext.tsx`
Context provider encapsulating state transitions.

### `components/ui/Button.tsx`
Styling wrapper for button states.

### `components/ui/Input.tsx`
Input field showing validation warnings.

### `components/ui/Toggle.tsx`
Custom billing cycle toggle switch.

### `components/ui/RadioCard.tsx`
Plan selection card optimized for responsive layouts and SVG icons.

### `components/ui/CheckboxCard.tsx`
Multi-selection card for addon options.

### `components/sidebar/Sidebar.tsx`
Progress bar for layouts on mobile and desktop.

### `components/steps/PersonalInfoStep.tsx`
Step 1 inputs displaying field configurations from the CMS.

### `components/steps/SelectPlanStep.tsx`
Step 2 plans rendering and billing switch.

### `components/steps/AddonStep.tsx`
Step 3 multi-selection addon cards.

### `components/steps/SummaryStep.tsx`
Step 4 summary calculations.

### `components/steps/ThankYouStep.tsx`
Step 5 success verification screen.

### `components/steps/StepRenderer.tsx`
Dispatches steps based on the index.

### `components/common/Navigation.tsx`
Footer actions controlling progress and simulated checkout loading.

### `app/page.tsx`
Page wrapper hydration.

---

## 12. Root Cause of the Render Loop

An infinite re-render loop was triggered in the initial version of `PersonalInfoStep.tsx` because:
- The React Hook Form `watch()` method returned a newly instantiated form values object on every render cycle.
- A `useEffect` block containing `[formValues]` in its dependency array would execute on every render.
- This effect synchronously called the global state setter `setPersonalInfo(formValues)`.
- Updating the context state forced a re-render of `FormProvider` and its children (including `PersonalInfoStep`).
- This generated a new form values object reference via `watch()`, triggering the effect again in a loop.

---

## 13. Files Modified

The following files were modified to resolve the loop, implement CMS-driven disabled states, and improve code safety:
- **`components/steps/PersonalInfoStep.tsx`**: Removed `watch()` and loop-inducing `useEffect` blocks. Persisted state only on standard submission.
- **`components/common/Navigation.tsx`**: Updated step navigation to link with Step 1 form submission using HTML `form` and `submit` properties, and integrated the CMS disabled condition for the Confirm button.
- **`components/common/FormContext.tsx`**: Removed the initial `useEffect` syncing of plan selections, assigning `plans[0]` directly in `useState` initialization to prevent cascading renders.
- **`components/ui/Button.tsx`**: Extended the component to support `text`, `variant`, `disabled`, `className`, `onClick`, and `type` props, utilizing Tailwind `enabled:` state modifiers to isolate hover effects.
- **`next.config.ts`**: authorized Strapi asset URLs in remote remotePatterns.

---

## 14. How the Disabled Confirm Button Works

The disabled status of the Confirm button is fully CMS-driven:
- The backend config returns a `disabled` boolean inside the `confirmButton` schema.
- The Next.js page retrieves this attribute and distributes it to the client.
- The `Navigation` component computes the state using logical operators:
  `const isConfirmDisabled = isSubmitting || !isStep1Valid || !selectedPlan || (confirmButtonConfig?.disabled ?? false);`
- The `Button` component receives this as a `disabled` boolean.
- When `disabled` is true:
  - HTML `disabled` attribute prevents clicks.
  - Opacity decreases (`opacity-50`).
  - Cursor changes (`cursor-not-allowed`).
  - Animations are ignored due to `enabled:hover:` and `enabled:active:` selectors.

---

## 15. Dynamic Rendering Verification

Every piece of text, value, and layout configuration comes directly from Strapi endpoints:
- **Sidebar**: Step numbers and titles render dynamically from the `sidebar` array.
- **Headings & Descriptions**: Dynamic zones supply texts for all five steps.
- **Form Fields**: Field schemas populate Step 1 labels (`lable`), placeholders, and types.
- **Plans & Add-ons**: Options list, prices, and SVGs are fetched directly from endpoints.
- **Button settings**: Text, styling variants, and disabled settings come from button components.

---

## 16. Performance Improvements Made

- **Removed `useEffect` Usage**: All hooks syncing state or triggering cascading renders inside effects were deleted.
- **On-Demand Context Commits**: Values sync only on successful form submissions instead of on every key stroke.
- **Functional Memoization**: Context callbacks are wrapped in `useCallback` to preserve references.
- **Optimized Image Processing**: Dynamic images use Next.js's `<Image>` tag with autorouting configured in config file.

---

## 17. Environment Variables Required

Create `.env.local` inside the Next.js directory:

```env
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
```

---

## 18. Build Instructions

Run:

```bash
npm run build
```

---

## 19. Run Instructions

Run:

```bash
npm run dev
```

---

## 20. Final Testing Checklist

- [x] Render loop issue resolved (0 errors or depth exceeded warnings).
- [x] Linter status: 0 warnings, 0 errors.
- [x] Confirm button CMS-driven disabled state works (click blocked, styles match).
- [x] Personal Info validation checks active.
- [x] Dynamic values from Strapi integrated.
- [x] TS compilation works.
