"use client";

import { field, centeredText, tag, tagEmpty, tagList, tagRemove, tagText } from "@parfait-ui/styles";
import type { ReactNode, Ref } from "react";
import { TagGroup as AriaTagGroup, Button, Tag, TagList } from "react-aria-components";
import { FieldDescription, FieldLabel } from "../Field/FieldParts.js";
import { IconX } from "@parfait-ui/icons";
import { join, type TestId } from "../shared.js";

/** One tag in a `TagGroup`. */
export interface TagItem {
  /** What `onRemove` receives. No other tag in the group has the same. */
  value: string;
  /** Its text, one to three words. */
  label: string;
}

export interface TagGroupProps extends TestId {
  ref?: Ref<HTMLDivElement>;
  /** Its name, shown above it. Without one, give an `aria-label`. */
  label?: ReactNode;
  /** Names it for screen readers, when there is no `label`. */
  "aria-label"?: string;
  /** Help text, read out after the label. */
  description?: ReactNode;
  /** The tags, in order. */
  items: readonly TagItem[];
  /** Gives each tag a button to remove it, and receives its `value`. Take that one out of `items`. */
  onRemove?: (value: string) => void;
  /** Shown when there are no tags. @default "None" */
  emptyMessage?: ReactNode;
  /** For your own scripts. Not for restyling. */
  className?: string;
}

/** Short labels that people can remove, such as the filters on a list. To pick from options, use `MultiSelect` or `ToggleGroup`. */
export function TagGroup({ label, description, items, onRemove, emptyMessage = "None", className, ...props }: TagGroupProps) {
  return (
    <AriaTagGroup
      data-slot="tag-group"
      {...props}
      onRemove={
        onRemove &&
        ((values) => {
          for (const value of values) onRemove(String(value));
        })
      }
      className={join(field, className)}
    >
      {label && <FieldLabel>{label}</FieldLabel>}
      <TagList data-slot="tag-list" className={tagList} renderEmptyState={() => <span className={tagEmpty}>{emptyMessage}</span>}>
        {items.map(({ value, label: text }) => (
          <Tag key={value} id={value} textValue={text} data-slot="tag" className={tag}>
            <span className={`${centeredText} ${tagText}`}>{text}</span>
            {onRemove && (
              <Button slot="remove" className={tagRemove}>
                <IconX />
              </Button>
            )}
          </Tag>
        ))}
      </TagList>
      {description && <FieldDescription>{description}</FieldDescription>}
    </AriaTagGroup>
  );
}
