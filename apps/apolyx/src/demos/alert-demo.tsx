"use client";

import {
  Bell,
  Heart,
  Rocket,
  Shield,
  Sparkles,
  Zap,
} from "lucide-react";
import {
  Alert,
  AlertDescription,
  AlertIcon,
  AlertTitle,
} from "@altr/apolyx";

export default function AlertDemo() {
  return (
    <div className="grid w-full max-w-lg gap-3">
      <Alert>
        <AlertTitle>No icon</AlertTitle>
        <AlertDescription>
          Plain alert — omit AlertIcon when you only need text.
        </AlertDescription>
      </Alert>

      <Alert variant="success" appearance="accent">
        <AlertIcon />
        <AlertTitle>Default semantic icon</AlertTitle>
        <AlertDescription>
          Empty AlertIcon picks the built-in icon for this variant.
        </AlertDescription>
      </Alert>

      <Alert variant="info" appearance="soft">
        <AlertIcon>
          <Sparkles />
        </AlertIcon>
        <AlertTitle>Custom · Sparkles</AlertTitle>
        <AlertDescription>
          Pass any Lucide icon as children to replace the default.
        </AlertDescription>
      </Alert>

      <Alert variant="warning" appearance="outline">
        <AlertIcon>
          <Rocket />
        </AlertIcon>
        <AlertTitle>Custom · Rocket</AlertTitle>
        <AlertDescription>
          Launch checklist ready — icon matches the message meaning.
        </AlertDescription>
      </Alert>

      <Alert variant="destructive" appearance="soft">
        <AlertIcon>
          <Shield />
        </AlertIcon>
        <AlertTitle>Custom · Shield</AlertTitle>
        <AlertDescription>
          Security alerts can use Shield instead of the default circle.
        </AlertDescription>
      </Alert>

      <div className="grid gap-3 sm:grid-cols-2">
        <Alert variant="info" appearance="glass">
          <AlertIcon>
            <Bell />
          </AlertIcon>
          <AlertTitle>Bell</AlertTitle>
          <AlertDescription>Reminders and notices.</AlertDescription>
        </Alert>
        <Alert variant="success" appearance="glass">
          <AlertIcon>
            <Zap />
          </AlertIcon>
          <AlertTitle>Zap</AlertTitle>
          <AlertDescription>Fast path enabled.</AlertDescription>
        </Alert>
        <Alert variant="default" appearance="solid" className="sm:col-span-2">
          <AlertIcon>
            <Heart />
          </AlertIcon>
          <AlertTitle>Heart</AlertTitle>
          <AlertDescription>
            Brand or favorited state — still just children of AlertIcon.
          </AlertDescription>
        </Alert>
      </div>
    </div>
  );
}
