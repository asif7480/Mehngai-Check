import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { productSchema } from '../../lib/validators';
import { getProducts, createProduct, updateProduct, deleteProduct } from '../../api/products.api';
import { getCategories } from '../../api/categories.api';
import { PageSpinner } from '../../components/ui/Spinner';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Badge from '../../components/ui/Badge';

export default function AdminProducts() {
  const queryClient = useQueryClient();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const { data: productsRes, isLoading } = useQuery({
    queryKey: ['adminProducts'],
    queryFn: () => getProducts({ limit: 100 }),
  });

  const { data: categoriesRes } = useQuery({
    queryKey: ['categories'],
    queryFn: getCategories,
  });

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(productSchema),
  });

  const createMutation = useMutation({
    mutationFn: createProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['adminProducts'] });
      toast.success('Product created!');
      closeModal();
    },
    onError: (e) => toast.error(e.response?.data?.message || 'Failed to create product'),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => updateProduct(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['adminProducts'] });
      toast.success('Product updated!');
      closeModal();
    },
    onError: (e) => toast.error(e.response?.data?.message || 'Failed to update product'),
  });

  const deleteMutation = useMutation({
    mutationFn: deleteProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['adminProducts'] });
      toast.success('Product deleted!');
      setDeleteConfirm(null);
    },
    onError: (e) => toast.error(e.response?.data?.message || 'Failed to delete product'),
  });

  const products = productsRes?.data || [];
  const categories = categoriesRes?.data || [];
  const categoryOptions = categories.map(c => ({ value: c._id, label: c.name }));

  const openCreate = () => {
    setEditingProduct(null);
    reset({ name: '', brand: '', category: '', quantity: '', unit: '' });
    setModalOpen(true);
  };

  const openEdit = (product) => {
    setEditingProduct(product);
    reset({
      name: product.name,
      brand: product.brand || '',
      category: product.category?._id || product.category,
      quantity: product.quantity,
      unit: product.unit,
    });
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingProduct(null);
    reset();
  };

  const onSubmit = (data) => {
    if (editingProduct) {
      updateMutation.mutate({ id: editingProduct._id, data });
    } else {
      createMutation.mutate(data);
    }
  };

  if (isLoading) return <PageSpinner />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800 font-[var(--font-heading)]">Products</h1>
          <p className="text-slate-500 mt-1">{products.length} products</p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="w-4 h-4" /> Add Product
        </Button>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase">Name</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase">Brand</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase">Category</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase">Qty</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase">Status</th>
                <th className="text-right px-6 py-3 text-xs font-semibold text-slate-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p._id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-3.5 font-medium text-slate-800">{p.name}</td>
                  <td className="px-6 py-3.5 text-slate-600">{p.brand || '—'}</td>
                  <td className="px-6 py-3.5"><Badge color="emerald">{p.category?.name}</Badge></td>
                  <td className="px-6 py-3.5 text-slate-600">{p.quantity} {p.unit}</td>
                  <td className="px-6 py-3.5">
                    <Badge color={p.isActive ? 'green' : 'slate'}>{p.isActive ? 'Active' : 'Inactive'}</Badge>
                  </td>
                  <td className="px-6 py-3.5 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => openEdit(p)} className="p-2 hover:bg-slate-100 rounded-lg transition-colors" title="Edit">
                        <Pencil className="w-4 h-4 text-slate-500" />
                      </button>
                      <button onClick={() => setDeleteConfirm(p)} className="p-2 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Create/Edit Modal */}
      <Modal isOpen={modalOpen} onClose={closeModal} title={editingProduct ? 'Edit Product' : 'Add Product'}>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input id="product-name" label="Name" error={errors.name?.message} {...register('name')} />
          <Input id="product-brand" label="Brand (optional)" {...register('brand')} />
          <Select id="product-category" label="Category" placeholder="Select category" options={categoryOptions} error={errors.category?.message} {...register('category')} />
          <div className="grid grid-cols-2 gap-4">
            <Input id="product-quantity" label="Quantity" placeholder="e.g. 1" error={errors.quantity?.message} {...register('quantity')} />
            <Input id="product-unit" label="Unit" placeholder="e.g. kg" error={errors.unit?.message} {...register('unit')} />
          </div>
          <div className="flex gap-3 pt-2">
            <Button type="button" variant="secondary" onClick={closeModal}>Cancel</Button>
            <Button type="submit" loading={createMutation.isPending || updateMutation.isPending}>
              {editingProduct ? 'Update' : 'Create'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirm Modal */}
      <Modal isOpen={!!deleteConfirm} onClose={() => setDeleteConfirm(null)} title="Delete Product" size="sm">
        <p className="text-sm text-slate-600 mb-6">
          Are you sure you want to delete <strong>{deleteConfirm?.name}</strong>? This action cannot be undone.
        </p>
        <div className="flex gap-3">
          <Button variant="secondary" onClick={() => setDeleteConfirm(null)}>Cancel</Button>
          <Button variant="danger" loading={deleteMutation.isPending} onClick={() => deleteMutation.mutate(deleteConfirm._id)}>
            Delete
          </Button>
        </div>
      </Modal>
    </div>
  );
}
