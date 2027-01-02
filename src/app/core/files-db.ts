/** Uploaded files, kept in this browser. Each key is "<company id>:<file id>". */
const db = () => new Promise<IDBDatabase>((ok, no) => { const r = indexedDB.open('smart_hrms_files', 1); r.onupgradeneeded = () => r.result.createObjectStore('f'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
export const tx = async <T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>) => {
  const d = await db();
  return new Promise<T>((ok, no) => {
    // Waits for the whole write. A full disk is reported only at the end, after the request itself looked fine.
    const t = d.transaction('f', mode), r = fn(t.objectStore('f'));
    t.oncomplete = () => { d.close(); ok(r.result); }; t.onabort = () => { d.close(); no(t.error ?? r.error); };
  });
};
/** Deletes every file of one company. */
export const clearFiles = (companyId: string) => tx('readwrite', s => s.delete(IDBKeyRange.bound(companyId + ':', companyId + ':\uffff')));
