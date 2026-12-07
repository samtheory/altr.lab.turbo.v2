import type * as React from "react";

export type PlaygroundControlWhen = (values: PlaygroundValues) => boolean;

type PlaygroundControlBase = {
  key: string;
  label: string;
  /** Hide this control unless the current values match. */
  when?: PlaygroundControlWhen;
};

export type PlaygroundControl =
  | (PlaygroundControlBase & {
      kind: "enum";
      options: { value: string; label: string }[];
    })
  | (PlaygroundControlBase & {
      kind: "boolean";
    })
  | (PlaygroundControlBase & {
      kind: "string";
      placeholder?: string;
    });

export type PlaygroundValues = Record<string, string | boolean>;

export type PlaygroundSetValue = (key: string, value: string | boolean) => void;

export type PlaygroundSchema = {
  id: string;
  component: string;
  installName: string;
  docsPath: string;
  controls: PlaygroundControl[];
  defaults: PlaygroundValues;
  render: (values: PlaygroundValues, setValue: PlaygroundSetValue) => React.ReactNode;
  toJsx: (values: PlaygroundValues) => string;
};
