### Description

Assigns a combat group ID to an entity. Entities who are assigned a combat group will enter combat when another entity of the same group enters combat.

### Further Information

If assigning a combat group that was generated within the combat group editor, use the `GUID` as a string.

Otherwise, use a readable name that is defined in script.

- Setting the group as an empty string `""` will remove the combat group from the entity.
- It is typically safer and more human readable to store editor defined groups within a DB.
  - Example: `DB_EXA_Example_CombatGroupCharacters(_Char, _CombatGroupA)`

### Full Definitions

`call SetCombatGroupID((GUIDSTRING)_Target, (STRING)_GroupID)`

### Example(s)

```
IF
DB_EXA_Example_Guard(_Guard)
THEN
SetCombatGroupID(_Guard, "EXA_Example_GuardGroup");
IF
Died(_Guard)
AND
DB_EXA_Example_Guard(_Guard)
THEN
SetCombatGroupID(_Guard, "");

IF
DB_EXA_Example_Minion(_Minion)
AND
GetCombatGroupID(S_EXA_MinionBoss_XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX, _EditorDefinedGroup)
THEN
SetCombatGroupID(_Minion, _EditorDefinedGroup);
```

### See Also

- [GetCombatGroupID](../Queries/GetCombatGroupID.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetCombatGroupID)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetCombatGroupID)
- [Source](https://docs.baldursgate3.game/index.php?title=SetCombatGroupID)
