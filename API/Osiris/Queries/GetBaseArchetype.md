### Description

Returns the base archetype of a character set in its sidebar.

### Further Information

- Archetypes are used to influence AI scoring for which actions characters choose in combat
- You can see examples of Archetypes under `\Gustav\Data\Public\Gustav\AI\Archetypes`

### Full Definitions

`query GetBaseArchetype((GUIDSTRING)_Target, [out](STRING)_Archetype)`

### Example(s)

```
IF
DB_AttackOnDen_WaveParticipants(_Raider,1)
AND
NOT DB_AttackOnDen_Spiders(_Raider)
AND
GetBaseArchetype(_Raider,_Archetype)
AND
_Archetype == "goblin_mage"
THEN
SetAiHint(_Raider,_RAMPARTS);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetBaseArchetype)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetBaseArchetype)
- [Source](https://docs.baldursgate3.game/index.php?title=GetBaseArchetype)
