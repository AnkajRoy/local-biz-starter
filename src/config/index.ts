import { clinicPreset } from './presets/clinic';
import { gymPreset } from './presets/gym';
import { salonPreset } from './presets/salon';
import { BusinessConfigSchema, type BusinessConfig } from './schema';

export type PresetKey = 'clinic' | 'salon' | 'gym';

const RAW_PRESETS: Record<PresetKey, BusinessConfig> = {
  clinic: clinicPreset,
  salon: salonPreset,
  gym: gymPreset,
};

export function resolveActivePresetKey(): PresetKey {
  const envPreset = (import.meta.env.VITE_PRESET ?? 'salon').toLowerCase().trim();
  if (envPreset === 'clinic' || envPreset === 'salon' || envPreset === 'gym') {
    return envPreset;
  }
  return 'salon';
}

export function loadValidatedPreset(key: PresetKey = resolveActivePresetKey()): BusinessConfig {
  return BusinessConfigSchema.parse(RAW_PRESETS[key]);
}

export const ACTIVE_PRESET_KEY: PresetKey = resolveActivePresetKey();
export const ACTIVE_CONFIG: BusinessConfig = loadValidatedPreset(ACTIVE_PRESET_KEY);
export const AVAILABLE_PRESETS: { key: PresetKey; label: string }[] = [
  { key: 'salon', label: 'Salon' },
  { key: 'clinic', label: 'Clinic' },
  { key: 'gym', label: 'Gym' },
];
