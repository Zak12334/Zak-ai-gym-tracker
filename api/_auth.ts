// Only the owner may use the AI routes, because every call spends Anthropic credit.
// The underscore stops Vercel from serving this file as a route.
export async function requireOwner(req: any, res: any): Promise<boolean> {
  const firebaseKey = process.env.VITE_FIREBASE_API_KEY;
  const ownerUid = process.env.ALLOWED_UID;
  if (!firebaseKey || !ownerUid) {
    res.status(500).json({ error: 'Backend Configuration Error: VITE_FIREBASE_API_KEY or ALLOWED_UID is missing.' });
    return false;
  }

  const idToken = String(req.headers.authorization || '').replace(/^Bearer /, '');
  if (idToken) {
    // Firebase checks the token and returns the account it belongs to
    const lookup = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${firebaseKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idToken })
    });
    if (lookup.ok) {
      const data = await lookup.json();
      if (data.users?.[0]?.localId === ownerUid) return true;
    }
  }

  res.status(401).json({ error: 'Not authorised' });
  return false;
}
