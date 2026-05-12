/*
  # Restrict contact_messages INSERT policy

  1. Security Changes
    - Drop the overly permissive "Anyone can submit contact messages" policy
    - Add a new INSERT policy that requires name, email, and message to be non-empty
    - This prevents empty/spam submissions at the database level
    - Only allows anon role (public contact form) with basic validation

  2. Important Notes
    - The contact form does not require authentication, so anon access is kept
    - The policy validates that required fields contain meaningful content
    - System-generated columns (id, created_at) are protected by column defaults
*/

DROP POLICY IF EXISTS "Anyone can submit contact messages" ON public.contact_messages;

CREATE POLICY "Anon can submit valid contact messages"
  ON public.contact_messages
  FOR INSERT
  TO anon
  WITH CHECK (
    length(trim(name)) > 0
    AND length(trim(email)) > 0
    AND email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'
    AND length(trim(message)) > 0
    AND length(message) <= 5000
  );
