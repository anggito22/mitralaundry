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
import { HowItWorksStep } from '@/types/database';
import { Pencil, Trash2, Plus } from 'lucide-react';
import { Switch } from '@/components/ui/switch';

export function HowItWorks() {
  const [steps, setSteps] = useState<HowItWorksStep[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingStep, setEditingStep] = useState<HowItWorksStep | null>(null);
  const [formData, setFormData] = useState({
    step_number: 0,
    title: '',
    description: '',
    icon: '',
    display_order: 0,
    is_active: true,
  });

  useEffect(() => {
    fetchSteps();
  }, []);

  async function fetchSteps() {
    setLoading(true);
    const { data, error } = await supabase
      .from('how_it_works_steps')
      .select('*')
      .order('display_order', { ascending: true });

    if (error) {
      console.error('Error:', error);
    } else {
      setSteps(data || []);
    }
    setLoading(false);
  }

  function openCreateDialog() {
    setEditingStep(null);
    setFormData({
      step_number: steps.length + 1,
      title: '',
      description: '',
      icon: 'check-circle',
      display_order: steps.length + 1,
      is_active: true,
    });
    setIsDialogOpen(true);
  }

  function openEditDialog(step: HowItWorksStep) {
    setEditingStep(step);
    setFormData({
      step_number: step.step_number,
      title: step.title,
      description: step.description,
      icon: step.icon,
      display_order: step.display_order,
      is_active: step.is_active,
    });
    setIsDialogOpen(true);
  }

  async function handleSave() {
    if (editingStep) {
      const { error } = await supabase
        .from('how_it_works_steps')
        .update(formData)
        .eq('id', editingStep.id);

      if (error) {
        alert('Error updating: ' + error.message);
        return;
      }
    } else {
      const { error } = await supabase.from('how_it_works_steps').insert([formData]);

      if (error) {
        alert('Error creating: ' + error.message);
        return;
      }
    }

    setIsDialogOpen(false);
    fetchSteps();
  }

  async function handleDelete(id: number) {
    if (!confirm('Yakin ingin menghapus data ini?')) return;

    const { error } = await supabase.from('how_it_works_steps').delete().eq('id', id);

    if (error) {
      alert('Error deleting: ' + error.message);
      return;
    }

    fetchSteps();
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
          <h1 className="text-3xl font-bold">How It Works</h1>
          <p className="text-muted-foreground">Kelola langkah-langkah menjadi mitra</p>
        </div>
        <Button onClick={openCreateDialog}>
          <Plus className="mr-2 h-4 w-4" />
          Tambah Step
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Daftar Steps</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Step #</TableHead>
                <TableHead>Order</TableHead>
                <TableHead>Icon</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {steps.map((step) => (
                <TableRow key={step.id}>
                  <TableCell className="font-bold">{step.step_number}</TableCell>
                  <TableCell>{step.display_order}</TableCell>
                  <TableCell>{step.icon}</TableCell>
                  <TableCell className="font-medium">{step.title}</TableCell>
                  <TableCell className="max-w-md truncate">{step.description}</TableCell>
                  <TableCell>
                    <span
                      className={`rounded-full px-2 py-1 text-xs ${
                        step.is_active
                          ? 'bg-green-100 text-green-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {step.is_active ? 'Active' : 'Inactive'}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => openEditDialog(step)}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(step.id)}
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
              {editingStep ? 'Edit Step' : 'Tambah Step Baru'}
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

            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label htmlFor="step_number">Step Number</Label>
                <Input
                  id="step_number"
                  type="number"
                  value={formData.step_number}
                  onChange={(e) =>
                    setFormData({ ...formData, step_number: parseInt(e.target.value) })
                  }
                />
              </div>

              <div>
                <Label htmlFor="icon">Icon Name</Label>
                <Input
                  id="icon"
                  value={formData.icon}
                  onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                  placeholder="e.g., check-circle"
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
