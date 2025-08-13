import React from "react";
import { cn } from "@/lib/utils";

interface TableProps extends React.TableHTMLAttributes<HTMLTableElement> {}

export const Table: React.FC<TableProps> = ({ className, ...props }) => (
  <div className="overflow-x-auto">
    <table
      className={cn(
        "min-w-full divide-y divide-gray-200 dark:divide-gray-700",
        className
      )}
      {...props}
    />
  </div>
);

export const TableHeader: React.FC<
  React.HTMLAttributes<HTMLTableSectionElement>
> = ({ className, ...props }) => (
  <thead className={cn("bg-gray-50 dark:bg-gray-800", className)} {...props} />
);

export const TableBody: React.FC<
  React.HTMLAttributes<HTMLTableSectionElement>
> = ({ className, ...props }) => (
  <tbody
    className={cn(
      "bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700",
      className
    )}
    {...props}
  />
);

export const TableRow: React.FC<React.HTMLAttributes<HTMLTableRowElement>> = ({
  className,
  ...props
}) => (
  <tr
    className={cn("hover:bg-gray-50 dark:hover:bg-gray-800", className)}
    {...props}
  />
);

export const TableHead: React.FC<
  React.ThHTMLAttributes<HTMLTableCellElement>
> = ({ className, ...props }) => (
  <th
    className={cn(
      "px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider",
      className
    )}
    {...props}
  />
);

export const TableCell: React.FC<
  React.TdHTMLAttributes<HTMLTableCellElement>
> = ({ className, ...props }) => (
  <td
    className={cn(
      "px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100",
      className
    )}
    {...props}
  />
);
