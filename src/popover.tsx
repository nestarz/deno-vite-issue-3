"use client";
import * as React from "react";
import { Popover as BasePopover } from "@base-ui-components/react/popover";

const cn = (...v: (string | undefined | null)[]) => v.join(" ");

const Popover = BasePopover.Root;
const PopoverTrigger = BasePopover.Trigger;
const PopoverClose = BasePopover.Close;
const PopoverPortal = BasePopover.Portal;

const PopoverContent = React.forwardRef<
  React.ElementRef<typeof BasePopover.Popup>,
  React.ComponentPropsWithoutRef<typeof BasePopover.Popup> & {
    align?: BasePopover.Positioner.Props["align"];
    sideOffset?: BasePopover.Positioner.Props["sideOffset"];
  }
>(({ className, align = "center", sideOffset = 8, ...props }, ref) => (
  <PopoverPortal>
    <BasePopover.Positioner
      sideOffset={sideOffset}
      align={align}
      className="z-1000"
    >
      <BasePopover.Popup
        ref={ref}
        className={cn(
          "w-80 rounded-xl border bg-popover py-5 px-7 text-popover-foreground shadow-card backdrop-blur-base outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
          className
        )}
        {...props}
      />
    </BasePopover.Positioner>
  </PopoverPortal>
));
PopoverContent.displayName = BasePopover.Popup.displayName;

const PopoverHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("font-medium text-center", className)} {...props} />
);
PopoverHeader.displayName = "PopoverHeader";

const PopoverTitle = React.forwardRef<
  React.ElementRef<typeof BasePopover.Title>,
  React.ComponentPropsWithoutRef<typeof BasePopover.Title>
>(({ className, ...props }, ref) => (
  <BasePopover.Title
    ref={ref}
    className={cn("font-semibold leading-none tracking-tight", className)}
    {...props}
  />
));
PopoverTitle.displayName = BasePopover.Title.displayName;

const PopoverDescription = React.forwardRef<
  React.ElementRef<typeof BasePopover.Description>,
  React.ComponentPropsWithoutRef<typeof BasePopover.Description>
>(({ className, ...props }, ref) => (
  <BasePopover.Description
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
));
PopoverDescription.displayName = BasePopover.Description.displayName;

const PopoverFooter = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      className
    )}
    {...props}
  />
);
PopoverFooter.displayName = "PopoverFooter";

export {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverFooter,
  PopoverHeader,
  PopoverPortal,
  PopoverTitle,
  PopoverTrigger,
};
