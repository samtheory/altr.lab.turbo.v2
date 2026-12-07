"use client";

import {
  accordionPlayground,
  alertPlayground,
  avatarPlayground,
  avatarGroupPlayground,
  avatarStatusPlayground,
  badgePlayground,
  buttonPlayground,
  buttonGroupPlayground,
  cardPlayground,
  checkboxPlayground,
  dialogPlayground,
  dropdownMenuPlayground,
  inputPlayground,
  progressPlayground,
  separatorPlayground,
  skeletonPlayground,
  spinnerPlayground,
  stampPlayground,
  switchPlayground,
  toastPlayground,
  diffViewerPlayground,
} from "./pilots";
import type { PlaygroundSchema } from "./types";

const playgrounds: PlaygroundSchema[] = [
  buttonPlayground,
  buttonGroupPlayground,
  badgePlayground,
  alertPlayground,
  avatarPlayground,
  avatarGroupPlayground,
  avatarStatusPlayground,
  accordionPlayground,
  switchPlayground,
  cardPlayground,
  dialogPlayground,
  dropdownMenuPlayground,
  inputPlayground,
  progressPlayground,
  separatorPlayground,
  spinnerPlayground,
  skeletonPlayground,
  checkboxPlayground,
  stampPlayground,
  toastPlayground,
  diffViewerPlayground,
];

export const playgroundByDemo = Object.fromEntries(
  playgrounds.map((schema) => [schema.id, schema]),
) as Record<string, PlaygroundSchema>;

export function getPlayground(demoName: string): PlaygroundSchema | undefined {
  return playgroundByDemo[demoName];
}
