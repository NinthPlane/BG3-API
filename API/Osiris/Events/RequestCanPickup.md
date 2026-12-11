### Description

Arrives whenever the player tries to pick up an entity.

`_RequestID` is an integer identifier of the request. This number increases with every request.

### Further Information

This is primarily used by a script pipeline that allows certain actions to be blocked or intercepted for the purpose of custom reactions.

### Full Definitions

`event RequestCanPickup((CHARACTER)_Character, (GUIDSTRING)_Object, (INTEGER)_RequestID)`

### Example(s)

```
IF
RequestCanPickup(_Char, _Character,_RequestID)
AND
IsCharacter(_Character, 1)
THEN
PROC_BlockPickupOfCharacter(_Char,(CHARACTER)_Character,_RequestID);
PROC_ProcessPickupOfCharacter(_Char,(CHARACTER)_Character,_RequestID);
```

### See Also

- [RequestCanLockpick](RequestCanLockpick.md)
- [RequestCanLoot](RequestCanLoot.md)
- [RequestCanUse](RequestCanUse.md)
- [RequestCanMove](RequestCanMove.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RequestCanPickup)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RequestCanPickup)
- [Source](https://docs.baldursgate3.game/index.php?title=RequestCanPickup)
