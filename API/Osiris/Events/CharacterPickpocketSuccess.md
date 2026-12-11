### Description

Sent after a player successfully pickpockets an item from an NPC.

### Further Information

- The `_Item` is the item reference before it potentially got merged into a stack in the player’s inventory.
- Similarly, `_ItemTemplate`, `_Amount` and `_GoldValue` are passed along as parameters to be able to get the value of the stolen goods and to be able to return them in case the stolen item does get merged into a stack in the player’s inventory. The CrimeAddEvidence query accepts these extra parameters as well for this reason.
- In general, don’t use this call directly, but rely on the crime system and react to the `EmptyPocketNoticed` crime. Otherwise you will probably both get a reaction from the crime system and from your scripting (unless you explicitly disable the `EmptyPocketNoticed` crime for your character using `PROC_CharacterDisableCrime(_Char, "EmptyPocketNoticed")`)

### Full Definitions

`event CharacterPickpocketSuccess((CHARACTER)_Player, (CHARACTER)_NPC, (ITEM)_Item, (GUIDSTRING)_ItemTemplate, (INTEGER)_Amount, (INTEGER)_GoldValue)`

### Example(s)

```
IF
CharacterPickpocketSuccess(_Thief, _Victim, _Item, _ItemTemplate, _Amount, _GoldValue)
AND
CharacterIsCrimeEnabled(_Victim, "EmptyPocketNoticed", 0)
THEN
PROC_MakeNPCHostile(_Thief,_Victim);
```

### See Also

- [CharacterPickpocketFailed](CharacterPickpocketFailed.md)
- [RequestPickpocket](RequestPickpocket.md)
- [StartPickpocket](../Calls/StartPickpocket.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CharacterPickpocketSuccess)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CharacterPickpocketSuccess)
- [Source](https://docs.baldursgate3.game/index.php?title=CharacterPickpocketSuccess)
