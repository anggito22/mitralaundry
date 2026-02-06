import { useEffect, useState } from 'react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { supabase } from '@/lib/supabase';
import { Gift, AlertTriangle, ListChecks, Users, MessageSquare, Settings } from 'lucide-react';

type Stats = {
  benefits: number;
  problems: number;
  steps: number;
  audiences: number;
  testimonials: number;
  settings: number;
};

export function Dashboard() {
  const [stats, setStats] = useState<Stats>({
    benefits: 0,
    problems: 0,
    steps: 0,
    audiences: 0,
    testimonials: 0,
    settings: 0,
  });

  useEffect(() => {
    async function fetchStats() {
      const [benefits, problems, steps, audiences, testimonials, settings] = await Promise.all([
        supabase.from('benefits').select('*', { count: 'exact', head: true }),
        supabase.from('problems').select('*', { count: 'exact', head: true }),
        supabase.from('how_it_works_steps').select('*', { count: 'exact', head: true }),
        supabase.from('target_audiences').select('*', { count: 'exact', head: true }),
        supabase.from('testimonials').select('*', { count: 'exact', head: true }),
        supabase.from('site_settings').select('*', { count: 'exact', head: true }),
      ]);

      setStats({
        benefits: benefits.count || 0,
        problems: problems.count || 0,
        steps: steps.count || 0,
        audiences: audiences.count || 0,
        testimonials: testimonials.count || 0,
        settings: settings.count || 0,
      });
    }

    fetchStats();
  }, []);

  const statCards = [
    { icon: Gift, label: 'Benefits', value: stats.benefits, color: 'text-blue-600' },
    { icon: AlertTriangle, label: 'Problems', value: stats.problems, color: 'text-red-600' },
    { icon: ListChecks, label: 'Steps', value: stats.steps, color: 'text-green-600' },
    { icon: Users, label: 'Target Audience', value: stats.audiences, color: 'text-purple-600' },
    { icon: MessageSquare, label: 'Testimonials', value: stats.testimonials, color: 'text-orange-600' },
    { icon: Settings, label: 'Settings', value: stats.settings, color: 'text-gray-600' },
  ];

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Selamat datang di admin panel Mitra Laundry</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.label}
                </CardTitle>
                <Icon className={`h-5 w-5 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-1">Total records</p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </AdminLayout>
  );
}
