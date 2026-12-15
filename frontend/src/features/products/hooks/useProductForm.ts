import { useAppDispatch } from '@app/store/hooks';
import { yupResolver } from '@hookform/resolvers/yup';
import { PATHS } from '@shared/lib/paths';
import { useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { productSchema } from '../model/productSchema';
import type { NewProduct } from '../model/types';
import { createProduct } from '../store/productsActions';

export function useProductForm() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const form = useForm<NewProduct>({
    resolver: yupResolver(productSchema),
    defaultValues: { name: '' },
  });

  const isOpen = useRef(true);
  useEffect(() => {
    isOpen.current = true;
    return () => {
      isOpen.current = false;
    };
  }, []);

  const submit = form.handleSubmit(async (product) => {
    const result = await dispatch(createProduct(product));
    if (createProduct.rejected.match(result)) {
      toast.error(result.payload as string);
      return;
    }
    toast.success('¡Listo! Su producto ya está publicado.');
    if (isOpen.current) navigate(PATHS.catalog);
  });

  return { ...form, submit };
}
