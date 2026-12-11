### Description

Returns the combat group ID string of the given entity.

### Further Information

There are two ways to create a combat group, through Osiris or through the editor. This will change how the combat ID is represented in Osiris.

When the combat group is made in the combat group editor, querying the ID in Osiris will return the `GUID` as a string.

- `GetCombatGroupID(_Character, "XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX")`

Otherwise, if the ID is created and set in Osiris, it will return as the string written in the script.

- `GetCombatGroupID(_Character, "EXA_Example_CombatGroup")`

This is important to keep in mind when querying the ID, as trying to query the combat group ID with it’s name when it was made in the editor will return false.

If the entity does not have a combat group ID, it will return as an empty string `""`.

### Full Definitions

`query GetCombatGroupID((GUIDSTRING)_Target, [out](STRING)_GroupID)`

### Example(s)

```
IF
EntityEvent(_Character, "EXA_Example_CombatEvent")
AND
GetCombatGroupID(_Character, "EXA_Example_CombatGroup")
THEN
SetCombatGroupID(_Character, "");

IF
CombatStarted(_CombatGUID)
AND
DB_EXA_Example_CombatID(_CombatGUID)
AND
DB_Exa_CombatGroupCharacters(_Character)
AND
GetCombatGroupID(_Character, "XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX")
THEN
PROC_SetRelationToPlayers(_Character, 0);
```

### See Also

- [SetCombatGroupID](../Calls/SetCombatGroupID.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetCombatGroupID)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetCombatGroupID)
- [Source](https://docs.baldursgate3.game/index.php?title=GetCombatGroupID)
