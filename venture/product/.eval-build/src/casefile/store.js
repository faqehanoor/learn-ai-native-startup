export function memoryCaseFileStore() {
    const matters = [];
    const records = [];
    const byKey = new Map(); // company:idempotency key -> record id
    return {
        async createMatter(row) {
            matters.push(row);
        },
        async getMatter(companyId, id) {
            return matters.find((matter) => matter.companyId === companyId && matter.id === id) ?? null;
        },
        async listMatters(companyId) {
            return matters.filter((matter) => matter.companyId === companyId).map((matter) => ({ ...matter }));
        },
        async append(row) {
            records.push(row);
        },
        async appendOnce(row, idempotencyKey) {
            const key = `${row.companyId}:${idempotencyKey}`;
            const existingId = byKey.get(key);
            if (existingId) {
                const existing = records.find((r) => r.id === existingId);
                if (existing)
                    return { ...existing };
            }
            // No await between the check and the write: one write per key.
            records.push(row);
            byKey.set(key, row.id);
            return { ...row };
        },
        async supersede(companyId, matterId, id, byId) {
            const row = records.find((r) => r.companyId === companyId && r.matterId === matterId && r.id === id);
            if (row)
                row.supersededBy = byId;
        },
        async eraseContent(companyId, matterId, id, marker) {
            const row = records.find((r) => r.companyId === companyId && r.matterId === matterId && r.id === id);
            if (row)
                row.text = marker;
        },
        async list(companyId, matterId) {
            return records.filter((r) => r.companyId === companyId && r.matterId === matterId).map((r) => ({ ...r }));
        },
    };
}
