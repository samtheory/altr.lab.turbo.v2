"use client";

import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Input,
  Label,
} from "@altr/apolyx";

export default function CardDemo() {
  return (
    <div className="grid w-full max-w-3xl gap-4 sm:grid-cols-2">
      <Card variant="elevated">
        <CardHeader>
          <CardTitle>Create project</CardTitle>
          <CardDescription>Deploy a new project in one click.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          <Label htmlFor="card-project">Name</Label>
          <Input id="card-project" placeholder="apolyx-docs" />
        </CardContent>
        <CardFooter className="justify-end gap-2">
          <Button variant="ghost">Cancel</Button>
          <Button>Create</Button>
        </CardFooter>
      </Card>
      <div className="flex flex-col gap-4">
        <Card variant="soft" size="sm">
          <CardHeader>
            <CardTitle>Soft</CardTitle>
            <CardDescription>Muted wash, no border chrome.</CardDescription>
          </CardHeader>
        </Card>
        <Card variant="glass" size="sm">
          <CardHeader>
            <CardTitle>Glass</CardTitle>
            <CardDescription>Frosted surface with blur.</CardDescription>
          </CardHeader>
        </Card>
        <Card variant="accent" size="sm" interactive>
          <CardHeader>
            <CardTitle>Accent</CardTitle>
            <CardDescription>Primary rail + hover lift.</CardDescription>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}
