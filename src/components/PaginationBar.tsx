import { useMemo } from 'react';

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
} from '@/components/ui/pagination';
import { cn } from '@/lib/utils';

type Props = {
  total: number;
  page: number;
  perPage: number;
  onPageChange: (p: number) => void;
  className?: string;
  maxNumbers?: number;
  showTotal?: boolean;
};

const baseNumClass =
  'h-8 min-w-8 rounded-none bg-zinc-900 text-sm hover:bg-zinc-800 transition';

export default function PaginationBar({
  total,
  page,
  perPage,
  onPageChange,
  className,
  maxNumbers = 7,
  showTotal = true,
}: Readonly<Props>) {
  const pageCount = Math.max(1, Math.ceil(total / perPage));

  const numbers = useMemo(() => {
    const pages: (number | '...')[] = [];
    const max = Math.min(maxNumbers, pageCount);

    if (pageCount <= max) {
      for (let i = 1; i <= pageCount; i++) pages.push(i);
      return pages;
    }

    const side = 2;
    const range = max - side * 2;

    const left = Math.max(2, page - Math.floor(range / 2));
    const right = Math.min(pageCount - 1, left + range - 1);

    pages.push(1);
    if (left > 2) pages.push('...');
    for (let i = left; i <= right; i++) pages.push(i);
    if (right < pageCount - 1) pages.push('...');
    pages.push(pageCount);
    return pages;
  }, [page, pageCount, maxNumbers]);

  // const canPrev = page > 1;
  // const canNext = page < pageCount;
  //
  return (
    <div
      className={cn(
        'flex w-full items-center justify-between gap-4',
        className
      )}
    >
      {/* Total label */}
      <div
        className={`${showTotal ? 'block' : 'hidden'} font-acromono w-full text-base tracking-wide text-zinc-400 uppercase`}
      >
        {total.toLocaleString()} Items in Total
      </div>

      {/* Pagination */}
      <Pagination className="">
        <PaginationContent className="flex w-full items-end justify-end gap-1">
          {/*<PaginationItem>*/}
          {/*  <PaginationPrevious*/}
          {/*    aria-disabled={!canPrev}*/}
          {/*    onClick={() => canPrev && onPageChange(page - 1)}*/}
          {/*    className={buttonClass(!canPrev)}*/}
          {/*  />*/}
          {/*</PaginationItem>*/}

          {numbers.map((n, idx) =>
            n === '...' ? (
              <PaginationItem key={`e-${idx}`}>
                <PaginationEllipsis className="text-zinc-500" />
              </PaginationItem>
            ) : (
              <PaginationItem key={n}>
                <PaginationLink
                  isActive={page === n}
                  onClick={() => onPageChange(n)}
                  className={cn(
                    baseNumClass,
                    page === n ? 'bg-zinc-800 text-white' : 'text-zinc-400'
                  )}
                >
                  {n}
                </PaginationLink>
              </PaginationItem>
            )
          )}

          {/*<PaginationItem>*/}
          {/*  <PaginationNext*/}
          {/*    aria-disabled={!canNext}*/}
          {/*    onClick={() => canNext && onPageChange(page + 1)}*/}
          {/*    className={buttonClass(!canNext)}*/}
          {/*  />*/}
          {/*</PaginationItem>*/}
        </PaginationContent>
      </Pagination>
    </div>
  );
}
