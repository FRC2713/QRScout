import type { Config } from '../inputs/BaseInputProps';
import { Section } from '../core/Section';
import ConfigurableInput from '../inputs/ConfigurableInput';
import InputCard from '../inputs/InputCard';

type FormSectionProps = { section: Config['sections'][number] };

export default function FormSection({ section }: FormSectionProps) {
  return (
    <Section title={section.name}>
      {section.fields.map(input => (
        <InputCard
          key={input.code}
          code={input.code}
          title={input.title}
          required={input.required}
          description={input.description}
        >
          <ConfigurableInput
            section={section.name}
            code={input.code}
            type={input.type}
          />
        </InputCard>
      ))}
    </Section>
  );
}
