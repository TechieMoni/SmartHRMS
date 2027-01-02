/** Name of the signed-in person, read straight from the session. Never hardcode a name. */
export const myName = (): string => {
  try {
    const s = JSON.parse(localStorage.getItem('smart_hrms_session') ?? '{}');
    return JSON.parse(localStorage.getItem('smart_hrms_db_v2') ?? '{}').users?.find((u: { id: string }) => u.id === s.userId)?.name ?? '';
  } catch { return ''; }
};
