### Description

Checks if an `_Object` is active.

**Return Values:**

- `_Active`**:**
  - **0** - `_Object` is not active
  - **1** - `_Object` is active.

### Full Definitions

`query IsActive((GUIDSTRING)_Object, [out](INTEGER)_Active)`

### Example(s)

```
IF
EnteredTrigger(_Player,_Fortress_SUB)
AND
DB_Players((CHARACTER)_Player)
AND
IsActive(_WYR_South_Civilian,0)
THEN
PROC_WYR_South_RefugeesRemove();
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsActive)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsActive)
- [Source](https://docs.baldursgate3.game/index.php?title=IsActive)
