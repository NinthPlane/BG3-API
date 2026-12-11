### Description

Returns if `_Object` **death type** is compatible with Speak with Dead and similar post-death dialogs.

**Return Values:**

- `_Bool`: returns 1 if `_Object` death type is compatible with post-death dialogs and 0 if it does.

### Further Information

- Has the same result as the `FreshCorpse` condition in stats.
- By itself death type doesn’t block any post-death dialogs from starting, it’s a safety measure that can be used to avoid broken cinematics when needed.
- The death types that considered incompatible:
  - Acid
  - Chasm
  - Electrocution
  - Explode
  - Incinerate
  - Radiant
  - Necrotic
  - Disintegrate

### Full Definitions

`query IsFreshCorpse((GUIDSTRING)_Object, [out](INTEGER)_Bool)`

### Example(s)

```
QRY
QRY_SorcerousSundries_LorroakanBodySmashable()
AND
IsFreshCorpse(_Lorroakan, 1)
THEN
DB_NOOP(1);
```

### See Also

- [GetDeathType](GetDeathType.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsFreshCorpse)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsFreshCorpse)
- [Source](https://docs.baldursgate3.game/index.php?title=IsFreshCorpse)
