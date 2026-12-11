### Description

Gives a predefined equipment set to a character.

### Further Information

The equipment set is defined in the stats editor.

### Full Definitions

`call CharacterGiveEquipmentSet((CHARACTER)_Target, (STRING)_EquipmentSet)`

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

- [GetDefaultEquipmentSet](../Queries/GetDefaultEquipmentSet.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CharacterGiveEquipmentSet)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CharacterGiveEquipmentSet)
- [Source](https://docs.baldursgate3.game/index.php?title=CharacterGiveEquipmentSet)
