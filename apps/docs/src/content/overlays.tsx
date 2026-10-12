import React from "react";
import {
  Button,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  Input,
  Modal,
  ModalClose,
  ModalContent,
  ModalFooter,
  ModalRoot,
  ModalTrigger,
  Popover,
  PopoverContent,
  PopoverRoot,
  PopoverTrigger,
  Switch,
  Tooltip,
  TooltipProvider,
  toast,
} from "tuxui";
import { Bold, Copy, FolderOpen, Italic, MoreHorizontal, Pencil, Share2, SlidersHorizontal, Trash2, Underline } from "lucide-react";
import type { ComponentDoc } from "./types";

/* ─── Modal ────────────────────────────────────────────────────── */
export const modal: ComponentDoc = {
  slug: "modal",
  name: "Modal",
  group: "Overlays",
  description: "Dialog that interrupts the page for a focused task. Traps focus, closes on Escape.",
  radix: "Dialog",
  exports: [
    "Modal",
    "ModalRoot",
    "ModalTrigger",
    "ModalContent",
    "ModalHeader",
    "ModalTitle",
    "ModalDescription",
    "ModalFooter",
    "ModalClose",
  ],
  examples: [
    {
      title: "Confirmation",
      code: `<Modal
  trigger={<Button variant="outline">Restart now</Button>}
  title="Restart system?"
  description="Unsaved work in open applications will be lost."
>
  <ModalFooter>
    <ModalClose asChild>
      <Button variant="outline">Cancel</Button>
    </ModalClose>
    <Button>Restart</Button>
  </ModalFooter>
</Modal>`,
      Preview: () => (
        <Modal
          trigger={<Button variant="outline">Restart now</Button>}
          title="Restart system?"
          description="Unsaved work in open applications will be lost."
        >
          <ModalFooter>
            <ModalClose asChild>
              <Button variant="outline">Cancel</Button>
            </ModalClose>
            <ModalClose asChild>
              <Button>Restart</Button>
            </ModalClose>
          </ModalFooter>
        </Modal>
      ),
    },
    {
      title: "Destructive",
      code: `<Modal
  trigger={<Button variant="destructive">Delete repository</Button>}
  title="Delete tuxui/tuxui?"
  description="This permanently removes the repository, wiki and all releases."
  size="sm"
>
  <ModalFooter>
    <ModalClose asChild>
      <Button variant="outline">Cancel</Button>
    </ModalClose>
    <Button variant="destructive">Delete</Button>
  </ModalFooter>
</Modal>`,
      Preview: () => (
        <Modal
          trigger={<Button variant="destructive">Delete repository</Button>}
          title="Delete tuxui/tuxui?"
          description="This permanently removes the repository, wiki and all releases."
          size="sm"
        >
          <ModalFooter>
            <ModalClose asChild>
              <Button variant="outline">Cancel</Button>
            </ModalClose>
            <ModalClose asChild>
              <Button variant="destructive" onClick={() => toast.error("Repository deleted")}>
                Delete
              </Button>
            </ModalClose>
          </ModalFooter>
        </Modal>
      ),
    },
    {
      title: "Controlled, with a form",
      description: "Compose the primitives when you need control over open state.",
      code: `const [open, setOpen] = useState(false);

<ModalRoot open={open} onOpenChange={setOpen}>
  <ModalTrigger asChild>
    <Button>New SSH key</Button>
  </ModalTrigger>
  <ModalContent title="Add SSH key" description="Keys are used to push over SSH.">
    <form onSubmit={(e) => { e.preventDefault(); setOpen(false); }} className="flex flex-col gap-4">
      <Input label="Title" placeholder="work-laptop" />
      <Input label="Key" placeholder="ssh-ed25519 AAAA…" />
      <ModalFooter>
        <Button type="submit">Add key</Button>
      </ModalFooter>
    </form>
  </ModalContent>
</ModalRoot>`,
      Preview: () => {
        const [open, setOpen] = React.useState(false);
        return (
          <ModalRoot open={open} onOpenChange={setOpen}>
            <ModalTrigger asChild>
              <Button>New SSH key</Button>
            </ModalTrigger>
            <ModalContent title="Add SSH key" description="Keys are used to push over SSH.">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setOpen(false);
                  toast.success("Key added");
                }}
                className="flex flex-col gap-4"
              >
                <Input label="Title" placeholder="work-laptop" />
                <Input label="Key" placeholder="ssh-ed25519 AAAA…" />
                <ModalFooter>
                  <Button type="submit">Add key</Button>
                </ModalFooter>
              </form>
            </ModalContent>
          </ModalRoot>
        );
      },
    },
  ],
  props: [
    {
      title: "Modal",
      rows: [
        { name: "trigger", type: "ReactNode", description: "Element that opens the modal." },
        { name: "title", type: "ReactNode", description: "Heading, also the accessible name." },
        { name: "description", type: "ReactNode", description: "Supporting text under the title." },
        { name: "size", type: `"xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "full"`, default: `"md"`, description: "Max width." },
        { name: "open / defaultOpen", type: "boolean", description: "Controlled / uncontrolled open state." },
        { name: "onOpenChange", type: "(open: boolean) => void", description: "Called when the modal opens or closes." },
        { name: "showClose", type: "boolean", default: "true", description: "Show the × button." },
      ],
    },
    {
      title: "ModalContent",
      rows: [
        { name: "title / description / size / showClose", type: "—", description: "Same as on Modal." },
      ],
    },
  ],
  notes: ["`ModalFooter` stretches to the dialog edges as a tinted action bar — keep it as the last child."],
};

/* ─── Popover ──────────────────────────────────────────────────── */
export const popover: ComponentDoc = {
  slug: "popover",
  name: "Popover",
  group: "Overlays",
  description: "Non-modal floating panel anchored to a trigger — for quick settings and details.",
  radix: "Popover",
  exports: ["Popover", "PopoverRoot", "PopoverTrigger", "PopoverContent", "PopoverClose", "PopoverAnchor"],
  examples: [
    {
      title: "Shortcut API",
      code: `<Popover trigger={<Button variant="outline" leftIcon={<SlidersHorizontal />}>Display</Button>}>
  <p className="mb-3 text-sm font-medium">Display</p>
  <div className="flex flex-col gap-3">
    <Switch labelPosition="left" label="Night light" defaultChecked />
    <Switch labelPosition="left" label="HDR" />
  </div>
</Popover>`,
      Preview: () => (
        <Popover trigger={<Button variant="outline" leftIcon={<SlidersHorizontal />}>Display</Button>}>
          <p className="mb-3 text-sm font-medium">Display</p>
          <div className="flex flex-col gap-3">
            <Switch labelPosition="left" label="Night light" defaultChecked />
            <Switch labelPosition="left" label="HDR" />
          </div>
        </Popover>
      ),
    },
    {
      title: "Composed",
      code: `<PopoverRoot>
  <PopoverTrigger asChild>
    <Button variant="outline" leftIcon={<Share2 />}>Share</Button>
  </PopoverTrigger>
  <PopoverContent align="end" showClose className="w-80">
    <p className="text-sm font-medium">Share link</p>
    <p className="mb-3 text-[13px] text-tux-fg-muted">Anyone with the link can view.</p>
    <div className="flex gap-2">
      <Input readOnly value="https://tuxui.dev/s/x7k2" />
      <Button size="icon" variant="outline" aria-label="Copy"><Copy /></Button>
    </div>
  </PopoverContent>
</PopoverRoot>`,
      Preview: () => (
        <PopoverRoot>
          <PopoverTrigger asChild>
            <Button variant="outline" leftIcon={<Share2 />}>
              Share
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" showClose className="w-80">
            <p className="text-sm font-medium">Share link</p>
            <p className="mb-3 text-[13px] text-tux-fg-muted">Anyone with the link can view.</p>
            <div className="flex gap-2">
              <Input readOnly value="https://tuxui.dev/s/x7k2" />
              <Button size="icon" variant="outline" aria-label="Copy" onClick={() => toast.success("Link copied")}>
                <Copy />
              </Button>
            </div>
          </PopoverContent>
        </PopoverRoot>
      ),
    },
  ],
  props: [
    {
      title: "Popover",
      rows: [
        { name: "trigger", type: "ReactNode", description: "When set, children become the panel body." },
        { name: "side", type: `"top" | "right" | "bottom" | "left"`, default: `"bottom"`, description: "Preferred side." },
        { name: "align", type: `"start" | "center" | "end"`, default: `"start"`, description: "Alignment against the trigger." },
        { name: "showClose", type: "boolean", default: "false", description: "Adds a × button." },
        { name: "contentClassName", type: "string", description: "Class for the panel." },
      ],
    },
    {
      title: "PopoverContent",
      rows: [
        { name: "showClose", type: "boolean", default: "false", description: "Adds a × button." },
        { name: "sideOffset", type: "number", default: "6", description: "Gap from the trigger." },
        { name: "align", type: `"start" | "center" | "end"`, default: `"center"`, description: "Alignment against the trigger." },
      ],
    },
  ],
};

/* ─── Tooltip ──────────────────────────────────────────────────── */
export const tooltip: ComponentDoc = {
  slug: "tooltip",
  name: "Tooltip",
  group: "Overlays",
  description: "Short label on hover or focus — ideal for icon-only buttons.",
  radix: "Tooltip",
  exports: ["Tooltip", "TooltipProvider", "TooltipRoot", "TooltipTrigger", "TooltipContent"],
  examples: [
    {
      title: "Toolbar",
      description: "Wrap groups in one TooltipProvider and pass `skipProvider` so moving between items is instant.",
      code: `<TooltipProvider delayDuration={200}>
  <Tooltip content="Bold" skipProvider>
    <Button size="icon-sm" variant="ghost" aria-label="Bold"><Bold /></Button>
  </Tooltip>
  <Tooltip content="Italic" skipProvider>
    <Button size="icon-sm" variant="ghost" aria-label="Italic"><Italic /></Button>
  </Tooltip>
  <Tooltip content="Underline" skipProvider>
    <Button size="icon-sm" variant="ghost" aria-label="Underline"><Underline /></Button>
  </Tooltip>
</TooltipProvider>`,
      Preview: () => (
        <TooltipProvider delayDuration={200}>
          <div className="flex gap-0.5 rounded-tux-lg border border-tux-border p-1">
            <Tooltip content="Bold" skipProvider>
              <Button size="icon-sm" variant="ghost" aria-label="Bold">
                <Bold />
              </Button>
            </Tooltip>
            <Tooltip content="Italic" skipProvider>
              <Button size="icon-sm" variant="ghost" aria-label="Italic">
                <Italic />
              </Button>
            </Tooltip>
            <Tooltip content="Underline" skipProvider>
              <Button size="icon-sm" variant="ghost" aria-label="Underline">
                <Underline />
              </Button>
            </Tooltip>
          </div>
        </TooltipProvider>
      ),
    },
    {
      title: "Sides",
      code: `<Tooltip content="Top"><Button variant="outline">Top</Button></Tooltip>
<Tooltip content="Right" side="right"><Button variant="outline">Right</Button></Tooltip>
<Tooltip content="Bottom" side="bottom"><Button variant="outline">Bottom</Button></Tooltip>
<Tooltip content="Left" side="left"><Button variant="outline">Left</Button></Tooltip>`,
      Preview: () => (
        <div className="flex flex-wrap justify-center gap-2">
          <Tooltip content="Top">
            <Button variant="outline">Top</Button>
          </Tooltip>
          <Tooltip content="Right" side="right">
            <Button variant="outline">Right</Button>
          </Tooltip>
          <Tooltip content="Bottom" side="bottom">
            <Button variant="outline">Bottom</Button>
          </Tooltip>
          <Tooltip content="Left" side="left">
            <Button variant="outline">Left</Button>
          </Tooltip>
        </div>
      ),
    },
  ],
  props: [
    {
      rows: [
        { name: "content", type: "ReactNode", description: "Tooltip text. The single child becomes the trigger." },
        { name: "side", type: `"top" | "right" | "bottom" | "left"`, default: `"top"`, description: "Preferred side." },
        { name: "align", type: `"start" | "center" | "end"`, default: `"center"`, description: "Alignment against the trigger." },
        { name: "delayDuration", type: "number", default: "200", description: "Hover delay in ms." },
        { name: "skipProvider", type: "boolean", default: "false", description: "Use the nearest TooltipProvider instead of creating one." },
      ],
    },
  ],
};

/* ─── Dropdown menu ────────────────────────────────────────────── */
export const dropdownMenu: ComponentDoc = {
  slug: "dropdown-menu",
  name: "Dropdown Menu",
  group: "Overlays",
  description: "Menu of actions or options, with shortcuts, checkable items and submenus.",
  radix: "DropdownMenu",
  exports: [
    "DropdownMenu",
    "DropdownMenuTrigger",
    "DropdownMenuContent",
    "DropdownMenuItem",
    "DropdownMenuCheckboxItem",
    "DropdownMenuRadioGroup",
    "DropdownMenuRadioItem",
    "DropdownMenuLabel",
    "DropdownMenuSeparator",
    "DropdownMenuShortcut",
    "DropdownMenuSub",
    "DropdownMenuSubTrigger",
    "DropdownMenuSubContent",
  ],
  examples: [
    {
      title: "Actions",
      code: `<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline" size="icon" aria-label="More"><MoreHorizontal /></Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem><FolderOpen /> Open <DropdownMenuShortcut>Ctrl O</DropdownMenuShortcut></DropdownMenuItem>
    <DropdownMenuItem><Pencil /> Rename <DropdownMenuShortcut>F2</DropdownMenuShortcut></DropdownMenuItem>
    <DropdownMenuSub>
      <DropdownMenuSubTrigger><Share2 /> Share</DropdownMenuSubTrigger>
      <DropdownMenuSubContent>
        <DropdownMenuItem>Copy link</DropdownMenuItem>
        <DropdownMenuItem>Email</DropdownMenuItem>
      </DropdownMenuSubContent>
    </DropdownMenuSub>
    <DropdownMenuSeparator />
    <DropdownMenuItem destructive><Trash2 /> Move to trash <DropdownMenuShortcut>Del</DropdownMenuShortcut></DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,
      Preview: () => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon" aria-label="More">
              <MoreHorizontal />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>
              <FolderOpen /> Open <DropdownMenuShortcut>Ctrl O</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Pencil /> Rename <DropdownMenuShortcut>F2</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <Share2 /> Share
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>Copy link</DropdownMenuItem>
                <DropdownMenuItem>Email</DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            <DropdownMenuSeparator />
            <DropdownMenuItem destructive>
              <Trash2 /> Move to trash <DropdownMenuShortcut>Del</DropdownMenuShortcut>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
    {
      title: "Checkable items",
      code: `const [hidden, setHidden] = useState(false);
const [sort, setSort] = useState("name");

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">View</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuCheckboxItem checked={hidden} onCheckedChange={setHidden}>
      Show hidden files
    </DropdownMenuCheckboxItem>
    <DropdownMenuSeparator />
    <DropdownMenuLabel>Sort by</DropdownMenuLabel>
    <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
      <DropdownMenuRadioItem value="name">Name</DropdownMenuRadioItem>
      <DropdownMenuRadioItem value="size">Size</DropdownMenuRadioItem>
      <DropdownMenuRadioItem value="modified">Modified</DropdownMenuRadioItem>
    </DropdownMenuRadioGroup>
  </DropdownMenuContent>
</DropdownMenu>`,
      Preview: () => {
        const [hidden, setHidden] = React.useState(false);
        const [sort, setSort] = React.useState("name");
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">View</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuCheckboxItem checked={hidden} onCheckedChange={setHidden}>
                Show hidden files
              </DropdownMenuCheckboxItem>
              <DropdownMenuSeparator />
              <DropdownMenuLabel>Sort by</DropdownMenuLabel>
              <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
                <DropdownMenuRadioItem value="name">Name</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="size">Size</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="modified">Modified</DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ],
  props: [
    {
      title: "DropdownMenuItem",
      rows: [
        { name: "destructive", type: "boolean", description: "Danger color for irreversible actions." },
        { name: "inset", type: "boolean", description: "Indent to align with checkable items." },
        { name: "onSelect", type: "(event: Event) => void", description: "Called when chosen by click or keyboard." },
        { name: "disabled", type: "boolean", description: "Skip in keyboard navigation." },
      ],
    },
    {
      title: "DropdownMenuContent",
      rows: [
        { name: "align", type: `"start" | "center" | "end"`, default: `"start"`, description: "Alignment against the trigger." },
        { name: "sideOffset", type: "number", default: "6", description: "Gap from the trigger." },
      ],
    },
  ],
};
