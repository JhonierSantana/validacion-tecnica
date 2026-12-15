import * as yup from 'yup';
import {
  IMAGE_TYPES,
  MAX_IMAGE_BYTES,
  MAX_IMAGE_MB,
  MAX_PRICE,
  NAME_LENGTH,
} from './productsConstants';

export const productSchema = yup.object({
  image: yup
    .mixed<File>()
    .required('La foto es obligatoria')
    .test('type', 'La foto debe ser JPG, PNG o WEBP', (file) =>
      (IMAGE_TYPES as readonly string[]).includes(file.type),
    )
    .test(
      'size',
      `La foto no puede pesar más de ${MAX_IMAGE_MB} MB`,
      (file) => file.size <= MAX_IMAGE_BYTES,
    ),
  name: yup
    .string()
    .trim()
    .required('Escriba el nombre del producto')
    .min(NAME_LENGTH.min, `Mínimo ${NAME_LENGTH.min} letras`)
    .max(NAME_LENGTH.max, `Máximo ${NAME_LENGTH.max} letras`),
  price: yup
    .number()
    .required('Escriba el precio')
    .positive('Debe ser mayor a cero')
    .integer('Sin decimales')
    .max(MAX_PRICE, 'Precio demasiado alto'),
  categoryId: yup.number().required('Escoja una categoría'),
});
