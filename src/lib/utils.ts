import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { formatUnits } from 'viem';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}


export const shortenAddress = (
  str: string = '',
  head: number = 6,
  tail: number = 4,
) => {
  if (!str) return '';
  
  const totalLength = head + tail;
  if (str.length > totalLength) {
    return `${str.substring(0, head)}...${str.substring(str.length - tail)}`;
  } else {
    return str;
  }
};


export const formatDisplayedNumber = (
  value: string | number,
  threshold?: number,
  decimal?: number,
) => {
  if (threshold) {
    if (Number(value) < threshold) {
      return parseFloat(String(value)).toFixed(decimal || 2);
    }
  }
  
  if (!value) return '0.00';
  
  const usFormatter = Intl.NumberFormat('en-US', {
    notation: 'compact',
    compactDisplay: 'short',
    maximumFractionDigits: 3,
  });
  
  return usFormatter.format(Math.trunc(Number(value)));
};

export const formatDisplayedTokenAmount = (
  value?: bigint | string | number,
  decimal?: number,
) => {
  const _valueBN = typeof value === 'bigint' ? value : BigInt(value || 0);
  const _value = formatUnits(_valueBN, decimal || 18).toString();
  
  return formatDisplayedNumber(_value, 1e4);
};
