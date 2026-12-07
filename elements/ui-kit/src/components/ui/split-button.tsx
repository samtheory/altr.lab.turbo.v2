"use client";

/**
 * Compatibility aliases — Split Button is the same shell as Button Group’s
 * dropdown menu layout (`ButtonGroupMenuRoot` / `ButtonGroupMenu`).
 * Prefer the Button Group names in new code.
 */

export {
  ButtonGroupMenuRoot as SplitButton,
  ButtonGroupItem as SplitButtonAction,
  ButtonGroupMenu as SplitButtonMenu,
  type ButtonGroupMenuRootProps as SplitButtonProps,
  type ButtonGroupItemProps as SplitButtonActionProps,
  type ButtonGroupMenuProps as SplitButtonMenuProps,
} from "./button-group";
