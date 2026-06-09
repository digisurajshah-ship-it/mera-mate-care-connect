CREATE TABLE public.care_requests (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  city TEXT NOT NULL,
  area TEXT,
  care_type TEXT NOT NULL,
  care_for TEXT NOT NULL,
  urgency TEXT NOT NULL DEFAULT 'standard',
  schedule_type TEXT NOT NULL,
  start_date DATE,
  language_preference TEXT,
  notes TEXT,
  status TEXT NOT NULL DEFAULT 'new',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.care_requests ENABLE ROW LEVEL SECURITY;

-- No public SELECT policy — submissions are private.
-- Inserts go through a server function using the service-role admin client,
-- which bypasses RLS. No anon INSERT policy is added intentionally.

CREATE INDEX idx_care_requests_created_at ON public.care_requests(created_at DESC);
CREATE INDEX idx_care_requests_status ON public.care_requests(status);