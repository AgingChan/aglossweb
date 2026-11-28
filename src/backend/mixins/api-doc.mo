mixin () {
  public query func getApiDoc() : async Text {
    "# agentgloss home page backend API\n" #
    "\n" #
    "## Purpose\n" #
    "\n" #
    "This canister backs the static marketing home page for agentgloss. It stores no product data: the page content is served by the frontend. The backend only exposes shared sign-in and role infrastructure, an empty OQL query surface, and this document.\n" #
    "\n" #
    "## Public methods\n" #
    "\n" #
    "- `getApiDoc() : async Text` (query) - returns this static Markdown. Anonymous callers allowed.\n" #
    "- `_internet_identity_sign_in_start() : async Blob` (update) - issues a sign-in challenge blob used by the frontend Internet Identity flow.\n" #
    "- `_internet_identity_sign_in_finish() : async Result<(), Error>` (update) - registers the caller (see Registration) and verifies identity attributes for the pending challenge; returns `#err` when verification fails. Registration happens even when verification returns `#err`.\n" #
    "- `_initialize_access_control() : async ()` (update) - registers a signed-in caller without the attribute flow.\n" #
    "- `getCallerUserRole() : async UserRole` (query) - returns `#admin`, `#user` or `#guest`.\n" #
    "- `isCallerAdmin() : async Bool` (query).\n" #
    "- `assignCallerUserRole(user : Principal, role : UserRole) : async ()` (update) - admin only.\n" #
    "- `schema() : async Text` (query) - OQL schema JSON. No entities are registered, so it describes an empty schema.\n" #
    "- `execute(qJson : Text) : async Result` (query) - runs an OQL JSON query. With no entities registered there is no data to return.\n" #
    "\n" #
    "## Authentication and identity\n" #
    "\n" #
    "Anonymous callers may call `getApiDoc`, `schema`, `execute`, `getCallerUserRole` (returns `#guest`) and `isCallerAdmin` (returns `false`). `assignCallerUserRole` requires a signed (non-anonymous), registered admin caller. Registration methods do nothing for an anonymous caller.\n" #
    "\n" #
    "The app's frontend pins an Internet Identity derivation origin, published at `/.well-known/ii-derivation-origin` when available. An agent already holding the user's Internet Identity authorization derives the correct per-app principal against that origin (for example `icp identity link web <name> --app <host>`). Such a delegation acts with the user's full authority in this app until it expires.\n" #
    "\n" #
    "## Registration\n" #
    "\n" #
    "A direct API caller registers by calling `_initialize_access_control` once as a signed-in caller before any role-guarded call, guarded queries included. The first principal ever registered becomes `#admin`; every later principal becomes `#user`. Repeat calls are no-ops and never change an existing role.\n" #
    "\n" #
    "Registration happens only when a caller signs in through the app's own frontend or calls the method above, so a principal that never did so is unregistered even when it belongs to the app's owner. A caller derived against a different origin is a different principal than the one the frontend registered.\n" #
    "\n" #
    "An unregistered signed-in caller traps on `getCallerUserRole`, `isCallerAdmin` and `assignCallerUserRole` with `User is not registered`. A registered non-admin calling `assignCallerUserRole` traps with `Unauthorized: Only admins can assign user roles`.\n" #
    "\n" #
    "## Units and encodings\n" #
    "\n" #
    "- Principals are Candid `principal` values.\n" #
    "- `UserRole` is a variant: `#admin`, `#user`, `#guest`.\n" #
    "- The sign-in challenge is an opaque `Blob`; do not interpret it.\n" #
    "- OQL `qJson` is a JSON text query; `schema` returns JSON text.\n" #
    "- There are no timestamps or numeric quantities in this API.\n" #
    "\n" #
    "## Lifecycle and polling\n" #
    "\n" #
    "There are no long-running jobs or state transitions besides registration. Nothing needs polling. The home page has no backend data to refresh.\n" #
    "\n" #
    "## Mutation retry safety\n" #
    "\n" #
    "- `_initialize_access_control` and the registration step of `_internet_identity_sign_in_finish` are idempotent; retrying is safe.\n" #
    "- `assignCallerUserRole` overwrites the target's role; retrying with the same arguments is safe. It can also demote any principal, including the calling admin, so use it carefully.\n" #
    "- `_internet_identity_sign_in_start` issues a new challenge each call; it is meant for the frontend sign-in flow only.\n" #
    "\n" #
    "## Errors and gotchas\n" #
    "\n" #
    "- Role checks trap rather than returning an error variant; a trap surfaces to the caller as a reject.\n" #
    "- `execute` traps with a message starting `OQL: invalid query` when the query JSON cannot be parsed.\n" #
    "- OQL has no entities, so an AI assistant should not expect any app data through `schema` or `execute`.\n" #
    "- Product information about agentgloss (features, installation) lives on the home page itself, not in this backend."
  };
};
