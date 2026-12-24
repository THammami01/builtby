import { Plus } from 'lucide-react';
import { MAX_LANGUAGES } from './captions';

interface AddLanguageProps {
  /** How many languages there are already. */
  count: number;
  onAdd: () => void;
  className?: string;
}

/** Adds one more language. Once there's no room, it stays and says so: someone may have just pressed it. */
export function AddLanguage({ count, onAdd, className }: AddLanguageProps) {
  const full = count >= MAX_LANGUAGES;
  return (
    <button type="button" className={className} aria-disabled={full} onClick={() => full || onAdd()}>
      {full ? (
        'Five is the most'
      ) : (
        <>
          <Plus size={16} aria-hidden="true" />
          Add a language
        </>
      )}
    </button>
  );
}
