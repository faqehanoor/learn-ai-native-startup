/** The in-memory stand-in with the same interface as the Neon table. */
export function memoryMemberships(rows) {
    const roles = new Map(rows.map((row) => [`${row.userId}|${row.companyId}`, row.role]));
    return {
        async roleOf(userId, companyId) {
            return roles.get(`${userId}|${companyId}`) ?? null;
        },
        async remove(userId, companyId) {
            roles.delete(`${userId}|${companyId}`);
        },
    };
}
