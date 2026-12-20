import { useQRScoutState } from '@/store/store';
import { fieldValueToQrString } from '@/util/serialize';

export function FloatingFormValue() {
  const field = useQRScoutState(({ formData, fieldValues }) => {
    const floating = formData.floatingField;
    if (floating?.show) {
      return fieldValues.find(item => item.code === floating.codeValue);
    }
  });

  if (!field) return null;

  return (
    <div className="sticky top-5 w-1/2 sm:w-full space-y-1.5 p-2 bg-primary mb-2 rounded-xl leading-none text-primary-foreground font-rhr-ns block">
      {fieldValueToQrString(field.value)}
    </div>
  );
}
