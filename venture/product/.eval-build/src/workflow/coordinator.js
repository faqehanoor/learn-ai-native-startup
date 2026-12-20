// One coordinator object per worker: its budget, a lock per company and period,
// and a stop switch. The in-memory store stands in for the Durable Object.
export function memoryCoordinatorStore(startingBudgetMicroUsd = 5_000_000) {
    const budgets = new Map();
    const locks = new Set();
    const stopped = new Set();
    return {
        async budget(companyId) {
            return budgets.get(companyId) ?? startingBudgetMicroUsd;
        },
        async setBudget(companyId, microUsd) {
            budgets.set(companyId, microUsd);
        },
        async lock(companyId, period) {
            const key = `${companyId}:${period}`;
            if (locks.has(key))
                return false;
            locks.add(key);
            return true;
        },
        async unlock(companyId, period) {
            locks.delete(`${companyId}:${period}`);
        },
        async stop(companyId) {
            stopped.add(companyId);
        },
        async isStopped(companyId) {
            return stopped.has(companyId);
        },
    };
}
export class Coordinator {
    store;
    now;
    constructor(store, now) {
        this.store = store;
        this.now = now;
    }
    async stop(companyId) {
        await this.store.stop(companyId);
    }
    async isStopped(companyId) {
        return this.store.isStopped(companyId);
    }
    /** One close per company and period at a time; a second starter gets nothing. */
    async withLock(companyId, period, fn) {
        if (!(await this.store.lock(companyId, period)))
            return null;
        try {
            return await fn();
        }
        finally {
            await this.store.unlock(companyId, period);
        }
    }
    /** Charges the budget; false means the budget is spent and new work must stop. */
    async charge(companyId, microUsd) {
        const left = await this.store.budget(companyId);
        if (left < microUsd)
            return false;
        await this.store.setBudget(companyId, left - microUsd);
        return true;
    }
    at() {
        return this.now().toISOString();
    }
}
