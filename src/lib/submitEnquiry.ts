import type { ContactFormValues } from '../data/contact';

const ENQUIRY_ENDPOINT = import.meta.env.DEV
  ? 'https://script.google.com/macros/s/AKfycbxIn1J4p9yjt_XPLy_JpmuBvX-FvRdoZrhTYJYAxAGhnHMXQX8zuAfsKmtWV4x6joMJ/exec'
  : '/api/enquiry';

export async function submitEnquiry(values: ContactFormValues, question?: string) {
  // Local dev posts straight to Apps Script. Production posts to our own API.
  const response = await fetch(ENQUIRY_ENDPOINT, {
    method: 'POST',
    body: new URLSearchParams({
      name: values.firstName.trim(),
      firstName: values.firstName.trim(),
      email: values.email.trim(),
      phone: values.phone,
      interest: values.interest,
      question: question?.trim() ?? "",
      source: window.location.pathname,
    }),
    signal: AbortSignal.timeout(30000),
    redirect: 'follow',
    credentials: 'omit',
  });
  if (!response.ok) throw new Error('Enquiry request failed');
  const result: unknown = await response.json();
  if (!result || typeof result !== 'object' || !('result' in result) || result.result !== 'success') {
    throw new Error('The sheet did not confirm this enquiry');
  }
}
