"use client";

import { toast as toastBox, toastContent, toastIcon, toastRegion, toastTitle } from "@parfait-ui/styles";
import type { ReactNode } from "react";
import {
  Text,
  UNSTABLE_Toast as AriaToast,
  UNSTABLE_ToastContent as ToastContent,
  UNSTABLE_ToastQueue as ToastQueue,
  UNSTABLE_ToastRegion as ToastRegion,
} from "react-aria-components";
import { Button } from "../Button/Button.js";
import { IconX } from "@parfait-ui/icons";
import { statusIcons } from "../statusIcons.js";
import type { TestId } from "../shared.js";

export interface ToastOptions {
  /** @default "success" */
  tone?: "info" | "success" | "warning" | "danger";
  /** More detail, under the title. */
  description?: ReactNode;
  /** One thing to do about it, such as "Undo". It then stays until closed. */
  action?: { label: string; onPress: () => void };
}

// React Aria still marks its toasts as unstable, so nothing of theirs is in our types.
const queue = new ToastQueue<ToastOptions & { title: string }>({ maxVisibleToasts: 3 });

/**
 * Shows a short message in the corner. Needs one `Toaster` on the page. Returns a function that closes it.
 *
 * It goes away after 6 seconds, unless it is a "danger" or has an `action`: people need time for those.
 */
export function toast(title: string, options: ToastOptions = {}) {
  const stays = options.action || options.tone === "danger";
  const key = queue.add({ title, ...options }, stays ? {} : { timeout: 6000 });
  return () => queue.close(key);
}

export interface ToasterProps extends TestId {
  /** Names the area for screen readers. @default "Notifications" */
  "aria-label"?: string;
}

/**
 * Where messages from `toast("Project saved")` appear. Put one in the app, inside `Provider`.
 *
 * Use it for something that just happened. For a problem that has to be fixed, use an `Alert` on
 * the page, because a message in the corner is easy to miss.
 */
export function Toaster({ "aria-label": label = "Notifications", "data-testid": testId }: ToasterProps) {
  return (
    <ToastRegion queue={queue} data-slot="toaster" data-testid={testId} aria-label={label} className={toastRegion}>
      {({ toast: item }) => {
        const { title, description, action, tone = "success" } = item.content;
        const Icon = statusIcons[tone];
        return (
          <AriaToast toast={item} data-slot="toast" data-tone={tone} className={toastBox}>
            <Icon size="md" className={toastIcon} />
            <ToastContent className={toastContent}>
              <Text slot="title" className={toastTitle}>
                {title}
              </Text>
              {description && <Text slot="description">{description}</Text>}
            </ToastContent>
            {action && (
              <Button
                appearance="secondary"
                size="sm"
                onPress={() => {
                  action.onPress();
                  queue.close(item.key);
                }}
              >
                {action.label}
              </Button>
            )}
            <Button slot="close" appearance="ghost" size="sm" aria-label="Close">
              <IconX />
            </Button>
          </AriaToast>
        );
      }}
    </ToastRegion>
  );
}
