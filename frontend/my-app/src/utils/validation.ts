/** Indian mobile number: 10 digits starting with 6-9. */
export const isValidMobile = (value: string) => /^[6-9]\d{9}$/.test(value);

/** Keeps only digits and caps the length at 10, for mobile inputs. */
export const sanitizeMobile = (value: string) => value.replace(/\D/g, '').slice(0, 10);

/** Indian vehicle registration number, e.g. MH12AB1234 or KA01A1234. */
export const isValidVehicleNumber = (value: string) => /^[A-Z]{2}\d{1,2}[A-Z]{0,3}\d{4}$/.test(value);

/** Uppercases and strips spaces/hyphens from a vehicle number. */
export const normalizeVehicleNumber = (value: string) => value.toUpperCase().replace(/[\s-]/g, '');
