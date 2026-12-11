### Description

Returns current obscured state of the `_Object` entity.

### Further Information

Obscured state represents D&D lighting rules which impact gameplay:

- Heavily obscured = No visibility
- Lightly obscured (half lit) = Half visibility
- Clear (un-obscured) = Full visibility

### Full Definitions

`query GetObscuredState((GUIDSTRING)_Object, [out](STRING)_ObscuredState)`

### Example(s)

```
IF
EntityEvent((CHARACTER)_Character, "CheckObscuredState")
AND
DB_ShadowCurse_TrackLight(_Character)
AND
GetObscuredState(_Character, _String)
AND
_String != "Clear"
THEN
DB_ShadowCurse_EnvironmentalConditions(_Character);
```

### See Also

- [GetObscuredStateAtPosition](GetObscuredStateAtPosition.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetObscuredState)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetObscuredState)
- [Source](https://docs.baldursgate3.game/index.php?title=GetObscuredState)
