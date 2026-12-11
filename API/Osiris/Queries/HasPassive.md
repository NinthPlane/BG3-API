### Description

Returns `_BoolHasPassive` (0 for false, 1 for true) if the desired `_Entity` has the specific passive represented by the `_PassiveID`.

### Full Definitions

`query HasPassive((GUIDSTRING)_Entity, (STRING)_PassiveID, [out](INTEGER)_BoolHasPassive)`

### Example(s)

```
PROC
PROC_GLO_Tutorials_EvaluateSeeingInTheDarkTutorial((CHARACTER)_Player)
AND
HasPassive((GUIDSTRING)_Player,"Darkvision",0)
AND
HasPassive(_Player,"SuperiorDarkvision",0)
AND
HasActiveStatus(_Player, "LIGHT", 0)
AND
CanShowSpellForCharacter((CHARACTER)_Player, "Target_Light", 0)
AND
NOT QRY_GLO_Tutorials_HasTorchEquipped(_Player)
AND
NOT DB_Is_InCombat(_Player, _)
THEN
PROC_ShowUnifiedTutorialForPlayer((CHARACTER)_Player, (UNIFIEDTUTORIAL)_Seeing_in_the_Dark);
```

### See Also

- [AddPassive](../Calls/AddPassive.md)
- [RemovePassive](../Calls/RemovePassive.md)
- [TogglePassive](../Calls/TogglePassive.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+HasPassive)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=HasPassive)
- [Source](https://docs.baldursgate3.game/index.php?title=HasPassive)
