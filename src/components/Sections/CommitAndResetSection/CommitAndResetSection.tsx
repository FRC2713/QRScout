import { inputSections, isMissing } from '@/util/columns';
import { QRModal } from '@/components/QR';
import { useMemo } from 'react';
import { useQRScoutState } from '../../../store/store';
import { Section } from '../../core/Section';
import { ResetButton } from './ResetButton';

export function CommitAndResetSection() {
  const formData = useQRScoutState(state => state.formData);
  const requiredFields = useMemo(
    () =>
      new Set(
        inputSections(formData).flatMap(section =>
          section.fields
            .filter(field => field.required)
            .map(field => field.code),
        ),
      ),
    [formData],
  );

  const missingRequiredFields = useQRScoutState(state =>
    state.fieldValues.some(
      field => requiredFields.has(field.code) && isMissing(field.value),
    ),
  );

  return (
    <Section>
      <QRModal disabled={missingRequiredFields} />
      <ResetButton />
    </Section>
  );
}
