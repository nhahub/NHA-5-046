import { describe, expect, it } from 'vitest';

import { validateShipping } from './validateShipping';

describe('validateShipping', () => {
  const valid = {
    email: 'mona@example.com',
    phone: '01012345678',
    fullName: 'Mona Hassan',
    governorate: 'Cairo',
    area: 'Nasr City',
    street: '12 Abbas El Akkad St',
    building: '4',
    floor: 'Floor 3, Apt 7',
    landmark: '',
  };

  it('returns no errors for a full address (the landmark is optional)', () => {
    expect(validateShipping(valid)).toEqual({});
  });

  it('asks for every required field', () => {
    const empty = Object.fromEntries(Object.keys(valid).map((field) => [field, '']));

    expect(validateShipping(empty)).toEqual({
      email: 'emailRequired',
      phone: 'phoneRequired',
      fullName: 'fullNameRequired',
      governorate: 'governorateRequired',
      area: 'areaRequired',
      street: 'streetRequired',
      building: 'buildingRequired',
      floor: 'floorRequired',
    });
  });

  it('rejects a wrong email, a non-Egyptian mobile and a too-short name', () => {
    expect(
      validateShipping({ ...valid, email: 'mona@', phone: '123456789', fullName: 'Mo' }),
    ).toEqual({
      email: 'emailInvalid',
      phone: 'phoneInvalid',
      fullName: 'fullNameLength',
    });
  });

  it('handles missing values', () => {
    expect(validateShipping()).toMatchObject({ email: 'emailRequired', floor: 'floorRequired' });
  });
});
