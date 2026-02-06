import { useState, useEffect } from 'react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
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
import { SiteSetting } from '@/types/database';
import { Pencil, Trash2, Plus } from 'lucide-react';

export function Settings() {
  const [settings, setSettings] = useState<SiteSetting[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingSetting, setEditingSetting] = useState<SiteSetting | null>(null);
  const [formData, setFormData] = useState({
    setting_key: '',
    setting_value: '',
  });

  useEffect(() => {
    fetchSettings();
  }, []);

  async function fetchSettings() {
    setLoading(true);
    const { data, error } = await supabase
      .from('site_settings')
      .select('*')
      .order('setting_key', { ascending: true });

    if (error) {
      console.error('Error:', error);
    } else {
      setSettings(data || []);
    }
    setLoading(false);
  }

  function openCreateDialog() {
    setEditingSetting(null);
    setFormData({
      setting_key: '',
      setting_value: '',
    });
    setIsDialogOpen(true);
  }

  function openEditDialog(setting: SiteSetting) {
    setEditingSetting(setting);
    setFormData({
      setting_key: setting.setting_key,
      setting_value: setting.setting_value,
    });
    setIsDialogOpen(true);
  }

  async function handleSave() {
    if (editingSetting) {
      const { error } = await supabase
        .from('site_settings')
        .update({ setting_value: formData.setting_value })
        .eq('id', editingSetting.id);

      if (error) {
        alert('Error updating: ' + error.message);
        return;
      }
    } else {
      const { error } = await supabase.from('site_settings').insert([formData]);

      if (error) {
        alert('Error creating: ' + error.message);
        return;
      }
    }

    setIsDialogOpen(false);
    fetchSettings();
  }

  async function handleDelete(id: number) {
    if (!confirm('Yakin ingin menghapus setting ini?')) return;

    const { error } = await supabase.from('site_settings').delete().eq('id', id);

    if (error) {
      alert('Error deleting: ' + error.message);
      return;
    }

    fetchSettings();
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
          <h1 className="text-3xl font-bold">Site Settings</h1>
          <p className="text-muted-foreground">Kelola pengaturan website</p>
        </div>
        <Button onClick={openCreateDialog}>
          <Plus className="mr-2 h-4 w-4" />
          Tambah Setting
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Daftar Settings</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Key</TableHead>
                <TableHead>Value</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {settings.map((setting) => (
                <TableRow key={setting.id}>
                  <TableCell className="font-mono font-medium">{setting.setting_key}</TableCell>
                  <TableCell className="max-w-md truncate">{setting.setting_value}</TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => openEditDialog(setting)}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(setting.id)}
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
              {editingSetting ? 'Edit Setting' : 'Tambah Setting Baru'}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <Label htmlFor="key">Key</Label>
              <Input
                id="key"
                value={formData.setting_key}
                onChange={(e) => setFormData({ ...formData, setting_key: e.target.value })}
                disabled={!!editingSetting}
                placeholder="e.g., whatsapp_number, business_phone"
              />
              {editingSetting && (
                <p className="mt-1 text-xs text-muted-foreground">Key tidak bisa diubah</p>
              )}
            </div>

            <div>
              <Label htmlFor="value">Value</Label>
              <Input
                id="value"
                value={formData.setting_value}
                onChange={(e) => setFormData({ ...formData, setting_value: e.target.value })}
                placeholder="Setting value"
              />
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
