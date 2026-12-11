export default async function handler(req, res) {
  const supabaseUrl = (process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL || '').trim().replace(/\/+$/, '')
  const supabaseAnonKey = (process.env.VITE_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY || '').trim()

  if (!supabaseUrl || !supabaseAnonKey) {
    return res.status(500).json({
      ok: false,
      error: 'Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY environment variables.',
    })
  }

  try {
    const response = await fetch(`${supabaseUrl}/rest/v1/rpc/keep_alive_ping`, {
      method: 'POST',
      headers: {
        apikey: supabaseAnonKey,
        Authorization: `Bearer ${supabaseAnonKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ p_source: 'vercel-cron' }),
    })

    const data = await response.json().catch(() => null)

    if (!response.ok) {
      return res.status(500).json({
        ok: false,
        status: response.status,
        error: data?.message || data?.error || 'Supabase keep-alive RPC failed.',
      })
    }

    return res.status(200).json(data ?? { ok: true, source: 'vercel-cron' })
  } catch (error) {
    return res.status(500).json({
      ok: false,
      error: error instanceof Error ? error.message : 'Unexpected keep-alive error.',
    })
  }
}
