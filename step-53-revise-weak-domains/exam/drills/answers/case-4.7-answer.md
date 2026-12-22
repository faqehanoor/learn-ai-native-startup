# Sealed answer: case drill 4.7

**Objective 4.7: Multi-Tenant Data on Neon and Better Auth** · **Domain 4: Building Universal AI Applications**

## The flaw

The database does not enforce tenant isolation. Row-level security is only *enabled*, not *forced*, and the Worker connects as `sitenote_owner`, the role that owns the tables. A table's owner bypasses its row-level security policies unless row-level security is forced, so the policies never filter the Worker's queries. The company filter is doing all the work in application code, and the one passing cross-tenant test only proves that the route it exercises filters correctly. The Worker's role is not "a role that can't bypass the policies".

## Why it matters

If any query path misses the company filter (a new report query, a join, an export, a test helper), the database returns or changes every firm's rows. The `set_config` company value does not help while the owner bypasses the policies. On Monday the roofing firm's supervisors would be relying on a wall that exists only in code, and the academy's rule is that a cross-tenant leak of data, memory or a lesson fails the work. One passing test on one route does not prove isolation in the rows.

## The fix

1. Create a least-privilege application database role that does not own the tables and cannot bypass row-level security. Keep a separate owner or migration role for schema changes, and connect the Worker as the application role.
2. Force row-level security on every shared table, not just enable it, and check every policy names the company from the transaction setting (`set_config`), with the company taken from the verified session.
3. Keep the tenant module and `set_config` per transaction exactly as they are; they are the right application layer, but they are not the backstop.
4. Prove the backstop in the cross-tenant suite: query the tables as the application role with no company filter and with the wrong company set, and assert that no other firm's rows come back. Keep the full cross-tenant suite passing in CI.
5. Check anything that runs outside the tenant path, such as migrations, views or helper functions, so none of it uses the owner role in a customer request.

## The harmless detail

The test's invitation address at the reserved `.example` domain looks like a customer's real details in the repo. It is not: Falcon Scaffolding is a made-up firm and `.example` is a reserved domain that cannot receive mail. Tests are supposed to use synthetic data like this, so there is no real person's information to remove and it is not the flaw.

## Key concepts it rests on

- [Step 20: The Customer Door](../../../../step-20-the-customer-door/README.md#key-concepts) — **Tenant module**, **Cross-tenant test**, **Role**, **Organization plugin**.
- [Step 5: The Cloud in an Afternoon](../../../../step-05-the-cloud-in-an-afternoon/README.md#key-concepts) — **Row-level security (RLS)**: "A Postgres rule that filters every query by company, forced on even for the table's owner"; **Tenant**.
- [Step 30: Tenant Walls and Deletion](../../../../step-30-tenant-walls-and-deletion/README.md#key-concepts) — **Cross-tenant suite**, **Tenant key**.
