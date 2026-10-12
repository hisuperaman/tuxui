import React from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "../../theme/useTheme";
import type { Theme } from "../../theme/ThemeProvider";
import { cn } from "../../utils/cn";
import { focusRing } from "../../utils/styles";

export interface ThemeToggleProps extends Omit<React.HTMLAttributes<HTMLElement>, "onClick"> {
  /** Show a light / dark / system segmented control instead of a single toggle. */
  showSystem?: boolean;
  size?: "sm" | "md";
}

const options: Array<{ value: Theme; Icon: typeof Sun; label: string }> = [
  { value: "light", Icon: Sun, label: "Light theme" },
  { value: "dark", Icon: Moon, label: "Dark theme" },
  { value: "system", Icon: Monitor, label: "System theme" },
];

export function ThemeToggle({ showSystem = false, size = "md", className, ...props }: ThemeToggleProps) {
  const { theme, resolvedTheme, setTheme, toggleTheme } = useTheme();
  const iconSize = size === "sm" ? 14 : 16;

  if (!showSystem) {
    const next = resolvedTheme === "dark" ? "light" : "dark";
    return (
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={`Switch to ${next} theme`}
        className={cn(
          "inline-flex items-center justify-center rounded-tux text-tux-fg-muted",
          "transition-colors duration-150 hover:bg-tux-muted hover:text-tux-fg",
          focusRing,
          size === "sm" ? "size-8" : "size-9",
          className
        )}
        {...props}
      >
        {resolvedTheme === "dark" ? <Sun size={iconSize} /> : <Moon size={iconSize} />}
      </button>
    );
  }

  return (
    <div
      role="radiogroup"
      aria-label="Theme"
      className={cn("inline-flex items-center gap-0.5 rounded-full border border-tux-border p-0.5", className)}
      {...props}
    >
      {options.map(({ value, Icon, label }) => {
        const active = theme === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={label}
            title={label}
            onClick={() => setTheme(value)}
            className={cn(
              "inline-flex items-center justify-center rounded-full transition-colors duration-150",
              focusRing,
              size === "sm" ? "size-6" : "size-7",
              active ? "bg-tux-muted text-tux-fg" : "text-tux-fg-subtle hover:text-tux-fg"
            )}
          >
            <Icon size={size === "sm" ? 12 : 14} />
          </button>
        );
      })}
    </div>
  );
}
