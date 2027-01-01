import React from "react";
import * as Select from "@radix-ui/react-select";
import { Check, ChevronDown } from "lucide-react";

export default function Picker({ label, value, change, options, paused }) {
  return (
    <Select.Root value={value} onValueChange={change}>
      <Select.Trigger className="picker" aria-label={label}>
        <Select.Value />
        <Select.Icon asChild>
          <ChevronDown size={16} />
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Content
          className="picker-menu"
          position="popper"
          sideOffset={7}
          collisionPadding={14}
          data-lenis-prevent=""
          data-paused={paused}
        >
          <Select.Viewport className="picker-list">
            {options.map(([id, name]) => (
              <Select.Item className="picker-item" key={id} value={id}>
                <Select.ItemText>{name}</Select.ItemText>
                <Select.ItemIndicator>
                  <Check size={16} />
                </Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}
