### Description

This query will return the **guidstring** of the teleport target of any given Item, if any exists.

### Further Information

- **Note that the signature of the call is misleading**: this query will **return the Guidstring** of the target, **even if said target is not an item** (for example, a trigger).
- You can find this information on the editor, on the “Use Actions” parameter. There, if an item has a “Teleport” use action, you will find the target of it under TeleportTarget->Target->Target.
- Note that this query must be called on the item that has the Teleport action, not the Source of said action.
- If the teleport target was overridden using [SetTeleportTargetOverride](../Calls/SetTeleportTargetOverride.md), it will return that one.

### Full Definitions

`query GetTeleportTarget((ITEM)_Item, [out](ITEM)_TeleportTarget)`

### Example(s)

```
IF
TextEvent("docuhelper")
AND
GetTeleportTarget(_TestSituation_PortalItem, _Res)
AND
GUIDToString(_Res, _String)
THEN
DebugLog(_String);
```

### See Also

- [SetTeleportTargetOverride](../Calls/SetTeleportTargetOverride.md)
- [Teleported](../Events/Teleported.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetTeleportTarget)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetTeleportTarget)
- [Source](https://docs.baldursgate3.game/index.php?title=GetTeleportTarget)
