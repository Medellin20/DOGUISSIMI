/*
# Create couture contact requests table

1. New Tables
- `contact_requests` stores messages sent through the public couture enquiry form.
- `id` is a generated UUID primary key.
- `name`, `email`, and `message` capture the visitor's request details.
- `phone` and `request_type` are optional context fields.
- `created_at` records when the request was received.
2. Security
- Row Level Security is enabled.
- Anonymous and authenticated visitors may create requests, because the site has no sign-in flow.
- Anonymous visitors cannot read, update, or delete submissions from the public form.
- INSERT is granted only for the fields used by the form; service_role retains administrative access.
3. Important Notes
- This table is intentionally write-only from the public website.
- The stored requests are available to the Maison for follow-up through the secured project environment.
*/

CREATE TABLE IF NOT EXISTS public.contact_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  request_type text NOT NULL DEFAULT 'Sur mesure',
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.contact_requests ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, email, phone, request_type, message) ON public.contact_requests TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.contact_requests TO service_role;

DROP POLICY IF EXISTS "Public can create contact requests" ON public.contact_requests;
CREATE POLICY "Public can create contact requests"
ON public.contact_requests FOR INSERT
TO anon, authenticated
WITH CHECK (
  length(trim(name)) BETWEEN 2 AND 120
  AND length(trim(email)) BETWEEN 5 AND 240
  AND length(trim(message)) BETWEEN 10 AND 4000
  AND length(trim(request_type)) BETWEEN 2 AND 80
  AND (phone IS NULL OR length(trim(phone)) <= 40)
);

DROP POLICY IF EXISTS "Public cannot read contact requests" ON public.contact_requests;
CREATE POLICY "Public cannot read contact requests"
ON public.contact_requests FOR SELECT
TO anon, authenticated
USING (false);

DROP POLICY IF EXISTS "Public cannot update contact requests" ON public.contact_requests;
CREATE POLICY "Public cannot update contact requests"
ON public.contact_requests FOR UPDATE
TO anon, authenticated
USING (false)
WITH CHECK (false);

DROP POLICY IF EXISTS "Public cannot delete contact requests" ON public.contact_requests;
CREATE POLICY "Public cannot delete contact requests"
ON public.contact_requests FOR DELETE
TO anon, authenticated
USING (false);