"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@altr/apolyx";

const ITEMS = [
  {
    value: "schema",
    title: "Schema",
    body: "Browse tables and columns. Live save runs migrations through Jord.",
  },
  {
    value: "jobs",
    title: "Jobs",
    body: "Schedule cron jobs and inspect last / next / failure.",
  },
  {
    value: "apis",
    title: "APIs",
    body: "Generated CRUD and custom function endpoints.",
  },
] as const;

export default function AccordionDemo() {
  return (
    <Accordion
      type="single"
      collapsible
      defaultValue="schema"
      className="w-full max-w-md"
    >
      {ITEMS.map((item) => (
        <AccordionItem key={item.value} value={item.value}>
          <AccordionTrigger>{item.title}</AccordionTrigger>
          <AccordionContent>{item.body}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
