import React from "react";
import {
  Button,
  Checkbox,
  Field,
  FieldDescription,
  FieldLabel,
  Input,
  Radio,
  RadioGroup,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
  Switch,
  Textarea,
} from "tuxui";
import { ArrowRight, AtSign, Download, Mail, Plus, Save, Search, Settings, Trash2 } from "lucide-react";
import type { ComponentDoc } from "./types";

/* ─── Button ───────────────────────────────────────────────────── */
export const button: ComponentDoc = {
  slug: "button",
  name: "Button",
  group: "Inputs",
  description: "Triggers an action. Six variants, nine sizes, icons, a loading state, and asChild for links.",
  radix: "Slot",
  exports: ["Button", "buttonVariants"],
  examples: [
    {
      title: "Variants",
      code: `<Button>Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="destructive">Destructive</Button>
<Button variant="link">Link</Button>`,
      Preview: () => (
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="link">Link</Button>
        </div>
      ),
    },
    {
      title: "Sizes",
      code: `<Button size="xs">Extra small</Button>
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>
<Button size="icon" variant="outline" aria-label="Settings">
  <Settings />
</Button>`,
      Preview: () => (
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Button size="xs">Extra small</Button>
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
          <Button size="icon" variant="outline" aria-label="Settings">
            <Settings />
          </Button>
        </div>
      ),
    },
    {
      title: "Icons and loading",
      description: "Icons are sized automatically. `loading` swaps the left icon for a spinner and disables the button.",
      code: `<Button leftIcon={<Save />}>Save changes</Button>
<Button variant="outline" rightIcon={<ArrowRight />}>Continue</Button>
<Button loading>Installing</Button>
<Button variant="outline" disabled>Disabled</Button>`,
      Preview: () => {
        const [loading, setLoading] = React.useState(false);
        return (
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Button
              leftIcon={<Save />}
              loading={loading}
              onClick={() => {
                setLoading(true);
                setTimeout(() => setLoading(false), 1500);
              }}
            >
              {loading ? "Saving" : "Save changes"}
            </Button>
            <Button variant="outline" rightIcon={<ArrowRight />}>
              Continue
            </Button>
            <Button loading>Installing</Button>
            <Button variant="outline" disabled>
              Disabled
            </Button>
          </div>
        );
      },
    },
    {
      title: "As a link",
      description: "Use `asChild` to give an anchor (or a router Link) button styling without nesting interactive elements.",
      code: `<Button asChild variant="outline" leftIcon={<Download />}>
  <a href="/tuxui.tar.gz">Download</a>
</Button>`,
      Preview: () => (
        <Button asChild variant="outline" leftIcon={<Download />}>
          <a href="#" onClick={(e) => e.preventDefault()}>
            Download
          </a>
        </Button>
      ),
    },
  ],
  props: [
    {
      rows: [
        { name: "variant", type: `"primary" | "secondary" | "outline" | "ghost" | "destructive" | "link"`, default: `"primary"`, description: "Visual style." },
        { name: "size", type: `"xs" | "sm" | "md" | "lg" | "xl" | "icon-xs" | "icon-sm" | "icon" | "icon-lg"`, default: `"md"`, description: "Height, padding and icon size." },
        { name: "loading", type: "boolean", default: "false", description: "Shows a spinner and disables the button." },
        { name: "leftIcon", type: "ReactNode", description: "Icon before the label." },
        { name: "rightIcon", type: "ReactNode", description: "Icon after the label. Hidden while loading." },
        { name: "asChild", type: "boolean", default: "false", description: "Merge styles onto the single child element instead of rendering a <button>." },
      ],
    },
  ],
  notes: ["Also accepts every native `<button>` attribute. `type` defaults to `\"button\"` so it never submits a form by accident."],
};

/* ─── Input ────────────────────────────────────────────────────── */
export const input: ComponentDoc = {
  slug: "input",
  name: "Input",
  group: "Inputs",
  description: "Single-line text field with optional label, icons, helper text and error state.",
  exports: ["Input"],
  examples: [
    {
      title: "Default",
      code: `<Input placeholder="hostname" />`,
      Preview: () => <Input placeholder="hostname" className="max-w-xs" />,
    },
    {
      title: "Label and helper text",
      code: `<Input
  label="Email"
  type="email"
  placeholder="you@example.com"
  helperText="Used for commit attribution."
  required
/>`,
      Preview: () => (
        <div className="w-full max-w-xs">
          <Input label="Email" type="email" placeholder="you@example.com" helperText="Used for commit attribution." required />
        </div>
      ),
    },
    {
      title: "Icons",
      code: `<Input leftIcon={<Search />} placeholder="Search packages…" />
<Input leftIcon={<AtSign />} placeholder="username" />`,
      Preview: () => (
        <div className="flex w-full max-w-xs flex-col gap-3">
          <Input leftIcon={<Search />} placeholder="Search packages…" />
          <Input leftIcon={<AtSign />} placeholder="username" />
        </div>
      ),
    },
    {
      title: "Error and disabled",
      code: `<Input label="Port" defaultValue="80800" error="Port must be between 1 and 65535." />
<Input placeholder="Read-only mount" disabled />`,
      Preview: () => (
        <div className="flex w-full max-w-xs flex-col gap-3">
          <Input label="Port" defaultValue="80800" error="Port must be between 1 and 65535." />
          <Input placeholder="Read-only mount" disabled />
        </div>
      ),
    },
  ],
  props: [
    {
      rows: [
        { name: "label", type: "string", description: "Label rendered above the field and linked via htmlFor." },
        { name: "helperText", type: "string", description: "Hint below the field." },
        { name: "error", type: "string", description: "Error message. Replaces helperText and sets aria-invalid." },
        { name: "leftIcon", type: "ReactNode", description: "Decorative icon inside the left edge." },
        { name: "rightIcon", type: "ReactNode", description: "Decorative icon inside the right edge." },
        { name: "wrapperClassName", type: "string", description: "Class for the outer wrapper (when label, message or icons are present)." },
      ],
    },
  ],
  notes: ["Without label, message or icons, Input renders a bare `<input>` — so it composes cleanly inside `Field`."],
};

/* ─── Textarea ─────────────────────────────────────────────────── */
export const textarea: ComponentDoc = {
  slug: "textarea",
  name: "Textarea",
  group: "Inputs",
  description: "Multi-line text field. Same label, helper and error API as Input.",
  exports: ["Textarea"],
  examples: [
    {
      title: "Label and helper text",
      code: `<Textarea
  label="Commit message"
  placeholder="fix: handle empty config"
  helperText="Markdown is supported."
/>`,
      Preview: () => (
        <div className="w-full max-w-sm">
          <Textarea label="Commit message" placeholder="fix: handle empty config" helperText="Markdown is supported." />
        </div>
      ),
    },
    {
      title: "Error",
      code: `<Textarea label="Description" error="Description cannot be empty." />`,
      Preview: () => (
        <div className="w-full max-w-sm">
          <Textarea label="Description" error="Description cannot be empty." />
        </div>
      ),
    },
  ],
  props: [
    {
      rows: [
        { name: "label", type: "string", description: "Label rendered above the field." },
        { name: "helperText", type: "string", description: "Hint below the field." },
        { name: "error", type: "string", description: "Error message. Replaces helperText and sets aria-invalid." },
        { name: "wrapperClassName", type: "string", description: "Class for the outer wrapper." },
      ],
    },
  ],
};

/* ─── Select ───────────────────────────────────────────────────── */
export const select: ComponentDoc = {
  slug: "select",
  name: "Select",
  group: "Inputs",
  description: "Pick one value from a list. Keyboard navigable with typeahead.",
  radix: "Select",
  exports: [
    "Select",
    "SelectTrigger",
    "SelectValue",
    "SelectContent",
    "SelectItem",
    "SelectGroup",
    "SelectLabel",
    "SelectSeparator",
  ],
  examples: [
    {
      title: "Default",
      code: `<Select defaultValue="zsh">
  <SelectTrigger className="w-56">
    <SelectValue placeholder="Choose a shell" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="bash">bash</SelectItem>
    <SelectItem value="zsh">zsh</SelectItem>
    <SelectItem value="fish">fish</SelectItem>
    <SelectItem value="nu">nushell</SelectItem>
  </SelectContent>
</Select>`,
      Preview: () => (
        <Select defaultValue="zsh">
          <SelectTrigger className="w-56">
            <SelectValue placeholder="Choose a shell" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="bash">bash</SelectItem>
            <SelectItem value="zsh">zsh</SelectItem>
            <SelectItem value="fish">fish</SelectItem>
            <SelectItem value="nu">nushell</SelectItem>
          </SelectContent>
        </Select>
      ),
    },
    {
      title: "Groups",
      code: `<Select>
  <SelectTrigger className="w-56">
    <SelectValue placeholder="Choose a distro" />
  </SelectTrigger>
  <SelectContent>
    <SelectGroup>
      <SelectLabel>Rolling</SelectLabel>
      <SelectItem value="arch">Arch Linux</SelectItem>
      <SelectItem value="tumbleweed">openSUSE Tumbleweed</SelectItem>
    </SelectGroup>
    <SelectSeparator />
    <SelectGroup>
      <SelectLabel>Fixed release</SelectLabel>
      <SelectItem value="debian">Debian</SelectItem>
      <SelectItem value="fedora">Fedora</SelectItem>
      <SelectItem value="ubuntu" disabled>Ubuntu</SelectItem>
    </SelectGroup>
  </SelectContent>
</Select>`,
      Preview: () => (
        <Select>
          <SelectTrigger className="w-56">
            <SelectValue placeholder="Choose a distro" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Rolling</SelectLabel>
              <SelectItem value="arch">Arch Linux</SelectItem>
              <SelectItem value="tumbleweed">openSUSE Tumbleweed</SelectItem>
            </SelectGroup>
            <SelectSeparator />
            <SelectGroup>
              <SelectLabel>Fixed release</SelectLabel>
              <SelectItem value="debian">Debian</SelectItem>
              <SelectItem value="fedora">Fedora</SelectItem>
              <SelectItem value="ubuntu" disabled>
                Ubuntu
              </SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      ),
    },
    {
      title: "Error and disabled",
      code: `<SelectTrigger error>…</SelectTrigger>
<Select disabled>…</Select>`,
      Preview: () => (
        <div className="flex w-56 flex-col gap-3">
          <Select>
            <SelectTrigger error>
              <SelectValue placeholder="Required" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="a">Option A</SelectItem>
            </SelectContent>
          </Select>
          <Select disabled>
            <SelectTrigger>
              <SelectValue placeholder="Disabled" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="a">Option A</SelectItem>
            </SelectContent>
          </Select>
        </div>
      ),
    },
  ],
  props: [
    {
      title: "Select",
      rows: [
        { name: "value / defaultValue", type: "string", description: "Controlled / uncontrolled value." },
        { name: "onValueChange", type: "(value: string) => void", description: "Called when the selection changes." },
        { name: "disabled", type: "boolean", description: "Disables the whole control." },
      ],
    },
    {
      title: "SelectTrigger",
      rows: [{ name: "error", type: "boolean", default: "false", description: "Red border and focus ring." }],
    },
    {
      title: "SelectContent",
      rows: [
        { name: "position", type: `"popper" | "item-aligned"`, default: `"popper"`, description: "Popper matches the trigger width and opens below it." },
        { name: "sideOffset", type: "number", default: "4", description: "Gap between trigger and list." },
      ],
    },
  ],
};

/* ─── Checkbox ─────────────────────────────────────────────────── */
export const checkbox: ComponentDoc = {
  slug: "checkbox",
  name: "Checkbox",
  group: "Inputs",
  description: "Boolean toggle for forms and lists. Supports helper text, errors and an indeterminate state.",
  radix: "Checkbox",
  exports: ["Checkbox"],
  examples: [
    {
      title: "Default",
      code: `<Checkbox label="Enable automatic updates" defaultChecked />
<Checkbox label="Send anonymous usage stats" helperText="Helps us prioritise fixes." />
<Checkbox label="Accept license" error="You must accept to continue." />
<Checkbox label="Disabled" disabled />`,
      align: "start",
      Preview: () => (
        <div className="flex flex-col gap-4">
          <Checkbox label="Enable automatic updates" defaultChecked />
          <Checkbox label="Send anonymous usage stats" helperText="Helps us prioritise fixes." />
          <Checkbox label="Accept license" error="You must accept to continue." />
          <Checkbox label="Disabled" disabled />
        </div>
      ),
    },
    {
      title: "Indeterminate",
      description: "Drive `indeterminate` from child state for a select-all checkbox.",
      code: `const [items, setItems] = useState({ core: true, extra: false, multilib: false });
const all = Object.values(items).every(Boolean);
const some = Object.values(items).some(Boolean);

<Checkbox
  label="All repositories"
  checked={all}
  indeterminate={some && !all}
  onCheckedChange={() => setItems({ core: !all, extra: !all, multilib: !all })}
/>`,
      align: "start",
      Preview: () => {
        const [items, setItems] = React.useState({ core: true, extra: false, multilib: false });
        const values = Object.values(items);
        const all = values.every(Boolean);
        const some = values.some(Boolean);
        return (
          <div className="flex flex-col gap-3">
            <Checkbox
              label="All repositories"
              checked={all}
              indeterminate={some && !all}
              onCheckedChange={() => setItems({ core: !all, extra: !all, multilib: !all })}
            />
            <div className="flex flex-col gap-3 pl-6">
              {(Object.keys(items) as Array<keyof typeof items>).map((k) => (
                <Checkbox
                  key={k}
                  label={k}
                  checked={items[k]}
                  onCheckedChange={(v) => setItems((s) => ({ ...s, [k]: v === true }))}
                />
              ))}
            </div>
          </div>
        );
      },
    },
  ],
  props: [
    {
      rows: [
        { name: "label", type: "ReactNode", description: "Clickable label." },
        { name: "helperText", type: "string", description: "Hint below the label." },
        { name: "error", type: "string", description: "Error message. Replaces helperText." },
        { name: "indeterminate", type: "boolean", default: "false", description: "Shows a dash instead of a check." },
        { name: "checked / defaultChecked", type: `boolean | "indeterminate"`, description: "Controlled / uncontrolled state." },
        { name: "onCheckedChange", type: `(checked: boolean | "indeterminate") => void`, description: "Called on toggle." },
      ],
    },
  ],
};

/* ─── Radio ────────────────────────────────────────────────────── */
export const radio: ComponentDoc = {
  slug: "radio",
  name: "Radio",
  group: "Inputs",
  description: "Choose exactly one option. Arrow keys move between items.",
  radix: "RadioGroup",
  exports: ["RadioGroup", "Radio"],
  examples: [
    {
      title: "Vertical",
      code: `<RadioGroup label="Update channel" defaultValue="stable">
  <Radio value="stable" label="Stable" helperText="Tested releases only." />
  <Radio value="beta" label="Beta" helperText="Early access, occasional bugs." />
  <Radio value="nightly" label="Nightly" helperText="Built from main every night." />
</RadioGroup>`,
      align: "start",
      Preview: () => (
        <RadioGroup label="Update channel" defaultValue="stable">
          <Radio value="stable" label="Stable" helperText="Tested releases only." />
          <Radio value="beta" label="Beta" helperText="Early access, occasional bugs." />
          <Radio value="nightly" label="Nightly" helperText="Built from main every night." />
        </RadioGroup>
      ),
    },
    {
      title: "Horizontal",
      code: `<RadioGroup label="Density" direction="horizontal" defaultValue="comfortable">
  <Radio value="compact" label="Compact" />
  <Radio value="comfortable" label="Comfortable" />
  <Radio value="spacious" label="Spacious" />
</RadioGroup>`,
      align: "start",
      Preview: () => (
        <RadioGroup label="Density" direction="horizontal" defaultValue="comfortable">
          <Radio value="compact" label="Compact" />
          <Radio value="comfortable" label="Comfortable" />
          <Radio value="spacious" label="Spacious" />
        </RadioGroup>
      ),
    },
  ],
  props: [
    {
      title: "RadioGroup",
      rows: [
        { name: "label", type: "string", description: "Group label, linked with aria-labelledby." },
        { name: "direction", type: `"vertical" | "horizontal"`, default: `"vertical"`, description: "Layout and arrow-key orientation." },
        { name: "helperText / error", type: "string", description: "Message below the group." },
        { name: "value / defaultValue", type: "string", description: "Controlled / uncontrolled value." },
        { name: "onValueChange", type: "(value: string) => void", description: "Called when the selection changes." },
      ],
    },
    {
      title: "Radio",
      rows: [
        { name: "value", type: "string", description: "Required. The value this item represents." },
        { name: "label", type: "ReactNode", description: "Clickable label." },
        { name: "helperText", type: "string", description: "Secondary line under the label." },
      ],
    },
  ],
};

/* ─── Switch ───────────────────────────────────────────────────── */
export const switchDoc: ComponentDoc = {
  slug: "switch",
  name: "Switch",
  group: "Inputs",
  description: "On/off toggle for settings that take effect immediately.",
  radix: "Switch",
  exports: ["Switch"],
  examples: [
    {
      title: "Default",
      code: `<Switch label="Wi-Fi" defaultChecked />
<Switch label="Bluetooth" helperText="Discoverable as tux-laptop" />
<Switch label="Small" size="sm" />
<Switch label="Disabled" disabled />`,
      align: "start",
      Preview: () => (
        <div className="flex flex-col gap-4">
          <Switch label="Wi-Fi" defaultChecked />
          <Switch label="Bluetooth" helperText="Discoverable as tux-laptop" />
          <Switch label="Small" size="sm" />
          <Switch label="Disabled" disabled />
        </div>
      ),
    },
    {
      title: "Settings row",
      description: "`labelPosition=\"left\"` pushes the switch to the end of the row.",
      code: `<Switch
  labelPosition="left"
  label="Night light"
  helperText="Warmer colors after sunset"
  defaultChecked
/>`,
      Preview: () => (
        <div className="w-full max-w-sm divide-y divide-tux-border rounded-tux-lg border border-tux-border">
          <div className="px-4 py-3">
            <Switch labelPosition="left" label="Night light" helperText="Warmer colors after sunset" defaultChecked />
          </div>
          <div className="px-4 py-3">
            <Switch labelPosition="left" label="Reduce motion" helperText="Minimise animations" />
          </div>
        </div>
      ),
    },
  ],
  props: [
    {
      rows: [
        { name: "label", type: "ReactNode", description: "Clickable label." },
        { name: "helperText / error", type: "string", description: "Message under the label." },
        { name: "labelPosition", type: `"left" | "right"`, default: `"right"`, description: "Left places the label first and spreads the row." },
        { name: "size", type: `"sm" | "md"`, default: `"md"`, description: "Track size." },
        { name: "checked / defaultChecked", type: "boolean", description: "Controlled / uncontrolled state." },
        { name: "onCheckedChange", type: "(checked: boolean) => void", description: "Called on toggle." },
      ],
    },
  ],
};

/* ─── Field ────────────────────────────────────────────────────── */
export const field: ComponentDoc = {
  slug: "field",
  name: "Field",
  group: "Inputs",
  description: "Compose your own form rows: label, any control, description. Useful when a control has no built-in label.",
  radix: "Label",
  exports: ["Field", "FieldLabel", "FieldControl", "FieldDescription"],
  examples: [
    {
      title: "Composition",
      code: `<Field>
  <FieldLabel htmlFor="ssh" required>Public key</FieldLabel>
  <Input id="ssh" placeholder="ssh-ed25519 AAAA…" />
  <FieldDescription>Paste the contents of ~/.ssh/id_ed25519.pub</FieldDescription>
</Field>

<Field>
  <FieldLabel optional>Region</FieldLabel>
  <Select>…</Select>
</Field>`,
      Preview: () => (
        <div className="flex w-full max-w-sm flex-col gap-5">
          <Field>
            <FieldLabel htmlFor="ssh-key" required>
              Public key
            </FieldLabel>
            <Input id="ssh-key" placeholder="ssh-ed25519 AAAA…" />
            <FieldDescription>Paste the contents of ~/.ssh/id_ed25519.pub</FieldDescription>
          </Field>
          <Field>
            <FieldLabel optional>Region</FieldLabel>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Nearest mirror" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="eu">eu-central</SelectItem>
                <SelectItem value="us">us-east</SelectItem>
                <SelectItem value="ap">ap-south</SelectItem>
              </SelectContent>
            </Select>
          </Field>
        </div>
      ),
    },
    {
      title: "A small form",
      code: `<form className="flex flex-col gap-4">
  <Input label="Name" placeholder="Linus" />
  <Input label="Email" leftIcon={<Mail />} placeholder="you@example.com" />
  <Button type="submit" rightIcon={<Plus />}>Add maintainer</Button>
</form>`,
      Preview: () => (
        <form className="flex w-full max-w-sm flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
          <Input label="Name" placeholder="Linus" />
          <Input label="Email" leftIcon={<Mail />} placeholder="you@example.com" />
          <div className="flex gap-2">
            <Button type="submit" rightIcon={<Plus />}>
              Add maintainer
            </Button>
            <Button type="reset" variant="ghost" leftIcon={<Trash2 />}>
              Clear
            </Button>
          </div>
        </form>
      ),
    },
  ],
  props: [
    {
      title: "Field",
      rows: [{ name: "gap", type: `"xs" | "sm" | "md" | "lg"`, default: `"md"`, description: "Spacing between children." }],
    },
    {
      title: "FieldLabel",
      rows: [
        { name: "required", type: "boolean", description: "Appends a red asterisk." },
        { name: "optional", type: "boolean", description: "Appends a subtle “optional” hint." },
        { name: "htmlFor", type: "string", description: "Id of the control this labels." },
      ],
    },
    {
      title: "FieldDescription",
      rows: [{ name: "error", type: "boolean", description: "Renders in the danger color." }],
    },
  ],
};
