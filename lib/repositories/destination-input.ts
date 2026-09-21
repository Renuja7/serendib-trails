import type { DestinationFormValues } from '@/lib/validations';

/** Turns the admin form values into the columns the form is allowed to edit. */
export function formValuesToColumns(values: DestinationFormValues) {
  return {
    name: values.name,
    province: values.province,
    tagline: values.tagline,
    description: values.description,
    categories: values.categories
      .split(',')
      .map((c) => c.trim())
      .filter(Boolean),
    price_from: values.priceFrom,
    best_time: values.bestTime,
    lat: values.lat,
    lng: values.lng,
  };
}
