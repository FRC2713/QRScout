import { inputSections } from '@/util/columns';
import { useQRScoutState } from '../../store/store';
import FormSection from './FormSection';

export function Sections() {
  const formData = useQRScoutState(state => state.formData);
  return (
    <>
      {inputSections(formData).map(section => {
        return <FormSection key={section.name} section={section} />;
      })}
    </>
  );
}
