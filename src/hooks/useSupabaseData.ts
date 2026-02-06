import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type {
  Benefit,
  Problem,
  HowItWorksStep,
  TargetAudience,
  Testimonial,
  SiteSetting,
} from '@/types/database';

// Generic hook untuk fetch data
function useSupabaseData<T>(
  table: string,
  orderBy: { column: string; ascending?: boolean } = { column: 'display_order', ascending: true }
) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const { data: result, error: fetchError } = await supabase
          .from(table)
          .select('*')
          .eq('is_active', true)
          .order(orderBy.column, { ascending: orderBy.ascending ?? true });

        if (fetchError) throw fetchError;
        setData(result || []);
      } catch (err) {
        setError(err as Error);
        console.error(`Error fetching ${table}:`, err);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [table, orderBy.column, orderBy.ascending]);

  return { data, loading, error };
}

// Hook untuk Benefits
export function useBenefits() {
  return useSupabaseData<Benefit>('benefits');
}

// Hook untuk Problems
export function useProblems() {
  return useSupabaseData<Problem>('problems');
}

// Hook untuk How It Works Steps
export function useHowItWorksSteps() {
  return useSupabaseData<HowItWorksStep>('how_it_works_steps');
}

// Hook untuk Target Audiences
export function useTargetAudiences() {
  return useSupabaseData<TargetAudience>('target_audiences');
}

// Hook untuk Testimonials
export function useTestimonials() {
  return useSupabaseData<Testimonial>('testimonials', { column: 'created_at', ascending: false });
}

// Hook untuk Site Settings
export function useSiteSettings() {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    async function fetchSettings() {
      try {
        setLoading(true);
        const { data, error: fetchError } = await supabase
          .from('site_settings')
          .select('*');

        if (fetchError) throw fetchError;

        // Convert array to object for easy access
        const settingsObj = (data || []).reduce((acc, setting: SiteSetting) => {
          acc[setting.setting_key] = setting.setting_value;
          return acc;
        }, {} as Record<string, string>);

        setSettings(settingsObj);
      } catch (err) {
        setError(err as Error);
        console.error('Error fetching site settings:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchSettings();
  }, []);

  return { settings, loading, error };
}

// Helper function to get WhatsApp link
export function getWhatsAppLink(settings: Record<string, string>) {
  const phone = settings.whatsapp_number || '6281234567890';
  const message = settings.whatsapp_message || 'Halo, saya tertarik menjadi mitra laundry';
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}