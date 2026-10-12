/**
 * TuxUI — minimal, Linux-inspired React components
 *
 * @packageDocumentation
 */

// ─── Utilities ───────────────────────────────────────────────────────────────
export { cn } from "./utils/cn";

// ─── Theme ───────────────────────────────────────────────────────────────────
export { ThemeProvider } from "./theme/ThemeProvider";
export type { ThemeProviderProps, Theme, ResolvedTheme, ThemeContextValue } from "./theme/ThemeProvider";
export { useTheme } from "./theme/useTheme";

// ─── ThemeToggle ─────────────────────────────────────────────────────────────
export { ThemeToggle } from "./components/ThemeToggle/ThemeToggle";
export type { ThemeToggleProps } from "./components/ThemeToggle/ThemeToggle";

// ─── Button ──────────────────────────────────────────────────────────────────
export { Button, buttonVariants } from "./components/Button/Button";
export type { ButtonProps } from "./components/Button/Button";

// ─── Input ───────────────────────────────────────────────────────────────────
export { Input } from "./components/Input/Input";
export type { InputProps } from "./components/Input/Input";

// ─── Textarea ────────────────────────────────────────────────────────────────
export { Textarea } from "./components/Textarea/Textarea";
export type { TextareaProps } from "./components/Textarea/Textarea";

// ─── Typography ──────────────────────────────────────────────────────────────
export { Heading } from "./components/Typography/Heading";
export type { HeadingProps } from "./components/Typography/Heading";

export { Text } from "./components/Typography/Text";
export type { TextProps } from "./components/Typography/Text";

// ─── Badge ───────────────────────────────────────────────────────────────────
export { Badge, badgeVariants } from "./components/Badge/Badge";
export type { BadgeProps } from "./components/Badge/Badge";

// ─── Spinner ─────────────────────────────────────────────────────────────────
export { Spinner } from "./components/Spinner/Spinner";
export type { SpinnerProps } from "./components/Spinner/Spinner";

// ─── Alert ───────────────────────────────────────────────────────────────────
export { Alert } from "./components/Alert/Alert";
export type { AlertProps } from "./components/Alert/Alert";

// ─── Toast ───────────────────────────────────────────────────────────────────
export { toast } from "./components/Toast/toast";
export type { ToastData, ToastVariant, ToastOptions } from "./components/Toast/toast";
export { Toaster } from "./components/Toast/Toaster";
export type { ToasterProps } from "./components/Toast/Toaster";

// ─── Checkbox ────────────────────────────────────────────────────────────────
export { Checkbox } from "./components/Checkbox/Checkbox";
export type { CheckboxProps } from "./components/Checkbox/Checkbox";

// ─── Radio ───────────────────────────────────────────────────────────────────
export { Radio, RadioGroup } from "./components/Radio/Radio";
export type { RadioProps, RadioGroupProps } from "./components/Radio/Radio";

// ─── Switch ──────────────────────────────────────────────────────────────────
export { Switch } from "./components/Switch/Switch";
export type { SwitchProps } from "./components/Switch/Switch";

// ─── Field ───────────────────────────────────────────────────────────────────
export {
  Field,
  FieldLabel,
  FieldControl,
  FieldDescription,
} from "./components/Field/Field";
export type {
  FieldProps,
  FieldLabelProps,
  FieldDescriptionProps,
} from "./components/Field/Field";

// ─── Select ──────────────────────────────────────────────────────────────────
export {
  Select,
  SelectGroup,
  SelectValue,
  SelectTrigger,
  SelectContent,
  SelectLabel,
  SelectItem,
  SelectSeparator,
  SelectScrollUpButton,
  SelectScrollDownButton,
} from "./components/Select/Select";

// ─── Tooltip ─────────────────────────────────────────────────────────────────
export {
  Tooltip,
  TooltipProvider,
  TooltipRoot,
  TooltipTrigger,
  TooltipContent,
} from "./components/Tooltip/Tooltip";
export type { TooltipProps } from "./components/Tooltip/Tooltip";

// ─── Popover ─────────────────────────────────────────────────────────────────
export {
  Popover,
  PopoverRoot,
  PopoverTrigger,
  PopoverContent,
  PopoverAnchor,
  PopoverClose,
} from "./components/Popover/Popover";
export type { PopoverProps, PopoverContentProps } from "./components/Popover/Popover";

// ─── Modal ───────────────────────────────────────────────────────────────────
export {
  Modal,
  ModalRoot,
  ModalTrigger,
  ModalClose,
  ModalPortal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalTitle,
  ModalDescription,
  ModalFooter,
} from "./components/Modal/Modal";
export type { ModalProps, ModalContentProps } from "./components/Modal/Modal";

// ─── DropdownMenu ─────────────────────────────────────────────────────────────
export {
  DropdownMenu,
  DropdownMenuRoot,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuGroup,
  DropdownMenuPortal,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuRadioGroup,
} from "./components/DropdownMenu/DropdownMenu";

// ─── Card ────────────────────────────────────────────────────────────────────
export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "./components/Card/Card";
export type { CardProps } from "./components/Card/Card";

// ─── Divider ─────────────────────────────────────────────────────────────────
export { Divider } from "./components/Divider/Divider";
export type { DividerProps } from "./components/Divider/Divider";

// ─── Container ───────────────────────────────────────────────────────────────
export { Container } from "./components/Container/Container";
export type { ContainerProps } from "./components/Container/Container";

// ─── Stack ───────────────────────────────────────────────────────────────────
export { Stack } from "./components/Stack/Stack";
export type { StackProps } from "./components/Stack/Stack";

// ─── Tabs ────────────────────────────────────────────────────────────────────
export {
  Tabs,
  TabsRoot,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "./components/Tabs/Tabs";
export type { TabsProps, TabsListProps, TabItem } from "./components/Tabs/Tabs";

// ─── Breadcrumb ──────────────────────────────────────────────────────────────
export {
  Breadcrumb,
  BreadcrumbRoot,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
} from "./components/Breadcrumb/Breadcrumb";
export type { BreadcrumbProps, BreadcrumbEntry } from "./components/Breadcrumb/Breadcrumb";
