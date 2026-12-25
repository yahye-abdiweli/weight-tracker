// Where the log syncs. Both values are public by design: the database rules,
// not this key, are what keep each person's log private. Never put a secret key here.
// Leave them empty to keep everything on the device.
const SYNC = { url: '', key: '' };
