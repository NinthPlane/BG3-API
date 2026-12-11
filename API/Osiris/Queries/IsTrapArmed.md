### Description

Returns 1 in `_Bool` if `_Item` is an armed trap, and `0` otherwise.

### Full Definitions

`query IsTrapArmed((ITEM)_Item, [out](INTEGER)_Bool)`

### Example(s)

```
PROC
PROC_RollResult("GLO_HiddenItemCheck", _Player, _HiddenItem, 1)
AND
IsControlled(_Player, 1)
AND
IsTrapArmed((ITEM)_HiddenItem, 1)
AND
TemplateIsInInventory((ITEMROOT)_TOOL_GEN_Disam_Toolkit, _Player, _Count)
THEN
PROC_GLO_Tutorials_EvaluateTrapsTutorial((CHARACTER)_Player, _Count);
```

### See Also

- [SetTrapArmed](../Calls/SetTrapArmed.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsTrapArmed)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsTrapArmed)
- [Source](https://docs.baldursgate3.game/index.php?title=IsTrapArmed)
