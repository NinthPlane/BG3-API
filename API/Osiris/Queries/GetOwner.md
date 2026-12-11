### Description

Returns the owner of the `_Item` as `_Character`, which is the last character to have the item in their inventory. This can be overridden through [SetOwner](../Calls/SetOwner.md).

### Further Information

An item's owner is cleared when that owner dies.

### Full Definitions

`query GetOwner((ITEM)_Item, [out](CHARACTER)_Character)`

### Example(s)

```
IF
StatusRemoved(_KerriPortrait, "POSSESSEDPORTRAIT", _, _)
AND
GetOwner((ITEM)_TorchOfRevocation, _Player)
THEN
PROC_OskarsBeloved_FreeKerri(_Player);
```

### See Also

- [SetOwner](../Calls/SetOwner.md)
- [SetOriginalOwner](../Calls/SetOriginalOwner.md)
- [GetOriginalOwner](GetOriginalOwner.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetOwner)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetOwner)
- [Source](https://docs.baldursgate3.game/index.php?title=GetOwner)
