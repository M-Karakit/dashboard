export interface ProductCardProps {
    id: number;
    name: string;
    image: string;
    onEdit?: (id: number) => void
    onDelete?: (id: number) => void
    onClick?: (id: number) => void
}

export interface ShowProductProps {
  id: number
  name: string
  image_url: string
  price: number
  created_at: string
  updated_at: string
}

export interface ProductFormProps {
  mode: 'add' | 'edit'
  id?: number
  initialData?: {
    name: string
    price: number
    image_url: string
  }
  onSubmit: (data: any) => void
}

export interface DeleteProductProps {
  onClose: () => void;
  productId: number | null;
}
