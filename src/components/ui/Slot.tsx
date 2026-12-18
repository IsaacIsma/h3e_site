import { cloneElement, type ReactElement, type HTMLAttributes } from 'react';

interface SlotProps extends HTMLAttributes<HTMLElement> {
  children: ReactElement;
}

export function Slot({ children, ...props }: SlotProps) {
  return cloneElement(children, {
    ...props,
    ...children.props,
    className: [props.className, children.props.className]
      .filter(Boolean)
      .join(' '),
  });
}
