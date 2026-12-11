### Description

Makes character run away from characters with specific relationships (via factions) to them.

Parameters:

- `_Character`: The character fleeing
- `_FleeFromRelationshipType`: The relationship that should make the character flee
- `_FleeRanger`: How far the character should flee

### Further Information

The relationship type includes

- Enemy
- Ally
- Any
- Party
- Player

### Full Definitions

`call FleeFrom((CHARACTER)_Character, (STRING)_FleeFromRelationType, (REAL)_FleeRange)`

### Example(s)

```
IF
DB_Is_InCombat(_Character, _Combat)
AND
DB_SIT_MyCharacter(_Character)
AND
DB_Is_InCombat(_Player, _Combat)
AND
DB_PartyMembers(_Player)
THEN
FleeFrom(_Character, "Party", 10.0);
```

### See Also

- [FleeFromObject](FleeFromObject.md)
- [StartedFleeing](../Events/StartedFleeing.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+FleeFrom)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=FleeFrom)
- [Source](https://docs.baldursgate3.game/index.php?title=FleeFrom)
