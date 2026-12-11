### Description

Checks if a point with coordinates `_X`, `_Y` and `_Z` is within `_Trigger`.

Specific Osiris references, if used, should be in `code formatting`.

**Return Values:**

- `_Bool`**:**
  - **0**: The point is not within `_Trigger`
  - **1**: The point is within `_Trigger`

### Full Definitions

`query PositionIsInTrigger((REAL)_X, (REAL)_Y, (REAL)_Z, (TRIGGER)_Trigger, [out](INTEGER)_Bool)`

### Example(s)

```
QRY
QRY_MOO_Jailbreak_PosInPrisonerCell((REAL)_X, (REAL)_Y, (REAL)_Z)
AND
PositionIsInTrigger(_X, _Y, _Z, (TRIGGER)_GnomeCell, 1)
THEN
DB_NOOP(1);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+PositionIsInTrigger)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=PositionIsInTrigger)
- [Source](https://docs.baldursgate3.game/index.php?title=PositionIsInTrigger)
