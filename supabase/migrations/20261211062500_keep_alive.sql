-- Keep-alive heartbeat table & RPC to prevent Supabase inactivity pausing
CREATE TABLE IF NOT EXISTS public.keep_alive (
  id integer PRIMARY KEY CHECK (id = 1),
  last_ping_at timestamptz NOT NULL DEFAULT now(),
  ping_count bigint NOT NULL DEFAULT 0,
  last_source text NOT NULL DEFAULT 'init'
);

INSERT INTO public.keep_alive (id, last_ping_at, ping_count, last_source)
VALUES (1, now(), 0, 'init')
ON CONFLICT (id) DO NOTHING;

ALTER TABLE public.keep_alive ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "keep_alive_public_read" ON public.keep_alive;
CREATE POLICY "keep_alive_public_read"
  ON public.keep_alive
  FOR SELECT
  TO anon, authenticated
  USING (true);

REVOKE INSERT, UPDATE, DELETE ON public.keep_alive FROM anon, authenticated;
GRANT SELECT ON public.keep_alive TO anon, authenticated;

CREATE OR REPLACE FUNCTION public.keep_alive_ping(p_source text DEFAULT 'cron')
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_ts timestamptz;
  v_count bigint;
  v_source text := left(coalesce(nullif(trim(p_source), ''), 'cron'), 40);
BEGIN
  INSERT INTO public.keep_alive (id, last_ping_at, ping_count, last_source)
  VALUES (1, now(), 1, v_source)
  ON CONFLICT (id) DO UPDATE
    SET last_ping_at = now(),
        ping_count = public.keep_alive.ping_count + 1,
        last_source = EXCLUDED.last_source
  RETURNING last_ping_at, ping_count, last_source
    INTO v_ts, v_count, v_source;

  RETURN jsonb_build_object(
    'ok', true,
    'last_ping_at', v_ts,
    'ping_count', v_count,
    'source', v_source
  );
END;
$$;

REVOKE ALL ON FUNCTION public.keep_alive_ping(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.keep_alive_ping(text) TO anon, authenticated;
