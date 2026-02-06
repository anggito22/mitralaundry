import { useState, useEffect } from 'react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { supabase } from '@/lib/supabase';
import { TargetAudience as TargetAudienceType } from '@/types/database';
import { Pencil, Trash2, Plus } from 'lucide-react';
import { Switch } from '@/components/ui/switch';

export function TargetAudience() {
  const [audiences, setAudiences] = useState<TargetAudienceType[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingAudience, setEditingAudience] = useState<TargetAudienceType | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    icon: '',
    display_order: 0,
    is_active: true,
  });

  useEffect(() => {
    fetchAudiences();
  }, []);

  async function fetchAudiences() {
    setLoading(true);
    const { data, error } = await supabase
      .from('target_audiences')
      .select('*')
      .order('display_order', { ascending: true });

    if (error) {
      console.error('Error:', error);
    } else {
      setAudiences(data || []);
    }
    setLoading(false);
  }

  function openCreateDialog() {
    setEditingAudience(null);
    setFormData({
      title: '',
      description: '',
      icon: 'users',
      display_order: audiences.length + 1,
      is_active: true,
    });
    setIsDialogOpen(true);
  }

  function openEditDialog(audience: TargetAudienceType) {
    setEditingAudience(audience);
    setFormData({
      title: audience.title,
      description: audience.description,
      icon: audience.icon,
      display_order: audience.display_order,
      is_active: audience.is_active,
    });
    setIsDialogOpen(true);
  }

  async function handleSave() {
    if (editingAudience) {
      const { error } = await supabase
        .from('target_audiences')
        .update(formData)
        .eq('id', editingAudience.id);

      if (error) {
        alert('Error updating: ' + error.message);
        return;
      }
    } else {
      const { error } = await supabase.from('target_audiences').insert([formData]);

      if (error) {
        alert('Error creating: ' + error.message);
        return;
      }
    }

    setIsDialogOpen(false);
    fetchAudiences();
  }

  async function handleDelete(id: number) {
    if (!confirm('Yakin ingin menghapus data ini?')) return;

    const { error } = await supabase.from('target_audiences').delete().eq('id', id);

    if (error) {
      alert('Error deleting: ' + error.message);
      return;
    }

    fetchAudiences();
  }

  if (loading) {
    return (
      <AdminLayout>
        <div>Loading...</div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Target Audience</h1>
          <p className="text-muted-foreground">Kelola target audience mitra</p>
        </div>
        <Button onClick={openCreateDialog}>
          <Plus className="mr-2 h-4 w-4" />
          Tambah Audience
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Daftar Target Audience</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order</TableHead>
                <TableHead>Icon</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {audiences.map((audience) => (
                <TableRow key={audience.id}>
                  <TableCell>{audience.display_order}</TableCell>
                  <TableCell>{audience.icon}</TableCell>
                  <TableCell className="font-medium">{audience.title}</TableCell>
                  <TableCell className="max-w-md truncate">{audience.description}</TableCell>
                  <TableCell>
                    <span
                      className={`rounded-full px-2 py-1 text-xs ${
                        audience.is_active
                          ? 'bg-green-100 text-green-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {audience.is_active ? 'Active' : 'Inactive'}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => openEditDialog(audience)}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(audience.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {editingAudience ? 'Edit Audience' : 'Tambah Audience Baru'}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              />
            </div>

            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={4}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="icon">Icon Name (lucide-react)</Label>
                <Input
                  id="icon"
                  value={formData.icon}
                  onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                  placeholder="e.g., users, briefcase, home"
                />
              </div>

              <div>
                <Label htmlFor="order">Display Order</Label>
                <Input
                  id="order"
                  type="number"
                  value={formData.display_order}
                  onChange={(e) =>
                    setFormData({ ...formData, display_order: parseInt(e.target.value) })
                  }
                />
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                checked={formData.is_active}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, is_active: checked })
                }
              />
              <Label>Active</Label>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Batal
            </Button>
            <Button onClick={handleSave}>Simpan</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
