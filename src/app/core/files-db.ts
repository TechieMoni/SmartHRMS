/** Uploaded files, kept in this browser. Each key is "<company id>:<file id>". */
const db = () => new Promise<IDBDatabase>((ok, no) => { const r = indexedDB.open('smart_hrms_files', 1); r.onupgradeneeded = () => r.result.createObjectStore('f'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
export const tx = async <T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>) => { const d = await db(); return new Promise<T>((ok, no) => { const r = fn(d.transaction('f', mode).objectStore('f')); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }); };
/** Deletes every file of one company. */
export const clearFiles = (companyId: string) => tx('readwrite', s => s.delete(IDBKeyRange.bound(companyId + ':', companyId + ':\uffff')));
