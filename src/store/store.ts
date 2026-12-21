import { produce } from 'immer';
import { getColumns, inputSections } from '../util/columns';
import configJson from '../../config/2026/config.json';
import {
  Config,
  configSchema,
  InputBase,
} from '../components/inputs/BaseInputProps';
import { MatchData } from '../types/matchData';
import { Result } from '../types/result';
import { browserScoutStorage } from './scoutStorage';
import { createStore } from './createStore';

export type { Result };

function generateFieldValues(config: Config) {
  return getColumns(config).map(({ code, value }) => ({ code, value }));
}

function getDefaultConfig(): Config {
  const config = configSchema.safeParse(configJson);
  if (!config.success) {
    console.error(config.error);
    throw new Error('Invalid config schema');
  }
  return config.data;
}

export interface QRScoutState {
  formData: Config;
  fieldValues: ReturnType<typeof generateFieldValues>;
  showQR: boolean;
  matchData?: MatchData[];
}

const defaultConfig = getDefaultConfig();
const initialState: QRScoutState = {
  formData: defaultConfig,
  fieldValues: generateFieldValues(defaultConfig),
  showQR: false,
};

export const useQRScoutState = createStore<QRScoutState>(
  initialState,
  'qrScout',
  {
    version: 4,
    storage: browserScoutStorage(),
    merge(persisted, current) {
      const state = { ...current, ...(persisted as Partial<QRScoutState>) };
      // Only legacy rows with repeated keys need remapping by QR position.
      const codes = new Set(state.fieldValues.map(field => field.code));
      if (codes.size === state.fieldValues.length) return state;
      const columns = getColumns(state.formData);
      state.fieldValues = columns.map(({ code, value }, i) => {
        const saved = state.fieldValues[i];
        return { code, value: saved ? saved.value : value };
      });
      return state;
    },
  },
);

export function resetToDefaultConfig() {
  forceResetFields(); // clicking 'x' instead of Save can prevent a `setFormData` call
  useQRScoutState.setState(initialState);
}

export async function fetchConfigFromURL(url: string): Promise<Result<void>> {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(
        `Failed to fetch config from URL: ${response.statusText}`,
      );
    }
    const configText = await response.text();
    return setConfig(configText);
  } catch (error) {
    return { success: false, error: error as Error };
  }
}

export function updateValue(code: string, data: unknown) {
  useQRScoutState.setState(
    produce((state: QRScoutState) => {
      const field = state.fieldValues.find(f => f.code === code);
      if (field) {
        field.value = data;
      }
    }),
  );
}

export function updateValues(values: Map<string, unknown>) {
  const { fieldValues } = useQRScoutState.getState();
  let changed = false;
  const next = fieldValues.map(field => {
    if (!values.has(field.code)) return field;
    const value = values.get(field.code);
    if (Object.is(field.value, value)) return field;
    changed = true;
    return { ...field, value };
  });
  if (changed) useQRScoutState.setState({ fieldValues: next });
}

export function getFieldValue(code: string) {
  return useQRScoutState.getState().fieldValues.find(f => f.code === code)
    ?.value;
}

export function resetFields() {
  window.dispatchEvent(
    new CustomEvent('resetFields', { detail: { force: false } }),
  );
}

export function forceResetFields() {
  window.dispatchEvent(
    new CustomEvent('resetFields', { detail: { force: true } }),
  );
}

export function setFormData(config: Config) {
  const oldState = useQRScoutState.getState();
  forceResetFields();
  const newFieldValues = generateFieldValues(config);
  useQRScoutState.setState({
    ...oldState,
    fieldValues: newFieldValues,
    formData: config,
  });
}

export function setConfig(configText: string): Result<void> {
  let jsonData: unknown;
  try {
    jsonData = JSON.parse(configText);
  } catch (error) {
    return { success: false, error: error as SyntaxError };
  }
  const c = configSchema.safeParse(jsonData);
  if (!c.success) {
    console.error(c.error);
    return { success: false, error: c.error };
  }
  setFormData(c.data);
  return { success: true, data: undefined };
}

export function inputSelector<T extends InputBase>(
  section: string,
  code: string,
): (state: QRScoutState) => T | undefined {
  return (state: QRScoutState) => {
    const formData = state.formData;
    const field = inputSections(formData)
      .find(s => s.name === section)
      ?.fields.find(f => f.code === code);

    if (!field) {
      return undefined;
    }
    return field as T;
  };
}

export function setMatchData(matchData: MatchData[]) {
  useQRScoutState.setState({ matchData });
}
