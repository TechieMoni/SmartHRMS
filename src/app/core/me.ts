/** Name of the signed-in person, read straight from the session. Never hardcode a name. */
export const myName = (): string => {
  try {
    const s = JSON.parse(localStorage.getItem('smart_hrms_session') ?? '{}');
    return s.name ?? '';
  } catch { return ''; }
};
