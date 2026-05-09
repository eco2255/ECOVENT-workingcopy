import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { trpc } from '@/lib/trpc';
import { ImageUploadWidget } from '@/components/ImageUploadWidget';

export default function AdminGalleryPage() {
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null);
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);

  // Queries
  const productsQuery = trpc.admin.products.list.useQuery();
  const projectsQuery = trpc.admin.projects.list.useQuery();
  
  // Mutations
  const updateProductMutation = trpc.admin.products.update.useMutation();
  const updateProjectMutation = trpc.admin.projects.update.useMutation();

  const products = productsQuery.data || [];
  const projects = projectsQuery.data || [];

  const selectedProduct = products.find((p) => p.id === selectedProductId);
  const selectedProject = projects.find((p) => p.id === selectedProjectId);

  const handleProductImageUpload = async (imageUrl: string) => {
    if (!selectedProductId) return;

    try {
      await updateProductMutation.mutateAsync({
        id: selectedProductId,
        imageUrl,
      });
      alert('تم تحديث صورة المنتج بنجاح');
      productsQuery.refetch();
    } catch (error) {
      alert('فشل تحديث المنتج: ' + error);
    }
  };

  const handleProjectImageUpload = async (imageUrl: string) => {
    if (!selectedProjectId) return;

    try {
      await updateProjectMutation.mutateAsync({
        id: selectedProjectId,
        imageUrl,
      });
      alert('تم تحديث صورة المشروع بنجاح');
      projectsQuery.refetch();
    } catch (error) {
      alert('فشل تحديث المشروع: ' + error);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">إدارة الصور</h1>

      <Tabs defaultValue="products" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="products">صور المنتجات</TabsTrigger>
          <TabsTrigger value="projects">صور المشاريع</TabsTrigger>
        </TabsList>

        {/* Products Tab */}
        <TabsContent value="products" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Products List */}
            <Card className="p-4">
              <h2 className="text-xl font-semibold mb-4">المنتجات</h2>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {products.map((product) => (
                  <button
                    key={product.id}
                    onClick={() => setSelectedProductId(product.id)}
                    className={`w-full text-right p-3 rounded-lg border-2 transition-all ${
                      selectedProductId === product.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div>
                      <p className="font-medium">{product.nameAr}</p>
                      {product.imageUrl && (
                        <p className="text-xs text-gray-500 truncate">
                          {product.imageUrl}
                        </p>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </Card>

            {/* Image Upload */}
            {selectedProduct && (
              <Card className="p-4 lg:col-span-2">
                <h2 className="text-xl font-semibold mb-4">{selectedProduct.nameAr}</h2>
                <ImageUploadWidget
                  type="product"
                  currentImage={selectedProduct.imageUrl}
                  onImageUpload={handleProductImageUpload}
                />
              </Card>
            )}
          </div>
        </TabsContent>

        {/* Projects Tab */}
        <TabsContent value="projects" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Projects List */}
            <Card className="p-4">
              <h2 className="text-xl font-semibold mb-4">المشاريع</h2>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {projects.map((project) => (
                  <button
                    key={project.id}
                    onClick={() => setSelectedProjectId(project.id)}
                    className={`w-full text-right p-3 rounded-lg border-2 transition-all ${
                      selectedProjectId === project.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div>
                      <p className="font-medium">{project.titleAr}</p>
                      {project.imageUrl && (
                        <p className="text-xs text-gray-500 truncate">
                          {project.imageUrl}
                        </p>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </Card>

            {/* Image Upload */}
            {selectedProject && (
              <Card className="p-4 lg:col-span-2">
                <h2 className="text-xl font-semibold mb-4">{selectedProject.titleAr}</h2>
                <ImageUploadWidget
                  type="project"
                  currentImage={selectedProject.imageUrl}
                  onImageUpload={handleProjectImageUpload}
                />
              </Card>
            )}
          </div>
        </TabsContent>
      </Tabs>

      {/* Instructions */}
      <Card className="mt-8 p-6 bg-blue-50 border-blue-200">
        <h3 className="text-lg font-semibold mb-3">تعليمات الاستخدام</h3>
        <ul className="space-y-2 text-sm text-gray-700">
          <li>✅ اختر المنتج أو المشروع من القائمة الجانبية</li>
          <li>✅ حمل الصورة الجديدة أو اسحب وأفلت</li>
          <li>✅ انقر "حمل الصورة" لتحميلها</li>
          <li>✅ ستُحدّث الصورة تلقائياً في قاعدة البيانات</li>
          <li>✅ يمكنك حذف الصورة في أي وقت</li>
        </ul>
      </Card>
    </div>
  );
}
