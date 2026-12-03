// The 27 governorates of Egypt for the checkout address. `value` is saved (English, like
// EXPRESS_CITIES); `key` names its translation: checkout:governorates.<key>.
export const GOVERNORATES = [
  { value: 'Cairo', key: 'cairo' },
  { value: 'Giza', key: 'giza' },
  { value: 'Alexandria', key: 'alexandria' },
  { value: 'Qalyubia', key: 'qalyubia' },
  { value: 'Sharqia', key: 'sharqia' },
  { value: 'Dakahlia', key: 'dakahlia' },
  { value: 'Gharbia', key: 'gharbia' },
  { value: 'Monufia', key: 'monufia' },
  { value: 'Beheira', key: 'beheira' },
  { value: 'Kafr El Sheikh', key: 'kafrElSheikh' },
  { value: 'Damietta', key: 'damietta' },
  { value: 'Port Said', key: 'portSaid' },
  { value: 'Ismailia', key: 'ismailia' },
  { value: 'Suez', key: 'suez' },
  { value: 'North Sinai', key: 'northSinai' },
  { value: 'South Sinai', key: 'southSinai' },
  { value: 'Red Sea', key: 'redSea' },
  { value: 'Matrouh', key: 'matrouh' },
  { value: 'Faiyum', key: 'faiyum' },
  { value: 'Beni Suef', key: 'beniSuef' },
  { value: 'Minya', key: 'minya' },
  { value: 'Asyut', key: 'asyut' },
  { value: 'New Valley', key: 'newValley' },
  { value: 'Sohag', key: 'sohag' },
  { value: 'Qena', key: 'qena' },
  { value: 'Luxor', key: 'luxor' },
  { value: 'Aswan', key: 'aswan' },
];

/** The translation key of a saved governorate, or undefined. */
export const governorateKey = (value) => GOVERNORATES.find((item) => item.value === value)?.key;
