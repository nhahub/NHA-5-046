import { isEgyptianMobile, isEmail } from './validators';

const required = (code) => (value) => (String(value ?? '').trim() ? undefined : code);

// Every rule returns an error code (a key of checkout:errors), or undefined.
const rules = {
  email(value = '') {
    if (!value.trim()) return 'emailRequired';
    return isEmail(value) ? undefined : 'emailInvalid';
  },
  phone(value = '') {
    if (!value.trim()) return 'phoneRequired';
    return isEgyptianMobile(value) ? undefined : 'phoneInvalid';
  },
  fullName(value = '') {
    const { length } = value.trim();
    if (length === 0) return 'fullNameRequired';
    return length < 3 || length > 60 ? 'fullNameLength' : undefined;
  },
  governorate: required('governorateRequired'),
  area: required('areaRequired'),
  street: required('streetRequired'),
  building: required('buildingRequired'),
  floor: required('floorRequired'),
};

/**
 * Checkout step 1 (contact and delivery address). Returns { field: errorCode } for every wrong
 * field, an empty object when all are right. The nearest landmark is optional.
 */
export function validateShipping(values = {}) {
  return Object.fromEntries(
    Object.entries(rules)
      .map(([field, rule]) => [field, rule(values[field])])
      .filter(([, code]) => code),
  );
}

export default validateShipping;
