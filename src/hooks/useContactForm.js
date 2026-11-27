import { useState, useCallback } from 'react';

const INITIAL_VALUES = {
  name: '',
  email: '',
  message: '',
};

export function useContactForm(onSubmitService) {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  }, []);

  const validate = useCallback((formValues) => {
    const nextErrors = {};
    if (!formValues.name.trim()) nextErrors.name = 'Name is required';
    if (!formValues.email.includes('@')) nextErrors.email = 'Valid email is required';
    if (formValues.message.trim().length < 10) {
      nextErrors.message = 'Message must be at least 10 characters';
    }
    return nextErrors;
  }, []);

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      const validationErrors = validate(values);
      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        return;
      }

      setStatus('submitting');
      try {
        await onSubmitService(values);
        setStatus('success');
        setValues(INITIAL_VALUES);
      } catch {
        setStatus('error');
      }
    },
    [values, validate, onSubmitService]
  );

  return {
    values,
    errors,
    status,
    handleChange,
    handleSubmit,
  };
}