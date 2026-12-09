"use client";

import Link from "next/link";
import {
  Alert,
  DataTable,
  DataTableBody,
  DataTableHeader,
  type DataTableColumn,
} from "@accessly-ui/react";

interface ComparisonRow {
  id: string;
  step: string;
  v101: string;
  v102: string;
  same: boolean;
}

interface ScenarioTable {
  id: string;
  title: string;
  caption: string;
  note: string;
  rows: ComparisonRow[];
}

const SCENARIOS: ScenarioTable[] = [
  {
    id: "a1",
    title: "A1. Delete middle row (row 2 of 4)",
    caption: "Recorded focus after deleting row 2 (Beta) from its row actions menu",
    note: 'In 1.0.1 focus was lost to <body>: no element is focused, so there\'s no visible focus ring and a screen reader user loses their place. In 1.0.2 focus lands on the table region (role="region" "Tasks"). 1.0.2 falls back to the table region by default. Pass returnFocusTo to send focus to a specific element, such as the next row\'s actions button.',
    rows: [
      {
        id: "a1-1",
        step: "1. Focused row 2 trigger (before Enter)",
        v101: '<button> "Actions for Beta"',
        v102: '<button> "Actions for Beta"',
        same: true,
      },
      {
        id: "a1-2",
        step: "2. Menu opened (after Enter)",
        v101: '<div> [role=menuitem] "Edit Beta" (menu×1)',
        v102: '<div> [role=menuitem] "Edit Beta" (menu×1)',
        same: true,
      },
      {
        id: "a1-3",
        step: "3. Highlighted Delete Beta (after ArrowDown)",
        v101: '<div> [role=menuitem] "Delete Beta" (menu×1)',
        v102: '<div> [role=menuitem] "Delete Beta" (menu×1)',
        same: true,
      },
      {
        id: "a1-4",
        step: "4. Immediately after Delete Enter",
        v101: '<button> "Actions for Beta" (menu×1)',
        v102: '<button> "Actions for Beta" (menu×1)',
        same: true,
      },
      {
        id: "a1-5",
        step: "5. Settled after 120ms row removal",
        v101: "<body>",
        v102: '<div> [role=region] "Tasks"',
        same: false,
      },
    ],
  },
  {
    id: "a2",
    title: "A2. Delete last row (row 4 of 4)",
    caption:
      "Recorded focus after deleting the last row (Delta) from its row actions menu",
    note: 'In 1.0.1 focus was lost to <body>: no element is focused, so there\'s no visible focus ring and a screen reader user loses their place. In 1.0.2 focus lands on the table region (role="region" "Tasks").',
    rows: [
      {
        id: "a2-1",
        step: "1. Focused row 4 trigger (before Enter)",
        v101: '<button> "Actions for Delta"',
        v102: '<button> "Actions for Delta"',
        same: true,
      },
      {
        id: "a2-2",
        step: "2. Menu opened (after Enter)",
        v101: '<div> [role=menuitem] "Edit Delta" (menu×1)',
        v102: '<div> [role=menuitem] "Edit Delta" (menu×1)',
        same: true,
      },
      {
        id: "a2-3",
        step: "3. Highlighted Delete Delta (after ArrowDown)",
        v101: '<div> [role=menuitem] "Delete Delta" (menu×1)',
        v102: '<div> [role=menuitem] "Delete Delta" (menu×1)',
        same: true,
      },
      {
        id: "a2-4",
        step: "4. Immediately after Delete Enter",
        v101: '<button> "Actions for Delta" (menu×1)',
        v102: '<button> "Actions for Delta" (menu×1)',
        same: true,
      },
      {
        id: "a2-5",
        step: "5. Settled after 120ms row removal",
        v101: "<body>",
        v102: '<div> [role=region] "Tasks"',
        same: false,
      },
    ],
  },
  {
    id: "a3",
    title: "A3. Delete only remaining row (row 1 of 1)",
    caption: "Recorded focus after deleting the only remaining row (Alpha)",
    note: 'When deleting the final row, DataTableBody swaps immediately to the empty state. In 1.0.1 focus dropped to <body> immediately; in 1.0.2 focus stays on the table scroll region (<div role="region"> "Tasks").',
    rows: [
      {
        id: "a3-1",
        step: "1. Focused only row trigger (before Enter)",
        v101: '<button> "Actions for Alpha"',
        v102: '<button> "Actions for Alpha"',
        same: true,
      },
      {
        id: "a3-2",
        step: "2. Menu opened (after Enter)",
        v101: '<div> [role=menuitem] "Edit Alpha" (menu×1)',
        v102: '<div> [role=menuitem] "Edit Alpha" (menu×1)',
        same: true,
      },
      {
        id: "a3-3",
        step: "3. Highlighted Delete Alpha (after ArrowDown)",
        v101: '<div> [role=menuitem] "Delete Alpha" (menu×1)',
        v102: '<div> [role=menuitem] "Delete Alpha" (menu×1)',
        same: true,
      },
      {
        id: "a3-4",
        step: "4. Immediately after Delete Enter",
        v101: "<body>",
        v102: '<div> [role=region] "Tasks"',
        same: false,
      },
      {
        id: "a3-5",
        step: "5. Settled after 120ms row removal",
        v101: "<body>",
        v102: '<div> [role=region] "Tasks"',
        same: false,
      },
    ],
  },
  {
    id: "b",
    title: "B. Opener removed while Dialog is open",
    caption:
      "Recorded focus when a Dialog closes after its opener button was removed from the DOM",
    note: 'In 1.0.1 focus fell to <body>. In 1.0.2 the shared restoreFocus policy falls back to the first focusable element in the nearest <main> landmark (<button> "Page primary action").',
    rows: [
      {
        id: "b-1",
        step: "1. Focused dialog opener",
        v101: '<button> "Open dialog"',
        v102: '<button> "Open dialog"',
        same: true,
      },
      {
        id: "b-2",
        step: "2. Dialog opened",
        v101: '<div> [role=dialog] "Edit item" (dialog×1)',
        v102: '<div> [role=dialog] "Edit item" (dialog×1)',
        same: true,
      },
      {
        id: "b-3",
        step: "3. Opener removed from DOM",
        v101: '<button> "Remove opener" (dialog×1)',
        v102: '<button> "Remove opener" (dialog×1)',
        same: true,
      },
      {
        id: "b-4",
        step: "4. After Escape (Dialog closed)",
        v101: "<body>",
        v102: '<button> "Page primary action"',
        same: false,
      },
    ],
  },
  {
    id: "c",
    title: "C. Combobox popup inside Dialog",
    caption:
      "Recorded focus and open layers across two Escape presses with a Combobox inside a Dialog",
    note: "Identical in both 1.0.1 and 1.0.2: both versions already shared useEscapeKey between Dialog and Combobox, so the first Escape closes only the listbox and the second closes the Dialog.",
    rows: [
      {
        id: "c-1",
        step: "1. Dialog opened",
        v101: '<div> [role=dialog] "Choose fruit" (dialog×1)',
        v102: '<div> [role=dialog] "Choose fruit" (dialog×1)',
        same: true,
      },
      {
        id: "c-2",
        step: "2. Combobox popup open + ArrowDown",
        v101: '<input> [role=combobox] "Pick a fruit" (dialog×1, listbox)',
        v102: '<input> [role=combobox] "Pick a fruit" (dialog×1, listbox)',
        same: true,
      },
      {
        id: "c-3",
        step: "3. After 1st Escape",
        v101: '<input> [role=combobox] "Pick a fruit" (dialog×1)',
        v102: '<input> [role=combobox] "Pick a fruit" (dialog×1)',
        same: true,
      },
      {
        id: "c-4",
        step: "4. After 2nd Escape",
        v101: '<button> "Open dialog"',
        v102: '<button> "Open dialog"',
        same: true,
      },
    ],
  },
  {
    id: "d",
    title: "D. Submenu inside DropdownMenu inside Dialog",
    caption: "Recorded focus order and Escape unwinding across submenu, menu, and Dialog",
    note: "In 1.0.1 the submenu trigger re-registered at the end of the menu order on focus change (Duplicate → Open second dialog → Share), so ArrowUp + ArrowRight never opened the submenu. In 1.0.2 the order matches the DOM (Duplicate → Share → Open second dialog) and three Escape presses cleanly unwind submenu → menu → Dialog. The 1.0.1 differences come mainly from the menu-order bug, so the later Escape steps are not an independent comparison.",
    rows: [
      {
        id: "d-1",
        step: "1. Menu opened (item 1 focused)",
        v101: '<div> [role=menuitem] "Duplicate" (dialog×1, menu×1)',
        v102: '<div> [role=menuitem] "Duplicate" (dialog×1, menu×1)',
        same: true,
      },
      {
        id: "d-2",
        step: "2. After 1st ArrowDown",
        v101: '<div> [role=menuitem] "Open second dialog" (dialog×1, menu×1)',
        v102: '<div> [role=menuitem] "Share" (dialog×1, menu×1)',
        same: false,
      },
      {
        id: "d-3",
        step: "3. After 2nd ArrowDown",
        v101: '<div> [role=menuitem] "Share" (dialog×1, menu×1)',
        v102: '<div> [role=menuitem] "Open second dialog" (dialog×1, menu×1)',
        same: false,
      },
      {
        id: "d-4",
        step: "4. After ArrowUp",
        v101: '<div> [role=menuitem] "Open second dialog" (dialog×1, menu×1)',
        v102: '<div> [role=menuitem] "Share" (dialog×1, menu×1)',
        same: false,
      },
      {
        id: "d-5",
        step: "5. After ArrowRight (open submenu)",
        v101: '<div> [role=menuitem] "Open second dialog" (dialog×1, menu×1)',
        v102: '<div> [role=menuitem] "Copy link" (dialog×1, menu×2)',
        same: false,
      },
      {
        id: "d-6",
        step: "6. After 1st Escape",
        v101: '<button> "Actions" (dialog×1)',
        v102: '<div> [role=menuitem] "Share" (dialog×1, menu×1)',
        same: false,
      },
      {
        id: "d-7",
        step: "7. After 2nd Escape",
        v101: '<button> "Open dialog"',
        v102: '<button> "Actions" (dialog×1)',
        same: false,
      },
      {
        id: "d-8",
        step: "8. After 3rd Escape",
        v101: '<button> "Open dialog"',
        v102: '<button> "Open dialog"',
        same: true,
      },
    ],
  },
  {
    id: "e",
    title: "E. Stacked dialogs from a menu item",
    caption:
      "Recorded focus when a menu item inside Dialog A opens Dialog B and Escape unwinds both",
    note: "In 1.0.1, because of the scrambled menu order, ArrowDown ×2 + Enter opened the Share submenu instead of Dialog B, and subsequent Escape presses did nothing because DropdownMenuSubContent called stopPropagation() on Escape. In 1.0.2 Dialog B opens and two Escape presses unwind Dialog B → Actions → Open dialog. The 1.0.1 differences come mainly from the menu-order bug, so the later Escape steps are not an independent comparison.",
    rows: [
      {
        id: "e-1",
        step: "1. Menu opened in Dialog A",
        v101: '<div> [role=menuitem] "Duplicate" (dialog×1, menu×1)',
        v102: '<div> [role=menuitem] "Duplicate" (dialog×1, menu×1)',
        same: true,
      },
      {
        id: "e-2",
        step: "2. After ArrowDown ×2 + Enter (open Dialog B)",
        v101: '<div> [role=menuitem] "Copy link" (dialog×1, menu×2)',
        v102: '<div> [role=dialog] "Second dialog" (dialog×2)',
        same: false,
      },
      {
        id: "e-3",
        step: "3. After 1st Escape",
        v101: '<div> [role=menuitem] "Copy link" (dialog×1, menu×2)',
        v102: '<button> "Actions" (dialog×1)',
        same: false,
      },
      {
        id: "e-4",
        step: "4. After 2nd Escape",
        v101: '<div> [role=menuitem] "Copy link" (dialog×1, menu×2)',
        v102: '<button> "Open dialog"',
        same: false,
      },
    ],
  },
];

const COLUMNS: DataTableColumn<ComparisonRow>[] = [
  {
    id: "step",
    header: "Step",
    width: "28%",
    className: "whitespace-normal break-words",
    cell: (row) => <span className="text-text-primary font-medium">{row.step}</span>,
  },
  {
    id: "v101",
    header: "1.0.1 focus",
    width: "32%",
    className: "whitespace-normal break-words",
    cell: (row) => (
      <code
        className={
          row.same
            ? "text-text-secondary text-xs break-words"
            : "text-danger-default text-xs break-words"
        }
      >
        {row.v101}
      </code>
    ),
  },
  {
    id: "v102",
    header: "1.0.2 focus",
    width: "32%",
    className: "whitespace-normal break-words",
    cell: (row) => (
      <code
        className={
          row.same
            ? "text-text-primary text-xs break-words"
            : "text-success-default text-xs font-semibold break-words"
        }
      >
        {row.v102}
      </code>
    ),
  },
  {
    id: "same",
    header: "Same?",
    width: "8%",
    className: "whitespace-normal",
    cell: (row) =>
      row.same ? (
        <span className="text-text-secondary text-xs">Yes</span>
      ) : (
        <span className="bg-accent-subtle text-accent-default rounded px-1.5 py-0.5 text-xs font-semibold">
          DIFF
        </span>
      ),
  },
];

export function BeforeAfterView() {
  return (
    <div className="w-full max-w-none space-y-10 px-2 py-4 sm:px-4">
      <header className="space-y-4">
        <p className="text-text-secondary text-xs font-medium tracking-wider uppercase">
          Composition Focus Evidence
        </p>
        <h1 className="text-text-primary text-3xl font-bold tracking-tight">
          Before &amp; After: 1.0.1 vs 1.0.2
        </h1>
        <p className="text-text-secondary max-w-3xl text-sm leading-relaxed">
          Same keystrokes, two published versions, where does focus land? Each{" "}
          <code>DataTable</code> below records <code>document.activeElement</code> and
          open overlay layers after running the exact same fixture and keyboard sequence
          against the published npm packages for <strong>1.0.1</strong> and{" "}
          <strong>1.0.2</strong>.
        </p>
        <Alert variant="info" title="Method">
          jsdom only (Vitest 4.1 + <code>@testing-library/user-event</code>), exact
          published npm versions of <code>@accessly-ui/react</code>,{" "}
          <code>@accessly-ui/primitives</code>, and <code>@accessly-ui/utils</code> pinned
          and verified with <code>pnpm why</code> (single version per harness). Each
          scenario was executed 3 times with identical recorded output. Real-browser
          behavior for the deleted-row case has not been verified yet.{" "}
          <Link href="/test" className="hover:text-text-primary underline">
            Back to interactive playground
          </Link>
        </Alert>
      </header>

      <div className="space-y-10">
        {SCENARIOS.map((scenario) => (
          <section
            key={scenario.id}
            aria-labelledby={`heading-${scenario.id}`}
            className="space-y-3"
          >
            <h2
              id={`heading-${scenario.id}`}
              className="text-text-primary text-lg font-semibold"
            >
              {scenario.title}
            </h2>
            <p className="text-text-secondary text-sm">{scenario.note}</p>
            <DataTable
              caption={scenario.caption}
              data={scenario.rows}
              columns={COLUMNS}
              getRowId={(row) => row.id}
              className="[&_table]:w-full [&_table]:min-w-[640px] md:[&_table]:min-w-0 md:[&_table]:table-fixed"
            >
              <DataTableHeader />
              <DataTableBody />
            </DataTable>
          </section>
        ))}
      </div>
    </div>
  );
}
