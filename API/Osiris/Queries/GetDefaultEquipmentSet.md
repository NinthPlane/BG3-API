### Description

Returns the default equipment set of the target character.

### Further Information

The query returns the stats name of the set as a string. So the set will need to be defined in stat the stats editor first.

### Full Definitions

`query GetDefaultEquipmentSet((CHARACTER)_Target, [out](STRING)_EquipmentSet)`

### Example(s)

```
PROC
PROC_GetAndApplyEquipmentSet((CHARACTER)_FromChar, (CHARACTER)_ToChar)
AND
GetDefaultEquipmentSet(_FromChar,_Equipment)
THEN
CharacterGiveEquipmentSet(_ToChar,_Equipment);
```

### See Also

- [CharacterGiveEquipmentSet](../Calls/CharacterGiveEquipmentSet.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetDefaultEquipmentSet)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetDefaultEquipmentSet)
- [Source](https://docs.baldursgate3.game/index.php?title=GetDefaultEquipmentSet)
