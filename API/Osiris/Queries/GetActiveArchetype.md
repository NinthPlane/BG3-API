### Description

Returns currently active Archetype of the character.

### Further Information

- Currently active Archetype of the character can be different from its base one in case it was changed with [RequestSetBaseArchetype](../Calls/RequestSetBaseArchetype.md)
- Archetypes are used to influence AI scoring for which actions characters choose in combat
- You can see examples of Archetypes under `\Gustav\Data\Public\Gustav\AI\Archetypes`

### Full Definitions

`query GetActiveArchetype((GUIDSTRING)_Target, [out](STRING)_Archetype)`

### See Also

- [RequestSetBaseArchetype](../Calls/RequestSetBaseArchetype.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetActiveArchetype)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetActiveArchetype)
- [Source](https://docs.baldursgate3.game/index.php?title=GetActiveArchetype)
