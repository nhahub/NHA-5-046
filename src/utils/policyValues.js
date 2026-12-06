import { formatPrice } from './formatPrice';
import {
  COD_MAX_TOTAL,
  EXPRESS_FEE,
  FREE_SHIPPING_THRESHOLD,
  SHIPPING_FEE,
} from '../constants/commerce';

/**
 * The store's money rules, formatted for the FAQ and Policies texts ({{threshold}}, {{fee}} ...),
 * so the pages always say what checkout does.
 */
export function policyValues(lang) {
  return {
    threshold: formatPrice(FREE_SHIPPING_THRESHOLD, lang),
    fee: formatPrice(SHIPPING_FEE, lang),
    expressFee: formatPrice(EXPRESS_FEE, lang),
    codMax: formatPrice(COD_MAX_TOTAL, lang),
  };
}
