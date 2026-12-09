"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Button,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxItem,
  ComboboxEmpty,
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  ToastProvider,
  useToast,
  Input,
  DataTable,
  DataTableHeader,
  DataTableBody,
  type DataTableColumn,
} from "@accessly-ui/react";

const FRUITS = ["Apple", "Banana", "Cherry"];

function describe(el: Element | null): string {
  if (!el) return "nothing";
  if (el === document.body) return "<body>  (focus was lost)";
  const tag = el.tagName.toLowerCase();
  const role = el.getAttribute("role");
  const label =
    el.getAttribute("aria-label") ||
    (el as HTMLElement).innerText?.slice(0, 30) ||
    el.getAttribute("placeholder") ||
    "";
  return `<${tag}${role ? ` role="${role}"` : ""}> ${label}`.trim();
}

function FocusMonitor() {
  const [text, setText] = useState("");
  useEffect(() => {
    const update = () => setText(describe(document.activeElement));
    update();
    document.addEventListener("focusin", update);
    document.addEventListener("focusout", () => setTimeout(update, 0));
    return () => document.removeEventListener("focusin", update);
  }, []);
  return (
    <div
      aria-hidden="true"
      className="fixed inset-x-0 bottom-0 z-[9999] border-t border-neutral-300 bg-black px-4 py-2 font-mono text-xs text-green-400"
    >
      focus → {text}
    </div>
  );
}

function Scenario({
  title,
  steps,
  children,
}: {
  title: string;
  steps: string[];
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl border border-neutral-300 p-5">
      <h2 className="text-lg font-semibold">{title}</h2>
      <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-neutral-600 dark:text-neutral-300">
        {steps.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function LabeledCombobox({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div
      ref={(el) => {
        const input = el?.querySelector("input");
        if (input && !input.getAttribute("aria-label")) {
          input.setAttribute("aria-label", label);
        }
      }}
    >
      {children}
    </div>
  );
}

// 1. Combobox inside Dialog

function ComboboxInDialog() {
  const [open, setOpen] = useState(false);
  const [showOpener, setShowOpener] = useState(true);

  return (
    <>
      {showOpener && <Button onClick={() => setOpen(true)}>Open dialog</Button>}
      {!showOpener && (
        <Button variant="secondary" onClick={() => setShowOpener(true)}>
          Restore opener
        </Button>
      )}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Pick a fruit</DialogTitle>
            <DialogDescription>Combobox inside a modal dialog.</DialogDescription>
          </DialogHeader>
          <div className="space-y-3 px-6 pb-6">
            <LabeledCombobox label="Fruit">
              <Combobox>
                <ComboboxInput aria-label="Fruit" placeholder="Select a fruit..." />
                <ComboboxContent>
                  <ComboboxEmpty />
                  {FRUITS.map((f) => (
                    <ComboboxItem key={f} value={f}>
                      {f}
                    </ComboboxItem>
                  ))}
                </ComboboxContent>
              </Combobox>
            </LabeledCombobox>
            <Button variant="secondary" onClick={() => setShowOpener(false)}>
              Remove opener from page
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

// 2. Tooltip on a Button inside Dialog
function TooltipInDialog() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open dialog</Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Tooltip in dialog</DialogTitle>
          </DialogHeader>
          <div className="flex flex-wrap gap-3 px-6 pb-6">
            <Tooltip delayDuration={0}>
              <TooltipTrigger>
                <Button variant="secondary">Focus me</Button>
              </TooltipTrigger>
              <TooltipContent>Saves your changes</TooltipContent>
            </Tooltip>

            <Tooltip delayDuration={0}>
              <TooltipTrigger>
                <Button
                  variant="secondary"
                  aria-disabled="true"
                  onClick={(e) => e.preventDefault()}
                  className="cursor-not-allowed opacity-50"
                >
                  Disabled
                </Button>
              </TooltipTrigger>
              <TooltipContent>Disabled until you finish the form</TooltipContent>
            </Tooltip>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

// 3. DropdownMenu inside Dialog (+ submenu + stacked dialog)

function DropdownInDialog() {
  const [open, setOpen] = useState(false);
  const [second, setSecond] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open dialog</Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Project actions</DialogTitle>
          </DialogHeader>
          <div className="px-6 pb-6">
            <DropdownMenu>
              <DropdownMenuTrigger>
                <Button variant="secondary">Actions</Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>Duplicate</DropdownMenuItem>
                <DropdownMenuSub>
                  <DropdownMenuSubTrigger>Share</DropdownMenuSubTrigger>
                  <DropdownMenuSubContent>
                    <DropdownMenuItem>Email</DropdownMenuItem>
                    <DropdownMenuItem>Copy link</DropdownMenuItem>
                  </DropdownMenuSubContent>
                </DropdownMenuSub>
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={() => setSecond(true)}>
                  Open second dialog
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={second} onOpenChange={setSecond}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Second dialog</DialogTitle>
            <DialogDescription>Stacked on top of the first one.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button onClick={() => setSecond(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

// 4. Toast while Dialog is open

function ToastInDialogInner() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const { push } = useToast();

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open dialog</Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Toast while modal is open</DialogTitle>
          </DialogHeader>
          <div className="space-y-3 px-6 pb-6">
            <Input
              label="Type here"
              value={value}
              onChange={(value: string) => setValue(value)}
            />
            <div className="flex gap-2">
              <Button
                variant="secondary"
                onClick={() =>
                  push({
                    title: "Saved",
                    description: "Focus should NOT move.",
                    variant: "success",
                  })
                }
              >
                Fire toast
              </Button>
              <Button
                variant="danger"
                onClick={() =>
                  push({
                    title: "Error",
                    description: "Assertive announcement.",
                    variant: "danger",
                  })
                }
              >
                Fire error toast
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

// 5. DropdownMenu + Combobox inside DataTable rows

interface Row {
  id: string;
  name: string;
  status: string;
}

const INITIAL_ROWS: Row[] = [
  { id: "1", name: "Jane Doe", status: "Apple" },
  { id: "2", name: "Sam Rivera", status: "Banana" },
  { id: "3", name: "Alex Kim", status: "Cherry" },
  { id: "4", name: "Priya Patel", status: "Apple" },
];

function DataTableComposition() {
  const [rows, setRows] = useState<Row[]>(INITIAL_ROWS);

  const columns: DataTableColumn<Row>[] = [
    { id: "name", header: "Name", cell: (r) => r.name },
    {
      id: "status",
      header: "Favourite fruit",
      cell: (r) => (
        <LabeledCombobox label={`Fruit for ${r.name}`}>
          <Combobox defaultValue={r.status}>
            <ComboboxInput aria-label={`Fruit for ${r.name}`} />
            <ComboboxContent>
              <ComboboxEmpty />
              {FRUITS.map((f) => (
                <ComboboxItem key={f} value={f}>
                  {f}
                </ComboboxItem>
              ))}
            </ComboboxContent>
          </Combobox>
        </LabeledCombobox>
      ),
    },
    {
      id: "actions",
      header: "Actions",
      cell: (r) => (
        <DropdownMenu>
          <DropdownMenuTrigger>
            <Button variant="secondary" size="sm" aria-label={`Actions for ${r.name}`}>
              •••
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>Edit</DropdownMenuItem>
            <DropdownMenuItem
              onSelect={() => setRows((prev) => prev.filter((x) => x.id !== r.id))}
            >
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  return (
    <div className="space-y-3">
      <Button variant="secondary" size="sm" onClick={() => setRows(INITIAL_ROWS)}>
        Reset rows
      </Button>
      <DataTable
        data={rows}
        columns={columns}
        getRowId={(r) => r.id}
        caption="Team members"
        className="w-full text-left text-sm"
      >
        <DataTableHeader />
        <DataTableBody />
      </DataTable>
    </div>
  );
}

export default function CompositionTestPage() {
  return (
    <ToastProvider placement="bottom-right">
      <div className="mx-auto max-w-3xl space-y-6 p-6 pb-24">
        <h1 className="text-2xl font-bold">Composition tests (keyboard only)</h1>
        <p className="text-text-secondary text-sm">
          See what these fixes changed:{" "}
          <Link href="/test/before-after" className="hover:text-text-primary underline">
            Before &amp; after, 1.0.1 vs 1.0.2
          </Link>
        </p>

        <Scenario
          title="1. Combobox inside Dialog"
          steps={[
            "Open the dialog, Tab to the input, press ArrowDown → popup opens.",
            "Escape → ONLY the popup closes. Dialog stays open, focus on the input.",
            "Escape again → dialog closes, focus returns to 'Open dialog'.",
            "Reopen, click 'Remove opener from page', press Escape → focus must land somewhere sensible, not <body>.",
            "Open the popup and press Tab → popup closes, focus stays inside the dialog.",
          ]}
        >
          <ComboboxInDialog />
        </Scenario>

        <Scenario
          title="2. Tooltip on a Button inside Dialog"
          steps={[
            "Tab to 'Focus me' → tooltip appears. Focus must not move.",
            "Escape → ONLY the tooltip closes. Dialog stays open.",
            "Escape again → dialog closes, focus returns to opener.",
            "Tab to the Disabled button's wrapper → tooltip still appears.",
          ]}
        >
          <TooltipInDialog />
        </Scenario>

        <Scenario
          title="3. DropdownMenu inside Dialog (submenu + stacked dialog)"
          steps={[
            "Open menu, ArrowDown: order must be Duplicate → Share → Open second dialog.",
            "On 'Share' press ArrowRight → submenu opens. Escape → submenu closes only.",
            "Escape → menu closes only, focus on 'Actions'. Escape → dialog closes.",
            "Choose 'Open second dialog'. Escape → second dialog closes first, focus returns to 'Actions'.",
            "Escape again → first dialog closes, focus returns to its opener.",
          ]}
        >
          <DropdownInDialog />
        </Scenario>

        <Scenario
          title="4. Toast while Dialog is open"
          steps={[
            "Open dialog, type in the input, Tab to 'Fire toast' and press Enter.",
            "Toast appears; focus must stay on the button, typing still works.",
            "With a screen reader on, confirm the toast IS announced (known risk: dialog marks siblings inert).",
            "Escape → dialog closes, toast stays visible until it times out.",
          ]}
        >
          <ToastInDialogInner />
        </Scenario>

        <Scenario
          title="5. DropdownMenu + Combobox inside DataTable rows"
          steps={[
            "Tab into a row's combobox, ArrowDown, Escape → popup closes only, focus on that input.",
            "Open a row's Actions menu, Escape → closes only, focus on that trigger.",
            "Actions → Delete → focus must NOT fall to <body>. Expect next row's trigger (or a sane fallback).",
            "ArrowDown through the menu items → table arrow-key navigation must not fire at the same time.",
            "Tab through the table: each row should have a predictable number of tab stops.",
          ]}
        >
          <DataTableComposition />
        </Scenario>
      </div>
      <FocusMonitor />
    </ToastProvider>
  );
}
