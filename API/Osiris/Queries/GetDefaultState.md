### Description

Returns the Default State value set to the character.

### Further Information

Default State can be found in the editor in the Sidebar when a character is selected, and you can find all the values there. As you can see this value describes whether a charcter starts their existence alive or in various forms of death. In the case of the value `Idle` this query actually returns an empty string.

### Full Definitions

`query GetDefaultState((CHARACTER)_Character, [out](STRING)_State)`

### Example(s)

```
IF
Died(_Corpse)
AND
NOT DB_CorpseCleanup_Ignore(_Corpse)
AND
NOT DB_CanBeResurrected(_Corpse)
AND
NOT DB_GLO_CharacterCorpseDialog(_Corpse,_)
AND
GetDefaultState(_Corpse, "")
THEN
DB_CorpseCleanup_ReadyToBeRemoved(_Corpse);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetDefaultState)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetDefaultState)
- [Source](https://docs.baldursgate3.game/index.php?title=GetDefaultState)
