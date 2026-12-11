### Description

Sets Archetype on character.

### Further Information

- Archetypes are used to influence AI scoring for which actions characters choose in combat
- You can see examples of Archetypes under `\Gustav\Data\Public\Gustav\AI\Archetypes`

### Full Definitions

`call RequestSetBaseArchetype((GUIDSTRING)_Target, (STRING)_Archetype)`

### Example(s)

```
IF
DB_AttackOnDen_WaveParticipants(_Raider,1)
AND
NOT DB_AttackOnDen_Spiders(_Raider)
AND
GetBaseArchetype(_Raider,_Archetype)
AND
_Archetype == "goblin_melee"
THEN
RequestSetBaseArchetype(_Raider,"melee_ignoresurfacedamage");
SetAiHint(_Raider,NULL_00000000-0000-0000-0000-000000000000);
```

### See Also

- [GetActiveArchetype](../Queries/GetActiveArchetype.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RequestSetBaseArchetype)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RequestSetBaseArchetype)
- [Source](https://docs.baldursgate3.game/index.php?title=RequestSetBaseArchetype)
